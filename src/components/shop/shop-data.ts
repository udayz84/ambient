export const DIGIKEY_URL =
  "https://www.digikey.com/en/supplier-centers/ambient-scientific";

export const SHOP_HERO = {
  tag: "Where to Buy",
  heading: "Get Ambient hardware.",
  subheading:
    "Two ways to buy: order samples and evaluation kits online from DigiKey, or work with your regional distributor for volume and production. No distributor in your region? Talk to us.",
  primaryCta: {
    label: "Buy on DigiKey",
    href: DIGIKEY_URL,
  },
  secondaryCta: {
    label: "Find Your Distributor",
    href: "#distributors",
  },
  diagramRoutes: {
    centerLabel: "Ambient Module",
    centerSublabel: "GPX10 / SOM / DVK",
    digikeyTitle: "DigiKey · samples",
    digikeySub: "Evaluation kits & small quantities",
    distributorTitle: "Regional distributors · volume",
    distributorSub: "Production pricing & local support",
  },
} as const;

export const TWO_WAYS_SECTION = {
  heading: "Pick the route that fits your order.",
  cards: [
    {
      id: "samples",
      eyebrow: "Samples & Evaluation",
      icon: "cart" as const,
      title: "Buy on DigiKey.",
      description:
        "Order evaluation kits and small quantities online, shipped fast — the quickest way to get started and prototype.",
      ctaLabel: "Buy on DigiKey",
      ctaHref: DIGIKEY_URL,
      external: true,
    },
    {
      id: "volume",
      eyebrow: "Volume & Production",
      icon: "globe" as const,
      title: "Your regional distributor.",
      description:
        "For larger quantities, volume pricing, lead times, and local procurement support, order through a distributor in your region.",
      ctaLabel: "Find Your Distributor →",
      ctaHref: "#distributors",
      external: false,
    },
  ],
  fallbackPrefix: "Don’t see a distributor for your region below?",
  fallbackLinkLabel: "Contact Us",
  fallbackLinkHref: "/contact",
  fallbackSuffix: "and we’ll help you source.",
} as const;

export const DISTRIBUTOR_REGIONS = [
  "Japan",
  "India",
  "Singapore",
  "Israel",
  "Europe",
  "Australia & New Zealand",
] as const;

export type DistributorRegion = (typeof DISTRIBUTOR_REGIONS)[number];

export type MapNode = {
  region: DistributorRegion;
  x: number;
  y: number;
  labelSide: "left" | "right";
};

/**
 * Coordinates calibrated to public/contact/map-base.svg (1203.32 x 391.517).
 * Strictly limited to regions with named distributors below.
 */
export const DISTRIBUTOR_MAP_NODES: readonly MapNode[] = [
  { region: "Europe", x: 49, y: 26, labelSide: "left" },
  { region: "Israel", x: 56, y: 40, labelSide: "left" },
  { region: "India", x: 68, y: 48, labelSide: "left" },
  { region: "Singapore", x: 76, y: 59, labelSide: "right" },
  { region: "Japan", x: 88, y: 37, labelSide: "left" },
  { region: "Australia & New Zealand", x: 89, y: 79, labelSide: "left" },
];

export type Distributor = {
  id: string;
  name: string;
  monogram: string;
  logo?: string;
  regionLabel: string;
  regions: readonly DistributorRegion[];
  description: string;
  contactHref: string;
};

export const DISTRIBUTORS: readonly Distributor[] = [
  {
    id: "os-electronics",
    name: "OS Electronics",
    monogram: "OS",
    logo: "/ecosystem/partners/os-electronics.jpeg",
    regionLabel: "Japan",
    regions: ["Japan"],
    description: "Regional distribution support across Japan.",
    contactHref: "/contact",
  },
  {
    id: "dtds",
    name: "DTDS",
    monogram: "DT",
    logo: "/ecosystem/partners/dtds.jpg",
    regionLabel: "India, Singapore",
    regions: ["India", "Singapore"],
    description:
      "Distribution and procurement support across India and Singapore.",
    contactHref: "/contact",
  },
  {
    id: "onyx",
    name: "Onyx",
    monogram: "OX",
    logo: "/ecosystem/partners/onyx.jpeg",
    regionLabel: "India",
    regions: ["India"],
    description:
      "India-based distribution for evaluation, procurement, and regional access.",
    contactHref: "/contact",
  },
  {
    id: "cidev",
    name: "Cidev",
    monogram: "CD",
    logo: "/ecosystem/partners/cidev.jpeg",
    regionLabel: "Israel",
    regions: ["Israel"],
    description:
      "Regional buying support across Israel’s embedded and electronics ecosystem.",
    contactHref: "/contact",
  },
  {
    id: "astute",
    name: "Astute",
    monogram: "AS",
    logo: "/ecosystem/partners/astute.png",
    regionLabel: "Europe",
    regions: ["Europe"],
    description:
      "European distribution for silicon, modules, and evaluation hardware.",
    contactHref: "/contact",
  },
  {
    id: "endrich",
    name: "Endrich",
    monogram: "EN",
    regionLabel: "Europe",
    regions: ["Europe"],
    description: "Procurement and distribution across European markets.",
    contactHref: "/contact",
  },
  {
    id: "glyn",
    name: "Glyn",
    monogram: "GL",
    logo: "/ecosystem/partners/glyn.jpeg",
    regionLabel: "Australia & New Zealand",
    regions: ["Australia & New Zealand"],
    description: "Distribution across Australia and New Zealand.",
    contactHref: "/contact",
  },
];

export const DIRECTORY_COPY = {
  heading: "Find your distributor.",
  subheading:
    "Order Ambient products through a distributor in your region for availability, pricing, and local procurement support.",
  filterLabel: "Filter by Region",
  allRegionsLabel: "All Regions",
  ctaLabel: "Contact Distributor",
} as const;

export const FALLBACK_DAYLIGHT_COPY = {
  heading: "Don’t see your region?",
  subheading:
    "If there’s no distributor near you yet, reach out — we’ll help you get Ambient hardware and point you to the right buying option.",
  ctaLabel: "Contact Us",
  ctaHref: "/contact",
} as const;

export const SHOP_FOOTER_CTAS = {
  primary: {
    label: "Buy on DigiKey",
    href: DIGIKEY_URL,
  },
  secondary: {
    label: "Find Your Distributor",
    href: "#distributors",
  },
} as const;
