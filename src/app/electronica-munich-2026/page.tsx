import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getSingleType } from "@/lib/strapi";
import { ElectronicaMunich2026 } from "@/components/electronica-munich-2026/ElectronicaMunich2026";

/* eslint-disable @typescript-eslint/no-explicit-any */

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(null, {
    title: "Electronica Munich 2026 | Ambient Scientific",
    description:
      "Join Ambient Scientific at Electronica Munich 2026 to experience breakthroughs in ultra-low-power edge AI processors and solutions.",
  });
}

export default async function ElectronicaMunich2026Page() {
  // Case Studies: fetch applications-page wins so all pages share the same
  // content and images (same fetch as the homepage).
  let winsData: any = null;
  try {
    const appData = await getSingleType<any>("applications-page", [
      { section: "wins", nested: ["cards"] },
    ]);
    winsData = appData?.wins || null;
  } catch {
    winsData = null;
  }

  return <ElectronicaMunich2026 winsData={winsData} />;
}
