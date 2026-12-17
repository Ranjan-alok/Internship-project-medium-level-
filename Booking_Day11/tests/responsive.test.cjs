const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const css = fs.readFileSync(path.join(__dirname, '../src/styles/responsive.css'), 'utf8');
const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');

test('responsive stylesheet is loaded by the application', () => {
  assert.match(html, /src\/styles\/responsive\.css/);
});

test('mobile-first base layout exists before min-width enhancements', () => {
  const baseCards = css.search(/\.cards\s*\{[^}]*grid-template-columns: minmax\(0, 1fr\)/s);
  const tablet = css.indexOf('@media (min-width: 40.7rem)');
  const desktop = css.indexOf('@media (min-width: 56.3rem)');
  assert.ok(baseCards >= 0 && tablet > baseCards && desktop > tablet);
});

test('touch devices do not rely on hover interactions', () => {
  assert.match(css, /@media \(hover: none\), \(pointer: coarse\)/);
  assert.match(css, /\.cards a \{ display: inline-flex; align-items: center; min-height: var\(--tap-size\); \}/);
});

test('hover enhancements are restricted to fine pointer devices', () => {
  assert.match(css, /@media \(hover: hover\) and \(pointer: fine\)/);
});

test('touch targets and reduced motion support are present', () => {
  assert.match(css, /--tap-size: 44px/);
  assert.match(css, /prefers-reduced-motion: reduce/);
});
