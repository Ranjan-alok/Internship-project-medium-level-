import { describe, it, expect } from "vitest";
import { createProducts } from "../src/data/products.js";
import { filterProducts, formatPrice, escapeHtml } from "../src/catalogue.js";

describe("product catalogue", () => {
  const sample = createProducts(5000);
  it("creates exactly 5,000 uniquely identified products", () => {
    expect(sample).toHaveLength(5000);
    expect(new Set(sample.map(p => p.id)).size).toBe(5000);
  });
  it("filters case-insensitively and trims whitespace", () => {
    expect(filterProducts(sample, { query: "  MUG " })[0].name).toContain("Mug");
  });
  it("filters categories", () => {
    expect(filterProducts(sample, { category: "Tech" }).every(p => p.category === "Tech")).toBe(true);
  });
  it("sorts by price in both directions", () => {
    expect(filterProducts(sample, { sort: "price-asc" })[0].price).toBeLessThanOrEqual(filterProducts(sample, { sort: "price-asc" })[1].price);
    expect(filterProducts(sample, { sort: "price-desc" })[0].price).toBeGreaterThanOrEqual(filterProducts(sample, { sort: "price-desc" })[1].price);
  });
  it("returns an empty list for no match", () => {
    expect(filterProducts(sample, { query: "no-such-product-xyz" })).toEqual([]);
  });
  it("formats valid prices and rejects invalid prices", () => {
    expect(formatPrice(1000)).toContain("1,000");
    expect(() => formatPrice(-1)).toThrow(TypeError);
    expect(() => formatPrice(NaN)).toThrow(TypeError);
  });
  it("escapes unsafe HTML", () => {
    expect(escapeHtml('<script>"x"</script>')).toBe("&lt;script&gt;&quot;x&quot;&lt;/script&gt;");
  });
  it("handles zero products", () => {
    expect(createProducts(0)).toEqual([]);
  });
});
