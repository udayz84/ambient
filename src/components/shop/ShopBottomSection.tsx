"use client";

import { gilroyMedium, interRegular } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { useFadeIn } from "../shared/useFadeIn";
import { FALLBACK_DAYLIGHT_COPY, SHOP_FOOTER_CTAS } from "./shop-data";
import { ShopGhostCta, ShopGreenCta } from "./shop-shared";

export function ShopBottomSection() {
  const { fadeRef, isVisible } = useFadeIn<HTMLElement>(0.05);
  const fadeCls = isVisible
    ? "animate-hero-text-fade-in opacity-0"
    : "translate-y-[25px] opacity-0";

  return (
    <section
      ref={fadeRef}
      className={`relative mx-auto flex w-full justify-center overflow-hidden bg-black px-[20px] py-[64px] md:px-[32px] md:py-[96px] ${fadeCls} transform-gpu`}
      aria-label="Contact us or choose how to buy"
    >
      {/* Subtle top hairline separator */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-px w-full max-w-[1204px] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      {/* Subtle ambient green glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[360px] w-[680px] -translate-x-1/2 -translate-y-1/2 opacity-70"
        style={{
          background:
            "radial-gradient(closest-side, rgba(83,216,36,0.14), rgba(83,216,36,0.04) 55%, transparent 78%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 flex w-full max-w-[720px] flex-col items-center gap-[20px] text-center">
        <div className="relative -m-[10px] w-fit max-w-full p-[10px]">
          <Corners />
          <h2
            className={`${gilroyMedium.className} bg-clip-text text-[26px] leading-[32px] font-medium text-transparent not-italic sm:text-[34px] sm:leading-[40px] md:text-[42px] md:leading-[48px]`}
            style={{
              backgroundImage:
                "linear-gradient(101.272deg, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            {FALLBACK_DAYLIGHT_COPY.heading}
          </h2>
        </div>

        <p
          className={`${interRegular.className} max-w-[600px] text-[14px] leading-[22px] font-normal text-[#f0f0f0] opacity-75 sm:text-[15px] sm:leading-[23px] md:text-[16px] md:leading-[24px]`}
        >
          {FALLBACK_DAYLIGHT_COPY.subheading}
        </p>

        <div className="mt-[8px] flex w-full flex-col items-center justify-center gap-[12px] sm:w-auto sm:flex-row sm:flex-wrap sm:gap-[16px]">
          <ShopGreenCta
            href={SHOP_FOOTER_CTAS.primary.href}
            external
            className="w-full sm:w-auto"
          >
            {SHOP_FOOTER_CTAS.primary.label}
          </ShopGreenCta>
          <ShopGhostCta
            href={FALLBACK_DAYLIGHT_COPY.ctaHref}
            className="w-full sm:w-auto"
          >
            {FALLBACK_DAYLIGHT_COPY.ctaLabel}
          </ShopGhostCta>
          <ShopGhostCta
            href={SHOP_FOOTER_CTAS.secondary.href}
            className="w-full sm:w-auto"
          >
            {SHOP_FOOTER_CTAS.secondary.label}
          </ShopGhostCta>
        </div>
      </div>
    </section>
  );
}
