(() => {
  const root = document.documentElement;
  const button = document.querySelector('.theme-toggle');
  const media = matchMedia('(prefers-color-scheme: light)');
  const saved = () => { try { return localStorage.getItem('theme'); } catch (_) { return null; } };
  const apply = theme => {
    root.dataset.theme = theme;
    const next = theme === 'dark' ? 'light' : 'dark';
    button.textContent = `[${next}]`;
    button.setAttribute('aria-label', `Switch to ${next} mode`);
  };
  apply(root.dataset.theme || (media.matches ? 'light' : 'dark'));
  button.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', next); } catch (_) {}
    apply(next);
  });
  media.addEventListener('change', () => { if (!saved()) apply(media.matches ? 'light' : 'dark'); });
})();
