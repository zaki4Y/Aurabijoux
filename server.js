import express from 'express';
import Stripe from 'stripe';
import dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { randomBytes, timingSafeEqual } from 'crypto';

dotenv.config();

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY must be configured before the API starts.');
}

const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PRODUCTS_FILE = path.join(__dirname, 'products.json');
const REDIS_REST_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL || '';
const REDIS_REST_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN || '';
const REDIS_ENABLED = Boolean(REDIS_REST_URL && REDIS_REST_TOKEN);
const IS_VERCEL = Boolean(process.env.VERCEL);

if (Boolean(REDIS_REST_URL) !== Boolean(REDIS_REST_TOKEN)) {
  throw new Error('Both Upstash Redis REST URL and token must be configured together.');
}

if ((process.env.NODE_ENV === 'production' || IS_VERCEL) && !REDIS_ENABLED) {
  throw new Error('Configure Upstash Redis before starting the production API.');
}

if (REDIS_ENABLED) {
  const redisUrl = new URL(REDIS_REST_URL);
  if (redisUrl.protocol !== 'https:' || redisUrl.username || redisUrl.password || redisUrl.search || redisUrl.hash) {
    throw new Error('Upstash Redis REST URL must be an HTTPS endpoint without credentials or query parameters.');
  }
}

const configuredClientUrl = new URL(process.env.CLIENT_URL || 'http://127.0.0.1:3001');
if (
  !['http:', 'https:'].includes(configuredClientUrl.protocol) ||
  configuredClientUrl.username ||
  configuredClientUrl.password ||
  configuredClientUrl.pathname !== '/' ||
  configuredClientUrl.search ||
  configuredClientUrl.hash
) {
  throw new Error('CLIENT_URL must be a site origin without credentials, path, query, or fragment.');
}
const CLIENT_URL = configuredClientUrl.origin;
const CLIENT_ORIGIN = CLIENT_URL;
const HTTPS_DEPLOYMENT = configuredClientUrl.protocol === 'https:';
if ((process.env.NODE_ENV === 'production' || IS_VERCEL) && !HTTPS_DEPLOYMENT) {
  throw new Error('CLIENT_URL must use HTTPS in production.');
}
const SHIPPING_ALLOWED_COUNTRIES = (process.env.SHIPPING_ALLOWED_COUNTRIES || 'MA')
  .split(',')
  .map((country) => country.trim().toUpperCase())
  .filter(Boolean);
const SESSION_TTL_MS = 8 * 60 * 60 * 1000;
const SESSION_COOKIE = HTTPS_DEPLOYMENT ? '__Host-aura_admin_session' : 'aura_admin_session';
const adminSessions = new Map();
const rateLimitBuckets = new Map();
const MAX_RATE_LIMIT_BUCKETS = 10000;
let rateLimitOperations = 0;
const trustProxyHops = Number(process.env.TRUST_PROXY_HOPS || 0);
const PRODUCTS_REDIS_KEY = 'aura:products';
const RATE_LIMIT_SCRIPT = "local count = redis.call('INCR', KEYS[1]); if count == 1 then redis.call('PEXPIRE', KEYS[1], ARGV[1]); end; return count";

const redisCommand = async (command) => {
  const response = await fetch(REDIS_REST_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${REDIS_REST_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
  });

  if (!response.ok) throw new Error(`Redis request failed with status ${response.status}`);
  const result = await response.json();
  if (result.error) throw new Error('Redis command failed');
  return result.result;
};

if (
  (process.env.NODE_ENV === 'production' || IS_VERCEL) &&
  (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD || Buffer.byteLength(process.env.ADMIN_PASSWORD, 'utf8') < 16)
) {
  throw new Error('Production admin credentials must be configured with a password of at least 16 bytes.');
}

if (!Number.isInteger(trustProxyHops) || trustProxyHops < 0 || trustProxyHops > 5) {
  throw new Error('TRUST_PROXY_HOPS must be an integer from 0 to 5.');
}

