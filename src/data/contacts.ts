import type { Localized } from '@/types/i18n';
import type { GeoPoint } from '@/utils/maps';
import type { OpeningHours } from '@/utils/opening-hours';

/**
 * Corporate contact details (source: company profile).
 * `null` = not yet provided by the client. The site shows a clearly marked
 * placeholder (or hides the element, e.g. the WhatsApp button) until filled in.
 */
export const contacts: {
  /** Display format, e.g. "+258 84 000 0000". */
  phone: string | null;
  email: string | null;
  /** Sales address (company profile §13). */
  commercialEmail: string | null;
  /** Display format; the wa.me link is built from its digits. */
  whatsapp: string | null;
  /** Head office. */
  address: Localized | null;
  /** Production yard (company profile). */
  yard: Localized | null;
  /** Business hours as displayed. */
  hours: Localized | null;
  /** Machine-readable hours, used for the "open now" badge and structured data. */
  openingHours: OpeningHours | null;
  /**
   * Exact head-office coordinates, used for the map pin and the "Get directions" button.
   * How to get them: open Google Maps, long-press (phone) or right-click (computer) on the
   * building, and copy the two numbers shown, e.g. -25.8xxxx, 32.5xxxx.
   * While null, the map is hidden (an address search places the pin in the wrong spot).
   */
  geo: GeoPoint | null;
} = {
  phone: '+258 87 707 5450',
  email: 'companhiaulemba@gmail.com',
  commercialEmail: 'comercial@companhiaulemba.co.mz',
  whatsapp: '+258 87 707 5450',
  address: {
    pt: 'Bairro do Zimpeto, Avenida de Moçambique, Km 12, Nº 128 R/C, Cidade de Maputo',
    en: 'Bairro do Zimpeto, Avenida de Moçambique, Km 12, No. 128 Ground Floor, Maputo City',
  },
  yard: {
    pt: 'Vila de Quissico, Distrito de Zavala, Província de Inhambane',
    en: 'Quissico, Zavala District, Inhambane Province',
  },
  hours: {
    pt: 'Segunda a Sábado, 07:30 – 18:30',
    en: 'Monday to Saturday, 7:30 am – 6:30 pm',
  },
  openingHours: {
    // 0 = Sunday … 6 = Saturday
    days: [1, 2, 3, 4, 5, 6],
    opens: '07:30',
    closes: '18:30',
    timeZone: 'Africa/Maputo',
  },
  geo: { lat: -25.8427227, lng: 32.5681745 },
};
