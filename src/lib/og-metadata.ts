// og-metadata.ts
// Open Graph and X (Twitter) share tags for ambientscientific.ai (Next.js App Router).
//
// It returns ONLY `openGraph` and `twitter`, so it never changes a page's existing <title>,
// meta description or canonical. Spread it into the metadata you already export:
//
//   // app/product/page.tsx
//   export const metadata: Metadata = { ...yourExistingMetadata, ...pageShareMetadata("/product") };
//
//   // app/article/[slug]/page.tsx
//   export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
//     const { slug } = await params;            // works on Next 14 (plain object) and 15 (Promise)
//     const article = await getArticle(slug);   // your existing Strapi fetch; populate hero_image, featured_image, slug_hero_image, seo
//     if (!article) return {};
//     return { ...yourExistingArticleMetadata, ...articleShareMetadata(article) };
//   }
//
// Next.js replaces a parent's `openGraph` / `twitter` objects instead of merging them, so every
// object built here is complete (site name, locale, type, image) on its own.

import type { Metadata } from "next";

export const SITE_URL = "https://www.ambientscientific.ai"; // same host as the canonical tags
// Upload the files from /images here, keeping their names. Must answer 200 directly (no redirect).
export const OG_IMAGE_BASE = "https://ambientwebasset.blob.core.windows.net/website-assets/og/";
const CMS_URL = "https://cms.ambientscientific.ai";
const SITE_NAME = "Ambient Scientific";
const X_HANDLE = "@AmbientScient1"; // linked from the site footer
const LOCALE = "en_US";
const DEFAULT_IMAGE = { file: "default.jpg", alt: "Ambient Scientific AI processor with the headline \"Always-on AI, on a coin-cell battery\"" };

type SharePage = { path: string; title: string; description: string; image: string; imageAlt: string };

