import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import dotenv from 'dotenv';

const fileEnv = existsSync('.env') ? dotenv.parse(readFileSync('.env')) : {};
const getTestSetting = (name, fallback) => process.env[name] || fileEnv[name] || fallback;

const assertLocalUrl = (value, label) => {
  const url = new URL(value);
  const localHosts = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);
  if (url.protocol !== 'http:' || !localHosts.has(url.hostname) || url.username || url.password) {
    throw new Error(`${label} must use plain HTTP on localhost or a loopback IP`);
  }
  return url;
};

const API_URL = assertLocalUrl(getTestSetting('TEST_API_URL', 'http://127.0.0.1:4242'), 'TEST_API_URL').origin;
const APP_URL = assertLocalUrl(getTestSetting('TEST_FRONTEND_URL', 'http://127.0.0.1:3001'), 'TEST_FRONTEND_URL').origin;
const APP_ORIGIN = APP_URL;
const testUsername = getTestSetting('TEST_ADMIN_USERNAME');
const testPassword = getTestSetting('TEST_ADMIN_PASSWORD');
if (!testUsername || !testPassword) {
  throw new Error('Set TEST_ADMIN_USERNAME and TEST_ADMIN_PASSWORD to throwaway local test credentials.');
}
let passed = 0;
let failed = 0;
let sessionCookie = '';

const run = async (name, check) => {
  try {
    await check();
    passed += 1;
    console.log(`PASS ${name}`);
  } catch (error) {
    failed += 1;
    console.error(`FAIL ${name}: ${error.message}`);
  }
};

await run('frontend is reachable', async () => {
  const response = await fetch(APP_URL);
  assert.equal(response.status, 200);
});

await run('catalog API returns a product list', async () => {
  const response = await fetch(`${API_URL}/api/products`);
  assert.equal(response.status, 200);
  assert.ok(Array.isArray(await response.json()));
});

await run('unknown cart product is rejected before Stripe', async () => {
  const response = await fetch(`${API_URL}/create-checkout-session`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: APP_ORIGIN },
    body: JSON.stringify({ items: [{ id: 9999999999999, price: 0.01, quantity: 1 }] }),
  });
  assert.equal(response.status, 400);
});

await run('duplicate cart entries cannot exceed the per-product quantity limit', async () => {
  const response = await fetch(`${API_URL}/create-checkout-session`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: APP_ORIGIN },
    body: JSON.stringify({ items: [
      { id: 1, quantity: 99 },
      { id: 1, quantity: 1 },
    ] }),
  });
  assert.equal(response.status, 400);
});

await run('product deletion requires an admin session', async () => {
  const response = await fetch(`${API_URL}/api/products/9999999999999`, {
    method: 'DELETE',
    headers: { Origin: APP_ORIGIN },
  });
  assert.equal(response.status, 401);
});

await run('admin login issues an HttpOnly session cookie, not a browser token', async () => {
  const response = await fetch(`${API_URL}/api/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Origin: APP_ORIGIN },
    body: JSON.stringify({ username: testUsername, password: testPassword }),
  });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.success, true);
  assert.equal('token' in body, false);
  const setCookie = response.headers.get('set-cookie') || '';
  assert.match(setCookie, /HttpOnly/i);
  assert.match(setCookie, /SameSite=Strict/i);
  sessionCookie = setCookie.split(';', 1)[0];
  assert.ok(sessionCookie.includes('='));
});

await run('session verifies and logout revokes it', async () => {
  assert.ok(sessionCookie, 'Login test must succeed first');
  const headers = { Cookie: sessionCookie, Origin: APP_ORIGIN };
  const verify = await fetch(`${API_URL}/api/verify-token`, { headers });
  assert.equal(verify.status, 200);
  assert.equal((await verify.json()).valid, true);

  const logout = await fetch(`${API_URL}/api/logout`, { method: 'POST', headers });
  assert.equal(logout.status, 200);

  const verifyAfterLogout = await fetch(`${API_URL}/api/verify-token`, { headers });
  assert.equal(verifyAfterLogout.status, 401);
});

console.log(`\nSmoke checks: ${passed} passed, ${failed} failed`);
if (failed > 0) process.exitCode = 1;
