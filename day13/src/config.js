const readPositiveInt = (value, fallback, max) => {
  const parsed = Number.parseInt(value ?? "", 10);
  return Number.isInteger(parsed) && parsed > 0 ? Math.min(parsed, max) : fallback;
};

export const config = Object.freeze({
  storeName: import.meta.env.VITE_STORE_NAME || "Northstar",
  currency: import.meta.env.VITE_CURRENCY || "INR",
  locale: import.meta.env.VITE_LOCALE || "en-IN",
  pageSize: readPositiveInt(import.meta.env.VITE_PAGE_SIZE, 24, 100),
  demoProductCount: readPositiveInt(import.meta.env.VITE_DEMO_PRODUCT_COUNT, 5000, 50000)
});
