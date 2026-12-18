import { config } from "./config.js";
import { products } from "./data/products.js";
import { filterProducts, formatPrice, escapeHtml } from "./catalogue.js";

const $ = (selector) => document.querySelector(selector);
const grid = $("#product-grid");
const search = $("#search");
const category = $("#category");
const sort = $("#sort");
const loadMore = $("#load-more");
let visibleCount = config.pageSize;
let filtered = products;
let bagCount = 0;

const categories = [...new Set(products.map((product) => product.category))].sort();
category.insertAdjacentHTML("beforeend", categories.map((name) =>
  `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`).join(""));

function productCard(product) {
  return `<article class="product-card">
    <div class="product-visual visual-${escapeHtml(product.visual)}" style="--product-bg:${escapeHtml(product.color)}">
      <span class="visual-shape" aria-hidden="true"></span>
      ${product.featured ? '<span class="product-tag">CURATED</span>' : ""}
      <button class="quick-add" type="button" data-add="${product.id}" aria-label="Add ${escapeHtml(product.name)} to bag">+</button>
    </div>
    <div class="product-info"><div><p class="product-category">${escapeHtml(product.category)}</p><h3>${escapeHtml(product.name)}</h3></div><p class="product-price">${formatPrice(product.price, config.locale, config.currency)}</p></div>
    <p class="product-description">${escapeHtml(product.description)}</p>
  </article>`;
}

function render() {
  const start = performance.now();
  const visible = filtered.slice(0, visibleCount);
  grid.innerHTML = visible.length ? visible.map(productCard).join("") :
    '<p class="empty-state">No products found. Try another search or category.</p>';
  $("#result-count").textContent = `${filtered.length.toLocaleString()} pieces to explore`;
  $("#page-status").textContent = `Showing ${visible.length.toLocaleString()} of ${filtered.length.toLocaleString()}`;
  loadMore.hidden = visibleCount >= filtered.length;
  loadMore.disabled = visibleCount >= filtered.length;
  const elapsed = performance.now() - start;
  $("#page-status").dataset.renderMs = elapsed.toFixed(2);
  console.info(`[catalogue] Rendered ${visible.length} cards in ${elapsed.toFixed(2)} ms`);
}

function updateFilters(reset = true) {
  if (reset) visibleCount = config.pageSize;
  filtered = filterProducts(products, { query: search.value.slice(0, 80), category: category.value, sort: sort.value });
  render();
}

search.addEventListener("input", () => updateFilters());
category.addEventListener("change", () => updateFilters());
sort.addEventListener("change", () => updateFilters());
loadMore.addEventListener("click", () => { visibleCount += config.pageSize; render(); });
grid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  bagCount += 1;
  $("#bag-count").textContent = String(bagCount);
  button.textContent = "✓";
  button.setAttribute("aria-label", "Added to bag");
  button.disabled = true;
});

$("#bag-count").textContent = String(bagCount);
updateFilters();
console.info(`[catalogue] Loaded ${products.length.toLocaleString()} products`);
