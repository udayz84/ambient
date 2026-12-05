"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import { gilroyMedium, interRegular, dmMono } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { DvkHero } from "./DvkHero";
import { DvkScrollIndicator } from "./DvkScrollIndicator";
import { SomInsideModule } from "@/components/som-page/SomInsideModule";
import { SomPrototypeTitleDesktop, SomPrototypeTitleMobile } from "@/components/som-page/SomPrototypeTitle";
import { UpcomingProductsModal } from "../hero/UpcomingProductsModal";
import { TagBadge } from "../hero/TagBadge";
import { TabletScaleInit } from "@/components/shared/TabletScaleInit";
import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";

import { ModelZooAppForge } from "@/components/model-zoo/ModelZooAppForge";
import { DvkDemos } from "./DvkDemos";
import { DEMO_CARDS, PHONE_CARD_FALLBACK } from "./DvkDemosCards";
import { DvkModelForge } from "./DvkModelForge";
import { DvkComingSoon } from "./DvkComingSoon";
import { DvkIntegratedModules } from "./DvkIntegratedModules";
import { NewsletterSignup } from "@/components/site-footer/NewsletterSignup";
import { mediaUrl } from "@/lib/strapi";
import {
  CORNER_LEFT,
  CORNER_RIGHT,
  DEMOS_TITLE_GRADIENT_MOBILE,
  HERO_IMAGE_OVERLAY_MOBILE,
  HERO_TITLE_GRADIENT_MOBILE,
  MODELFORGE_TITLE_GRADIENT_MOBILE,
  PRIMARY_CTA_INSET,
  PRIMARY_CTA_SHADOW,
} from "./dvk-data";

/**
 * Figma 2761:2971 — Cranium Evaluation Kit (DVK) page.
 * Desktop hero canvas is 1442 wide / 658 tall; hardware stack frame is 1232 wide.
 */
const DVK_DESKTOP_HEIGHT = 658;

import { GreenCtaCorners } from "../shared/GreenCtaCorners";

const DVK_APP_FORGE_STEPS = [
  { title: "Pair over BLE", description: "Connect the app to your eval board in a tap." },
  { title: "Flash a demo instantly", description: "Push VAD, gesture recognition, fall detection, and more to the board." },
  { title: "See it live", description: "Watch AI inference results stream to your phone in real time." },
];

const DVK_APP_FORGE_PROPS = {
  steps: DVK_APP_FORGE_STEPS,
  hideArticleCard: true,
  storeButtonsUnderSteps: true,
  bothStoresComingSoon: true,
};

