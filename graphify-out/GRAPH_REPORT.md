# Graph Report - AuraBijo  (2026-12-15)

## Corpus Check
- 82 files · ~32,532 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .example 1)

## Summary
- 311 nodes · 665 edges · 20 communities (13 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 11 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- React App and Cart State
- Shared UI and Dependencies
- API Security and Catalog Data
- Admin Product Management
- Generated Smoke Tests
- Catalog API and Checkout
- Home Page Experience
- Dependency Automation
- Brand and Product Vision
- Manual Smoke Tests
- Vercel Deployment
- Product Requirements
- Error Handling
- Checkout Screenshots
- Legacy Product Content
- CSP and Fonts
- Project Configuration
- ToastContainer.jsx

## God Nodes (most connected - your core abstractions)
1. `react` - 49 edges
2. `useIntersectionObserver()` - 33 edges
3. `App()` - 31 edges
4. `react-router-dom` - 23 edges
5. `useToast()` - 23 edges
6. `useCart()` - 17 edges
7. `ProductForm()` - 15 edges
8. `Home()` - 9 edges
9. `createCheckoutSession()` - 9 edges
10. `Header()` - 8 edges

## Surprising Connections (you probably didn't know these)
- `TestSprite Setup Guidance` --semantically_similar_to--> `TestSprite Smoke Testing`  [INFERRED] [semantically similar]
  README.md → PRODUCT_SPECIFICATION_RESUME.md
- `Mobile First Accessible Shopping` --semantically_similar_to--> `WCAG 2.1 AA Accessibility Goal`  [INFERRED] [semantically similar]
  README.md → PRODUCT.md
- `App()` --calls--> `LoadingScreen()`  [EXTRACTED]
  src/App.jsx → src/components/LoadingScreen.jsx
- `App()` --calls--> `AdminLogin()`  [EXTRACTED]
  src/App.jsx → src/pages/AdminLogin.jsx
- `App()` --calls--> `Home()`  [EXTRACTED]
  src/App.jsx → src/pages/Home.jsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Aura Shopping Stack** — agents_react_vite_spa, agents_express_api, agents_api_catalog_source_of_truth, resume_ecommerce_catalog_cart_checkout [EXTRACTED 1.00]

## Communities (20 total, 7 thin omitted)

### Community 0 - "React App and Cart State"
Cohesion: 0.12
Nodes (37): react, react-router-dom, App(), LegacyProductRedirect(), Footer(), Header(), Layout(), ProtectedRoute() (+29 more)

### Community 1 - "Shared UI and Dependencies"
Cohesion: 0.06
Nodes (44): dependencies, express@^5.1.0, react@^18.2.0, react-dom@^18.2.0, react-router-dom@^7.9.5, stripe@^20.0.0, devDependencies, autoprefixer@^10.4.16 (+36 more)

### Community 2 - "API Security and Catalog Data"
Cohesion: 0.06
Nodes (32): dotenv@^17.2.3, dotenv, childEnv, cli, __dirname, envPath, projectRoot, adminSessions (+24 more)

### Community 3 - "Admin Product Management"
Cohesion: 0.12
Nodes (22): framer-motion@^12.23.24, framer-motion, AdminField(), AdminShell(), AdminSwitch(), ImageDropzone(), formatLabel(), formatPrice() (+14 more)

### Community 4 - "Generated Smoke Tests"
Cohesion: 0.13
Nodes (12): run_test(), run_test(), run_test(), run_test(), run_test(), run_test(), run_test(), run_test() (+4 more)

### Community 5 - "Catalog API and Checkout"
Cohesion: 0.18
Nodes (11): Admin HttpOnly Cookie Authentication, Server Catalog Checkout Pricing, Express API, MAD Shipping Policy, Local Product Persistence, React and Vite SPA, Redis Product Catalog, Same Origin Product Mutations (+3 more)

### Community 6 - "Home Page Experience"
Cohesion: 0.29
Nodes (7): BestSellers(), BrandStory(), FeaturedCollections(), Hero(), SectionDivider(), Testimonials(), Home()

### Community 7 - "Dependency Automation"
Cohesion: 0.22
Nodes (8): interval, updates, directory, labels, open-pull-requests-limit, package-ecosystem, schedule, version

### Community 8 - "Brand and Product Vision"
Cohesion: 0.22
Nodes (8): Aura Jewelry Brand, Craft and Lasting Value, Elegant Warm Trustworthy Brand Personality, Fine Jewelry Shoppers, WCAG 2.1 AA Accessibility Goal, Luxury Jewelry Aesthetic, Mobile First Accessible Shopping, Moroccan Jewelry Store Experience

### Community 10 - "Vercel Deployment"
Cohesion: 0.25
Nodes (7): includeFiles, framework, functions, api/index.js, headers, rewrites, $schema

### Community 11 - "Product Requirements"
Cohesion: 0.33
Nodes (6): TestSprite Setup Guidance, Admin Product Management, Catalog Cart and Checkout, Product Filtering, React Context State, TestSprite Smoke Testing

### Community 13 - "Checkout Screenshots"
Cohesion: 0.50
Nodes (4): Checkout request origin rejected, Jewelry product catalog grid, Shopping cart drawer, AuraBijo checkout error screenshot

### Community 14 - "Legacy Product Content"
Cohesion: 0.50
Nodes (3): collections, products, testimonials

## Knowledge Gaps
- **20 isolated node(s):** `Admin Product Management`, `Product Filtering`, `React Context State`, `TestSprite Setup Guidance`, `Checkout request origin rejected` (+15 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 90 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `react` connect `React App and Cart State` to `Shared UI and Dependencies`, `Admin Product Management`, `Home Page Experience`, `Error Handling`, `ToastContainer.jsx`?**
  _High betweenness centrality (0.213) - this node is a cross-community bridge._
- **What connects `Admin Product Management`, `Product Filtering`, `React Context State` to the rest of the system?**
  _20 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `React App and Cart State` be split into smaller, more focused modules?**
  _Cohesion score 0.12354312354312354 - nodes in this community are weakly interconnected._
- **Why does `dotenv` connect `API Security and Catalog Data` to `Manual Smoke Tests`, `Shared UI and Dependencies`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Should `Shared UI and Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.056429232192414434 - nodes in this community are weakly interconnected._
- **Why does `react-router-dom` connect `React App and Cart State` to `Shared UI and Dependencies`, `Admin Product Management`, `Home Page Experience`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Should `API Security and Catalog Data` be split into smaller, more focused modules?**
  _Cohesion score 0.05990338164251208 - nodes in this community are weakly interconnected._

`graphify-out/` was written into the working tree and appears untracked in `git status`; commit only the outputs this project should share.
