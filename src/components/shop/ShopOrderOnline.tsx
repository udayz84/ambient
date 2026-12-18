"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import Link from "next/link";
import { dmMono, gilroyMedium, interRegular } from "../hero/fonts";
import { TagBadge } from "../hero/TagBadge";
import { UpcomingProductsModal } from "../hero/UpcomingProductsModal";
import { Corners } from "../shared/Corners";
import { useFadeIn } from "../shared/useFadeIn";
import {
  BENCH_CARD,
  BENCH_IMAGE_VIGNETTE,
  BENCH_TITLE_GRADIENT,
  DEV_CHIP_BG,
} from "../products-page/products-data";
import { ShopGreenCta } from "./shop-shared";

const DIGIKEY_NURASENSE_EVK_URL =
  "https://www.digikey.com/en/products/detail/ambient-scientific/CRT6P1GPX10S11/28771118";

type OrderCard = {
  id: string;
  chipLabel: string;
  title: string;
  description: string;
  detailLabel: string;
  detailText: string;
  availabilityText: string;
  image: string;
  datasheetLabel: string;
  datasheetHref?: string;
  datasheetExternal?: boolean;
  datasheetComingSoon?: boolean;
  ctaLabel: string;
  ctaHref?: string;
  ctaExternal?: boolean;
  comingSoon?: boolean;
  opensNotifyModal?: boolean;
};

const ORDER_ONLINE_CARDS: readonly OrderCard[] = [
  {
    id: "gpx10-pro",
    chipLabel: "Scale",
    title: "GPX10 Pro",
    description:
      "The core processor. The ultra-low-power, always-on edge-AI chip at the heart of every Ambient design.",
    detailLabel: "Key specs",
    detailText:
      "512 GOPS · 10 programmable AI cores · always-on sensor fusion · <100 µW anomaly detection.",
    availabilityText: "Bare silicon · Sampled direct / under NDA",
    image: "/products page/3.png",
    datasheetLabel: "Datasheet",
    datasheetHref: "/shop/GPx10Pro_Datasheet_2026_V4.pdf",
    datasheetExternal: true,
    ctaLabel: "Request Samples →",
    ctaHref: "/contact#sales-form",
  },
  {
    id: "nurasense-evk",
    chipLabel: "Evaluate",
    title: "NuraSense EVK",
    description:
      "Evaluate sensing. Sensor-fusion evaluation kit for always-on anomaly detection and biosignal / sensing use cases.",
    detailLabel: "In the box",
    detailText:
      "NuraSense EVK board, onboard sensors, sample models, and documentation.",
    availabilityText: "Available on DigiKey · View live price & stock",
    image: "/shop/nurasense-evk.jpg",
    datasheetLabel: "Datasheet",
    datasheetHref: "/shop/NuraSense_Board_Datasheet_V1.pdf",
    datasheetExternal: true,
    ctaLabel: "Buy on DigiKey →",
    ctaHref: DIGIKEY_NURASENSE_EVK_URL,
    ctaExternal: true,
  },
  {
    id: "soms",
    chipLabel: "Integrate",
    title: "SOMs (System-on-Modules)",
    description:
      "Production-ready modules. Drop-in System-on-Modules that integrate GPX10 Pro with memory, sensors, and power for faster time-to-production.",
    detailLabel: "Status",
    detailText:
      "Coming soon — register to be notified when they’re available.",
    availabilityText: "Pre-production · Waitlist open",
    image: "/som/right.png",
    datasheetLabel: "Coming Soon",
    datasheetComingSoon: true,
    ctaLabel: "Notify Me →",
    comingSoon: true,
    opensNotifyModal: true,
  },
];

