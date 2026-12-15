export function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
}
export function formatDate(date) {
  const parsed = new Date(`${date}T00:00:00`);
  return parsed.toLocaleDateString("en-IN", { day:"2-digit", month:"short" });
}
export function createToast(region, {title, message, type="success"}, duration=3600) {
  const toast = document.createElement("article");
  toast.className = `toast ${type === "error" ? "error" : ""}`;
  toast.style.setProperty("--toast-duration", `${duration}ms`);
  const icon = type === "error" ? "!" : "✓";
  toast.innerHTML = `<span class="toast-icon" aria-hidden="true">${icon}</span><div><strong>${escapeHTML(title)}</strong><p>${escapeHTML(message)}</p></div><button class="toast-close" aria-label="Dismiss notification">×</button>`;
  let timeout;
  const dismiss = () => {
    clearTimeout(timeout);
    toast.classList.add("leaving");
    toast.addEventListener("animationend", () => toast.remove(), {once:true});
    setTimeout(() => toast.remove(), 300);
  };
  toast.querySelector(".toast-close").addEventListener("click", dismiss);
  region.append(toast);
  timeout = setTimeout(dismiss, duration);
  return toast;
}
export function showLoading(overlay, minimumMs=420) {
  overlay.classList.add("visible");
  overlay.setAttribute("aria-hidden", "false");
  const started = Date.now();
  return () => new Promise(resolve => setTimeout(() => {
    overlay.classList.remove("visible");
    overlay.setAttribute("aria-hidden", "true");
    resolve();
  }, Math.max(0, minimumMs - (Date.now() - started))));
}
