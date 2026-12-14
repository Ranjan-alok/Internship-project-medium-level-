# Day 9 — Hospital Appointment Booking Dashboard

A responsive hospital appointment dashboard built with **HTML, CSS and Vanilla JavaScript only**. It filters synthetic appointment records in real time without a UI framework or filtering library.

## Features
- Instant search across patient name, doctor and appointment ID.
- Combine department, status and date filters.
- Live KPI cards and result count update with the current filtered view.
- Reset filters, keyboard-friendly controls, accessible labels and empty state.
- Responsive layout for desktop, tablet and mobile.
- Input/record validation and safe HTML escaping for displayed text.
- Runtime settings isolated in `src/config.js`; sample data in `src/data.js`.
- Node's built-in test runner; CI runs tests on every push and pull request.

## Run locally
Requires Node.js 18+ for tests. The dashboard itself is static and can be opened via a local static server.

```bash
npm test
npm run benchmark
# Optional local server:
npm run serve
```

Open the local server URL printed by the serve command.

## Performance measurement
Measured using Node.js `performance.now()` against a synthetic dataset of **10,000 appointments**, with **100 repeated filter operations**. The benchmark measures filtering only (not browser rendering), on the machine where `npm run benchmark` is run.

| Metric | Result |
|---|---:|
| Dataset size | 10,000 records |
| Filter operations | 100 |
| Average filtering time | 2.283 ms |
| 95th percentile | 4.402 ms |

Run `npm run benchmark` to reproduce the numbers on your machine. Results vary by CPU and Node.js version; no fixed latency is promised.

## Design notes
- Neutral clinical palette, compact KPI cards and a clear data table.
- Mobile-first breakpoints at 850px and 560px.
- Native input/select controls avoid dependency weight and improve accessibility.
- `filterAppointments()` is a pure function, making filter behavior easy to test.

## Validation and edge cases
- Invalid records and unknown statuses are excluded.
- Empty datasets and no-match filters return an empty result.
- Search trims whitespace and ignores case.
- Combined filters are ANDed together.
- Displayed user-controlled text is escaped before HTML insertion.

## Project structure
```text
.
├── index.html
├── src/
│   ├── app.js
│   ├── config.js
│   ├── data.js
│   └── styles.css
├── tests/
│   ├── dashboard.test.js
│   └── benchmark.js
├── .github/workflows/ci.yml
└── README.md
```

## Scope and privacy
All records are fictional sample data. This is a front-end learning project, not a production medical records system. A production deployment would require authenticated access, server-side authorization, secure API integration, audit logging and privacy/security review.
