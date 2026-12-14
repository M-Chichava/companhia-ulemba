/** Build a mailto: link with an encoded subject (and optional body). */
export function mailtoUrl(email: string, subject?: string, body?: string): string {
  const query = new URLSearchParams();
  if (subject) query.set('subject', subject);
  if (body) query.set('body', body);
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  const qs = query.toString().replace(/\+/g, '%20');
  return `mailto:${email}${qs ? `?${qs}` : ''}`;
}
