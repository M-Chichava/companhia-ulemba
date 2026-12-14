import { LANGUAGES } from '@/config/languages';
import type { Language } from '@/types/i18n';

const localeOf = (language: Language) =>
  LANGUAGES.find((l) => l.code === language)?.htmlLang ?? language;

/** Format an ISO date ("2025-03" or "2025-03-14") as month + year in the given language. */
export function formatMonthYear(iso: string, language: Language): string {
  const [year, month = '1'] = iso.split('-');
  const date = new Date(Number(year), Number(month) - 1, 1);
  return new Intl.DateTimeFormat(localeOf(language), { month: 'long', year: 'numeric' }).format(
    date,
  );
}

/** Format an ISO date ("2025-03-14") as a full date, e.g. "14 de março de 2025". */
export function formatDate(iso: string, language: Language): string {
  const [year, month, day] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat(localeOf(language), {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, month - 1, day));
}

/** Today's date in Maputo as "YYYY-MM-DD" (the "en-CA" locale formats dates that way). */
export function todayInMaputo(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Maputo' }).format(now);
}

/** Whether a deadline ("YYYY-MM-DD", inclusive) has passed, in Maputo time. */
export function isPastDeadline(deadline: string, now = new Date()): boolean {
  return deadline < todayInMaputo(now);
}
