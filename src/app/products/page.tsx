/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Metadata } from "next";
import { pageShareMetadata } from "@/lib/og-metadata";
import { ProductsHero } from "@/components/products-page/ProductsHero";
import { ProductsFeatures } from "@/components/products-page/ProductsFeatures";
import { ProductsAlwaysOn } from "@/components/products-page/ProductsAlwaysOn";
import { ProductsUseCases } from "@/components/products-page/ProductsUseCases";
import { ProductsReadyToRun } from "@/components/products-page/ProductsReadyToRun";
import { ProductsMeasured } from "@/components/products-page/ProductsMeasured";
import { ApplicationsPageWins } from "@/components/applications-page/ApplicationsPageWins";
export const dynamic = "force-dynamic";


import { ProductsArchitecture } from "@/components/products-page/ProductsArchitecture";
import { ProductsModelForge } from "@/components/products-page/ProductsModelForge";
import { ProductsBenchToVolume } from "@/components/products-page/ProductsBenchToVolume";
import { ProductsFullPicture } from "@/components/products-page/ProductsFullPicture";
import { ProductsStartBuilding } from "@/components/products-page/ProductsStartBuilding";
import { ProductsStickyNav } from "@/components/products-page/ProductsStickyNav";
import { getSingleType } from "@/lib/strapi";
import { buildMetadata, type SeoData } from "@/lib/seo";
import { TabletScaleInit } from "@/components/shared/TabletScaleInit";

export async function generateMetadata(): Promise<Metadata> {
  let seo: SeoData | null = null;
  try {
    const data = await getSingleType<{ seo: SeoData | null }>(
      "products-page",
      ["seo"]
    );
    seo = data?.seo ?? null;
  } catch {
    seo = null;
  }
  // Production serves this page at /product (/products 301s there) — force
  // the canonical to that final URL; the CMS still stores the old /products
  // slug (Pointer 13).
  return { ...buildMetadata(
    seo,
    {
      title: "Products | Ambient Scientific",
      description:
        "The world's first energy-aware AI processor running real neural networks, not rule-based shortcuts, at microwatt power. Built on the A-Cube architecture.",
    },
    { canonicalUrl: "/product" }
  ), ...pageShareMetadata("/product") };
}

/**
 * Section anchors for the sticky nav toggle, in page order. Keep in sync with
 * the wrapper divs below — the nth Strapi label targets the nth id here.
 */
const STICKY_SECTION_IDS = [
  "features",
  "always-on",
  "metrics",
  "use-cases",
  "architecture",
  "full-picture",
];

export default async function ProductsPage() {
  let data: any = null;
  try {
    data = await getSingleType<any>("products-page", [
      { section: "hero", fields: ["chipset_image", "chipset_image_mobile"], nested: ["tags"] },
      { section: "features", fields: ["background_image"], nested: ["feature_cards"] },
      {
        section: "always_on",
        fields: ["bg_surge_image", "bg_subconscious_image", "ai_core_icon", "host_cpu_image"],
        nested: ["stats"],
      },
      {
        section: "use_cases",
        fields: ["primary_button", "secondary_button"],
        nested: ["tabs"],
      },
      {
        section: "measured",
        fields: ["tag", "background_image", "primary_button", "secondary_button"],
        nested: ["cards"],
      },
      { section: "architecture", fields: ["image"], nested: ["stats"] },
      {
        section: "modelforge",
        fields: ["primary_button", "secondary_button"],
        nested: ["steps", "subfeatures"],
      },
      { section: "bench_to_volume", nested: ["cards"] },
      { section: "case_studies", nested: ["cards"] },
      { section: "som_family", nested: ["cards.features", "cards.image"] },
      { section: "full_picture", fields: ["background_image"], nested: ["callouts"] },
      "start_building",
      "sticky_nav",
      "seo",
      "usecase_form",
      "evalkit_form",
      "sdk_form",
      "brief_form",
      "waitlist_form",
    ]);
  } catch (error) {
    // Strapi unavailable — render with no data; sections will fall back to defaults
    console.error("Failed to fetch products page data:", error);
  }

  // Case Studies: fetch applications-page wins so all pages share the same content and images
  let winsData: any = null;
  try {
    const appData = await getSingleType<any>("applications-page", [
      { section: "wins", fields: ["cards.image"], nested: ["cards.buttons"] },
    ]);
    winsData = appData?.wins || null;
  } catch {
    winsData = null;
  }

  // Use cases: fetch home-page applications tabs so both carousels share the same tabs
  let homeAppsTabs: any[] | null = null;
  try {
    const homeData = await getSingleType<any>("home-page", [
      { section: "applications", nested: ["tabs"] },
    ]);
    homeAppsTabs = homeData?.applications?.tabs || null;
  } catch {
    homeAppsTabs = null;
  }

  // Labels come from Strapi (label only); targets are auto-assigned by order.
  const stickyLabels: string[] = Array.isArray(data?.sticky_nav)
    ? data.sticky_nav
        .map((i: any) => (typeof i?.label === "string" ? i.label.trim() : ""))
        .filter(Boolean)
    : [];
  const stickyItems =
    stickyLabels.length > 0
      ? stickyLabels
          .slice(0, STICKY_SECTION_IDS.length)
          .map((label: string, idx: number) => ({
            label,
            id: STICKY_SECTION_IDS[idx],
          }))
      : undefined;

  return (
    <main className="flex w-full flex-col overflow-x-clip bg-black">
      <TabletScaleInit />
      <div id="products-hero" className="scroll-mt-[90px]"><ProductsHero data={data?.hero} evalkitForm={data?.evalkit_form} /></div>
      <ProductsStickyNav items={stickyItems} />
      <div id="features"><ProductsFeatures data={data?.features} /></div>
      <div id="architecture" className="scroll-mt-[90px]"><ProductsArchitecture data={data?.architecture} /></div>
      <div id="always-on"><ProductsAlwaysOn data={data?.always_on} /></div>
      <div id="metrics" className="scroll-mt-[90px]"><div id="datasheet" className="scroll-mt-[90px]"><ProductsMeasured data={data?.measured} formConfig={data?.brief_form} /></div></div>
      <div id="case-studies" className="scroll-mt-[90px]"><ApplicationsPageWins data={winsData || data?.case_studies} /></div>
      <div id="use-cases">
        <ProductsUseCases
          data={{
            ...data?.use_cases,
            tabs:
              homeAppsTabs &&
              homeAppsTabs.some((t: any) => (t?.label || "").toUpperCase() === "WEARABLES")
                ? homeAppsTabs
                : data?.use_cases?.tabs,
          }}
          formConfig={data?.usecase_form}
        />
      </div>
      <div id="products-ready-to-run" className="scroll-mt-[90px]"><ProductsReadyToRun /></div>
      {/* <ProductsAppForge data={data?.appforge} /> */}
      <div id="products-modelforge" className="scroll-mt-[90px]"><ProductsModelForge data={data?.modelforge} formConfig={data?.sdk_form} /></div>
      <div id="products-bench-to-volume" className="scroll-mt-[90px]"><ProductsBenchToVolume data={data?.bench_to_volume} /></div>
      {/* <SomFamily data={data?.som_family} /> */}
      <div id="full-picture"><ProductsFullPicture data={data?.full_picture} /></div>
      <div id="products-start-building" className="scroll-mt-[90px]">
        <ProductsStartBuilding
          data={data?.start_building}
          evalkitForm={data?.evalkit_form}
          waitlistForm={data?.waitlist_form}
        />
      </div>
    </main>
  );
}
