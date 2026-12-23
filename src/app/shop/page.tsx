import type { Metadata } from "next";
import { ShopPage } from "@/components/shop/ShopPage";
import { buildMetadata } from "@/lib/seo";
import { pageShareMetadata } from "@/lib/og-metadata";

export const metadata: Metadata = { ...buildMetadata(null, {
  title: "Where to Buy",
  description:
    "Order Ambient hardware samples and evaluation kits on DigiKey, or connect with your regional distributor for volume and production.",
}), ...pageShareMetadata("/shop") };

export default function ShopRoute() {
  return <ShopPage />;
}
