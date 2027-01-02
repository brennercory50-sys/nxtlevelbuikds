export const LEAD_EMAIL = 'hello@nxtlevelbuilds.com';

// Mail apps and Windows truncate or refuse very long mailto links.
const MAX_BODY = 1500;

/** Builds a mailto link carrying what the visitor already typed, for when a form cannot send. */
export function leadMailto(subject: string, fields: [label: string, value: string | null | undefined][]): string {
  const text = fields
    .filter(([, value]) => value?.trim())
    .map(([label, value]) => `${label}: ${value!.trim()}`)
    .join('\r\n');
  // Array.from keeps emoji whole, so encodeURIComponent never sees half a character.
  const chars = Array.from(text);
  const body = chars.length > MAX_BODY ? `${chars.slice(0, MAX_BODY).join('')}…` : text;
  return `mailto:${LEAD_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
