import { contacts } from '@/data/contacts';

export const social = {
  linkedin: 'https://www.linkedin.com/in/companhia-ulemba-4354543a0/',
} as const;

/** wa.me link built from the WhatsApp number in data/contacts.ts, or null if not set. */
export function whatsappUrl(message?: string): string | null {
  if (!contacts.whatsapp) return null;
  const number = contacts.whatsapp.replace(/\D/g, '');
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${number}${text}`;
}
