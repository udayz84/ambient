"use client";

import Link from "next/link";
import { dmMono, gilroyMedium, interRegular } from "../hero/fonts";
import { TagBadge } from "../hero/TagBadge";
import { Corners } from "../shared/Corners";
import { useFadeIn } from "../shared/useFadeIn";
import { TWO_WAYS_SECTION } from "./shop-data";
import { ShopGreenCta, ShopRouteIcon } from "./shop-shared";

export function ShopWaysToBuy() {
  const { fadeRef, isVisible } = useFadeIn<HTMLElement>();
  const fadeCls = isVisible
    ? "animate-hero-text-fade-in opacity-0"
    : "translate-y-[25px] opacity-0";

  return (
    <section
      ref={fadeRef}
      className={`relative mx-auto flex w-full justify-center overflow-hidden bg-black py-[56px] md:py-[80px] ${fadeCls} transform-gpu`}
      aria-label="Two ways to buy"
    >
      {/* Subtle top hairline separator */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-px w-full max-w-[1204px] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      {/* Ambient green glow behind glassmorphic cards */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[55%] left-1/2 h-[380px] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-60"
        style={{
          background:
            "radial-gradient(closest-side, rgba(83,216,36,0.1), rgba(83,216,36,0.02) 60%, transparent 80%)",
        }}
      />

      <div className="relative z-10 flex w-full max-w-[1204px] flex-col items-center gap-[28px] px-[20px] sm:gap-[36px] md:px-[32px] xl:px-0">
        <div className="flex flex-col items-center gap-[14px]">
          <TagBadge label="Two Ways to Buy" />
          <div className="relative w-fit max-w-full px-[14px] py-[6px]">
            <h2
              className={`${gilroyMedium.className} bg-clip-text text-center text-[26px] leading-[32px] font-medium text-transparent not-italic sm:text-[34px] sm:leading-[40px] md:text-[42px] md:leading-[48px]`}
              style={{
                backgroundImage:
                  "linear-gradient(101.272deg, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
            >
              {TWO_WAYS_SECTION.heading}
            </h2>
            <Corners />
          </div>
        </div>

        {/* Two glassmorphic cards matching homepage MeasuredProofCard styling */}
        <div className="grid w-full grid-cols-1 gap-[20px] md:grid-cols-2 md:gap-[24px]">
          {TWO_WAYS_SECTION.cards.map((card) => (
            <article
              key={card.id}
              className="group relative flex flex-col justify-between border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(14,18,14,0.55)] p-[22px] backdrop-blur-[12px] transition-[border-color,box-shadow] duration-300 hover:border-[rgba(83,216,36,0.45)] hover:shadow-[0px_20px_48px_0px_rgba(83,216,36,0.12)] max-[1023px]:border max-[1023px]:border-white/20 sm:p-[28px] md:p-[36px]"
            >
              <Corners />

              <div className="relative z-10 flex flex-col items-start gap-[16px] sm:gap-[18px]">
                <div className="flex w-full items-center justify-between gap-[12px]">
                  <span
                    className={`${dmMono.className} inline-flex min-h-[24px] items-center gap-[6px] border-[0.5px] border-solid border-[rgba(83,216,36,0.35)] bg-[rgba(83,216,36,0.08)] px-[10px] py-[3px] text-[10px] leading-[14px] tracking-[0.6px] text-[#a9e28c] uppercase sm:text-[11px]`}
                  >
                    <span className="size-[4px] shrink-0 rounded-full bg-[#53d824]" aria-hidden />
                    {card.eyebrow}
                  </span>
                  <div className="flex size-[44px] shrink-0 items-center justify-center border-[0.5px] border-[rgba(255,255,255,0.14)] bg-white/[0.03] transition-colors group-hover:border-[rgba(83,216,36,0.35)] sm:size-[48px]">
                    <ShopRouteIcon kind={card.icon} className="size-[26px] sm:size-[30px]" />
                  </div>
                </div>

                <h3
                  className={`${gilroyMedium.className} text-[22px] leading-[28px] font-medium text-white sm:text-[24px] sm:leading-[30px] md:text-[28px] md:leading-[34px]`}
                >
                  {card.title}
                </h3>

                <div className="relative h-[1px] w-[151.832px] max-w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/measured-proof/line-88.svg"
                    alt=""
                    className="block size-full max-w-none"
                    aria-hidden
                  />
                </div>

                <p
                  className={`${interRegular.className} text-[14px] leading-[22px] font-normal text-[#f0f0f0] opacity-85 sm:text-[15px] sm:leading-[23px] md:text-[16px] md:leading-[24px]`}
                >
                  {card.description}
                </p>
              </div>

              <div className="relative z-10 mt-[24px] sm:mt-[28px]">
                <ShopGreenCta
                  href={card.ctaHref}
                  external={card.external}
                  className="w-full sm:w-auto"
                >
                  {card.ctaLabel}
                </ShopGreenCta>
              </div>
            </article>
          ))}
        </div>

        {/* Fallback line below cards */}
        <p
          className={`${interRegular.className} text-center text-[14px] leading-[21px] text-[#a4a4a4] md:text-[15px]`}
        >
          {TWO_WAYS_SECTION.fallbackPrefix}{" "}
          <Link
            href={TWO_WAYS_SECTION.fallbackLinkHref}
            className="border-b border-[rgba(169,226,140,0.5)] text-[#a9e28c] transition-colors hover:text-[#53d824]"
          >
            {TWO_WAYS_SECTION.fallbackLinkLabel}
          </Link>{" "}
          {TWO_WAYS_SECTION.fallbackSuffix}
        </p>
      </div>
    </section>
  );
}
