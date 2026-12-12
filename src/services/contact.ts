import { site } from '@/config/site';

export type ContactPayload = Record<string, string | boolean | undefined>;

export const isContactFormConfigured = () => Boolean(site.contactFormEndpoint);

/**
 * Sends the form as JSON to the configured endpoint (Formspree-compatible).
 * Throws on network errors or non-2xx responses — never fakes success.
 */
export async function submitContactForm(payload: ContactPayload): Promise<void> {
  if (!site.contactFormEndpoint) throw new Error('Contact form endpoint is not configured');

  const response = await fetch(site.contactFormEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) throw new Error(`Contact form submission failed (${response.status})`);
}
