import { Moon, Sun } from 'lucide-react';

export type Theme = 'light' | 'dark';
export function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  return (
    <button className="theme-toggle" onClick={onToggle} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to AMOLED dark mode'} title={theme === 'dark' ? 'Switch to light mode' : 'Switch to AMOLED dark mode'}>
      {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      <span>{theme === 'dark' ? 'Light mode' : 'AMOLED'}</span>
    </button>
  );
}