if (!SHIPPING_ALLOWED_COUNTRIES.length || SHIPPING_ALLOWED_COUNTRIES.some((country) => !/^[A-Z]{2}$/.test(country))) {
  throw new Error('SHIPPING_ALLOWED_COUNTRIES must be a comma-separated list of ISO 3166-1 alpha-2 country codes.');
}

app.disable('x-powered-by');
// Vercel overwrites X-Forwarded-For with the actual client IP, so trust only its edge hop.
app.set('trust proxy', IS_VERCEL ? 1 : trustProxyHops);
app.use((req, _res, next) => {
  // Vercel rewrites /api/* to this function with the original path in __path.
  const rewrittenPath = req.query && req.query.__path;
  if (
    typeof rewrittenPath === 'string' &&
    (rewrittenPath === 'create-checkout-session' || rewrittenPath.startsWith('api/'))
  ) {
    delete req.query.__path;
    req.url = `/${rewrittenPath}`;
  }
  next();
});
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('Cache-Control', 'no-store');
  if (HTTPS_DEPLOYMENT) {
    res.setHeader('Strict-Transport-Security', 'max-age=31536000');
  }
  next();
});

const requireSameOrigin = (req, res, next) => {
  if (req.get('origin') !== CLIENT_ORIGIN) {
    return res.status(403).json({ error: 'Request origin is not allowed' });
  }
  next();
};

const rejectCrossSiteRead = (req, res, next) => {
  const origin = req.get('origin');
  if ((origin && origin !== CLIENT_ORIGIN) || req.get('sec-fetch-site') === 'cross-site') {
    return res.status(403).json({ error: 'Request origin is not allowed' });
  }
  next();
};

const isRateLimited = async (key, limit, windowMs) => {
  if (REDIS_ENABLED) {
    const count = Number(await redisCommand([
      'EVAL',
      RATE_LIMIT_SCRIPT,
      '1',
      `aura:rate-limit:${key}`,
      String(windowMs),
    ]));
    return count > limit;
  }

  const now = Date.now();
  rateLimitOperations += 1;
  if (rateLimitOperations % 256 === 0) {
    for (const [bucketKey, bucket] of rateLimitBuckets) {
      if (bucket.resetAt <= now) rateLimitBuckets.delete(bucketKey);
    }
  }

  const bucketKey = !rateLimitBuckets.has(key) && rateLimitBuckets.size >= MAX_RATE_LIMIT_BUCKETS
    ? `__overflow__:${limit}:${windowMs}`
    : key;
  let bucket = rateLimitBuckets.get(bucketKey);
  if (!bucket || bucket.resetAt <= now) {
    bucket = { count: 0, resetAt: now + windowMs };
  }
  if (bucket.count >= limit) {
    rateLimitBuckets.delete(bucketKey);
    rateLimitBuckets.set(bucketKey, bucket);
    return true;
  }
  bucket.count += 1;
  rateLimitBuckets.delete(bucketKey);
  rateLimitBuckets.set(bucketKey, bucket);
  return false;
};

const requestKey = (req, route) => `${req.ip || req.socket.remoteAddress || 'unknown'}:${route}`;

const rateLimit = (route, limit, windowMs, errorMessage) => async (req, res, next) => {
  try {
    if (await isRateLimited(requestKey(req, route), limit, windowMs)) {
      return res.status(429).json({ error: errorMessage });
    }
    next();
  } catch {
    return res.status(503).json({ error: 'Request protection is temporarily unavailable' });
  }
};

const getSessionCookie = (req) => {
  const cookie = (req.headers.cookie || '').split(';').map((part) => part.trim())
    .find((part) => part.startsWith(`${SESSION_COOKIE}=`));
  return cookie ? cookie.slice(SESSION_COOKIE.length + 1) : '';
};

