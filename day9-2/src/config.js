/* Runtime settings live here so the dashboard can be configured without editing app logic. */
window.APP_CONFIG = Object.freeze({
  hospitalName: "CarePoint Hospital",
  locale: "en-IN",
  dateOptions: { year: "numeric", month: "short", day: "numeric" },
  timeOptions: { hour: "2-digit", minute: "2-digit", hour12: true },
  searchDebounceMs: 0,
  pageSize: 100
});