export function Dvk({
  data,
  formConfig,
  newsletterData,
}: {
  data?: any;
  formConfig?: any;
  newsletterData?: any;
}) {
  return (
    <main className="flex w-full flex-col overflow-x-clip bg-black">
      <TabletScaleInit />

      {/* Hero Section — Desktop & Tablet (>=600px) */}
      <div
        id="dvk-hero"
        className="relative mx-auto -mt-[78px] hidden w-full justify-center overflow-x-clip bg-black min-[600px]:flex"
        data-node-id="2761:2971"
        data-name="Hero Section"
      >
        <TabletScaleCanvas className="relative flex w-[1442px] max-w-[1442px] shrink-0 h-[658px]">
          <div className="relative w-full h-full">
            {data?.hero ? <DvkHero data={data.hero} formConfig={formConfig} /> : null}
            <DvkScrollIndicator />
          </div>
        </TabletScaleCanvas>
      </div>

      {/* Hero Section — Mobile (<600px) */}
      <DvkHeroMobile data={data?.hero} formConfig={formConfig} />

      {/* Hardware stack / inside module (hidden on mobile, visible >=600px) */}
      <div id="dvk-content" className="relative mx-auto w-full bg-black hidden min-[600px]:block">
        {data?.inside_module ? (
          <SomInsideModule
            data={data.inside_module}
            hideMobile
          />
        ) : null}
      </div>

      {/* Prototype Section (each has internal >=600px / <600px split) */}
      <div id="dvk-prototype">
        <SomPrototypeTitleDesktop data={data?.prototype} />
        <SomPrototypeTitleMobile data={data?.prototype} />
      </div>

      {/* Demos Section — Desktop & Tablet (>=600px) */}
      <div id="dvk-demos" className="relative mx-auto hidden w-full justify-center overflow-x-clip bg-black min-[600px]:flex">
        <TabletScaleCanvas className="relative flex w-[1440px] max-w-[1440px] shrink-0 justify-center">
          <div className="mx-auto w-[1440px] pt-[80px] pb-[64px] flex justify-center">
            {data?.demos ? <DvkDemos data={data.demos} /> : null}
          </div>
        </TabletScaleCanvas>
      </div>

      {/* Demos Section — Mobile (<600px) */}
      <DvkDemosMobile data={data?.demos} />

      {/* Application Forge section — Desktop & Tablet (>=600px) */}
      <div id="dvk-app-forge" className="hidden w-full justify-center overflow-x-clip bg-black min-[600px]:flex">
        <TabletScaleCanvas className="relative flex w-[1440px] max-w-[1440px] shrink-0 justify-center">
          <div className="w-[1440px]">
            <ModelZooAppForge data={data?.appforge} formConfig={formConfig} {...DVK_APP_FORGE_PROPS} />
          </div>
        </TabletScaleCanvas>
      </div>

      {/* Application Forge section — Mobile (<600px) */}
      <div className="w-full bg-black min-[600px]:hidden">
        <ModelZooAppForge data={data?.appforge} formConfig={formConfig} {...DVK_APP_FORGE_PROPS} />
      </div>

      {/* ModelForge section — Desktop & Tablet (>=600px) */}
      <div id="dvk-modelforge" className="relative mx-auto hidden w-full justify-center overflow-x-clip bg-black min-[600px]:flex">
        <TabletScaleCanvas className="relative flex w-[1440px] max-w-[1440px] shrink-0 justify-center">
          <div className="mx-auto w-[1440px] pb-[80px]">
            {data?.modelforge ? <DvkModelForge data={data.modelforge} /> : null}
          </div>
        </TabletScaleCanvas>
      </div>

      {/* ModelForge section — Mobile (<600px) */}
      <DvkModelForgeMobile data={data?.modelforge} />

      {/* Coming Soon section */}
      <div id="dvk-coming-soon">
        <DvkComingSoon data={data?.coming_soon} />
      </div>

      {/* Integrated Modules Section (shared, with TabletScaleCanvas for >=600px internally) */}
      <div id="dvk-integrated-modules">
        {data?.integrated_modules ? (
          <DvkIntegratedModules data={data.integrated_modules} />
        ) : null}
      </div>

      {/* Subscribe Newsletter Section — Single card centered, aligned, and responsive */}
      <section
        id="dvk-newsletter"
        className="relative z-20 hidden min-[600px]:flex w-full justify-center bg-transparent px-[24px] pt-[80px] pb-[48px] mb-0 min-[600px]:pb-0 min-[600px]:[margin-bottom:calc(-400px*var(--tablet-zoom,1))] min-[600px]:px-0"
        aria-label="Subscribe to our newsletter"
      >
        <NewsletterSignup data={newsletterData} />
      </section>
    </main>
  );
}

/**
 * Figma 4059:10006 — mobile hero banner (393×700 canvas).
 * Rendered below the 78px navbar (-mt pulls the section under it), so every
 * design y-coordinate is offset by +78. All children absolutely positioned.
 *
 * Text frame 4059:10007 (20, 0 / 352×256)
 * Board image 4059:10015 (0, 268 / 393×360)
 * CTA 4059:10016 (72, 652 / 250×48)
 */
