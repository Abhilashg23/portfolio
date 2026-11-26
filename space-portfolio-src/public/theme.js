try {
  const preference = localStorage.getItem('portfolio-theme');
  if (['dark', 'light', 'system'].includes(preference)) {
    document.documentElement.dataset.themePreference = preference;
  }
} catch {
  // The stylesheet provides the default when storage is unavailable.
}
