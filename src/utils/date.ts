import { LANGUAGES } from '@/config/languages';
import type { Language } from '@/types/i18n';

/** Format an ISO date ("2025-03" or "2025-03-14") as month + year in the given language. */
export function formatMonthYear(iso: string, language: Language): string {
  const [year, month = '1'] = iso.split('-');
  const date = new Date(Number(year), Number(month) - 1, 1);
  const locale = LANGUAGES.find((l) => l.code === language)?.htmlLang ?? language;
  return new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(date);
}
