import { performance } from "node:perf_hooks";
import { createProducts } from "../src/data/products.js";
import { filterProducts } from "../src/catalogue.js";

const count = 5000;
const start = performance.now();
const products = createProducts(count);
const generated = performance.now();
const filtered = filterProducts(products, { query: "home", sort: "price-asc" });
const finished = performance.now();

console.log(`Dataset: ${products.length.toLocaleString()} products`);
console.log(`Generate: ${(generated - start).toFixed(2)} ms`);
console.log(`Filter + sort: ${(finished - generated).toFixed(2)} ms (${filtered.length} matches)`);
console.log(`Total: ${(finished - start).toFixed(2)} ms`);
console.log("Note: run on your own machine for the actual benchmark; browser render time is logged in DevTools.");
