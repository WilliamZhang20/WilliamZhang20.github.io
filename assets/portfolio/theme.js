(() => {
  const root = document.documentElement;
  const button = document.querySelector('.theme-toggle');
  const apply = theme => {
    root.dataset.theme = theme;
    const next = theme === 'dark' ? 'light' : 'dark';
    button.textContent = `[${next}]`;
    button.setAttribute('aria-label', `Switch to ${next} mode`);
  };
  apply(root.dataset.theme || 'light');
  button.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch (_) {}
    apply(next);
  });
})();
