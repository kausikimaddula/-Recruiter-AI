export function ThemeInitScript() {
  const code = `(() => {
  try {
    const stored = localStorage.getItem('ra-theme');
    const preferredDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = stored || (preferredDark ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.style.colorScheme = theme;
  } catch (_) {
    // no-op
  }
})();`;

  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
