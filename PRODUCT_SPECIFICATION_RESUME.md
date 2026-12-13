# Product Specification — Resume

**Project:** Aura (Aura Jewelry Store)  
**Type:** Luxury jewelry e-commerce website  
**Stack:** React 18, Vite, Tailwind CSS, Express (API on port 4242)

---

## Product Summary

Aura is a luxury jewelry e-commerce site with a minimalist, high-end look (charcoal, gold, off-white), Cormorant Garamond + Inter typography, and smooth animations. It offers a full shopping flow: catalog, cart, checkout, and an admin dashboard for product management.

---

## Core Features (from PRD / README)

| Area | Features |
|------|----------|
| **Catalog** | Product catalog with categories; filter by category, metal, stone, price |
| **Cart** | Add to cart; slide-in cart; item management |
| **Checkout** | Checkout process (multi-step flow) |
| **Admin** | Admin dashboard for product management (CRUD) |
| **UX** | Mobile-first, responsive; WCAG-compliant; reduced motion support |

---

## Technical Specs

- **Frontend:** `http://localhost:3000` (Vite dev server)
- **Backend API:** `http://localhost:4242` (Express `server.js`)
- **State:** React Context (cart, toasts)
- **Design system:** 4px grid; gold `#B99B6B`, charcoal `#1F1F1F`, off-white `#F9F8F6`; semantic success/error colors

---

## Pages (Implemented)

- **Core:** Home, Shop (all products), Product Detail, Category (Rings, Necklaces, Earrings, Bracelets)
- **Collections:** Collections list, Collection Detail
- **Info:** About, Contact, Shipping, Returns, Size Guide, Care, FAQ
- **E‑commerce:** Cart, Checkout; Admin Login, Admin Dashboard, Product Form

---

## Testing

- **TestSprite:** PRD in `testsprite_tests/standard_prd.json`; first run via Cursor/TestSprite MCP; re-runs via `npm run testsprite:debug` or `npx @testsprite/testsprite-mcp reRunTests` (API key in `.env`).

---

## Future / Roadmap (from README)

- User accounts (registration/login)
- Advanced search
- CMS for products
- Payment (Stripe/PayPal)
- Analytics, SEO (meta tags, structured data)

---

*One-page resume of the Product Specification. Full details in README.md and `testsprite_tests/standard_prd.json`.*
