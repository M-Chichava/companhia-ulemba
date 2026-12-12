import { LANGUAGES } from '@/config/languages';
import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/utils/cn';

function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t('language.switch')}
      className="flex border border-white/15 font-mono text-xs"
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
            language === code ? 'bg-copper-400 text-ink-950' : 'text-ink-300 hover:text-white',
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

export default LanguageSwitcher;
