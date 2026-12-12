import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/utils/cn';

/** Sun/moon switch between light and dark mode. */
function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const dark = theme === 'dark';
  const label = dark ? t('theme.toLight') : t('theme.toDark');

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className={cn(
        'relative flex size-9 items-center justify-center overflow-hidden border border-line-strong text-fg-muted transition-colors duration-200 hover:border-copper-400 hover:text-accent',
        className,
      )}
    >
      <Sun
        aria-hidden
        className={cn(
          'absolute size-4 transition-all duration-500',
          dark ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0',
        )}
      />
      <Moon
        aria-hidden
        className={cn(
          'absolute size-4 transition-all duration-500',
          dark ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100',
        )}
      />
    </button>
  );
}

export default ThemeToggle;
