import { createContext } from 'react';
import type { TranslationKey } from '@/config/translations';
import type { Language, Localized } from '@/types/i18n';

export interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  /** Translate a UI string by key. */
  t: (key: TranslationKey) => string;
  /** Pick the current language from a localized content value. */
  localize: <T>(value: Localized<T>) => T;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
