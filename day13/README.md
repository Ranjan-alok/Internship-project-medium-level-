# Northstar — E-commerce Product Catalogue

A responsive, front-end product catalogue built with Vite, semantic HTML, modern CSS Grid/Flexbox, and vanilla JavaScript. The demo dataset contains **5,000 products**.

## Features

- Responsive landing page and catalogue (desktop, tablet, mobile).
- Semantic landmarks, accessible labels, live result count, keyboard-friendly native controls.
- Search by product name/category/description; category filter; sort by featured, price, or name.
- Progressive rendering: only 24 cards are inserted initially; **Load more** reveals the next page.
- Safe text rendering through HTML escaping; input length capped at 80 characters.
- Configuration via environment variables rather than hard-coded deployment settings.
- Unit tests, CI on every push/PR, production build, and a benchmark script.

## Requirements

- Node.js 20+ and npm.

## Run locally on macOS

**Important:** Do not double-click `index.html`. This is a Vite app and must be served by its development server. Opening the HTML file directly (`file://`) prevents the JavaScript module from loading, which causes the unstyled page and the permanent “Loading products…” message shown when the app is opened incorrectly.

### Easiest method
1. Extract this ZIP.
2. Open the extracted folder.
3. Double-click `START.command` (approve it if macOS asks).
4. It installs dependencies the first time and starts the local server.

Keep the Terminal window open while using the site. Stop it with Control+C.

### Terminal method

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

For a single-command setup on a fresh clone:

```bash
npm install && npm run dev
```

## Production

```bash
npm run build
npm run preview
```

The production-ready static site is generated in `dist/`. Deploy `dist/` to any static host (Netlify, Vercel, GitHub Pages with appropriate base path, or an Nginx/static web server).

## Configuration

Copy `.env.example` to `.env` and adjust values:

| Variable | Default | Purpose |
|---|---:|---|
| `VITE_STORE_NAME` | Northstar | Store branding config |
| `VITE_CURRENCY` | INR | ISO 4217 currency code |
| `VITE_LOCALE` | en-IN | Number/currency locale |
| `VITE_PAGE_SIZE` | 24 | Cards shown per batch (1–100) |
| `VITE_DEMO_PRODUCT_COUNT` | 5000 | Demo data target (1–50000) |

Vite exposes `VITE_` variables to browser code. Never put secrets, API keys, private tokens, or database credentials in these variables.

## Tests and performance

```bash
npm test       # unit and edge-case tests
npm run check  # tests + production build
npm run perf   # local 5,000-record generation/filter/sort timing
```

The app logs actual card-render duration in the browser console. Record results from the target device/browser in your submission; timings vary by hardware, browser, and build mode. The benchmark script prints generation and filter/sort time on the machine where it is run. No fixed timing is claimed here.

## 5,000-record design

The complete in-memory dataset is 5,000 records, but the DOM is not populated with all 5,000 cards at once. The UI renders a page-sized slice (24 by default), and subsequent batches are added with Load more. This reduces initial DOM work and keeps the layout responsive. Filtering and sorting operate on the in-memory array; for substantially larger catalogues, use server-side pagination, indexed search, and an API rather than loading all records into the browser.

## Design notes

- CSS Grid creates the responsive product-card matrix; Flexbox handles navigation, toolbars, and product metadata.
- Typography pairs DM Sans for interface text with Playfair Display for editorial headings.
- Product artwork is CSS-generated to avoid external image dependencies in the demo.
- Breakpoints at 950px and 650px adapt the grid and navigation.
- `prefers-reduced-motion` is respected.

## Security and error handling

- Product text is escaped before being inserted into HTML.
- Search input is limited to 80 characters.
- Price formatting rejects negative, non-finite values.
- No secrets or credentials are stored in source.
- This is a front-end demo. Before production commerce use, add a trusted backend, server-side validation, authentication/authorization, payment-provider integration, rate limiting, CSP/security headers, and inventory/order consistency controls. Do not trust client-side prices or cart state.

## Trade-offs report

| Decision | Benefit | Trade-off |
|---|---|---|
| Vanilla JS + Vite | Small, easy to understand, fast startup | No framework component model |
| In-memory 5,000 products | Reproducible demo and easy benchmark | Uses browser memory; not suitable for very large live catalogues |
| Batch rendering | Less initial DOM work | Load more interaction instead of infinite scroll |
| CSS-generated product visuals | No image downloads or licensing concerns | Less realistic than product photography |
| Client-side filtering | Instant for this dataset size | Production-scale search belongs on the server |

## Suggested Git workflow

```bash
git init
git add .
git commit -m "Build responsive 5k product catalogue"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

GitHub Actions runs tests and the production build on every push and pull request.
