const INTERNAL = /^(\/(?!\/)|#)/; // "/cart" or "#top", but not "//example.com"
const ALLOWED_SCHEME = /^(https?:\/\/|mailto:|tel:)/i;
const OTHER_SCHEME = /^(\/\/|[a-z][a-z\d+-]*:(?!\d))/i; // "javascript:", but not "example.com:8080"

/** Turns a link typed by a merchant into a safe href. Returns undefined if it's empty or unsupported. */
export function toHref(input: string | undefined): string | undefined {
  const value = input?.trim();
  if (!value) return undefined;
  if (INTERNAL.test(value) || ALLOWED_SCHEME.test(value)) return value;
  if (OTHER_SCHEME.test(value)) return undefined;
  return `https://${value}`; // "instagram.com/store" would otherwise be a relative link
}
