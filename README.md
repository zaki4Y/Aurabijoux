# Aura - Modern Jewelry E-commerce Experience

A sophisticated, luxury jewelry e-commerce website that combines timeless elegance with modern digital experiences. Built with React, Vite, and Tailwind CSS.

## ✨ Features

### Design & User Experience
- **Luxury Aesthetic**: Minimalist design with sophisticated color palette (charcoal, gold, off-white)
- **Elegant Typography**: Cormorant Garamond for headings, Inter for body text
- **Smooth Animations**: Graceful micro-interactions and page transitions
- **Mobile-First Design**: Fully responsive across all devices
- **Accessibility**: WCAG compliant with proper focus management and reduced motion support

### E-commerce Functionality
- **Product Catalog**: Curated collections of fine jewelry
- **Shopping Cart**: Slide-in cart with item management
- **Product Filtering**: Filter by category, metal, stone, and price
- **State Management**: React Context for cart state
- **Responsive Design**: Optimized for mobile, tablet, and desktop

### Core Components
- **Hero Section**: Full-screen background with elegant call-to-action
- **Featured Collections**: Curated jewelry collections with hover effects
- **Best Sellers**: Top-selling products with quick add-to-cart functionality
- **Brand Story**: Company values and craftsmanship narrative
- **Customer Testimonials**: Rotating testimonials with star ratings
- **Header Navigation**: Responsive navigation with cart icon
- **Footer**: Comprehensive links and newsletter signup

### Technical Stack
- **React 18**: Modern React with hooks and context
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework with custom design system
- **Custom Design System**: Colors, typography, spacing, and components
- **State Management**: React Context API for cart functionality

## 🎨 Design System

### Color Palette
- **Primary Gold**: `#B99B6B` - Main CTAs and highlights
- **Charcoal**: `#1F1F1F` - Primary text
- **Off-white**: `#F9F8F6` - Page background
- **Surface**: `#FFFFFF` - Cards and components
- **Semantic Colors**: Success (#5B8A72) and Error (#AC5252)

### Typography
- **Headings**: Cormorant Garamond (serif)
- **Body**: Inter (sans-serif)
- **Modular Scale**: Golden ratio for harmonious sizing

### Spacing
- **4px Grid System**: Consistent spacing tokens
- **Generous Whitespace**: Luxury feel with breathing room
- **Responsive Scaling**: Adapts to different screen sizes

## 🚀 Getting Started

### Prerequisites
- Node.js (version 20 or higher)
- npm or yarn

### Installation
1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Configure the backend using `.env.example` as a guide. For local development, set `STRIPE_SECRET_KEY`, `ADMIN_USERNAME`, and a long unique `ADMIN_PASSWORD` in `.env`, then start the API in a second terminal with `node server.js`. Local development uses `products.json` and in-memory sessions. For Vercel production, connect an Upstash Redis database through the Vercel Marketplace and set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` in the Vercel environment. Production uses Redis for the product catalog, admin sessions, and shared rate limits; the API refuses to start without it. Set `STRIPE_SECRET_KEY`, `ADMIN_USERNAME`, a unique `ADMIN_PASSWORD` of at least 16 bytes, and `CLIENT_URL` to the HTTPS site origin in Vercel. `SHIPPING_ALLOWED_COUNTRIES` accepts comma-separated ISO country codes (default: `MA`). Admin sessions use HttpOnly cookies and expire after eight hours. Vercel function requests are limited to 4.5 MB, so direct product image uploads are capped at 2.5 MB; larger images should be hosted over HTTPS and added by URL.

4. Build for production:
   ```bash
   npm run build
   ```

5. Preview production build:
   ```bash
   npm run preview
   ```

## 🧪 Testing with TestSprite

For local smoke checks, use throwaway admin credentials and set both `ADMIN_USERNAME`/`ADMIN_PASSWORD` for the local API process and `TEST_ADMIN_USERNAME`/`TEST_ADMIN_PASSWORD` for the test process. Start `node server.js` and `npm run dev` on loopback, then run `npm test`. The test runner refuses non-loopback URLs. The checks cover the catalog, an invalid/forged cart item (rejected before Stripe), admin-only deletion, cookie login, session verification, and logout. They do not create a Stripe session or modify a product. Do not run the smoke test against a deployed site or with production admin credentials.

The **first** test run must be done from **Cursor** (TestSprite MCP), not from the terminal:

1. **Cursor → Settings → Features → MCP** → Add TestSprite (see `.cursor/mcp-testsprite.example.json`). Set `API_KEY` from [TestSprite API keys](https://www.testsprite.com/dashboard/settings/apikey).
2. **Start the app:** `npm run dev` (frontend) and `node server.js` (backend on port 4242).
3. **In Cursor chat:** Ask **"Can you test this project with TestSprite?"** Complete the config in the browser; the MCP will generate and run tests.

After the first run, use `npm run testsprite:debug` to re-run from the terminal. The helper pins the TestSprite package version and passes only the TestSprite API key plus the platform environment it needs. Put a dedicated `API_KEY=` or `TESTSPRITE_API_KEY=` in `.env` for CLI runs; do not reuse Stripe or admin credentials.

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header.jsx      # Navigation and cart
│   ├── Hero.jsx        # Hero section
│   ├── FeaturedCollections.jsx
│   ├── BestSellers.jsx
│   ├── BrandStory.jsx
│   ├── Testimonials.jsx
│   └── Footer.jsx
├── context/
│   └── CartContext.jsx # Cart state management
├── data/
│   └── products.js     # Sample product data
├── App.jsx             # Main app component
├── main.jsx            # App entry point
└── index.css           # Global styles and Tailwind
```

## 🛍️ Product Features

### Sample Products Include:
- **Eternal Diamond Ring** ($3,500)
- **Pearl Drop Necklace** ($850)
- **Sapphire Stud Earrings** ($1,200)
- **Vintage Gold Bracelet** ($2,300)
- **Emerald Halo Ring** ($4,800)
- **Diamond Tennis Bracelet** ($3,200)

### Product Details:
- High-resolution product images
- Detailed specifications (metal, stone, dimensions)
- Customer ratings and reviews
- In-stock status indicators
- Quick add-to-cart functionality

## 📱 Responsive Design

- **Mobile**: Optimized for 320px and up
- **Tablet**: 768px and up
- **Desktop**: 1024px and up
- **Large Desktop**: 1440px maximum width

## 🎯 Performance Features

- **Image Optimization**: Responsive images with proper sizing
- **Lazy Loading**: Images load as needed
- **Smooth Animations**: 60fps animations using CSS transforms
- **Optimized Bundle**: Vite's fast build and optimization

## ♿ Accessibility

- **WCAG AA Compliance**: Meets accessibility standards
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Reduced Motion**: Respects `prefers-reduced-motion` setting
- **Focus Management**: Clear focus indicators

## 🌟 Future Enhancements

- **Product Detail Pages**: Individual product pages with image galleries
- **Search Functionality**: Advanced product search
- **User Accounts**: Registration and login system
- **Checkout Process**: Multi-step checkout flow
- **CMS Integration**: Content management for products
- **Payment Integration**: Stripe/PayPal integration
- **Analytics**: User behavior tracking
- **SEO Optimization**: Meta tags and structured data

## 📞 Support

For questions or support, please contact our customer service team.

---

*Crafted with attention to detail and a passion for exceptional jewelry experiences.*
# Aurabijoux
