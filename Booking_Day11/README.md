# CarePoint Hospital — Appointment Booking (Day 11)

A responsive hospital appointment-request demo upgraded with Vite environment configuration, absolute imports, production build optimization, asset processing, security checks, automated tests, and CI.

> **Demo only:** The form validates data in the browser. It does not contact a hospital, store patient records, or create a real appointment. Do not enter sensitive medical or health information.

## Requirements and one-command run

- Node.js 20 or newer
- npm

```bash
npm install && npm start
```

Open the URL printed by Vite (normally `http://localhost:5173`). `npm start` launches the development server after dependencies are installed.

## Commands

```bash
npm test             # input validation and edge-case tests
npm run security:check # scan source for common accidental secret patterns
npm run audit          # check installed dependencies for known vulnerabilities
npm run build        # optimized production bundle in dist/
npm run preview      # serve the production bundle locally
npm run check        # security scan + dependency audit + tests + production build
npm run measure      # local file metadata timing
```

## Environment configuration

Vite loads `.env.development` in development and `.env.production` for production builds. Copy `.env.example` when creating a new environment. Values prefixed with `VITE_` are embedded in browser code and are public. **Never place passwords, private API keys, database credentials, signing keys, or tokens in any `VITE_` variable or client-side file.** Put private values in a server-side environment or secret manager.

Supported public settings: hospital display name, maximum name/message lengths, phone digit bounds, and optional deployment base path. Numeric settings are range-checked and fall back to safe defaults.

## Vite configuration and build

- `@/` resolves to `src/`; `@config/` resolves to `src/config/`; `@styles/` resolves to `src/styles/`.
- `vite.config.js` sets the target, output directory, minification, CSS minification, source-map policy, asset inline threshold, chunk handling, and dev/preview ports.
- `public/assets/favicon.svg` is copied unchanged; imported CSS and JS are bundled and optimized by Vite/Rollup. Small assets may be inlined; larger assets are emitted as hashed build assets.
- Production output is written to `dist/`. Deploy the contents of that folder to a static host.

## Security review

- No credentials are required by this static demo; no secrets are committed.
- `.env*` local files and build output are ignored by Git; `.env.example` contains placeholders/public settings only.
- Form data is validated against length limits and allow-lists. User-provided error messages are inserted with `textContent`, not `innerHTML`.
- No dynamic HTML injection, third-party runtime scripts, external font dependencies, or permissive browser permissions are used.
- `public/_headers` provides baseline security headers for hosts that support the `_headers` convention. Configure equivalent headers in your chosen host if it does not read this file.
- Client-side validation is not a security boundary. A real booking system must repeat validation on a trusted backend, use HTTPS, CSRF protection where applicable, rate limiting, authentication/authorization, secure storage, audit logging, and a privacy-compliant retention policy.
- The source scan is a lightweight guardrail, not a complete secret scanner or penetration test.

## Tests and edge cases

The Node test suite covers valid requests, missing fields, Unicode names, markup rejection, length limits, malformed email, phone digit bounds, invalid department/time, missing/past dates, and malformed dates. CI runs the security scan, dependency audit, tests, production build, and timing script on every push and pull request.

## Design notes

- Calm teal and mint palette supports a healthcare-oriented visual identity.
- Responsive CSS Grid/Flexbox layouts adapt the hero, service cards, doctor cards, and booking form to narrow screens.
- Semantic landmarks, skip link, visible focus, form labels, inline validation, live status announcements, and reduced-motion support improve accessibility.
- The interface clearly labels the booking flow as a demonstration so users are not led to believe a real appointment was submitted.

## Timings

`npm run measure` reports local file metadata inspection time and byte count. It is not a page-load metric, Lighthouse score, or network benchmark; results vary by machine and filesystem.

## Required project files

```text
.
├── .github/workflows/ci.yml
├── public/
│   ├── _headers
│   └── assets/favicon.svg
├── scripts/measure.cjs
├── scripts/security-check.cjs
├── src/
│   ├── config/app-config.js
│   ├── styles/main.css
│   ├── main.js
│   └── validation.js
├── tests/validation.test.cjs
├── .env.example
├── .env.development
├── .env.production
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```


## Important: run through Vite

Do not open `index.html` directly with `file://` or a basic static preview. This project uses Vite modules and environment configuration. From the project root run `npm install` once, then `npm start`, and open `http://localhost:5173`. The stylesheet is linked as a Vite entry in `index.html`, so it is processed in both development and production builds.

## Mobile-first responsive layout (Day 11)

- The responsive layer lives in `src/styles/responsive.css` and is loaded after the base stylesheet.
- Base rules target narrow touch screens first; `min-width: 40.7rem` and `min-width: 56.3rem` progressively enhance tablet and desktop layouts.
- Navigation, buttons, links, and form controls meet a 44px minimum touch target where practical.
- Hover effects are limited to devices that report both hover support and a fine pointer. Touch devices retain visible actions without hover.
- Reduced-motion preferences are respected.

### Responsive design notes

| Viewport | Layout behavior |
| --- | --- |
| 320–650px | Single-column content, collapsible navigation, full-width form fields |
| 651–900px | Two-column hero and service cards, compact doctor list |
| 901px and above | Full desktop navigation, four service cards, three doctor cards |

Test at 320px, 375px, 768px, 1024px, and 1440px widths. Also test keyboard navigation, touch navigation, form validation, and reduced-motion settings.
