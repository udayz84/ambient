/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WearablesHero } from "@/components/wearables/WearablesHero";
import { WearablesParadigm } from "@/components/wearables/WearablesParadigm";
import { WearablesEmpiricalProof } from "@/components/wearables/WearablesEmpiricalProof";
import { WearablesLabToProduct } from "@/components/wearables/WearablesLabToProduct";
import { WearablesSubconscious } from "@/components/wearables/WearablesSubconscious";
import { WearablesFooterAccent } from "@/components/wearables/WearablesFooterAccent";
import { ApplicationsPageModelZoo } from "@/components/applications-page/ApplicationsPageModelZoo";
import { ApplicationsPageWins } from "@/components/applications-page/ApplicationsPageWins";
import { TabletScaleInit } from "@/components/shared/TabletScaleInit";
import { getCollection, buildPopulate, getApplicationPages } from "@/lib/strapi";
import { buildMetadata, type SeoData } from "@/lib/seo";

function normalizeSlug(slug: string): string {
  if (slug === "smart-homes" || slug === "smarthome" || slug === "smart_homes") {
    return "smarthomes";
  }
  if (slug === "industrial-iot" || slug === "industrialiot") {
    return "industrial_iot";
  }
  return slug;
}

export async function generateStaticParams() {
  try {
    const pages = await getApplicationPages();
    if (pages.length > 0) {
      const slugs = new Set(pages.map((p) => p.slug));
      slugs.add("smart-homes");
      slugs.add("smarthome");
      slugs.add("industrial-iot");
      return Array.from(slugs).map((slug) => ({ slug }));
    }
  } catch {
    // fallback
  }
  return [
    { slug: "wearables" },
    { slug: "smarthomes" },
    { slug: "smart-homes" },
    { slug: "smarthome" },
    { slug: "industrial_iot" },
    { slug: "industrial-iot" },
  ];
}

/** Per-vertical metadata fallbacks so every vertical gets a unique <title>
 *  even when its CMS entry has no seo component (analytics attribution reads
 *  titles — one shared title corrupts per-page reporting). */
const VERTICAL_META_FALLBACKS: Record<string, { title: string; description: string }> = {
  wearables: {
    title: "Wearables",
    description: "Ambient Scientific Edge AI for wearables.",
  },
  smarthomes: {
    title: "Smart Homes",
    description: "Ambient Scientific Edge AI for smart homes.",
  },
  industrial_iot: {
    title: "Industrial IoT",
    description: "Ambient Scientific Edge AI for industrial IoT.",
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const strapiSlug = normalizeSlug(resolvedParams.slug);
  let seo: SeoData | null = null;
  try {
    const query = `filters[slug][$eq]=${strapiSlug}&${buildPopulate(["seo"])}`;
    const results = await getCollection<{ seo: SeoData | null }>(
      "application-pages",
      query
    );
    seo = results[0]?.seo ?? null;
  } catch {
    seo = null;
  }
  const verticalFallback =
    VERTICAL_META_FALLBACKS[strapiSlug] ?? {
      title: "Applications",
      description: "Ambient Scientific Applications",
    };
  return buildMetadata(seo, verticalFallback);
}

export default async function ApplicationPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const strapiSlug = normalizeSlug(resolvedParams.slug);
  let data: any = null;
  try {
    const query = `filters[slug][$eq]=${strapiSlug}&${buildPopulate([
      "hero",
      "carousel",
      "paradigm",
      "subconscious",
      { section: "empirical_proof", nested: ["ecg_cards"] },
      { section: "lab_to_product", nested: ["cards"] },
      "footer_accent",
      "seo",
      { section: "wins", nested: ["cards.buttons"] },
      { section: "model_zoo", nested: ["primary_cta", "secondary_cta", "collage_row_1", "collage_row_2"] },
    ])}`;
    
    const results = await getCollection<any>("application-pages", query);
    data = results.length > 0 ? results[0] : null;
  } catch (error) {
    console.error("Failed to fetch application page:", error);
    data = null;
  }

  if (!data) {
    if (
      strapiSlug === "wearables" ||
      strapiSlug === "smarthomes" ||
      strapiSlug === "industrial_iot"
    ) {
      data = {
        hero: {},
        paradigm: {},
        subconscious: {},
        empirical_proof: {},
        lab_to_product: {},
        footer_accent: {},
        wins: {},
        model_zoo: {},
      };
    } else {
      notFound();
    }
  }

  return (
    <main className="flex w-full flex-col overflow-x-clip bg-black">
      <TabletScaleInit />
      {data?.hero && (
        <div id="application-hero" className="scroll-mt-[90px]">
          <WearablesHero data={data.hero} />
        </div>
      )}
      {/* data?.carousel && (
        <WearablesCarousel data={data.carousel} />
      ) */}
      {data?.paradigm && (
        <div id="application-paradigm" className="scroll-mt-[90px]">
          <WearablesParadigm data={data.paradigm} />
        </div>
      )}
      <div id="application-wins" className="scroll-mt-[90px]">
        <ApplicationsPageWins data={data?.wins} slug={strapiSlug} />
      </div>
      <div id="application-model-zoo" className="scroll-mt-[90px]">
        <ApplicationsPageModelZoo data={data?.model_zoo} variant="cards" slug={resolvedParams.slug} />
      </div>
      {data?.empirical_proof && (
        <div id="application-empirical-proof" className="scroll-mt-[90px]">
          <WearablesEmpiricalProof data={data.empirical_proof} slug={strapiSlug} />
        </div>
      )}
      {data?.subconscious && (
        <div id="application-subconscious" className="scroll-mt-[90px]">
          <WearablesSubconscious data={data.subconscious} slug={strapiSlug} />
        </div>
      )}
      {data?.lab_to_product && (
        <div id="application-lab-to-product" className="scroll-mt-[90px]">
          <WearablesLabToProduct data={data.lab_to_product} />
        </div>
      )}
      {data?.footer_accent && (
        <div id="application-footer-accent" className="scroll-mt-[90px]">
          <WearablesFooterAccent data={data.footer_accent} />
        </div>
      )}
    </main>
  );
}
