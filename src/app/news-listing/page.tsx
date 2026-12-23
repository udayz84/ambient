/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Metadata } from "next";
import { NewsListingHero } from "@/components/news-listing/NewsListingHero";
import { PressKit } from "@/components/news-listing/PressKit";
import { NewsGrid } from "@/components/news-listing/NewsGrid";
import { NewsBackdrop } from "@/components/news-listing/NewsBackdrop";
import { NewsletterSignup } from "@/components/site-footer/NewsletterSignup";
import { getCollection, getSingleType } from "@/lib/strapi";
import { buildMetadata, type SeoData } from "@/lib/seo";
import { buildNewsArticles } from "@/components/news-listing/news-data";

export async function generateMetadata(): Promise<Metadata> {
  let seo: SeoData | null = null;
  try {
    const data = await getSingleType<{ seo: SeoData | null }>(
      "news-listing-page",
      ["seo"]
    );
    seo = data?.seo ?? null;
  } catch {
    seo = null;
  }
  return { ...buildMetadata(seo, {
    title: "News | Ambient Scientific",
    description:
      "Press releases, news, and media resources from Ambient Scientific.",
  }), ...pageShareMetadata("/news-listing") };
}

import { TabletScaleInit } from "@/components/shared/TabletScaleInit";
import { pageShareMetadata } from "@/lib/og-metadata";

export default async function NewsListingPage() {
  let data: any = null;
  let articles: any[] = [];
  try {
    data = await getSingleType<any>("news-listing-page", [
      {
        section: "hero",
        fields: ["tag", "background_image"],
        nested: ["slides"],
      },
      "press_kit",
      {
        section: "grid",
        fields: ["backdrop_image"],
        nested: ["filter_pills.cards"],
      },
      "seo",
    ]);
  } catch {
    data = null;
  }

  // Fallback for Strapi instances that do not yet have the `hero.slides` schema
  if (!data?.hero) {
    try {
      const legacy = await getSingleType<any>("news-listing-page", ["hero"]);
      if (legacy?.hero) {
        data = { ...(data || {}), hero: legacy.hero };
      }
    } catch {
      // Ignore if legacy hero fallback also fails
    }
  }

  // Progressive fetch: the rich query (populate=*) 400s against the prod CMS,
  // which silently degraded the news grid to the hardcoded 6-card fallback
  // (all dead links) while 57 published articles exist. Each tier loosens the
  // query; the last two tiers replicate the sitemap's proven-working pattern
  // (plain fetch, no data-cache tags) and log failures so the Azure log
  // stream pinpoints the cause if everything still fails.
  const ARTICLES_QUERIES = [
    "populate=*&sort[0]=display_order:asc&sort[1]=date:desc&pagination[pageSize]=100&status=published",
    "populate[0]=featured_image&populate[1]=hero_image&populate[2]=slug_hero_image&populate[3]=seo&sort[0]=date:desc&pagination[pageSize]=100&status=published",
    "fields[0]=title&fields[1]=slug&fields[2]=excerpt&fields[3]=external_url&fields[4]=date&fields[5]=category&fields[6]=display_order&pagination[pageSize]=100&status=published",
  ];
  for (const query of ARTICLES_QUERIES) {
    try {
      articles = await getCollection<any>("articles", query);
    } catch (err) {
      console.error(`[news-listing] articles tier failed:`, err);
      articles = [];
    }
    if (articles.length > 0) break;
  }

  // Tier 4: plain fetch, exactly the sitemap's transport (no fetchStrapi
  // data-cache layer) with the full card fields.
  if (articles.length === 0) {
    try {
      const base = (process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1338").replace(/\/$/, "");
      const res = await fetch(
        `${base}/api/articles?fields[0]=title&fields[1]=slug&fields[2]=excerpt&fields[3]=external_url&fields[4]=date&fields[5]=category&fields[6]=display_order&pagination[pageSize]=100&status=published`,
        { next: { revalidate: 3600 } }
      );
      if (!res.ok) {
        console.error(`[news-listing] tier 4 HTTP ${res.status}`);
      } else {
        const json = (await res.json()) as { data?: any[] };
        articles = json.data ?? [];
      }
    } catch (err) {
      console.error(`[news-listing] articles tier 4 failed:`, err);
      articles = [];
    }
  }

  // Tier 5: byte-for-byte the sitemap's working query (slug + updatedAt only).
  // Cards render with humanized slug titles — links first, pretty later.
  if (articles.length === 0) {
    try {
      const base = (process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1338").replace(/\/$/, "");
      const res = await fetch(
        `${base}/api/articles?fields[0]=slug&fields[1]=updatedAt&pagination[pageSize]=1000&status=published`,
        { next: { revalidate: 3600 } }
      );
      if (!res.ok) {
        console.error(`[news-listing] tier 5 HTTP ${res.status}`);
      } else {
        const json = (await res.json()) as {
          data?: Array<{ slug?: string; updatedAt?: string }> | null;
        };
        articles = (json.data ?? [])
          .filter((a): a is { slug: string; updatedAt?: string } => !!a?.slug)
          .map((a) => ({
            title: a.slug
              .split("-")
              .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
              .join(" "),
            slug: a.slug,
            excerpt: "",
            external_url: "",
            date: a.updatedAt ?? "",
            category: "News",
          }));
      }
    } catch (err) {
      console.error(`[news-listing] articles tier 5 failed:`, err);
      articles = [];
    }
  }

  return (
    <main className="flex w-full flex-col overflow-x-clip bg-black">
      <TabletScaleInit />
      <div id="news-hero" className="scroll-mt-[90px]"><NewsListingHero data={data?.hero} /></div>
      <div className="relative w-full">
        <NewsBackdrop data={data?.grid} />
        <div id="news-press-kit" className="scroll-mt-[90px]"><PressKit data={data?.press_kit} /></div>
        <div id="news-grid" className="scroll-mt-[90px]"><NewsGrid data={data?.grid} articles={buildNewsArticles(articles)} /></div>
      </div>
      {/* Newsletter placed outside the NewsGrid wrapper to avoid overlap from mb-[-409px] */}
      <div id="news-newsletter" className="relative z-10 hidden min-[600px]:flex w-full justify-center pb-[20px] min-[1024px]:mb-[-500px] pt-[300px] min-[1024px]:pt-[420px] scroll-mt-[90px]">
        <NewsletterSignup />
      </div>
    </main>
  );
}
