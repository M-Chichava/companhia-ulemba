import type { Language } from '@/types/i18n';

export const LANGUAGES: ReadonlyArray<{
  code: Language;
  label: string;
  /** Value for <html lang> and hreflang. */
  htmlLang: string;
  /** Value for og:locale. */
  ogLocale: string;
}> = [
  { code: 'pt', label: 'PT', htmlLang: 'pt-MZ', ogLocale: 'pt_MZ' },
  { code: 'en', label: 'EN', htmlLang: 'en', ogLocale: 'en_US' },
];

/** Portuguese (Mozambique) is the default for every first visit. */
export const DEFAULT_LANGUAGE: Language = 'pt';

export const LANGUAGE_STORAGE_KEY = 'ulemba.language';
