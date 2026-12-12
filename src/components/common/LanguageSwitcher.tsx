import { LANGUAGES } from '@/config/languages';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';

function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t('language.switch')}
      className="flex border border-line-strong font-mono text-xs"
    >
      {LANGUAGES.map(({ code, label, htmlLang }) => (
        <button
          key={code}
          type="button"
          lang={htmlLang}
          onClick={() => setLanguage(code)}
          aria-pressed={language === code}
          className={cn(
            'px-2.5 py-1.5 transition-colors duration-200',
            language === code ? 'bg-copper-400 text-ink-950' : 'text-fg-muted hover:text-fg',
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitcher;
