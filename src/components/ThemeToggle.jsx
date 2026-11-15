import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-card/70 text-heading backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
