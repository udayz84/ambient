/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Metadata } from "next";
import { Dvk } from "@/components/dvk/Dvk";
import { getSingleType, getFooter } from "@/lib/strapi";
import { buildMetadata, type SeoData } from "@/lib/seo";
import { pageShareMetadata } from "@/lib/og-metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  let seo: SeoData | null = null;
  try {
    const data = await getSingleType<{ seo: SeoData | null }>(
      "dvk-page",
      ["seo"]
    );
    seo = data?.seo ?? null;
  } catch {
    seo = null;
  }
  return { ...buildMetadata(seo, {
    title: "Cranium Evaluation Kit | Ambient Scientific",
    description:
      "Validate real-time AI at microwatt power levels out of the box. The Cranium Evaluation Kit comes fully loaded with onboard sensors, rich I/O, and pre-integrated drivers.",
  }), ...pageShareMetadata("/evk") };
}

export default async function DvkPage() {
  let data: any = null;
  let footerData: any = null;
  try {
    const [dvkRes, footerRes] = await Promise.allSettled([
      getSingleType<any>("dvk-page", [
        "hero",
        "evalkit_form",
        { section: "inside_module", fields: ["image"], nested: ["specs"] },
        { section: "prototype", nested: ["cards"] },
        "appforge",
        { section: "demos", nested: ["demo_cards"], fields: ["phone_card"] },
        "modelforge",
        { section: "integrated_modules", nested: ["cards", "primary_button", "secondary_button"] },
        "seo",
      ]),
      getFooter<any>(),
    ]);
    if (dvkRes.status === "fulfilled") data = dvkRes.value;
    if (footerRes.status === "fulfilled") footerData = footerRes.value;
  } catch {
    data = null;
  }
  return (
    <Dvk
      data={data}
      formConfig={data?.evalkit_form}
      newsletterData={footerData?.newsletter}
    />
  );
}
