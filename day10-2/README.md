# CarePoint — Hospital Appointment Booking (Day 10)

A polished, responsive appointment-management dashboard built with HTML, CSS and vanilla JavaScript, served by a zero-dependency Node.js server. This Day 10 release adds animated loading states, custom toast panels, modular micro-interactions, validation, edge-case handling, automated tests and one-command startup.

## Run it

**Requirement:** Node.js 18 or newer.

```bash
npm start
```

Open **http://localhost:4173**. No `npm install` is required because the project uses only Node.js built-ins.

For automatic restart while developing:

```bash
npm run dev
```

## Features

- Appointment dashboard with live search and status/department filters.
- Add appointments with field-level validation and accessible modal dialog.
- Cycle appointment status from the row action menu.
- Export the currently filtered appointments to CSV.
- Local browser persistence with a reset-to-demo action.
- Animated loading overlay, skeleton-ready shimmer utility, success/error toast panels, modal entrance, button feedback and responsive navigation.
- Reduced-motion support and keyboard dismissal (`Escape`) for the dialog.
- External runtime configuration in `config.json`.
- Security headers, static path traversal protection and no runtime dependencies.

## Project structure

```text
Hospital_Appointment_Booking_Day10/
├── .github/workflows/ci.yml
├── src/
│   ├── index.html
│   ├── css/styles.css
│   └── js/
│       ├── app.js
│       ├── data.js
│       ├── ui.js
│       └── validation.js
├── tests/
│   ├── ui.test.js
│   └── validation.test.js
├── scripts/benchmark.js
├── config.json
├── server.js
├── package.json
├── Dockerfile
└── README.md
```

## Configuration

Edit `config.json` to change the app name, port, host, toast duration, minimum loading duration, maximum appointment count and demo reset availability. Environment variables `PORT` and `HOST` override the configured port and host.

## Quality checks

```bash
npm test          # unit and edge-case tests
npm run check     # syntax checks + tests
npm run benchmark # small local filter benchmark
```

GitHub Actions runs `npm run check` on every push and pull request to `main` or `master`.

## Docker

```bash
docker build -t carepoint-day10 .
docker run --rm -p 4173:4173 carepoint-day10
```

Then open http://localhost:4173.

## Design notes

- **Visual direction:** calm clinical blue, soft neutrals, restrained green success states and warm pending indicators.
- **Micro-interactions:** short hover/focus transitions, modal entrance, toast slide-in/out with a timed progress rail, and a minimum-duration loading veil to avoid flicker.
- **Accessibility:** semantic landmarks, labels, dialog semantics, live toast region, keyboard close, visible focus treatment and `prefers-reduced-motion`.
- **Responsive behaviour:** desktop sidebar, collapsible mobile navigation, fluid stat cards and stacked right-hand panels on narrow screens.
- **Error handling:** invalid form data is surfaced beside fields; storage failures and action errors produce error toasts; invalid stored JSON falls back to sample data.

## Important scope note

This is a front-end demonstration project. Appointment records are stored in the browser's `localStorage`; they are not shared between devices and there is no authentication, server-side database, real patient-data protection, email/SMS delivery or real clinical scheduling integration. **Do not enter real patient or medical information.** A production healthcare deployment requires a secured backend, access controls, audit logging, encrypted storage and transport, backups, privacy/compliance review and real appointment conflict checking.

## Troubleshooting

- If port 4173 is occupied, set another port: `PORT=5000 npm start`.
- If the page looks stale, hard-refresh the browser.
- If sample data does not reset, enable `allowDemoReset` in `config.json`.
- If `npm` is unavailable, install Node.js 18+ and reopen the terminal.
