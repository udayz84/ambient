import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getSingleType } from "@/lib/strapi";
import { ElectronicaMunich2026 } from "@/components/electronica-munich-2026/ElectronicaMunich2026";
import { pageShareMetadata } from "@/lib/og-metadata";

/* eslint-disable @typescript-eslint/no-explicit-any */

export const revalidate = 300;

export async function generateMetadata(): Promise<Metadata> {
  return { ...buildMetadata(null, {
    title: "CES 2027 | Ambient Scientific",
    description:
      "Join Ambient Scientific at CES 2027 in Las Vegas (Venetian Exhibit Suite 30-217) to experience always-on, ultra-low-power edge AI on real silicon.",
  }), ...pageShareMetadata("/CES-2027") };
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