function DvkHeroMobile({ data, formConfig }: { data?: any; formConfig?: any }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const title =
    data?.title || "The physical launchpad for microwatt Edge AI.";
  const subtitle =
    data?.subtitle ||
    "Validate real-time AI at microwatt power levels out of the box. The Cranium Evaluation Kit comes fully loaded with onboard sensors, rich I/O, and pre-integrated drivers so you can stop breadboarding and start testing inferences in minutes.";
  const ctaLabel = data?.cta_label || "Request Evaluation Kit";
  const bg =
    mediaUrl(data?.mobile_background_image) ||
    mediaUrl(data?.background_image) ||
    "/dvk/hero-bg-2.webp";
  return (
    <section
      className="relative -mt-[78px] h-[778px] w-full overflow-clip bg-black min-[600px]:hidden"
      aria-label="Cranium Evaluation Kit"
      data-node-id="4059:10006"
      data-name="Banner"
    >
      {/* Background vertical lines connecting to Navbar */}
      <div className="pointer-events-none absolute top-[78px] bottom-0 left-[26px] z-0">
        <div className="absolute top-0 left-1/2 h-full w-[1px] -translate-x-1/2 overflow-hidden">
          <div className="absolute top-0 left-0 h-full w-[821px] origin-top-left rotate-90 opacity-60">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async"
              src="/hero/line-82.svg"
              alt=""
              className="block size-full max-w-none"
              aria-hidden
            />
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute top-[78px] bottom-0 right-[26px] z-0">
        <div className="absolute top-0 left-1/2 h-full w-[1px] -translate-x-1/2 overflow-hidden">
          <div className="absolute top-0 left-0 h-full w-[821px] origin-top-left rotate-90 opacity-60">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async"
              src="/hero/line-83.svg"
              alt=""
              className="block size-full max-w-none"
              aria-hidden
            />
          </div>
        </div>
      </div>

      {/* Text — 4059:10007 (20, 0 / 352×256, design y + 78 navbar offset) */}
      <div
        className="absolute top-[138px] left-1/2 z-10 flex w-[352px] max-w-[calc(100%-40px)] -translate-x-1/2 flex-col items-center gap-[15px]"
        data-node-id="4059:10007"
      >
        {/* Title group — 4059:10008 (352×115, corner ticks) */}
        <div
          className="relative h-[115px] w-full"
          data-node-id="4059:10008"
        >
          <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
          <h1
            className={`${gilroyMedium.className} absolute top-[7px] left-1/2 m-0 w-[321px] max-w-[calc(100%-32px)] -translate-x-1/2 bg-clip-text text-center text-[36px] leading-[36px] font-medium text-transparent not-italic [word-break:break-word]`}
            style={{
              backgroundImage: HERO_TITLE_GRADIENT_MOBILE,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
            data-node-id="4059:10009"
          >
            {title}
          </h1>
        </div>
        <p
          className={`${interRegular.className} w-[336px] max-w-full text-center text-[14px] leading-[21px] font-normal text-[#f0f0f0] opacity-75 not-italic [word-break:break-word]`}
          data-node-id="4059:10014"
        >
          {subtitle}
        </p>
      </div>

      {/* Board image — 4059:10015 (0, 268 / 393×360) */}
      {bg && (
        <div
          className="pointer-events-none absolute top-[386px] left-0 h-[360px] w-full"
          data-node-id="4059:10015"
          aria-hidden
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async"
            alt={data?.alt || ""}
            src={bg}
            className="absolute inset-0 size-full object-contain"
          />
          <div
            className="absolute inset-0"
            style={{ backgroundImage: HERO_IMAGE_OVERLAY_MOBILE }}
          />
        </div>
      )}

      {/* CTA — 4059:10016 (72, 652 / 250×48, bottom-anchored) */}
      <div className="absolute bottom-0 left-[calc(50%+0.5px)] z-10 w-[250px] -translate-x-1/2">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setIsModalOpen(true);
          }}
          className={`${PRIMARY_CTA_SHADOW} ${gilroyMedium.className} relative flex h-[48px] w-[250px] shrink-0 items-center justify-center`}
          data-node-id="4059:10017"
          data-name="Cta"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
          />
          <span className="relative text-[16px] leading-[28px] font-medium uppercase whitespace-nowrap text-white not-italic">
            {ctaLabel}
          </span>
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-0 rounded-[inherit] ${PRIMARY_CTA_INSET}`}
          />
          <GreenCtaCorners />
        </a>
      </div>
      
      <UpcomingProductsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        formContext="evalkit"
        config={formConfig}
      />
    </section>
  );
}

/** Figma 4062:10784/10795/10806 — mobile demo card illustrations (250×238). */
const MOBILE_DEMO_MEDIA = [
  {
    img: "/dvk/demo-voice.webp",
    imgOverlay: null as string | null,
    imgRight: -35,
    imgTop: -35,
    cover: true,
  },
  {
    img: "/dvk/demo-fall.webp",
    imgOverlay: null as string | null,
    imgRight: -43,
    imgTop: -46,
    cover: false,
  },
  {
    img: "/dvk/demo-fall.webp",
    imgOverlay: "/dvk/demo-vision.webp" as string | null,
    imgRight: -43,
    imgTop: -36,
    cover: true,
  },
];

/** Figma 4062:10793 / 10804 / 10815 — per-card decorative accents. */
const MOBILE_DEMO_DECOR = [
  // Voice — mic capsule highlight
  <div
    key="voice"
    aria-hidden
    className="pointer-events-none absolute top-[49.31px] left-[154.92px] h-[21.24px] w-[25.64px] rounded-tl-[798.75px] rounded-tr-[798.75px] bg-[#f0f0f0]"
    data-node-id="4062:10793"
  />,
  // Fall — ring accent
  // eslint-disable-next-line @next/next/no-img-element
  <img loading="lazy" decoding="async"
    key="fall"
    alt=""
    src="/dvk/decor-fall.svg"
    aria-hidden
    className="pointer-events-none absolute top-[47.93px] left-[293.86px] h-[19.93px] w-[19.32px] max-w-none"
    data-node-id="4062:10804"
  />,
  // Vision — dot accent
  // eslint-disable-next-line @next/next/no-img-element
  <img loading="lazy" decoding="async"
    key="vision"
    alt=""
    src="/dvk/decor-vision.svg"
    aria-hidden
    className="pointer-events-none absolute top-[86.09px] left-[316.94px] size-[12.22px] max-w-none"
    data-node-id="4062:10815"
  />,
];

/**
 * Figma 4059:10124 — mobile demos ("3rd Fold", 393 canvas).
 * Header 4059:10213 (21, 30 / 352 wide), cards 4062:10782 (19, 292 / 355 wide,
 * gap 12, three 355×356 demo cards + the phone/CTA card from desktop 5212:6941,
 * adapted to the mobile card conventions). Background textures 4059:10210.
 */
function DvkDemosMobile({ data }: { data?: any }) {
  const heading = data?.heading || "Pre-loaded demos. Instant AI validation.";
  const rawSubtitle =
    data?.subtitle ||
    "A curated set of AI models you can push to the NuraSense kit and see working in seconds";
  const subtitle = rawSubtitle.replace(
    /The Cranium( board)? comes ready to run out of the box/g,
    "The NuraSense board comes ready to run out of the box",
  );
  const cards =
    data?.demo_cards && Array.isArray(data?.demo_cards) && data.demo_cards.length > 0
      ? data.demo_cards.map((c: any, i: number) => ({
          nodeId: String(i),
          titleLine1: c?.title_line_1 || DEMO_CARDS[i]?.titleLine1 || "",
          titleLine2: c?.title_line_2 || DEMO_CARDS[i]?.titleLine2 || "",
          desc:
            c?.description ||
            DEMO_CARDS[i]?.desc ||
            "",
        }))
      : DEMO_CARDS;
  return (
    <section
      className="relative w-full overflow-clip bg-black min-[600px]:hidden pt-[36px] pb-[48px]"
      aria-label="Pre-loaded demos"
      data-node-id="4059:10124"
      data-name="3rd Fold"
    >
      <div className="relative mx-auto flex w-full flex-col items-center">
        {/* Header — 4059:10213 (21, 30 / 352 wide, gap 15) */}
        <div
          className="relative z-10 flex w-full max-w-[352px] flex-col items-center gap-[15px] px-[16px]"
          data-node-id="4059:10213"
        >
          <TagBadge label="Demo Ready" />
          {/* Title frame — 4059:10214 (350×112, corner ticks) */}
          <div
            className="relative h-[112px] w-[350px] max-w-full"
            data-node-id="4059:10214"
          >
            <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
            <h2
              className={`${gilroyMedium.className} absolute top-[4.5px] left-1/2 m-0 w-[268px] max-w-full -translate-x-1/2 bg-clip-text text-center text-[36px] leading-[36px] font-medium text-transparent not-italic [word-break:break-word]`}
              style={{
                backgroundImage: DEMOS_TITLE_GRADIENT_MOBILE,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
              data-node-id="4059:10216"
            >
              {heading}
            </h2>
          </div>
          <p
            className={`${interRegular.className} w-full text-center text-[14px] leading-[21px] font-normal text-[#f0f0f0] opacity-75 not-italic [word-break:break-word]`}
            data-node-id="4059:10221"
          >
            {subtitle}
          </p>
        </div>

        {/* Cards — Horizontal Carousel */}
        <div
          className="relative z-10 mt-[32px] flex w-full snap-x snap-mandatory gap-[16px] overflow-x-auto px-[20px] pb-[8px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          data-node-id="4062:10782"
        >
          {cards.slice(0, 3).map((card: any, idx: number) => {
            const media = MOBILE_DEMO_MEDIA[idx] || MOBILE_DEMO_MEDIA[0];
            return (
              <div
                key={card.nodeId || idx}
                className="relative flex h-[356px] w-[320px] shrink-0 snap-center flex-col overflow-clip border-[0.444px] border-solid border-[rgba(240,240,240,0.2)] bg-black px-[20px] pt-[14px] pb-[22px]"
                data-name={card.name}
              >
                {/* Illustration — 250×238, clipped to card bounds */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute h-[238px] w-[250px]"
                  style={{ right: media.imgRight, top: media.imgTop }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img loading="lazy" decoding="async"
                    alt=""
                    src={media.img}
                    className={`absolute inset-0 size-full max-w-none ${media.cover ? "object-cover" : ""}`}
                  />
                  {media.imgOverlay && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img loading="lazy" decoding="async"
                      alt=""
                      src={media.imgOverlay}
                      className="absolute inset-0 size-full max-w-none object-cover"
                    />
                  )}
                </div>

                {/* NewsSection — text pinned to the bottom of the 320px content box */}
                <div className="relative flex h-full flex-col items-start justify-end">
                  <div className="flex flex-col gap-[10px]">
                    <h3
                      className={`${gilroyMedium.className} m-0 w-[280px] max-w-full text-[22px] leading-[0] font-medium text-white not-italic whitespace-pre-wrap`}
                    >
                      <p className="mb-0 leading-[28px]">{`${card.titleLine1} `}</p>
                      <p className="m-0 leading-[28px]">{card.titleLine2}</p>
                    </h3>
                    <p
                      className={`${interRegular.className} m-0 w-[280px] max-w-full text-[14px] leading-[21.3px] font-normal text-[#99a1af] not-italic [word-break:break-word]`}
                    >
                      {card.desc}
                    </p>
                  </div>
                </div>

                <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
                {MOBILE_DEMO_DECOR[idx]}
              </div>
            );
          })}

          {/* Phone/CTA card — wrapped for snap carousel */}
          <div className="w-[320px] shrink-0 snap-center">
            <DvkPhoneCardMobile data={data?.phone_card} />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Mobile variant of the desktop phone card (5212:6941). No mobile frame exists
 * in Figma yet — built on the 3rd Fold card conventions: 355 wide, px-[20px]
 * pt-[14px] pb-[22px], 22px/28 title, 14px/21.3 body, corner ticks. Text block
 * pinned to the card bottom like the sibling NewsSections; CTAs full width.
 */
function DvkPhoneCardMobile({ data }: { data?: any }) {
  const card = {
    ...PHONE_CARD_FALLBACK,
    ...(data || {}),
  };
  return (
    <div
      className="relative flex h-[356px] w-full flex-col overflow-clip border-[0.444px] border-solid border-[rgba(240,240,240,0.2)] bg-black px-[20px] pt-[14px] pb-[22px]"
      data-name="Control it from your phone"
    >
      {/* Tinted inner panel — mirrors desktop 5212:6942 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 border-[0.444px] border-solid border-[rgba(255,255,255,0.1)] bg-[rgba(15,14,14,0.75)]"
      />

      <div className="relative flex h-full w-full flex-col items-start justify-end gap-[20px]">
        <div className="flex w-full flex-col gap-[10px]">
          <h3
            className={`${gilroyMedium.className} m-0 w-[296.417px] max-w-full text-[22px] leading-[28px] font-medium text-white not-italic [word-break:break-word]`}
          >
            {card.title}
          </h3>
          <p
            className={`${interRegular.className} m-0 w-[296.417px] max-w-full text-[14px] leading-[21.3px] font-normal text-[#99a1af] not-italic [word-break:break-word]`}
          >
            Pair the Cranium kit with the NuraSync app over Bluetooth,
            push any demo to the board, and watch results live including the
            gesture-controlled game.
          </p>
        </div>

        <div className="flex w-full flex-col gap-[12px]">
          {/* Green primary CTA — label + 18px arrow, gap 11 */}
          <a
            href={card.primary_cta_href}
            className={`${PRIMARY_CTA_SHADOW} ${PRIMARY_CTA_INSET} ${gilroyMedium.className} relative flex h-[48px] w-full shrink-0 items-center justify-center gap-[11px]`}
            data-name="Cta"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
            />
            <span className="relative text-[16px] leading-[28px] font-medium whitespace-nowrap text-white uppercase not-italic">
              {card.primary_cta_label}
            </span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async"
              alt=""
              src="/dvk/phone-cta-arrow.svg"
              aria-hidden
              className="relative block size-[18px] max-w-none"
            />
            <GreenCtaCorners disableDots />
          </a>

          {/* Translucent secondary CTA */}
          <a
            href={card.secondary_cta_href}
            className={`${gilroyMedium.className} relative flex h-[48px] w-full shrink-0 items-center justify-center overflow-clip bg-[rgba(226,241,202,0.12)] px-[20px] py-[10px]`}
            data-name="CTA - Secondary"
          >
            <p className="relative text-[16px] leading-[28px] font-medium whitespace-nowrap text-white uppercase not-italic [word-break:break-word]">
              {card.secondary_cta_label}
            </p>
            <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
          </a>
        </div>
      </div>

      <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
    </div>
  );
}

/** Figma 4062:11132 — radial backdrop for the mobile model image containers. */
const MOBILE_MODEL_CARD_RADIAL =
  "radial-gradient(ellipse 363.01px 135px at 146px 135px, rgba(26,26,26,1) 0%, rgba(13,13,13,1) 25%, rgba(7,7,7,1) 37.5%, rgba(0,0,0,1) 50%, rgba(0,0,0,1) 100%)";

/**
 * Figma 4062:10817 — mobile ModelForge ("4th Fold", 393×1748 canvas).
 * Abstract arc 4062:10818, background textures 4062:10903, header 4062:10906
 * (21, 30), card/brain stack 4062:11130 (19, 262 / 355×1333, gap 10),
 * toolchain block 4062:11241 (19, 1623).
 */
function DvkModelForgeMobile({ data }: { data?: any }) {
  const heading = data?.heading || "Have your own model? Meet ModelForge.";
  const subtitle =
    data?.subtitle ||
    "NuraSync flashes the ready-made demos with zero code. When you want to run your own model or need deeper, full-toolchain control ModelForge takes a standard TensorFlow model to on-silicon inference in 15 minutes.";

  const yourModelTitle = data?.your_model_title || "Your Model";
  const yourModelDesc =
    data?.your_model_description || "Automated TFLite conversion & quantization";

  const dvkBoardTitle = data?.dvk_board_title || "Cranium DVK";
  const dvkBoardDesc =
    data?.dvk_board_description || "15 minutes to on-silicon execution";

  const toolchainTitle = data?.toolchain_title || "ModelForge SDK";
  const toolchainSubtitle =
    data?.toolchain_subtitle ||
    "Pre-integrated RTOS & Eclipse-based Unified Build";
  const toolchainLabels =
    Array.isArray(data?.toolchain_labels) && data.toolchain_labels.length > 0
      ? data.toolchain_labels.map((t: any) => t?.text).filter(Boolean)
      : ["RTOS", "DRIVERS", "COMPILER"];

  const floatingTags = Array.isArray(data?.floating_tags) && data.floating_tags.length > 0
    ? data.floating_tags.map((t: any) => t?.text).filter(Boolean)
    : ["RTOS", "DSP", "Drivers", "Build"];

  return (
    <section
      className="relative w-full overflow-clip bg-black min-[600px]:hidden"
      aria-label="Powered by ModelForge"
      data-node-id="4062:10817"
      data-name="4th Fold"
    >
      <div className="relative mx-auto flex w-full max-w-[393px] flex-col items-center pt-[36px] pb-[48px] gap-[36px]">
        {/* Abstract Design — 4062:10818 */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-[36px] left-[calc(50%+0.15px)] h-[247.559px] w-[682.036px] -translate-x-1/2"
          data-node-id="4062:10818"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async"
            alt=""
            src="/dvk/modelforge-abstract-mobile.svg"
            className="absolute inset-0 block size-full max-w-none"
          />
        </div>

        {/* Background textures removed per user request to fix rogue lines */}

        {/* Header — 4062:10906 */}
        <div
          className="relative z-10 flex w-[352px] max-w-[calc(100%-40px)] flex-col items-center gap-[15px]"
          data-node-id="4062:10906"
        >
          <p className={`${dmMono.className} m-0 text-[12px] leading-[19.5px] font-normal tracking-[-0.36px] whitespace-nowrap text-[#a9e28c] uppercase not-italic`}>
            Build Your Own
          </p>
          {/* Title frame — 4062:10907 */}
          <div
            className="relative flex w-full max-w-[350px] items-center justify-center py-[8px] px-[16px]"
            data-node-id="4062:10907"
          >
            <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
            <h2
              className={`${gilroyMedium.className} m-0 w-full max-w-[280px] bg-clip-text text-center text-[34px] leading-[38px] font-medium text-transparent not-italic [word-break:break-word]`}
              style={{
                backgroundImage: MODELFORGE_TITLE_GRADIENT_MOBILE,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
              data-node-id="4062:10909"
            >
              {heading}
            </h2>
          </div>
          <p
            className={`${interRegular.className} w-full text-center text-[14px] leading-[21px] font-normal text-[#f0f0f0] opacity-75 not-italic [word-break:break-word]`}
            data-node-id="4062:10914"
          >
            {subtitle}
          </p>
        </div>

        {/* Stack — 4062:11130 */}
        <div
          className="relative z-10 flex w-[355px] max-w-[calc(100%-38px)] flex-col items-center gap-[10px]"
          data-node-id="4062:11130"
        >
          <MobileModelCard
            image="/dvk/modelforge-your-model-mobile.webp"
            title={yourModelTitle}
            description={yourModelDesc}
            height={422}
            nodeId="4062:11131"
          />
          <MobileForgeCanvas floatingTags={floatingTags} />
          <MobileModelCard
            image="/dvk/modelforge-dvk-mobile.webp"
            title={dvkBoardTitle}
            description={dvkBoardDesc}
            height={386}
            imageRounded
            nodeId="4062:11191"
          />
        </div>

        {/* Toolchain — 4062:11241 */}
        <div
          className="relative z-10 flex w-[355px] max-w-[calc(100%-38px)] flex-col items-center gap-[12px]"
          data-node-id="4062:11241"
        >
          <p
            className={`${gilroyMedium.className} w-full text-center text-[26px] leading-[29px] text-white not-italic [word-break:break-word]`}
            data-node-id="4062:11242"
          >
            {toolchainTitle}
          </p>
          <p
            className={`${interRegular.className} w-full text-center text-[12px] leading-[18px] font-normal text-[#bbbbbb] not-italic [word-break:break-word]`}
            data-node-id="4062:11243"
          >
            {toolchainSubtitle}
          </p>
          {toolchainLabels.length > 0 && (
            <div className="flex items-center justify-center gap-[10px]">
              {toolchainLabels.map((label: string) => (
                <MobileToolchainChip key={label} label={label} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Figma 4062:11131 / 4062:11191 — mobile model card (Your Model / Cranium DVK). */
function MobileModelCard({
  image,
  title,
  description,
  height,
  imageRounded = false,
  nodeId,
}: {
  image: string;
  title: string;
  description: string;
  height: number;
  imageRounded?: boolean;
  nodeId: string;
}) {
  return (
    <div
      className="relative flex w-[332px] max-w-full shrink-0 flex-col gap-[20px] overflow-clip border-[0.5px] border-solid px-[20px] pt-[20px] pb-[32px]"
      style={{
        height,
        backgroundColor: "rgba(0,0,0,0.5)",
        borderColor: "rgba(240,240,240,0.2)",
      }}
      data-node-id={nodeId}
      data-name="Article"
    >
      <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
      <div
        className="flex h-[270px] w-full shrink-0 items-center justify-center rounded-[6px] border border-solid px-[21px] py-px"
        style={{
          borderColor: "rgba(0,255,0,0.3)",
          backgroundImage: MOBILE_MODEL_CARD_RADIAL,
        }}
      >
        <div className="relative h-full min-w-px flex-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async"
            alt=""
            src={image}
            className={`pointer-events-none absolute inset-0 size-full max-w-none object-contain ${imageRounded ? "rounded-[6px]" : ""}`}
          />
        </div>
      </div>
      <div className="flex w-full flex-col gap-[10px]">
        <p
          className={`${gilroyMedium.className} w-full text-center text-[22px] leading-[28px] text-white not-italic whitespace-nowrap`}
        >
          {title}
        </p>
        <p
          className={`${interRegular.className} w-full text-center text-[14px] leading-[21px] font-normal text-[rgba(240,240,240,0.6)] not-italic [word-break:break-word]`}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

/** Figma 4062:11143 — brain/chip canvas with corner tags and elbow connectors. */
function MobileForgeCanvas({ floatingTags = ["RTOS", "DSP", "Drivers", "Build"] }: { floatingTags?: string[] }) {
  return (
    <div className="relative h-[505px] w-full shrink-0" data-node-id="4062:11143">
      {/* Center image — 4062:11181 */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-[71px] left-[calc(50%+0.5px)] h-[330px] w-[320px] -translate-x-1/2"
        data-node-id="4062:11181"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" decoding="async"
          alt=""
          src="/dvk/modelforge-center-mobile.webp"
          className="absolute inset-0 size-full max-w-none object-cover"
        />
      </div>

      {/* Vertical connector lines — 4062:11182 / 4062:11183 */}
      <div
        aria-hidden
        className="absolute top-[-10px] left-[calc(50%+0.5px)] flex h-[60px] w-0 -translate-x-1/2 items-center justify-center"
      >
        <div className="flex-none rotate-90">
          <div className="relative h-0 w-[60px]" data-node-id="4062:11182">
            <div className="absolute inset-[-2.89px_-4.81%_-2.89px_-4.44%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" decoding="async"
                alt=""
                src="/dvk/mf-line-103.svg"
                className="block size-full max-w-none"
              />
            </div>
          </div>
        </div>
      </div>
      <div
        aria-hidden
        className="absolute bottom-[-10px] left-[calc(50%+0.5px)] flex h-[60px] w-0 -translate-x-1/2 items-center justify-center"
      >
        <div className="-rotate-90 -scale-y-100 flex-none">
          <div className="relative h-0 w-[60px]" data-node-id="4062:11183">
            <div className="absolute inset-[-2.89px_-4.81%_-2.89px_-4.44%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img loading="lazy" decoding="async"
                alt=""
                src="/dvk/mf-line-104.svg"
                className="block size-full max-w-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Elbow connectors — Groups 93 / 95 / 96 / 94 */}
      <ForgeElbow
        diamondClass="top-[98.49px] left-[51.72px] -rotate-45 -scale-y-100"
        lineClass="top-[51px] left-[39.21px] rotate-180"
        dotClass="top-[108.01px] left-[61.54px] -rotate-45 -scale-y-100"
      />
      <ForgeElbow
        diamondClass="top-[382.01px] left-[53.72px] rotate-45"
        lineClass="top-[395.77px] left-[41.21px] -scale-y-100 rotate-180"
        dotClass="top-[392.29px] left-[63.54px] rotate-45"
      />
      <ForgeElbow
        diamondClass="top-[376.01px] left-[275.22px] -scale-y-100 rotate-135"
        lineClass="top-[389.76px] left-[288px]"
        dotClass="top-[386.29px] left-[285.19px] -scale-y-100 rotate-135"
      />
      {/* Group 94 — smaller right-top elbow */}
      <div aria-hidden className="contents">
        <div className="absolute top-[97.52px] left-[290.99px] flex size-[23.482px] items-center justify-center">
          <div className="-rotate-135 flex-none">
            <div className="relative size-[16.604px]">
              <div className="absolute inset-[-24.09%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async"
                  alt=""
                  src="/dvk/mf-rect56.svg"
                  className="block size-full max-w-none"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-[51px] left-[302.4px] flex h-[58.098px] w-[20.596px] items-center justify-center">
          <div className="-scale-y-100 flex-none">
            <div className="relative h-[58.098px] w-[20.596px]">
              <div className="absolute inset-[-1.06%_-3.64%_0_-2.08%]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img loading="lazy" decoding="async"
                  alt=""
                  src="/dvk/mf-vector33.svg"
                  className="block size-full max-w-none"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-[104.86px] left-[299.92px] flex size-[7.045px] items-center justify-center">
          <div className="-rotate-135 flex-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async"
              alt=""
              src="/dvk/mf-rect57.svg"
              className="block size-[4.981px] max-w-none"
            />
          </div>
        </div>
      </div>

      {/* Corner tags — 4062:11184 (RTOS) / 11167 (DSP) / 11174 (Drivers) / 11160 (Build) */}
      <MobileForgeTag label={floatingTags[0] || "RTOS"} className="top-[17px] left-[10px]" nodeId="4062:11184" />
      <MobileForgeTag label={floatingTags[1] || "DSP"} className="top-[13px] right-[11px]" nodeId="4062:11167" />
      <MobileForgeTag label={floatingTags[2] || "Drivers"} className="bottom-[10px] left-[10px]" nodeId="4062:11174" />
      <MobileForgeTag label={floatingTags[3] || "Build"} className="top-[450px] right-[13px]" nodeId="4062:11160" />
    </div>
  );
}

/** Figma Groups 93/95/96 — elbow connector (diamond + 28×62 line + dot). */
function ForgeElbow({
  diamondClass,
  lineClass,
  dotClass,
}: {
  diamondClass: string;
  lineClass: string;
  dotClass: string;
}) {
  return (
    <div aria-hidden className="contents">
      <div
        className={`absolute flex size-[28.284px] items-center justify-center ${diamondClass}`}
      >
        <div className="relative size-[20px]">
          <div className="absolute inset-[-20%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async"
              alt=""
              src="/dvk/mf-rect54.svg"
              className="block size-full max-w-none"
            />
          </div>
        </div>
      </div>
      <div
        className={`absolute flex h-[62px] w-[28px] items-center justify-center ${lineClass}`}
      >
        <div className="relative h-[62px] w-[28px]">
          <div className="absolute inset-[-1.06%_-2.68%_0_-1.28%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async"
              alt=""
              src="/dvk/mf-vector32.svg"
              className="block size-full max-w-none"
            />
          </div>
        </div>
      </div>
      <div
        className={`absolute flex size-[8.485px] items-center justify-center ${dotClass}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" decoding="async"
          alt=""
          src="/dvk/mf-rect55.svg"
          className="block size-[6px] max-w-none"
        />
      </div>
    </div>
  );
}

/** Figma 4062:11160 — small corner-ticked tag chip (RTOS/DSP/Drivers/Build). */
function MobileForgeTag({
  label,
  className = "",
  nodeId,
}: {
  label: string;
  className?: string;
  nodeId: string;
}) {
  return (
    <div
      className={`absolute flex items-start gap-[20px] overflow-clip border-[0.5px] border-solid p-[10px] ${className}`}
      style={{
        backgroundColor: "rgba(0,0,0,0.2)",
        borderColor: "rgba(240,240,240,0.2)",
      }}
      data-node-id={nodeId}
      data-name="Article"
    >
      <p
        className={`${interRegular.className} text-[14px] leading-[21px] font-normal whitespace-nowrap text-white not-italic`}
      >
        {label}
      </p>
      <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
    </div>
  );
}

/** Figma 4062:11245 — toolchain chip (103×24, corner ticks, side bars). */
function MobileToolchainChip({ label }: { label: string }) {
  return (
    <div
      className="relative flex h-[24px] w-auto min-w-[103px] shrink-0 items-center justify-center overflow-clip px-[14px]"
      style={{ backgroundColor: "rgba(115,190,91,0.12)" }}
    >
      <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
      <p
        className={`${dmMono.className} relative z-10 text-center text-[12px] leading-[19.5px] tracking-[-0.36px] whitespace-nowrap text-[#ecfae5] uppercase not-italic [word-break:break-word]`}
      >
        {label}
      </p>
      <div className="absolute top-1/2 left-[7px] h-[12px] w-[2px] -translate-y-1/2 bg-white opacity-60" />
      <div className="absolute top-1/2 right-[7px] h-[12px] w-[2px] -translate-y-1/2 bg-white opacity-60" />
    </div>
  );
}
