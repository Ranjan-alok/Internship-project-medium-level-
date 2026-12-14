export function showLoading() {
  const container = document.getElementById('loadingContainer');
  if (!container) return;
  container.replaceChildren();
  for (let i = 0; i < 4; i++) {
    const skeleton = document.createElement('div');
    skeleton.className = 'skeleton';
    skeleton.setAttribute('aria-hidden', 'true');
    container.append(skeleton);
  }
}
export function hideLoading() {
  document.getElementById('loadingContainer')?.replaceChildren();
}
