# Day 8 — Accessibility Audit Notes

## Implemented checks

| Area | Implementation | Verification |
|---|---|---|
| Page structure | `header`, `main`, `section`, `footer`, heading hierarchy | Lighthouse + manual screen-reader review |
| Skip navigation | Visible-on-focus skip link to `#main-content` | Keyboard test + unit test |
| Form names | Explicit label for search field; help text connected with `aria-describedby` | Lighthouse + unit test |
| Tabs | `tablist`, `tab`, `tabpanel`, `aria-selected`, `aria-controls`, `aria-labelledby` | Arrow/Home/End keyboard test + unit test |
| Focus | High-visibility `:focus-visible` outline | Keyboard and visual test |
| Dynamic updates | Results `role="status"`; error toast `role="alert"` | Screen-reader test |
| Images | Generated result images have descriptive `alt` text | Manual content review |
| Motion | `prefers-reduced-motion` media query | OS setting test |
| Responsive controls | Flexible layout; buttons have at least 44px minimum height | Mobile viewport test |

## Contrast ratios

Ratios below are calculated from the CSS hex values using the WCAG relative-luminance formula. Normal text requires 4.5:1 and large text requires 3:1 under WCAG AA.

| Foreground | Background | Contrast | Result |
|---|---|---:|---|
| `#172b3f` | `#ffffff` | 14.45:1 | Pass |
| `#425466` | `#ffffff` | 7.80:1 | Pass |
| `#536577` | `#ffffff` | 6.01:1 | Pass |
| `#ffffff` | `#17324d` | 13.13:1 | Pass |
| `#ffffff` | `#075c3c` | 8.06:1 | Pass |
| `#ffffff` | `#9b1c1c` | 8.15:1 | Pass |
| `#ffffff` | `#174b78` | 9.07:1 | Pass |

These ratios cover the declared text/background pairs. Re-check any new color combinations, hover states, disabled states, icons, and focus indicators when the design changes.

## Keyboard interaction

1. Press Tab until the tab list receives focus.
2. Use Right/Left Arrow to move between tabs; navigation wraps at either end.
3. Use Home/End to select the first/last tab.
4. Press Tab to move into the selected tab panel.
5. Use Tab/Shift+Tab to move through the panel controls. No keyboard trap is intended.
6. Use Enter or Space on buttons and the native form controls.

## Lighthouse CI

The GitHub Actions workflow runs Lighthouse CI after tests and the production build. The configured accessibility threshold is 0.90. Lighthouse reports are saved as a workflow artifact (`lighthouse-accessibility-report`). A local run requires dependencies installed and a production build:

```bash
npm install
npm run build
npm run lighthouse
```

Lighthouse cannot fully verify semantic quality, meaningful alternative text, keyboard usability, or screen-reader announcements. Complete the manual checks in `README.MD` before claiming WCAG conformance.
