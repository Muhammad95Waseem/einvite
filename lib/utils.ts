export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

let counter = 0;

/**
 * Generates a unique id. Safe to call only from client-side event handlers
 * (never during render) so it never causes a hydration mismatch.
 */
export function generateId(prefix = "block"): string {
  counter += 1;
  const random = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now().toString(36)}-${counter}-${random}`;
}
