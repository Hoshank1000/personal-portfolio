/**
 * Small, dependency-free helpers shared between components.
 */

/** Joins class names while ignoring false, null and undefined values. */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

/** Replaces {placeholders} in content strings, e.g. "{name}" → "Your Name". */
export function formatCopy(
  text: string,
  values: Record<string, string>,
): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) => values[key] ?? match);
}

/** Formats a zero-based index as "01", "02", "03"... */
export function formatIndex(index: number): string {
  return String(index + 1).padStart(2, "0");
}

/** True when a URL leaves the site and should open in a new tab. */
export function isExternalUrl(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://");
}