// Reviewed share text for every static page (also in og-pages.csv).
export const SHARE_PAGES: SharePage[] = [
  {"path": "/", "title": "Ambient Scientific: always-on AI on a coin-cell battery", "description": "Our chips bring always-on, real-time, on-device intelligence to products at a fraction of the power.", "image": "home.jpg", "imageAlt": "Ambient Scientific AI processor with the headline \"Always-on AI, on a coin-cell battery\""},
  {"path": "/product", "title": "GPX10 Pro: full AI inference on a coin cell", "description": "The world's first energy-aware AI processor, running real neural networks at microwatt power. Built on the A-Cube architecture.", "image": "product.jpg", "imageAlt": "GPX10 Pro chip next to a CR2032 coin cell"},
  {"path": "/technology", "title": "Meet A-Cube: AI-native, from the metal up", "description": "Not an AI chip with a legacy brain: a new architecture built around what AI actually does. Energy-aware at every layer, from coin-cell AI to edge AI boxes.", "image": "technology.jpg", "imageAlt": "The A-Cube architecture shown as a glowing cube"},
  {"path": "/developer", "title": "ModelForge: from model to deployment in 15 minutes", "description": "ModelForge bridges training and deployment. Quantize, compile and merge neural networks with your firmware, inside the Eclipse IDE you already know.", "image": "developer.jpg", "imageAlt": "ModelForge SDK deploying a model to a development board"},
  {"path": "/AI-Model-zoo", "title": "Ambient Model Zoo: see it run in one click", "description": "A growing library of ready-to-run AI models, open-source and Ambient-built, each tuned to run on GPX at microwatt power. Plug one into your kit and watch it work in seconds.", "image": "model-zoo.jpg", "imageAlt": "Model Zoo cards for anomaly detection, keyword spotting, activity recognition and fall detection"},
  {"path": "/evk", "title": "NuraSense EVK: evaluate GPX10 Pro in minutes", "description": "A real GPX10 Pro with onboard sensors, a microphone and a snap-off breakout for probing and power analysis. Validate real AI on real silicon out of the box.", "image": "evk.jpg", "imageAlt": "NuraSense evaluation kit board with GPX10 Pro"},
  {"path": "/SOM", "title": "System-on-Modules: the shortest path to volume production", "description": "Drop a pre-engineered GPX10 Pro System-on-Module into your product. Power management, memory and the radio stack are already routed, so you skip custom RF and get to scale.", "image": "som.jpg", "imageAlt": "Ambient System-on-Module boards"},
  {"path": "/applications", "title": "Edge AI applications: intelligence in every environment", "description": "From microwatt edge sensors on coin cells to air-cooled high-performance compute arrays, the GPX architecture scales across the physical world.", "image": "applications.jpg", "imageAlt": "Devices from smart rings to data centres connected to one AI chip"},
  {"path": "/applications/wearables", "title": "Wearables: clinical precision, coin-cell power", "description": "Hospital-grade biometric tracking and voice processing on the ring, wrist or lens, with no cloud latency and no battery compromise.", "image": "applications-wearables.jpg", "imageAlt": "A smart ring, smartwatch and earbuds on display pedestals"},
  {"path": "/applications/hearables", "title": "Hearables: always-on audio, never-ending battery", "description": "Continuous voice extraction, adaptive noise cancellation and spatial audio, running directly on the earbud. Zero cloud latency. Zero battery compromise.", "image": "applications-hearables.jpg", "imageAlt": "A hearing aid and earbuds on display pedestals"},
  {"path": "/applications/smarthomes", "title": "Smart homes: absolute privacy, always-on presence", "description": "Continuous acoustic monitoring, face recognition and offline voice, running on the local device. Zero cloud dependency. Zero privacy compromise.", "image": "applications-smarthomes.jpg", "imageAlt": "A motion sensor, smart speaker and security camera on display pedestals"},
  {"path": "/applications/industrial_iot", "title": "Industrial IoT: factory-scale intelligence, micro-edge power", "description": "Continuous predictive maintenance, high-frequency vibration analysis and defect detection, running on the machine edge instead of shipping raw telemetry to a server.", "image": "applications-industrial-iot.jpg", "imageAlt": "An industrial motor and sensor nodes on display pedestals"},
  {"path": "/partners", "title": "You bring the vision. Our partners help you build it.", "description": "Find GPX-native partners across algorithms, firmware, hardware, design and manufacturing, wherever you build.", "image": "partners.jpg", "imageAlt": "An AI chip linked to partner icons for AI, firmware, hardware and manufacturing"},
  {"path": "/company", "title": "Ambient Scientific: a new paradigm for efficient AI compute", "description": "We build energy-aware, programmable, mixed-signal AI processors that unlock orders-of-magnitude improvements in performance-per-watt.", "image": "company.jpg", "imageAlt": "Ambient Scientific AI processor on a circuit board"},
  {"path": "/careers", "title": "Careers at Ambient Scientific: re-architect the physics of AI", "description": "Don't iterate on legacy silicon. Build the fundamental compute substrate for the next generation of intelligence.", "image": "careers.jpg", "imageAlt": "An engineer working on a circuit board"},
  {"path": "/contact", "title": "Contact Ambient Scientific", "description": "Skip the generic sales inbox. Get direct access to our engineering team, technical documentation and commercial partners.", "image": "contact.jpg", "imageAlt": "A hand holding a glowing Ambient chip"},
  {"path": "/news-listing", "title": "Ambient Scientific news and press", "description": "The latest news, press releases and articles from Ambient Scientific, plus the official press kit with brand assets and product renders.", "image": "news-listing.jpg", "imageAlt": "Ambient Scientific chip on a circuit board"},
  {"path": "/resources", "title": "Ambient Scientific resources: whitepapers and performance data", "description": "Explore whitepapers, architectural deep-dives, case studies and performance data from Ambient Scientific.", "image": "resources.jpg", "imageAlt": "Ambient Scientific resources page"},
  {"path": "/shop", "title": "Where to buy Ambient hardware", "description": "Order samples and evaluation kits online from DigiKey, or work with your regional distributor for volume and production.", "image": "shop.jpg", "imageAlt": "Development kit, evaluation kit and GPX10 Pro processor product cards"},
  {"path": "/CES-2027", "title": "Ambient Scientific at CES 2027: the Edge AI Wonder Room", "description": "Experience always-on AI on real silicon in our private suite at The Venetian, Las Vegas (Exhibit Suite 30-217). Book a demo for a chance to win a NuraSense EVK.", "image": "ces-2027.jpg", "imageAlt": "Ambient Scientific's Edge AI Wonder Room suite at The Venetian, Las Vegas"},
  {"path": "/privacy-policy", "title": "Privacy Policy | Ambient Scientific", "description": "How Ambient Scientific collects, uses and protects your data in compliance with privacy regulations.", "image": "default.jpg", "imageAlt": "Ambient Scientific AI processor with the headline \"Always-on AI, on a coin-cell battery\""},
  {"path": "/terms-conditions", "title": "Terms & Conditions | Ambient Scientific", "description": "The terms and conditions for using the Ambient Scientific website and services.", "image": "default.jpg", "imageAlt": "Ambient Scientific AI processor with the headline \"Always-on AI, on a coin-cell battery\""}
];

