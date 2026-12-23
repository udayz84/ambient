/**
 * src/lib/seo.ts
 * ----------------------------------------------------------------------------
 * Bridge between the Strapi `shared.seo` component and Next.js App Router
 * `Metadata`. Each page exports a `generateMetadata` that fetches its own
 * `seo` section from Strapi and calls `buildMetadata()` with hardcoded
 * fallbacks so the page still has sensible title/description when Strapi is
 * unavailable or a field is empty.
 *
 * Note: Next.js automatically memoizes `fetch` requests with the same URL
 * across `generateMetadata`, `generateStaticParams`, layouts, and pages, so
 * the dedicated SEO fetch here is deduplicated with any identical call.
 * ----------------------------------------------------------------------------
 */
import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-url";
import { OG_IMAGE_BASE } from "@/lib/og-metadata";

/**
 * Resolve a canonical URL value from Strapi into an absolute URL. Already
 * absolute URLs (http/https or protocol-relative `//`) are passed through;
 * relative paths (e.g. "/applications") are joined against the site origin.
 * Returns an empty string for empty input.
 */
export function resolveCanonical(raw: string | null | undefined): string {
  const value = (raw ?? "").trim();
  if (!value) return "";
  if (/^https?:\/\//i.test(value) || value.startsWith("//")) {
    if (value.includes("azurewebsites.net")) {
      try {
        const u = new URL(value);
        return `${getSiteUrl()}${u.pathname}`;
      } catch {
        return getSiteUrl();
      }
    }
    return value;
  }
  const path = value.startsWith("/") ? value : `/${value}`;
  return `${getSiteUrl()}${path}`;
}

/** Shape of the Strapi `shared.seo` component (see cms/src/components/shared/seo.json). */
export type SeoData = {
  meta_title?: string | null;
  meta_description?: string | null;
  keywords?: string | null;
  noindex?: boolean | null;
  canonical_url?: string | null;
};

type Fallback = {
  title: string;
  description: string;
};

/**
 * Build a Next.js `Metadata` object from a Strapi SEO component, falling back
 * to the provided defaults for any missing/empty field.
 */
/** Default social share image (1200×630, brand-styled). */
export const DEFAULT_OG_IMAGE = OG_IMAGE_BASE + "default.jpg";

/** Per-page overrides that win over the CMS seo component when provided. */
export type MetadataOverrides = {
  /** Force the canonical URL (e.g. a self-referencing canonical). */
  canonicalUrl?: string;
  /** Force the meta description (e.g. a per-vertical unique description). */
  description?: string;
  /** Force the og:image / twitter:image (absolute URL or /public path). */
  ogImage?: string;
};

export function buildMetadata(
  seo: SeoData | null | undefined,
  fallback: Fallback,
  overrides?: MetadataOverrides,
): Metadata {
  const rawTitle = seo?.meta_title?.trim() || fallback.title;
  // CMS meta_titles sometimes already end with the site suffix, and the root
  // layout template ("%s | Ambient Scientific") appends it again — producing
  // "X | Ambient Scientific | Ambient Scientific" in <title>. Strip one
  // trailing occurrence so the template yields the intended single suffix.
  const SITE_SUFFIX = " | Ambient Scientific";
  const title = rawTitle.endsWith(SITE_SUFFIX)
    ? rawTitle.slice(0, rawTitle.length - SITE_SUFFIX.length)
    : rawTitle;
  const description =
    overrides?.description?.trim() ||
    seo?.meta_description?.trim() ||
    fallback.description;

  const metadata: Metadata = { title, description };

  const keywords = seo?.keywords
    ? seo.keywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean)
    : [];
  if (keywords.length) metadata.keywords = keywords;

  if (seo?.noindex) {
    metadata.robots = { index: false, follow: false };
  }

  const canonical = overrides?.canonicalUrl || resolveCanonical(seo?.canonical_url);
  if (canonical) {
    metadata.alternates = { canonical };
  }

  // Open Graph + Twitter cards (Pointer 7): every page that calls
  // buildMetadata emits complete og:/twitter: tags. Per-page og:title /
  // og:description come from the page title/description; og:image uses the
  // per-page override when provided, else the branded default.
  const ogImage = overrides?.ogImage?.trim() || DEFAULT_OG_IMAGE;
  const ogImageUrl = /^https?:\/\//i.test(ogImage)
    ? ogImage
    : `${getSiteUrl()}${ogImage.startsWith("/") ? ogImage : `/${ogImage}`}`;
  const ogUrl = canonical || `${getSiteUrl()}/`;

  metadata.openGraph = {
    title,
    description,
    url: ogUrl,
    siteName: "Ambient Scientific",
    locale: "en_US",
    type: "website",
    images: [{ url: ogImageUrl, width: 1200, height: 630, alt: title }],
  };
  metadata.twitter = {
    card: "summary_large_image",
    title,
    description,
    images: [ogImageUrl],
  };

  return metadata;
}
