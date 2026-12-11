// components/ThemeToggle.js
import { useEffect, useState } from 'react';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';

export default function ThemeToggle({ labelLight = 'Light mode', labelDark = 'Dark mode' }) {
  const [theme, setTheme] = useState(null);

  // The real theme is already set on <html> by the script in _document.js.
  useEffect(() => {
    setTheme(document.documentElement.classList.contains('dark') ? 'dark' : 'light');
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    try { localStorage.setItem('theme', next); } catch (e) { /* private mode */ }
  };

  const isDark = theme === 'dark';
  const label = isDark ? labelLight : labelDark;

  return (
    <button onClick={toggleTheme} className="icon-btn" aria-label={label} title={label}>
      {isDark ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
    </button>
  );
}
