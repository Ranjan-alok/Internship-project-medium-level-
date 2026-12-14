import test from 'node:test';
import assert from 'node:assert/strict';
import { validateSearchInput } from './validation.js';
import { getTabForKey } from './tabs.js';
import { config } from './config.js';
import { showToast } from './toast.js';
import { readFileSync } from 'node:fs';

test('empty search is valid and means show all records', () => assert.equal(validateSearchInput('').valid, true));
test('normal search is valid', () => assert.equal(validateSearchInput('science').valid, true));
test('whitespace-only search is rejected', () => assert.equal(validateSearchInput('   ').valid, false));
test('maximum allowed search length is accepted', () => assert.equal(validateSearchInput('a'.repeat(config.maxSearchLength)).valid, true));
test('search longer than configured maximum is rejected', () => assert.equal(validateSearchInput('a'.repeat(config.maxSearchLength + 1)).valid, false));
test('non-string search is rejected', () => assert.equal(validateSearchInput(123).valid, false));
test('null search is rejected', () => assert.equal(validateSearchInput(null).valid, false));
test('right arrow moves to next tab and wraps', () => { assert.equal(getTabForKey('ArrowRight', 0, 2), 1); assert.equal(getTabForKey('ArrowRight', 1, 2), 0); });
test('left arrow moves to previous tab and wraps', () => { assert.equal(getTabForKey('ArrowLeft', 0, 2), 1); assert.equal(getTabForKey('ArrowLeft', 1, 2), 0); });
test('Home and End move to first and last tab', () => { assert.equal(getTabForKey('Home', 1, 2), 0); assert.equal(getTabForKey('End', 0, 2), 1); });
test('unrelated keys and invalid tab count are ignored', () => { assert.equal(getTabForKey('Enter', 0, 2), -1); assert.equal(getTabForKey('ArrowRight', 0, 0), -1); });
test('empty toast message is rejected', () => assert.throws(() => showToast(''), TypeError));
test('whitespace toast message is rejected', () => assert.throws(() => showToast('   '), TypeError));
test('oversized toast message is rejected', () => assert.throws(() => showToast('x'.repeat(301)), TypeError));
test('non-string toast message is rejected', () => assert.throws(() => showToast(123), TypeError));


test('page includes a skip link and main landmark', () => {
  const html = readFileSync(new URL('./day6_2.html', import.meta.url), 'utf8');
  assert.match(html, /class="skip-link" href="#main-content"/);
  assert.match(html, /<main[^>]+id="main-content"/);
});

test('tab controls expose ARIA roles and linked panels', () => {
  const html = readFileSync(new URL('./day6_2.html', import.meta.url), 'utf8');
  assert.match(html, /role="tablist"/);
  assert.match(html, /role="tab" aria-selected="true" aria-controls="panel-browse"/);
  assert.match(html, /role="tabpanel" aria-labelledby="tab-browse"/);
});

test('search input has a programmatic label and help text', () => {
  const html = readFileSync(new URL('./day6_2.html', import.meta.url), 'utf8');
  assert.match(html, /for="searchInput"/);
  assert.match(html, /aria-describedby="search-help"/);
});

test('styles include visible focus and reduced-motion support', () => {
  const css = readFileSync(new URL('./style.css', import.meta.url), 'utf8');
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
});
