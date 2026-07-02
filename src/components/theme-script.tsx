export function ThemeScript() {
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `
try {
  const stored = localStorage.getItem('verdant-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (stored === 'dark' || (!stored && prefersDark)) document.documentElement.classList.add('dark');
} catch (_) {}
`
      }}
    />
  );
}
