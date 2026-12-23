import type { Metadata } from "next";
import { TechnologyPageHero } from "@/components/technology-page/TechnologyPageHero";
import { TechnologyPageProblem } from "@/components/technology-page/TechnologyPageProblem";
import { TechnologyPageArchitecture } from "@/components/technology-page/TechnologyPageArchitecture";
import { TechnologyPageModes } from "@/components/technology-page/TechnologyPageModes";
import { TechnologyPageGraph } from "@/components/technology-page/TechnologyPageGraph";
import { TechnologyPageSilicon } from "@/components/technology-page/TechnologyPageSilicon";
import { TechnologyPageEfficiency } from "@/components/technology-page/TechnologyPageEfficiency";
import { TechnologyPageBottomCta } from "@/components/technology-page/TechnologyPageBottomCta";
import { TabletScaleInit } from "@/components/shared/TabletScaleInit";
import { getSingleType } from "@/lib/strapi";
import { buildMetadata, type SeoData } from "@/lib/seo";
import { pageShareMetadata } from "@/lib/og-metadata";

export async function generateMetadata(): Promise<Metadata> {
  let seo: SeoData | null = null;
  try {
    const data = await getSingleType<{ seo: SeoData | null }>(
      "technology-page",
      ["seo"]
    );
    seo = data?.seo ?? null;
  } catch {
    seo = null;
  }
  return { ...buildMetadata(seo, {
    title: "Technology | Ambient Scientific",
    description:
      "The GPX architecture energy-aware AI processing technology from Ambient Scientific.",
  }), ...pageShareMetadata("/technology") };
}

export default async function TechnologyPage() {
  let data: any = null;
  try {
    data = await getSingleType<any>("technology-page", [
      "hero",
      { section: "problem", nested: ["comparison_cards"] },
      "architecture",
      { section: "pillars", nested: ["pillars"] },
      "modes",
      { section: "graph", nested: ["labels"], fields: ["primary_button", "secondary_button"] },
      "silicon",
      "efficiency",
      "bottom_cta",
      "seo",
      "brief_form",
    ]);
  } catch {
    data = null;
  }
  return (
    <main className="flex w-full flex-col overflow-x-clip bg-black">
      <TabletScaleInit />
      <div id="technology-hero" className="scroll-mt-[90px]">
        <TechnologyPageHero data={data?.hero} config={data?.brief_form} />
      </div>
      <div id="technology-problem" className="scroll-mt-[90px]">
        <TechnologyPageProblem data={data?.problem} />
      </div>
      <div id="technology-architecture" className="scroll-mt-[90px]">
        <TechnologyPageArchitecture
          data={data?.architecture}
          pillarsData={data?.pillars}
        />
      </div>
      <div id="technology-modes" className="scroll-mt-[90px]">
        <TechnologyPageModes data={data?.modes} />
      </div>
      <div id="technology-graph" className="scroll-mt-[90px]">
        <TechnologyPageGraph data={data?.graph} />
      </div>
      <div id="technology-efficiency" className="scroll-mt-[90px]">
        <TechnologyPageEfficiency data={data?.efficiency} />
      </div>
      <div id="technology-silicon" className="scroll-mt-[90px]">
        <TechnologyPageSilicon data={data?.silicon} />
      </div>
      <div id="technology-bottom-cta" className="scroll-mt-[90px]">
        <TechnologyPageBottomCta data={data?.bottom_cta} config={data?.brief_form} />
      </div>
    </main>
  );
}
