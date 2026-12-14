export function showToast(message, type = 'info') {
  if (typeof message !== 'string' || message.trim().length === 0 || message.length > 300) {
    throw new TypeError('Invalid toast message');
  }
  const allowedTypes = ['success', 'error', 'info'];
  const safeType = allowedTypes.includes(type) ? type : 'info';
  const container = document.getElementById('toastContainer');
  if (!container) throw new Error('Toast container not found');
  const toast = document.createElement('div');
  toast.className = `toast ${safeType}`;
  toast.setAttribute('role', safeType === 'error' ? 'alert' : 'status');
  toast.textContent = message;
  container.append(toast);
  setTimeout(() => {
    toast.classList.add('removing');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
    // Fallback for environments where animationend is not emitted.
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}
