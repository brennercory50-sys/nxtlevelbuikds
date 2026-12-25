export type LeadAttempt = { body: string; key: string };
export function leadAttempt(body: string, previous: LeadAttempt | null): LeadAttempt {
  if (previous?.body === body) return previous;
  return { body, key: crypto.randomUUID() };
}
