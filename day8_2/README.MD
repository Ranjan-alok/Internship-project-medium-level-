# Library Management System — Day 8: Web Accessibility (a11y) Audit

An accessible, responsive collection browser continued from the Day 7 project. This version adds semantic landmarks, accessible form labels, ARIA tab semantics, full keyboard tab navigation, high-contrast focus indicators, reduced-motion support, automated tests, and Lighthouse CI on every push and pull request.

> **Project data note:** The supplied Day 7 ZIP did not include the `api.js` and `validation.js` modules imported by its app. They are included here. The demo currently uses the Rick and Morty public API as the original project did; it is a collection-browser demonstration, not yet a real book database or issue/return system.

## Requirements

- Node.js 20 or newer
- npm
- Internet access for installing dependencies and loading the public demo API

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local URL printed by Vite (the default route serves `index.html`). The original project entry page `day6_2.html` is also included.

## Commands

```bash
npm test       # Node.js unit tests
npm run build  # production build in dist/
npm run preview
npm run lighthouse # Lighthouse CI (requires built output)
```

CI installs the pinned major-version dependency ranges with `npm install`. A lockfile is not included because the package registry was unreachable in the build environment; generate one locally with `npm install` and commit it for fully reproducible installs.

## Day 8 accessibility implementation

- **Accessible names:** visible or visually-hidden labels for controls; descriptive alternative text for result images; ARIA labels for the tab group and results region.
- **Keyboard tabs:** Left/Right Arrow, Home, and End keys move focus and selection; roving `tabindex`, `aria-selected`, and panel visibility stay synchronized. Tab and Shift+Tab use the normal browser order.
- **Focus visibility:** strong 3px focus outline with offset; skip-to-main-content link.
- **Contrast:** dark navy text and controls on white/light surfaces; muted text uses a darker gray. Do not remove focus outlines.
- **Announcements:** result counts and errors are announced through live regions; error toasts use `role="alert"`.
- **Motion:** respects `prefers-reduced-motion`.
- **Responsive layout:** mobile-first wrapping, touch-sized controls (minimum 44px), and responsive card grid.

## Lighthouse checks

`lighthouserc.json` runs Lighthouse CI against the production preview. Accessibility has a minimum score of 0.90; best-practices and performance are warnings. The GitHub Actions workflow runs unit tests and a production build on every push and pull request, then runs Lighthouse CI if those pass. Lighthouse is an automated audit, not proof of full WCAG conformance; manually test keyboard-only navigation and at least one screen reader before release.

## Input validation

- Search input must be a string.
- Maximum search length is read from `VITE_MAX_SEARCH_LENGTH` (default 100).
- Whitespace-only search is rejected with a helpful message.
- Empty search is valid and loads the full collection.
- Toast messages must be non-empty strings of at most 300 characters.

## Error handling and edge cases

- Network and non-success API responses are handled without crashing the page.
- API 404/no-result searches produce an empty state.
- Requests time out based on `VITE_REQUEST_TIMEOUT_MS`.
- Stale responses are ignored when a newer search has started.
- Missing DOM containers are guarded where practical.
- Unknown toast variants fall back to the informational style.

## Configuration

Copy `.env.example` to `.env`. Runtime settings are read from environment variables rather than hard-coded in UI logic. Never commit secrets; Vite exposes variables prefixed with `VITE_` to browser code, so only public configuration belongs there.

## Design notes

- Semantic HTML and native buttons/forms are preferred over clickable generic elements.
- ARIA is used to communicate relationships and state, not as a replacement for semantic HTML.
- Tabs implement the manual ARIA tab pattern with arrow-key navigation and roving focus.
- CSS variables centralize the accessible color palette.
- Reduced motion and visible focus states are treated as core requirements.

## Test coverage

Tests cover empty/valid/whitespace/non-string/over-limit search values, configured length boundaries, keyboard tab navigation and wrapping, ignored keys, invalid tab counts, and toast validation failures.

## Lighthouse / WCAG manual checklist

- [ ] Complete every task using only Tab, Shift+Tab, Enter, Space, arrows, Home, and End.
- [ ] Confirm focus is always visible and never trapped.
- [ ] Confirm tab selection and panel visibility match when using arrow keys.
- [ ] Test with VoiceOver (macOS/iOS) or NVDA (Windows).
- [ ] Check text at 200% zoom and reflow at narrow viewport widths.
- [ ] Verify meaningful images have useful alternative text; decorative images use empty alt text.
- [ ] Review Lighthouse findings and fix regressions rather than relying on score alone.

## Folder structure

```text
library-management-system-day8/
├── .github/workflows/ci.yml
├── .env.example
├── .gitignore
├── README.MD
├── api.js
├── app.js
├── config.js
├── day6_2.html
├── index.html
├── loading.js
├── lighthouserc.json
├── package.json
├── style.css
├── tabs.js
├── test.js
├── toast.js
├── validation.js
└── vite.config.js
```
