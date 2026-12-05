import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { getSingleType } from "@/lib/strapi";
import { ElectronicaMunich2026 } from "@/components/electronica-munich-2026/ElectronicaMunich2026";

/* eslint-disable @typescript-eslint/no-explicit-any */

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata(null, {
    title: "CES 2027 | Ambient Scientific",
    description:
      "Join Ambient Scientific at CES 2027 in Las Vegas (Venetian Exhibit Suite 30-217) to experience always-on, ultra-low-power edge AI on real silicon.",
  });
}

const CES_CARD_OVERRIDES = [
  { stat: "90 Days", stat_label: "Fall Detection on a single charge" },
  { stat: ">98%", stat_label: "Assault recognition" },
  { stat: "2+ Years", stat_label: "Edge AI on one cell" },
];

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

  const baseCards =
    Array.isArray(winsData?.cards) && winsData.cards.length > 0
      ? winsData.cards
      : [{}, {}, {}];

  const cesWinsData = {
    ...(winsData ?? {}),
    heading: "Customers had a vision. We powered it.",
    cards: baseCards.map((card: any, i: number) => ({
      ...card,
      ...(CES_CARD_OVERRIDES[i] ?? {}),
    })),
  };

  return <ElectronicaMunich2026 winsData={cesWinsData} />;
}
