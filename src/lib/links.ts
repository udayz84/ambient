/**
 * src/lib/links.ts
 * ----------------------------------------------------------------------------
 * Small href normalizers for CMS-provided links.
 */

/**
 * CMS content sometimes misspells the contact calendar anchor
 * ("/contact#calender"). The page anchor is "#calendar" — normalize so the
 * links scroll to the right section (Pointer 14).
 */
export function normalizeContactAnchor(
  href: string | null | undefined
): string {
  if (!href) return href ?? "";
  if (!href.toLowerCase().includes("calender")) return href;
  return href.replace(/calender/gi, "calendar");
}