const setSessionCookie = (res, token) => {
  const secure = HTTPS_DEPLOYMENT ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_TTL_MS / 1000}${secure}`);
};

const clearSessionCookie = (res) => {
  const secure = HTTPS_DEPLOYMENT ? '; Secure' : '';
  res.setHeader('Set-Cookie', `${SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0; Expires=Thu, 01 Jan 1970 00:00:00 GMT${secure}`);
};

const getAdminSessionExpiry = async (token) => {
  if (!/^[a-f0-9]{64}$/.test(token)) return undefined;
  if (!REDIS_ENABLED) return adminSessions.get(token);

  const value = await redisCommand(['GET', `aura:admin-session:${token}`]);
  const expiresAt = Number(value);
  return Number.isFinite(expiresAt) && expiresAt > 0 ? expiresAt : undefined;
};

const createAdminSession = async (token, expiresAt) => {
  if (!REDIS_ENABLED) {
    adminSessions.set(token, expiresAt);
    return;
  }

  await redisCommand([
    'SET',
    `aura:admin-session:${token}`,
    String(expiresAt),
    'PX',
    String(Math.max(1, expiresAt - Date.now())),
  ]);
};

const deleteAdminSession = async (token) => {
  if (!/^[a-f0-9]{64}$/.test(token)) return;
  if (!REDIS_ENABLED) {
    adminSessions.delete(token);
    return;
  }

  await redisCommand(['DEL', `aura:admin-session:${token}`]);
};

const readProductsFile = async () => {
  try {
    const data = await fs.readFile(PRODUCTS_FILE, 'utf8');
    const products = JSON.parse(data);
    return Array.isArray(products) ? products : [];
  } catch {
    return [];
  }
};

const readProducts = async () => {
  if (!REDIS_ENABLED) return readProductsFile();

  let storedProducts = await redisCommand(['GET', PRODUCTS_REDIS_KEY]);
  if (storedProducts === null) {
    await redisCommand(['SET', PRODUCTS_REDIS_KEY, JSON.stringify(await readProductsFile()), 'NX']);
    storedProducts = await redisCommand(['GET', PRODUCTS_REDIS_KEY]);
  }

  if (typeof storedProducts !== 'string') throw new Error('Product catalog storage is invalid');
  const products = JSON.parse(storedProducts);
  if (!Array.isArray(products)) throw new Error('Product catalog storage is invalid');
  return products;
};

const validateProductInput = (input) => {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return 'Invalid product data';
  if (typeof input.name !== 'string' || !input.name.trim() || input.name.trim().length > 160) {
    return 'Product name must be between 1 and 160 characters';
  }

  const price = Number(input.price);
  if (!Number.isFinite(price) || price <= 0 || price > 999999.99 || !Number.isSafeInteger(price * 100)) {
    return 'Product price is invalid';
  }

  if (typeof input.image !== 'string' || input.image.length > 4 * 1024 * 1024) {
    return 'Product image is required or too large';
  }
  const isRasterDataUrl = /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/]+=*$/.test(input.image);
  let isHttpsImageUrl = false;
  try {
    isHttpsImageUrl = new URL(input.image).protocol === 'https:';
  } catch {
    // Uploaded images use the raster data URL format checked above.
  }
  if (!isRasterDataUrl && !isHttpsImageUrl) return 'Product image must be HTTPS or a supported raster image';

  if (input.description !== undefined && (typeof input.description !== 'string' || input.description.length > 5000)) {
    return 'Product description is too long';
  }
  return null;
};

const writeProducts = async (products) => {
  if (REDIS_ENABLED) {
    await redisCommand(['SET', PRODUCTS_REDIS_KEY, JSON.stringify(products)]);
    return;
  }

  await fs.writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2));
};

const safeEqual = (provided, expected) => {
  if (typeof provided !== 'string' || typeof expected !== 'string') return false;
  const providedBuffer = Buffer.from(provided);
  const expectedBuffer = Buffer.from(expected);
  return providedBuffer.length === expectedBuffer.length && timingSafeEqual(providedBuffer, expectedBuffer);
};

const requireAdmin = async (req, res, next) => {
  const token = getSessionCookie(req);
  if (!/^[a-f0-9]{64}$/.test(token)) {
    clearSessionCookie(res);
    return res.status(401).json({ error: 'Admin authentication required' });
  }

  let expiresAt;
  try {
    expiresAt = await getAdminSessionExpiry(token);
  } catch {
    return res.status(503).json({ error: 'Admin authentication is temporarily unavailable' });
  }

  if (!expiresAt || expiresAt <= Date.now()) {
    try {
      await deleteAdminSession(token);
    } catch {
      // An expired session remains unauthorized even if its stale key cannot be removed.
    }
    clearSessionCookie(res);
    return res.status(401).json({ error: 'Admin authentication required' });
  }

  next();
};

const removeExpiredAdminSessions = (now) => {
  for (const [token, expiresAt] of adminSessions) {
    if (expiresAt <= now) adminSessions.delete(token);
  }
};

// Build Checkout from canonical catalog data; never accept prices from the browser.
app.post('/create-checkout-session', requireSameOrigin,
  rateLimit('checkout', 30, 15 * 60 * 1000, 'Too many checkout attempts. Please try again later.'),
  express.json({ limit: '16kb' }), async (req, res) => {
  try {
    const { items } = req.body || {};
    if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
      return res.status(400).json({ error: 'A valid cart is required' });
    }

    const requestedQuantities = new Map();
    for (const item of items) {
      const id = Number(item?.id);
      const quantity = Number(item?.quantity ?? 1);

      if (!Number.isSafeInteger(id) || !Number.isSafeInteger(quantity) || quantity < 1 || quantity > 99) {
        return res.status(400).json({ error: 'Invalid product or quantity' });
      }

      const totalQuantity = (requestedQuantities.get(id) || 0) + quantity;
      if (totalQuantity > 99) {
        return res.status(400).json({ error: 'A product quantity cannot exceed 99' });
      }
      requestedQuantities.set(id, totalQuantity);
    }

    const products = await readProducts();
    const lineItems = [];
    let subtotal = 0;

    for (const [id, quantity] of requestedQuantities) {
      const product = products.find((candidate) => Number(candidate.id) === id);
      if (!product || product.inStock === false) {
        return res.status(400).json({ error: 'A product is unavailable' });
      }

      const price = Number(product.price);
      if (!Number.isFinite(price) || price <= 0 || !Number.isSafeInteger(price * 100)) {
        return res.status(400).json({ error: 'A product has an invalid price' });
      }

      subtotal += price * quantity;
      if (subtotal + (subtotal < 500 ? 15 : 0) > 999999.99) {
        return res.status(400).json({ error: 'The cart total is above the payment limit' });
      }
      lineItems.push({
        price_data: {
          currency: 'mad',
          product_data: { name: product.name },
          unit_amount: price * 100,
        },
        quantity,
      });
    }

    if (subtotal < 500) {
      lineItems.push({
        price_data: {
          currency: 'mad',
          product_data: { name: 'Shipping' },
          unit_amount: 1500,
        },
        quantity: 1,
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      shipping_address_collection: { allowed_countries: SHIPPING_ALLOWED_COUNTRIES },
      success_url: `${CLIENT_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${CLIENT_URL}/cart`,
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    res.status(500).json({ error: 'Could not start secure checkout' });
  }
});

app.get('/api/checkout-session/:sessionId', rejectCrossSiteRead,
  rateLimit('checkout-verification', 60, 15 * 60 * 1000, 'Too many checkout verification requests.'),
  async (req, res) => {
  const { sessionId } = req.params;
  if (!/^cs_(test|live)_[A-Za-z0-9]+$/.test(sessionId)) {
    return res.status(400).json({ paid: false });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    res.json({ paid: session.mode === 'payment' && session.payment_status === 'paid' });
  } catch {
    res.status(404).json({ paid: false });
  }
});

app.post('/api/login', requireSameOrigin,
  rateLimit('admin-login', 10, 15 * 60 * 1000, 'Too many login attempts. Please try again later.'),
  express.json({ limit: '10kb' }), async (req, res) => {
  const { username, password } = req.body || {};
  const expectedUsername = process.env.ADMIN_USERNAME;
  const expectedPassword = process.env.ADMIN_PASSWORD;

  if (!expectedUsername || !expectedPassword) {
    return res.status(503).json({ error: 'Admin credentials are not configured on the server' });
  }

  if (!safeEqual(username, expectedUsername) || !safeEqual(password, expectedPassword)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = randomBytes(32).toString('hex');
  const now = Date.now();
  removeExpiredAdminSessions(now);
  try {
    await createAdminSession(token, now + SESSION_TTL_MS);
  } catch {
    return res.status(503).json({ error: 'Admin authentication is temporarily unavailable' });
  }
  setSessionCookie(res, token);
  res.json({ success: true, expiresIn: SESSION_TTL_MS });
});

app.get('/api/verify-token', rejectCrossSiteRead,
  rateLimit('admin-session-verification', 120, 60 * 1000, 'Too many session verification requests.'),
  async (req, res) => {
  const token = getSessionCookie(req);
  if (!/^[a-f0-9]{64}$/.test(token)) {
    clearSessionCookie(res);
    return res.status(401).json({ valid: false, error: 'Invalid or expired token' });
  }

  let expiresAt;
  try {
    expiresAt = await getAdminSessionExpiry(token);
  } catch {
    return res.status(503).json({ valid: false, error: 'Session verification is temporarily unavailable' });
  }

  if (!token || !expiresAt || expiresAt <= Date.now()) {
    try {
      await deleteAdminSession(token);
    } catch {
      // An expired session remains unauthorized even if its stale key cannot be removed.
    }
    clearSessionCookie(res);
    return res.status(401).json({ valid: false, error: 'Invalid or expired token' });
  }

  res.json({ valid: true });
});

app.post('/api/logout', requireSameOrigin, requireAdmin, async (req, res) => {
  try {
    await deleteAdminSession(getSessionCookie(req));
  } catch {
    return res.status(503).json({ error: 'Admin authentication is temporarily unavailable' });
  }
  clearSessionCookie(res);
  res.json({ success: true });
});

app.get('/api/products', rateLimit('product-catalog', 300, 60 * 1000, 'Too many product catalog requests.'), async (req, res) => {
  try {
    res.json(await readProducts());
  } catch {
    res.status(500).json({ error: 'Failed to load products' });
  }
});

app.post('/api/products', requireSameOrigin, requireAdmin, express.json({ limit: '4mb' }), async (req, res) => {
  try {
    const validationError = validateProductInput(req.body);
    if (validationError) return res.status(400).json({ error: validationError });
    const products = await readProducts();
    const newProduct = { ...req.body, id: Date.now() };
    products.push(newProduct);
    await writeProducts(products);
    res.status(201).json(newProduct);
  } catch (error) {
    console.error('Error creating product:', error);
    res.status(500).json({ error: 'Failed to save product' });
  }
});

app.put('/api/products/:id', requireSameOrigin, requireAdmin, express.json({ limit: '4mb' }), async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: 'Invalid product ID' });
    const validationError = validateProductInput(req.body);
    if (validationError) return res.status(400).json({ error: validationError });
    const products = await readProducts();
    const index = products.findIndex((product) => Number(product.id) === id);

    if (index === -1) return res.status(404).json({ error: 'Product not found' });

    products[index] = { ...products[index], ...req.body, id };
    await writeProducts(products);
    res.json(products[index]);
  } catch (error) {
    console.error('Error updating product:', error);
    res.status(500).json({ error: 'Failed to update product' });
  }
});

app.delete('/api/products/:id', requireSameOrigin, requireAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isSafeInteger(id) || id <= 0) return res.status(400).json({ error: 'Invalid product ID' });
    const products = await readProducts();
    const remainingProducts = products.filter((product) => Number(product.id) !== id);
    if (remainingProducts.length === products.length) {
      return res.status(404).json({ error: 'Product not found' });
    }
    await writeProducts(remainingProducts);
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting product:', error);
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

const PORT = 4242;
const HOST = process.env.HOST || '127.0.0.1';
if (!IS_VERCEL) {
  app.listen(PORT, HOST, () => {
    console.log(`Server running on ${HOST}:${PORT}`);
    if (!process.env.STRIPE_SECRET_KEY) {
      console.error('ERROR: STRIPE_SECRET_KEY is missing in .env file!');
    }
    if (!process.env.ADMIN_USERNAME || !process.env.ADMIN_PASSWORD) {
      console.error('ERROR: ADMIN_USERNAME and ADMIN_PASSWORD must be set in .env for admin login.');
    }
  });
}

export default app;
