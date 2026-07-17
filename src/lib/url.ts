/**
 * Normalizes a user-typed URL before validation: trims whitespace and adds
 * an `https://` scheme when the user omitted one (e.g. "example.com").
 * Shared by the client form schema and the server audit pipeline so both
 * agree on what counts as "the same URL".
 */
export function normalizeUrlInput(raw: string): string {
  const trimmed = raw.trim()
  if (!trimmed) return trimmed
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return `https://${trimmed}`
}
