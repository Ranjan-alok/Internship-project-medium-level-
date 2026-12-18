export function filterProducts(products, { query = "", category = "all", sort = "featured" } = {}) {
  const normalized = String(query).trim().toLocaleLowerCase();
  let result = products.filter((product) => {
    const matchesCategory = category === "all" || product.category === category;
    const searchable = `${product.name} ${product.category} ${product.description}`.toLocaleLowerCase();
    return matchesCategory && (!normalized || searchable.includes(normalized));
  });
  if (sort === "price-asc") result = [...result].sort((a, b) => a.price - b.price);
  if (sort === "price-desc") result = [...result].sort((a, b) => b.price - a.price);
  if (sort === "name") result = [...result].sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "featured") result = [...result].sort((a, b) => Number(b.featured) - Number(a.featured) || a.id - b.id);
  return result;
}

export function formatPrice(price, locale = "en-IN", currency = "INR") {
  if (!Number.isFinite(price) || price < 0) throw new TypeError("Price must be a non-negative finite number.");
  return new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).format(price);
}

export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
