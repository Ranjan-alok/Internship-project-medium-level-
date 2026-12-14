# CarePoint Hospital – Appointment Booking (Day 9)

Responsive hospital appointment landing page demonstrating semantic layout, CSS Flexbox/Grid, typography, input checks, tests, and CI.

> **Demo only:** The form validates in the browser. It does not create or send a real appointment. Do not enter sensitive medical details.

## Features
- Responsive landing page: hero, services, doctor profiles, appointment form, call-to-action, footer.
- CSS Grid for page sections/cards/forms and Flexbox for navigation and aligned content.
- Responsive mobile menu with `aria-expanded`, semantic landmarks, skip link, explicit form labels, visible focus, live status, and reduced-motion support.
- Validation for required fields, name format/length, email, phone digit count, allowed department/time, date not in the past, and note length.
- Inline errors, `aria-invalid`, focus to first invalid field, and success/error status.
- Settings centralized in `config.js`; `.env.example` documents optional deployment configuration.
- Node test suite and GitHub Actions on every push and pull request.

## Stack
HTML5, CSS3, vanilla JavaScript, Node.js test runner, Vite, GitHub Actions.

## Setup
Requires Node.js 20+ and npm.
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Checks
```bash
npm test
npm run build
npm run measure
```

## Measurement
The benchmark reads `index.html`, `styles.css`, `app.js`, and `config.js` from local disk using Node `perf_hooks`. **Measured result from project packaging run:**

Read 4 core files (18197 bytes) in 0.123 ms.
Local file-read benchmark only; not browser load time or Lighthouse score.

This is a local file-read time and byte count, not page-load time, browser performance, or Lighthouse score. Results vary with disk, OS, and cache. Re-run `npm run measure` on your machine.

## Design notes
- Deep teal conveys trust; pale mint surfaces and restrained coral focus accents create a calm healthcare look.
- Manrope headings and DM Sans body copy use system fallbacks.
- Desktop uses multi-column Grid; tablet/mobile collapse cards and form into fewer columns; mobile navigation becomes a toggle menu.
- Accessibility includes semantic landmarks, skip link, visible focus, labeled fields, validation announcements, and reduced-motion support.

## Validation and edge cases
Blank/whitespace name, unsupported name characters, long name, malformed/long email, phone too short/long, invalid department/time, missing/past date, and oversized note.

## Error handling
Invalid submissions are blocked, errors are shown beside fields, invalid controls are identified to assistive technology, and focus moves to the first invalid field. Successful local validation explicitly says no appointment was booked.

## CI workflow
`.github/workflows/ci.yml` installs dependencies, runs tests, builds the production site, and records the measurement on every push and pull request.

## Structure
```text
Hospital_Appointment_Booking_Day9/
├── .github/workflows/ci.yml
├── tests/validation.test.cjs
├── scripts/measure.cjs
├── index.html
├── styles.css
├── app.js
├── config.js
├── package.json
├── .env.example
├── .gitignore
└── README.md
```
