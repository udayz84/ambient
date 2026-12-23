import type { Metadata } from "next";
import { ApplicationsPageHero } from "@/components/applications-page/ApplicationsPageHero";
import { ApplicationsPageDvk } from "@/components/applications-page/ApplicationsPageDvk";
import { ApplicationsPageContinuum } from "@/components/applications-page/ApplicationsPageContinuum";
import { ApplicationsPageArticles } from "@/components/applications-page/ApplicationsPageArticles";
import { ApplicationsPageWins } from "@/components/applications-page/ApplicationsPageWins";
import { ApplicationsPageSom } from "@/components/applications-page/ApplicationsPageSom";
import { ApplicationsPageModelZoo } from "@/components/applications-page/ApplicationsPageModelZoo";
import { TabletScaleInit } from "@/components/shared/TabletScaleInit";
import { getSingleType } from "@/lib/strapi";
import { buildMetadata, type SeoData } from "@/lib/seo";
import { pageShareMetadata } from "@/lib/og-metadata";

export async function generateMetadata(): Promise<Metadata> {
  let seo: SeoData | null = null;
  try {
    const data = await getSingleType<{ seo: SeoData | null }>(
      "applications-page",
      ["seo"]
    );
    seo = data?.seo ?? null;
  } catch {
    seo = null;
  }
  return { ...buildMetadata(seo, {
    title: "Applications | Ambient Scientific",
    description:
      "From microwatt edge sensors running on coin cells to air-cooled high-performance compute arrays, the GPX architecture scales seamlessly across the physical world.",
  }), ...pageShareMetadata("/applications") };
}

export default async function ApplicationsPage() {
  let data: any = null;
  try {
    data = await getSingleType<any>("applications-page", [
      "hero",
      { section: "death_of_hardware_tradeoffs", fields: ["carousel_images"], nested: ["features"] },
      { section: "continuum", nested: ["cards"] },
      { section: "articles", nested: ["articles"] },
      { section: "wins", fields: ["cards.image"], nested: ["cards.buttons"] },
      { section: "som", fields: ["primary_button", "secondary_button"], nested: ["cards"] },
      "seo",
    ]);
  } catch {
    data = null;
  }

  return (
    <main className="flex w-full flex-col overflow-x-clip bg-black">
      <TabletScaleInit />
      {data?.hero && (
        <div id="applications-hero" className="scroll-mt-[90px]">
          <ApplicationsPageHero data={data.hero} />
        </div>
      )}
      {data?.death_of_hardware_tradeoffs && (
        <div id="applications-dvk" className="scroll-mt-[90px]">
          <ApplicationsPageDvk data={data.death_of_hardware_tradeoffs} />
        </div>
      )}
      {data?.continuum && (
        <div id="applications-continuum" className="scroll-mt-[90px]">
          <ApplicationsPageContinuum data={data.continuum} />
        </div>
      )}
      {data?.articles && (
        <div id="applications-articles" className="scroll-mt-[90px]">
          <ApplicationsPageArticles data={data.articles} />
        </div>
      )}
      {data?.wins && (
        <div id="applications-wins" className="scroll-mt-[90px]">
          <ApplicationsPageWins data={data.wins} />
        </div>
      )}
      <div id="applications-model-zoo" className="scroll-mt-[90px]">
        <ApplicationsPageModelZoo variant="strip" />
      </div>
      {data?.som && (
        <div id="applications-som" className="scroll-mt-[90px]">
          <ApplicationsPageSom data={data.som} />
        </div>
      )}
    </main>
  );
}