type ShareInput = {
  url: string;
  title: string;
  description: string;
  image: { url: string; width?: number; height?: number; alt: string };
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

function shareMetadata(i: ShareInput): Pick<Metadata, "openGraph" | "twitter"> {
  const ogImage = { url: i.image.url, width: i.image.width ?? 1200, height: i.image.height ?? 630, alt: i.image.alt };
  const base = {
    url: i.url,
    siteName: SITE_NAME,
    locale: LOCALE,
    title: i.title,
    description: i.description,
    images: [ogImage],
  };
  return {
    openGraph:
      i.type === "article"
        ? { ...base, type: "article", publishedTime: i.publishedTime, modifiedTime: i.modifiedTime }
        : { ...base, type: "website" },
    twitter: {
      card: "summary_large_image",
      site: X_HANDLE,
      title: i.title,
      description: i.description,
      images: [{ url: i.image.url, alt: i.image.alt }],
    },
  };
}

/** Share tags for a static page. `path` is the path the page is served at, e.g. "/product". */
export function pageShareMetadata(path: string): Pick<Metadata, "openGraph" | "twitter"> {
  const p = SHARE_PAGES.find((x) => x.path === path);
  if (!p) throw new Error(`og-metadata: no share entry for ${path}`);
  return shareMetadata({
    url: SITE_URL + (p.path === "/" ? "/" : p.path),
    title: p.title,
    description: p.description,
    image: { url: OG_IMAGE_BASE + p.image, alt: p.imageAlt },
  });
}

/**
 * Site-wide fallback for the ROOT layout, for any page without its own entry.
 * It deliberately has no og:url, og:title or og:description: an inherited og:url would make
 * LinkedIn and Facebook show the homepage preview for every page.
 */
export const rootShareMetadata: Pick<Metadata, "metadataBase" | "openGraph" | "twitter"> = {
  metadataBase: new URL(SITE_URL),
  openGraph: {
    siteName: SITE_NAME,
    locale: LOCALE,
    type: "website",
    images: [{ url: OG_IMAGE_BASE + DEFAULT_IMAGE.file, width: 1200, height: 630, alt: DEFAULT_IMAGE.alt }],
  },
  twitter: {
    card: "summary_large_image",
    site: X_HANDLE,
    images: [{ url: OG_IMAGE_BASE + DEFAULT_IMAGE.file, alt: DEFAULT_IMAGE.alt }],
  },
};

// ---- Articles (Strapi "articles" collection) ----

type StrapiImage = { url?: string | null; width?: number | null; height?: number | null } | null | undefined;
export type ShareArticle = {
  title: string;
  slug: string;
  excerpt?: string | null;
  alt?: string | null;
  date?: string | null;
  updatedAt?: string | null;
  hero_image?: StrapiImage;
  featured_image?: StrapiImage;
  slug_hero_image?: StrapiImage;
  seo?: { meta_description?: string | null } | null;
};

/** Collapse whitespace and cut at a word boundary, max `max` characters including the ellipsis. */
function trimText(s: string | null | undefined, max = 200): string {
  const t = (s ?? "").replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  let cut = t.slice(0, max - 1);
  const i = cut.lastIndexOf(" ");
  if (i > 0) cut = cut.slice(0, i);
  return cut.replace(/[ ,;:.–—-]+$/, "") + "…";
}

/**
 * First landscape image at least 1200 px wide (aspect 1.5 to 2.4), in the order the article page
 * shows them; otherwise null, and the default image is used. Many older articles only have
 * 356x258 or 420x500 thumbnails, which LinkedIn shows as a tiny or cropped preview.
 */
function pickArticleImage(a: ShareArticle): { url: string; width: number; height: number } | null {
  for (const img of [a.hero_image, a.featured_image, a.slug_hero_image]) {
    if (!img?.url || !img.width || !img.height) continue;
    const ratio = img.width / img.height;
    if (img.width >= 1200 && ratio >= 1.5 && ratio <= 2.4) {
      const url = img.url.startsWith("http") ? img.url : CMS_URL + img.url;
      return { url, width: img.width, height: img.height };
    }
  }
  return null;
}

/**
 * Share tags for an article. og:title uses the full article title, not seo.meta_title:
 * many seo.meta_title values are cut off mid-word with "…".
 */
export function articleShareMetadata(a: ShareArticle): Pick<Metadata, "openGraph" | "twitter"> {
  const img = pickArticleImage(a);
  return shareMetadata({
    url: `${SITE_URL}/article/${a.slug}`,
    title: a.title.trim(),
    description: trimText(a.excerpt || a.seo?.meta_description),
    image: img
      ? { ...img, alt: (a.alt || a.title).trim() }
      : { url: OG_IMAGE_BASE + DEFAULT_IMAGE.file, width: 1200, height: 630, alt: DEFAULT_IMAGE.alt },
    type: "article",
    publishedTime: a.date ?? undefined,
    modifiedTime: a.updatedAt ?? undefined,
  });
}
