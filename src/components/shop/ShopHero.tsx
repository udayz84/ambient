"use client";

import { DNA_BG_GRADIENT } from "../careers/careers-shared";
import { gilroyMedium, interRegular } from "../hero/fonts";
import { TagBadge } from "../hero/TagBadge";
import { Corners } from "../shared/Corners";
import { SHOP_HERO } from "./shop-data";
import { ShopGhostCta, ShopGreenCta } from "./shop-shared";

export function ShopHero() {
  return (
    <section
      className="relative -mt-[78px] flex min-h-[540px] w-full flex-col items-center justify-center overflow-hidden bg-black pt-[144px] pb-[80px] sm:min-h-[640px] sm:pt-[172px] sm:pb-[104px] md:min-h-[720px] md:pt-[196px] md:pb-[124px]"
      aria-label="Where to buy Ambient hardware"
    >
      {/* Careers concentric green ripple background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/careers/dna-section-bg.png"
          alt=""
          className="absolute inset-0 size-full object-cover object-center opacity-90"
        />
        <div
          className="absolute inset-0"
          style={{ backgroundImage: DNA_BG_GRADIENT }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 24%, rgba(0,0,0,0) 76%, #000000 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[860px] flex-col items-center gap-[24px] px-[20px] text-center sm:gap-[28px] md:px-[32px]">
        <TagBadge label={SHOP_HERO.tag} height={30} />

        <div className="relative -m-[12px] w-fit max-w-full p-[12px] sm:-m-[16px] sm:p-[16px]">
          <Corners />
          <h1
            className={`${gilroyMedium.className} bg-clip-text text-[38px] leading-[42px] font-medium tracking-[-0.02em] text-transparent not-italic sm:text-[52px] sm:leading-[58px] md:text-[64px] md:leading-[70px]`}
            style={{
              backgroundImage:
                "linear-gradient(101.005deg, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            {SHOP_HERO.heading}
          </h1>
        </div>

        <p
          className={`${interRegular.className} max-w-[660px] text-[15px] leading-[24px] font-normal text-[#f0f0f0] opacity-80 sm:text-[17px] sm:leading-[26px] md:text-[18px] md:leading-[28px]`}
        >
          {SHOP_HERO.subheading}
        </p>

        <div className="mt-[8px] flex w-full flex-col items-center justify-center gap-[12px] sm:mt-[12px] sm:w-auto sm:flex-row sm:gap-[18px]">
          <ShopGreenCta
            href={SHOP_HERO.primaryCta.href}
            external
            className="w-full sm:w-[216px]"
          >
            {SHOP_HERO.primaryCta.label}
          </ShopGreenCta>
          <ShopGhostCta
            href={SHOP_HERO.secondaryCta.href}
            className="w-full sm:w-[236px]"
          >
            {SHOP_HERO.secondaryCta.label}
          </ShopGhostCta>
        </div>
      </div>
    </section>
  );
}
