/** Activate a tab and keep ARIA state, roving tabindex, and panel visibility in sync. */
export function activateTab(tab, tabs) {
  if (!tab || !Array.isArray(tabs) || !tabs.includes(tab)) return false;
  tabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    const panelId = item.getAttribute('aria-controls');
    const panel = panelId ? document.getElementById(panelId) : null;
    if (panel) panel.hidden = !selected;
  });
  tab.focus();
  return true;
}

export function getTabForKey(key, currentIndex, count) {
  if (!count || !Number.isInteger(currentIndex)) return -1;
  if (key === 'ArrowRight') return (currentIndex + 1) % count;
  if (key === 'ArrowLeft') return (currentIndex - 1 + count) % count;
  if (key === 'Home') return 0;
  if (key === 'End') return count - 1;
  return -1;
}