export function ShopOrderOnline() {
  const { fadeRef, isVisible } = useFadeIn<HTMLElement>();
  const [notifyOpen, setNotifyOpen] = useState(false);

  const fadeCls = isVisible
    ? "animate-hero-text-fade-in opacity-0"
    : "translate-y-[25px] opacity-0";

  return (
    <>
      <section
        ref={fadeRef}
        id="order-online"
        className={`relative mx-auto flex w-full justify-center overflow-hidden bg-black py-[56px] md:py-[80px] ${fadeCls} transform-gpu`}
        aria-label="Order online, straight from the source"
      >
        {/* Subtle top hairline separator */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-1/2 h-px w-full max-w-[1204px] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />

        <div className="relative z-10 flex w-full max-w-[1204px] flex-col items-center px-[20px] md:px-[32px] xl:px-0">
          {/* Section title — matching ProductsBenchToVolume */}
          <div className="flex max-w-[800px] flex-col items-center gap-[18px] text-center sm:gap-[24px]">
            <TagBadge label="Order Online" />
            <div className="relative w-fit max-w-full px-[14px] py-[6px]">
              <Corners />
              <h2
                className={`${gilroyMedium.className} bg-clip-text text-center text-[28px] leading-[34px] font-medium text-transparent not-italic sm:text-[38px] sm:leading-[44px] md:text-[46px] md:leading-[49px]`}
                style={{
                  backgroundImage: BENCH_TITLE_GRADIENT,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                }}
              >
                Order online, straight from the source.
              </h2>
            </div>
            <p
              className={`${interRegular.className} max-w-[760px] text-center text-[14px] leading-[22px] font-normal text-[#f0f0f0] opacity-65 not-italic sm:text-[16px] sm:leading-[24px]`}
            >
              Evaluation kits and dev boards you can buy today — each button
              takes you to that exact product page, not a search.
            </p>
          </div>

          {/* Three glassmorphic product cards */}
          <div className="mt-[36px] grid w-full grid-cols-1 items-stretch gap-[20px] md:mt-[45px] md:grid-cols-3 md:gap-[24px]">
            {ORDER_ONLINE_CARDS.map((card) => (
              <article
                key={card.id}
                className={`relative flex flex-col overflow-clip border-[0.5px] border-solid px-[20px] pt-[20px] pb-[28px] ${
                  card.comingSoon ? "opacity-90" : ""
                }`}
                style={{
                  backgroundColor: card.comingSoon
                    ? "rgba(0,0,0,0.65)"
                    : BENCH_CARD.bg,
                  borderColor: card.comingSoon
                    ? "rgba(240,240,240,0.12)"
                    : BENCH_CARD.border,
                }}
              >
                <Corners />

                {/* Image box with vignette */}
                <div
                  className="relative flex h-[260px] w-full shrink-0 items-center justify-center overflow-hidden rounded-[6px] border border-solid p-[6px] sm:h-[300px] lg:h-[327px]"
                  style={{
                    borderColor: card.comingSoon
                      ? "rgba(226,167,64,0.28)"
                      : BENCH_CARD.imageBorder,
                    backgroundImage: BENCH_IMAGE_VIGNETTE,
                  }}
                >
                  <img
                    loading="lazy"
                    decoding="async"
                    src={card.image}
                    alt={card.title}
                    className="size-full max-w-none rounded-[6px] object-contain mix-blend-lighten"
                  />
                </div>

                {/* Content — chip + title + description + specs + availability */}
                <div className="relative mt-[20px] flex flex-1 flex-col items-start gap-[10px] not-italic">
                  <div className="flex flex-wrap items-center gap-[8px]">
                    <div
                      className={`${dmMono.className} relative inline-flex h-[26px] shrink-0 items-center justify-center overflow-clip px-[18px]`}
                      style={{ backgroundColor: DEV_CHIP_BG }}
                    >
                      <Corners />
                      <div className="absolute top-1/2 left-[7px] h-[12px] w-[2px] -translate-y-1/2 bg-white opacity-60" />
                      <span className="text-[13px] leading-[20px] font-normal tracking-[-0.3px] whitespace-nowrap text-[#ecfae5] uppercase">
                        {card.chipLabel}
                      </span>
                      <div className="absolute top-1/2 right-[7px] h-[12px] w-[2px] -translate-y-1/2 bg-white opacity-60" />
                    </div>
                    {card.comingSoon && (
                      <span
                        className={`${dmMono.className} inline-flex h-[26px] items-center border border-[#E2A740]/50 bg-[#E2A740]/10 px-[10px] text-[11px] tracking-[0.06em] whitespace-nowrap text-[#E2A740] uppercase`}
                      >
                        Coming soon
                      </span>
                    )}
                  </div>

                  <h3
                    className={`${gilroyMedium.className} text-[22px] leading-[28px] font-medium text-white`}
                  >
                    {card.title}
                  </h3>

                  <p
                    className={`${interRegular.className} w-full text-[15px] leading-[23px] font-normal text-[rgba(240,240,240,0.68)] [word-break:break-word]`}
                  >
                    {card.description}
                  </p>

                  <div className="mt-[4px] w-full border-t border-white/10 pt-[12px]">
                    <p
                      className={`${dmMono.className} text-[11px] leading-[16px] tracking-[0.06em] text-[#a9e28c] uppercase`}
                    >
                      {card.detailLabel}
                    </p>
                    <p
                      className={`${interRegular.className} mt-[4px] text-[13px] leading-[20px] font-normal text-[#d8dcd6]`}
                    >
                      {card.detailText}
                    </p>
                  </div>

                  <p
                    className={`${dmMono.className} mt-[2px] text-[11px] leading-[16px] tracking-[0.04em] ${
                      card.comingSoon
                        ? "text-[#E2A740]/85"
                        : "text-[#f0f0f0]/60"
                    }`}
                  >
                    {card.availabilityText}
                  </p>
                </div>

                {/* Footer actions: secondary Datasheet link + primary CTA */}
                <div className="mt-auto flex flex-wrap items-center gap-[12px] pt-[22px]">
                  {card.datasheetComingSoon ? (
                    <span
                      aria-disabled="true"
                      title="Datasheet coming soon"
                      className={`${gilroyMedium.className} relative inline-flex h-[48px] shrink-0 cursor-not-allowed items-center justify-center border-[0.5px] border-solid border-[rgba(240,240,240,0.16)] bg-[rgba(255,255,255,0.03)] px-[16px] text-[14px] leading-[20px] font-medium whitespace-nowrap text-white/45 uppercase`}
                    >
                      <Corners />
                      {card.datasheetLabel}
                    </span>
                  ) : card.datasheetExternal ? (
                    <a
                      href={card.datasheetHref || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${gilroyMedium.className} relative inline-flex h-[48px] shrink-0 items-center justify-center border-[0.5px] border-solid border-[rgba(240,240,240,0.25)] bg-[rgba(226,241,202,0.08)] px-[16px] text-[14px] leading-[20px] font-medium whitespace-nowrap text-white uppercase transition-colors hover:bg-[rgba(226,241,202,0.16)]`}
                    >
                      <Corners />
                      {card.datasheetLabel}
                    </a>
                  ) : (
                    <Link
                      href={card.datasheetHref || "#"}
                      className={`${gilroyMedium.className} relative inline-flex h-[48px] shrink-0 items-center justify-center border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(226,241,202,0.05)] px-[16px] text-[14px] leading-[20px] font-medium whitespace-nowrap text-white/75 uppercase transition-colors hover:bg-[rgba(226,241,202,0.12)] hover:text-white`}
                    >
                      <Corners />
                      {card.datasheetLabel}
                    </Link>
                  )}

                  {card.opensNotifyModal ? (
                    <ShopGreenCta
                      onClick={() => setNotifyOpen(true)}
                      className="min-w-[170px] flex-1"
                    >
                      {card.ctaLabel}
                    </ShopGreenCta>
                  ) : (
                    <ShopGreenCta
                      href={card.ctaHref || "#"}
                      external={card.ctaExternal}
                      className="min-w-[170px] flex-1"
                    >
                      {card.ctaLabel}
                    </ShopGreenCta>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Fallback line */}
          <p
            className={`${interRegular.className} mt-[28px] text-center text-[14px] leading-[22px] text-[#f0f0f0]/75 sm:text-[15px]`}
          >
            Need volume, or a part that isn’t listed online?{" "}
            <Link
              href="/contact#sales-form"
              className="text-[#53d824] underline decoration-[#53d824]/50 underline-offset-4 transition-colors hover:text-[#6ced3f]"
            >
              Talk to Sales
            </Link>
          </p>
        </div>
      </section>

      <UpcomingProductsModal
        isOpen={notifyOpen}
        onClose={() => setNotifyOpen(false)}
        formContext="som-waitlist"
      />
    </>
  );
}
