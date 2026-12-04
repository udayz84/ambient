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
      className={`relative z-20 mx-auto flex w-full justify-center bg-transparent px-[20px] pt-[32px] pb-[20px] min-[600px]:pb-0 min-[600px]:[margin-bottom:calc(-380px*var(--tablet-zoom,1))] md:px-[32px] md:pt-[48px] lg:mb-[-420px] ${fadeCls} transform-gpu`}
      aria-label="Contact us or choose how to buy"
    >
      <div className="relative flex w-full max-w-[780px] flex-col items-center px-[24px] py-[44px] text-center sm:px-[56px] sm:py-[54px]">
        {/* Ambient CTA card image + outline used across other pages */}
        <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            decoding="async"
            src="/technology/cta-card-bg.png"
            alt=""
            className="absolute inset-0 size-full object-fill"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            decoding="async"
            src="/technology/cta-card-outline.svg"
            alt=""
            className="absolute inset-0 size-full object-fill"
          />
        </div>

        <div className="relative z-10 flex w-full max-w-[640px] flex-col items-center gap-[18px]">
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
            className={`${interRegular.className} max-w-[560px] text-[14px] leading-[22px] font-normal text-[#f0f0f0] opacity-85 sm:text-[15px] sm:leading-[23px] md:text-[16px] md:leading-[24px]`}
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
      </div>
    </section>
  );
}
