"use client";

import { gilroyMedium, interRegular } from "../hero/fonts";
import { TagBadge } from "../hero/TagBadge";
import { Corners } from "../shared/Corners";
import { SHOP_HERO } from "./shop-data";
import { ShopGhostCta, ShopGreenCta } from "./shop-shared";

export function ShopHero() {
  return (
    <section
      className="relative flex min-h-[720px] w-full flex-col items-center justify-center overflow-hidden bg-black pt-[136px] pb-[164px] sm:min-h-[780px] sm:pt-[144px] sm:pb-[172px] md:min-h-[760px] md:pt-[110px] md:pb-[116px] xl:min-h-[810px]"
      aria-label="Where to buy Ambient hardware"
    >
      {/* Shop hero background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        {/* Mobile portrait background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/shop/hero-bg-mobile.png"
          alt=""
          className="absolute inset-x-0 top-[10px] h-[calc(100%-10px)] w-full object-cover object-top opacity-95 md:hidden"
        />
        {/* Very subtle bottom edge blend on mobile */}
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0) 84%, rgba(0,0,0,0.88) 100%)",
          }}
        />
        {/* Desktop widescreen background */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/shop/hero-bg.png"
          alt=""
          className="absolute inset-0 hidden size-full object-cover object-center opacity-90 md:block"
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.65) 0%, rgba(0,0,0,0.1) 25%, rgba(0,0,0,0.1) 75%, #000000 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[340px] flex-col items-center gap-[16px] px-[16px] text-center sm:max-w-[480px] sm:gap-[22px] md:max-w-[520px] md:gap-[24px] md:px-[24px]">
        <TagBadge label={SHOP_HERO.tag} height={28} />

        <div className="relative w-fit px-[8px] py-[4px] sm:px-[10px] sm:py-[6px]">
          <Corners />
          <h1
            className={`${gilroyMedium.className} bg-clip-text text-[30px] leading-[34px] font-medium tracking-[-0.02em] text-transparent not-italic sm:text-[44px] sm:leading-[48px] md:text-[56px] md:leading-[62px]`}
            style={{
              backgroundImage:
                "linear-gradient(101.005deg, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            Get Ambient
            <br />
            hardware.
          </h1>
        </div>

        <p
          className={`${interRegular.className} max-w-[300px] text-[13px] leading-[20px] font-normal text-[#f0f0f0] opacity-85 sm:max-w-[420px] sm:text-[15px] sm:leading-[23px] md:max-w-[460px] md:text-[17px] md:leading-[26px]`}
        >
          {SHOP_HERO.subheading}
        </p>

        <div className="mt-[4px] flex w-full flex-col items-center justify-center gap-[10px] sm:mt-[8px] sm:w-auto sm:flex-row sm:gap-[16px]">
          <ShopGreenCta
            href={SHOP_HERO.primaryCta.href}
            external
            className="w-[220px] sm:w-[204px]"
          >
            {SHOP_HERO.primaryCta.label}
          </ShopGreenCta>
          <ShopGhostCta
            href={SHOP_HERO.secondaryCta.href}
            className="w-[220px] sm:w-[224px]"
          >
            {SHOP_HERO.secondaryCta.label}
          </ShopGhostCta>
        </div>
      </div>
    </section>
  );
}
