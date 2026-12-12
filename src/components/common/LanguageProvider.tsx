import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { DEFAULT_LANGUAGE, LANGUAGES, LANGUAGE_STORAGE_KEY } from '@/config/languages';
import { translations, type TranslationKey } from '@/config/translations';
import { LanguageContext } from '@/hooks/language-context';
import type { Language, Localized } from '@/types/i18n';

function isLanguage(value: unknown): value is Language {
  return LANGUAGES.some(({ code }) => code === value);
}

/** The visitor's saved choice, otherwise Portuguese (Mozambique). */
function getInitialLanguage(): Language {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isLanguage(stored)) return stored;
  } catch {
    // Storage unavailable (e.g. private mode).
  }
  return DEFAULT_LANGUAGE;
}

function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang =
      LANGUAGES.find((l) => l.code === language)?.htmlLang ?? language;
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore: the choice simply is not persisted.
    }
  }, [language]);

  const t = useCallback((key: TranslationKey) => translations[key][language], [language]);
  const localize = useCallback(<T,>(value: Localized<T>) => value[language], [language]);

  const value = useMemo(() => ({ language, setLanguage, t, localize }), [language, t, localize]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export default LanguageProvider;
