import Image from "next/image";
import { mediaUrl } from "@/lib/strapi";
import { gilroyMedium, interRegular } from "../hero/fonts";
import { TagBadge } from "../hero/TagBadge";
import { GradientTitle, CornerDecor } from "../contact/contact-shared";
import { GreenCtaCorners } from "../shared/GreenCtaCorners";
import { Corners } from "../shared/Corners";
import { MobileTitleCorners } from "./mobile-shared";

const SILICON_BG = "/technology/silicon-bg.png";
const INDICATOR_1 = "/technology/silicon-indicator-1.svg";
const INDICATOR_2 = "/technology/silicon-indicator-2.svg";
const STAT_CORNERS = "/technology/stat-corners.svg";
const LABEL_LINE = "/technology/graph-label-line.svg";

const TITLE_GRADIENT_DEG = "102.791deg";
const MOBILE_TITLE_GRADIENT_DEG = "107.454deg";
const SUBTITLE_OPACITY = 0.65;
const FALLBACK_TAG = "Inside Sensemesh";
const FALLBACK_HEADING = "Proven in silicon,\nshipping today.";
const FALLBACK_SUBTITLE =
  "Bridge the lab and real world. The Sparsh module offers continuous, microwatt intelligence in a 21\u00d721mm size,";
const FALLBACK_DESC =
  "A new architecture for AI, energy-aware at every layer, scaling from coin cell to cloud.";
const FALLBACK_CTA_LABEL = "Explore GPX10";

const FALLBACK_STATS = [
  {
    value: "512",
    unit: "GOPS",
    unitClass: "text-[32px] leading-[38px]",
    label: "LOWER POWER CONSUMPTION",
    description:
      "Extend battery life and reduce energy costs in compute-intensive settings.",
  },
  {
    value: "~80",
    unit: "uW",
    unitClass: "text-[38px] leading-[47px]",
    label: "LOWER POWER CONSUMPTION",
    description:
      "Extend battery life and reduce energy costs in compute-intensive settings.",
  },
];

const STAT_CARD_CONFIG = [
  { left: 106, top: 372.85, unitClass: "text-[32px] leading-[38px]", mobileUnitClass: "text-[22px] leading-[26px]", nodeId: "3015:538" },
  { left: 978.47, top: 474.85, unitClass: "text-[38px] leading-[47px]", mobileUnitClass: "text-[24px] leading-[28px]", nodeId: "3015:578" },
];

const VIGNETTE =
  "radial-gradient(85.4% 50% at 50% 50%, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 100%)";

const GREEN_CTA_SHADOW =
  "shadow-[0px_42px_107px_0px_rgba(69,196,24,0.2),0px_24.721px_32.257px_0px_rgba(83,216,36,0.15),0px_10.268px_13.398px_0px_rgba(83,216,36,0.15),0px_3.714px_4.846px_0px_rgba(83,216,36,0.1)]";

type StatCardData = {
  value: string;
  unit: string;
  unitClass: string;
  label: string;
  description: string;
};

function StatCard({
  left,
  top,
  value,
  unit,
  unitClass,
  label,
  description,
  nodeId,
}: {
  left: number;
  top: number;
  value: string;
  unit: string;
  unitClass: string;
  label: string;
  description: string;
  nodeId: string;
}) {
  return (
    <div
      className="absolute w-[372px] h-[266px] overflow-visible"
      style={{ left, top }}
      data-node-id={nodeId}
      data-name="Lower power consumption"
    >
      <div className="absolute inset-0 border-[0.5px] border-solid border-[rgba(255,255,255,0.1)] bg-[rgba(15,14,14,0.15)] backdrop-blur-[2px]" />
      {/* corner elements */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img loading="lazy" decoding="async"
        src={STAT_CORNERS}
        alt=""
        aria-hidden
        className="absolute inset-0 block h-full w-full max-w-none"
      />

      {/* stat block */}
      <div className="absolute top-[30px] left-[30px] flex w-[299px] flex-col items-start gap-[12px]">
        <p
          className={`${gilroyMedium.className} whitespace-nowrap text-white not-italic`}
        >
          <span className="text-[68px] leading-[72px]">{value} </span>
          <span className={unitClass}>{unit}</span>
        </p>
        <p
          className={`${interRegular.className} text-[18px] leading-[27px] font-normal whitespace-nowrap text-[#f0f0f0] not-italic min-[1024px]:text-[16px] min-[1024px]:leading-[24px]`}
        >
          {label}
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" decoding="async"
          src={LABEL_LINE}
          alt=""
          aria-hidden
          className="block h-px w-[151.832px] max-w-none"
        />
      </div>

      {/* description */}
      <p
        className={`${interRegular.className} absolute top-[175.34px] left-[30px] w-[327.508px] text-[18px] leading-[27px] font-normal text-white not-italic [word-break:break-word] min-[1024px]:text-[16px] min-[1024px]:leading-[24px]`}
        style={{ opacity: 0.9 }}
      >
        {description}
      </p>
    </div>
  );
}

function MobileStatCard({ stat }: { stat: StatCardData }) {
  return (
    <div className="relative h-[227px] w-[355px] overflow-clip">
      <div className="absolute inset-0 border-[0.5px] border-solid border-[rgba(255,255,255,0.1)] bg-[rgba(15,14,14,0.15)] backdrop-blur-md" />
      {/* corner elements */}
      <div className="absolute left-0 top-[0.51px] h-[225.994px] w-[355px]">
        <div className="absolute inset-[-0.22%_-0.14%]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async" src={STAT_CORNERS} alt="" aria-hidden className="block size-full max-w-none" />
        </div>
      </div>
      {/* content */}
      <div className="absolute left-[23px] top-[22px] flex w-[308px] flex-col gap-[18px]">
        <div className="flex w-[299px] flex-col gap-[4px]">
          <p className={`${gilroyMedium.className} whitespace-nowrap text-white not-italic`}>
            <span className="text-[68px] leading-[72px]">{stat.value} </span>
            <span className={stat.unitClass}>{stat.unit}</span>
          </p>
          <p className={`${interRegular.className} text-[16px] leading-[27px] font-normal text-[#f0f0f0] not-italic [word-break:break-word]`}>
            {stat.label}
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img loading="lazy" decoding="async" src={LABEL_LINE} alt="" aria-hidden className="block h-px w-[151.832px] max-w-none" />
        </div>
        <p className={`${interRegular.className} text-[16px] leading-[27px] font-normal text-white not-italic [word-break:break-word]`} style={{ opacity: 0.9 }}>
          {stat.description}
        </p>
      </div>
    </div>
  );
}

function MobileIndicator({ rotateClass, length = 40 }: { rotateClass: string; length?: number }) {
  return (
    <div className="flex w-[14.142px] items-center justify-center overflow-hidden" style={{ height: length }} aria-hidden>
      <div className={`flex-none ${rotateClass}`}>
        <div className="relative h-[14.142px]" style={{ width: length }}>
          <div className="absolute right-[-4px] top-1/2 h-[22.142px] w-[80.611px] -translate-y-1/2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src={INDICATOR_1} alt="" className="block size-full max-w-none" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function TechnologyPageSilicon({ data }: { data?: any } = {}) {
  const tagText = data?.tag?.text || FALLBACK_TAG;
  const heading = data?.heading || FALLBACK_HEADING;
  const headingLines = heading.split("\n");
  const subtitle = data?.subtitle || FALLBACK_SUBTITLE;
  const bgSrc = mediaUrl(data?.background_image) || SILICON_BG;
  const chipBgSrc = mediaUrl(data?.chip_background);
  const ctaLabel = data?.cta?.label || FALLBACK_CTA_LABEL;
  const ctaHref = data?.cta?.href || "#";
  const secondaryCtaLabel = data?.secondary_cta?.label;
  // CMS label "Explore customer success." — default its "#" href to the
  // products-page case-studies section (ApplicationsPageWins).
  const secondaryCtaHref =
    data?.secondary_cta?.href && data.secondary_cta.href !== "#"
      ? data.secondary_cta.href
      : "/products#case-studies";

  const strapiStats = Array.isArray(data?.stat_cards) ? data.stat_cards : [];
  const statCards: StatCardData[] = STAT_CARD_CONFIG.map((cfg, i) => {
    const s = strapiStats[i];
    const fb = FALLBACK_STATS[i] ?? FALLBACK_STATS[FALLBACK_STATS.length - 1];
    return {
      value: (s?.value as string) || fb.value,
      unit: (s?.unit as string) || fb.unit,
      unitClass: cfg.unitClass,
      label: (s?.label as string) || fb.label,
      description: (s?.description as string) || fb.description,
    };
  });

  return (
    <section
      className="relative flex w-full justify-center overflow-hidden bg-black pt-[40px] min-[1024px]:pt-[60px]"
      data-node-id="3018:489"
      data-name="Proven In Silicon"
      aria-label="Proven in silicon, shipping today"
    >
      {/* DESKTOP (>=1024px) */}
      <div className="relative hidden h-[901px] w-full max-w-[1440px] min-[1024px]:block">
        {/* 3016:485 — image 108 (background visual + vignette) */}
        <div
          className="pointer-events-none absolute top-[145.85px] left-0 z-0 h-[689.27px] w-[1444.4px] overflow-hidden"
          data-node-id="3016:485"
          data-name="image 108"
        >
          <div aria-hidden className="absolute inset-0">
            {bgSrc && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img loading="lazy" decoding="async"
                src={bgSrc}
                alt=""
                className="absolute inset-0 size-full max-w-none object-bottom"
              />
            )}
            <div
              className="absolute inset-0"
              style={{ backgroundImage: VIGNETTE }}
            />
            {/* Fade left/right edges into the black background on ultrawide screens */}
            <div
              aria-hidden
              className="absolute inset-y-0 left-0 hidden w-[300px] bg-gradient-to-r from-black to-transparent min-[1441px]:block"
            />
            <div
              aria-hidden
              className="absolute inset-y-0 right-0 hidden w-[300px] bg-gradient-to-l from-black to-transparent min-[1441px]:block"
            />
          </div>
        </div>

        {/* 3015:484 — chip image */}
        <div
          className="absolute top-[247.35px] left-[525px] z-10 h-[537.28px] w-[417.67px]"
          data-node-id="3015:484"
          data-name="Chip Image"
        >
          {/* background */}
          <div className="absolute left-1/2 top-1/2 h-[536.9px] w-[417.67px] -translate-x-1/2 -translate-y-1/2 overflow-hidden">
            {chipBgSrc && (
              <Image
                src={chipBgSrc}
                alt=""
                fill
                className="object-contain"
                sizes="418px"
                quality={95}
                priority
              />
            )}
          </div>

        </div>

        {/* indicators */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" decoding="async"
          src={INDICATOR_1}
          alt=""
          aria-hidden
          className="absolute top-[430.7px] left-[476.54px] z-[15] block h-[14.14px] w-[76.61px] max-w-none"
          data-node-id="3015:487"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" decoding="async"
          src={INDICATOR_2}
          alt=""
          aria-hidden
          className="absolute top-[621.85px] left-[911.2px] z-[15] block h-[14.14px] w-[76.61px] max-w-none -scale-y-100 rotate-180"
          data-node-id="3015:598"
        />

        {/* stat cards */}
        {statCards.map((s, i) => (
          <StatCard
            key={i}
            left={STAT_CARD_CONFIG[i].left}
            top={STAT_CARD_CONFIG[i].top}
            value={s.value}
            unit={s.unit}
            unitClass={s.unitClass}
            label={s.label}
            description={s.description}
            nodeId={STAT_CARD_CONFIG[i].nodeId}
          />
        ))}

        {/* 3015:519 — header */}
        <div
          className="absolute top-0 left-[calc(50%-2px)] z-30 flex w-[800px] -translate-x-1/2 flex-col items-center gap-[24px]"
          data-node-id="3015:519"
          data-name="Frame 1984079466"
        >
          <TagBadge
            label={tagText}
            width={168}
            labelOffsetX={0}
            rightBarLeft={158.15}
            centerLabel
            nodeId="3015:521"
          />

          <div
            className="relative flex flex-col items-center px-[10px]"
            data-node-id="3015:530"
            data-name="Title"
          >
            <GradientTitle gradientDeg={TITLE_GRADIENT_DEG} className="text-center">
              <span className="block h-[49px] leading-[49px] [word-break:break-word]">
                {heading.split(", ")[0]}{heading.includes(", ") ? "," : ""}
              </span>
              <span className="block h-[49px] leading-[49px] [word-break:break-word]">
                {heading.split(", ")[1] || ""}
              </span>
            </GradientTitle>
            <CornerDecor />
          </div>

          <p
            className={`${interRegular.className} w-[679.39px] text-center text-[18px] leading-[27px] font-normal text-[#f0f0f0] not-italic [word-break:break-word] min-[1024px]:text-[16px] min-[1024px]:leading-[24px]`}
            style={{ opacity: SUBTITLE_OPACITY }}
            data-node-id="3015:536"
          >
            {subtitle}
          </p>
        </div>

        {/* description */}
        <p
          className={`${interRegular.className} absolute top-[778.63px] left-[calc(50%+11.84px)] z-30 w-[465.26px] -translate-x-1/2 text-center text-[16px] leading-[24px] font-normal text-[#f0f0f0] not-italic [word-break:break-word]`}
          style={{ opacity: 0.8 }}
          data-node-id="3015:604"
        >
          {FALLBACK_DESC}
        </p>

        {/* CTA */}
        <div
          className="absolute top-[852.63px] left-[calc(50%+11.84px)] z-30 flex -translate-x-1/2 items-center gap-[16px]"
          data-node-id="3015:605"
        >
          <a
            href={ctaHref}
            className={`${gilroyMedium.className} ${GREEN_CTA_SHADOW} relative flex h-[48px] min-w-[223px] w-auto px-[24px] shrink-0 items-center justify-center`}
            data-node-id="3015:606"
            data-name="Cta"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]"
            />
            <span className="relative text-[16px] leading-[28px] font-medium whitespace-nowrap text-white uppercase not-italic">
              {ctaLabel}
            </span>
            <GreenCtaCorners />
          </a>
          {secondaryCtaLabel && (
            <a
              href={secondaryCtaHref || "#"}
              className={`${gilroyMedium.className} relative flex h-[48px] min-w-[223px] w-auto px-[24px] shrink-0 items-center justify-center border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(226,241,202,0.12)] text-white hover:bg-[rgba(226,241,202,0.2)] transition-colors duration-200`}
            >
              <span className="text-[16px] leading-[28px] font-medium whitespace-nowrap uppercase not-italic">
                {secondaryCtaLabel}
              </span>
              <Corners leftSrc="/developer/corner-58.svg" rightSrc="/developer/corner-55.svg" />
            </a>
          )}
        </div>
      </div>

      {/* MOBILE (<1024px) — Figma 3572:8893 (393×~1330) */}
      <div className="relative mx-auto w-full max-w-[393px] overflow-hidden min-[1024px]:hidden">
        {/* Background visual — 3572:8896 (image 108 rotated 90° + vignette) */}
        <div
          className="pointer-events-none absolute top-[218px] left-1/2 z-0 overflow-hidden"
          style={{ width: 502, height: 1052, transform: "translateX(calc(-50% + 30.5px))" }}
        >
          <div className="flex h-full w-full items-center justify-center">
            <div className="flex-none rotate-90">
              <div className="relative h-[502px] w-[1052px]">
                {bgSrc && (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img loading="lazy" decoding="async" src={bgSrc} alt="" aria-hidden className="absolute inset-0 size-full max-w-none object-bottom" />
                )}
                <div className="absolute inset-0" style={{ backgroundImage: VIGNETTE }} />
              </div>
            </div>
          </div>
        </div>

        {/* Header — 3572:8897 */}
        <div className="relative z-10 flex flex-col items-center gap-[10px] pt-[10px]">
          <TagBadge
            label={tagText}
            width={146}
            height={27}
            centerLabel
            leftBarLeft={6.7}
            rightBarLeft={136.15}
            labelClassName="text-[12px] tracking-[-0.36px]"
          />
          <div className="relative w-[350px]">
            <p
              className={`${gilroyMedium.className} w-full bg-clip-text text-center text-[36px] font-medium text-transparent not-italic [word-break:break-word]`}
              style={{
                backgroundImage: `linear-gradient(${MOBILE_TITLE_GRADIENT_DEG}, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)`,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
            >
              <span className="block leading-[36px]">{headingLines[0] ?? ""}</span>
              <span className="block leading-[36px]">{headingLines[1] ?? ""}</span>
            </p>
            <MobileTitleCorners />
          </div>
          <p
            className={`${interRegular.className} w-[324px] text-center text-[14px] leading-[16px] font-normal text-[#f0f0f0] not-italic [word-break:break-word] min-[1024px]:text-[16px] min-[1024px]:leading-[24px]`}
            style={{ opacity: SUBTITLE_OPACITY }}
          >
            {subtitle}
          </p>
        </div>

        {/* Content — 3572:8914 (stat card → indicator → chip → indicator → stat card) */}
        <div className="relative z-10 mx-auto flex w-[355px] flex-col items-center gap-[6px] pt-[28px]">
          {/* Group 1 */}
          <div className="flex w-full flex-col items-center gap-px">
            <MobileStatCard stat={statCards[0]} />
            <MobileIndicator rotateClass="rotate-90" />
          </div>

          {/* Chip image — 3572:8943 */}
          <div className="relative h-[296px] w-[286px]">
            <div className="absolute left-1/2 top-1/2 h-[333px] w-[321px] -translate-x-1/2 -translate-y-1/2 overflow-hidden">
              {chipBgSrc && (
                <Image 
                  src={chipBgSrc} 
                  alt="" 
                  fill 
                  className="object-contain" 
                  sizes="321px"
                  quality={95}
                  priority
                />
              )}
            </div>
          </div>

          {/* Group 2 */}
          <div className="flex w-full flex-col items-center gap-px">
            <MobileIndicator rotateClass="-rotate-90" />
            <MobileStatCard stat={statCards[1]} />
          </div>
        </div>

        {/* CTA — 3572:8990 */}
        <div className="relative z-10 mx-auto flex w-[377px] flex-col items-center gap-[17px] pt-[30px] pb-[40px]">
          <p
            className={`${interRegular.className} w-[335px] text-center text-[14px] leading-[20px] font-normal text-[#f0f0f0] not-italic [word-break:break-word] min-[1024px]:text-[16px] min-[1024px]:leading-[24px]`}
            style={{ opacity: 0.8 }}
          >
            {FALLBACK_DESC}
          </p>
          <div className="flex flex-col items-center gap-[12px] w-full">
            <a
              href={ctaHref}
              className={`${gilroyMedium.className} ${GREEN_CTA_SHADOW} relative flex h-[48px] min-w-[223px] w-auto px-[24px] shrink-0 items-center justify-center`}
            >
              <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]" />
              <span aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]" />
              <span className="relative text-[16px] leading-[28px] font-medium whitespace-nowrap text-white uppercase not-italic">
                {ctaLabel}
              </span>
              <GreenCtaCorners />
            </a>
            {secondaryCtaLabel && (
              <a
                href={secondaryCtaHref || "#"}
                className={`${gilroyMedium.className} relative flex h-[48px] min-w-[223px] w-auto px-[24px] shrink-0 items-center justify-center border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(226,241,202,0.12)] text-white hover:bg-[rgba(226,241,202,0.2)] transition-colors duration-200`}
              >
                <span className="text-[16px] leading-[28px] font-medium whitespace-nowrap uppercase not-italic">
                  {secondaryCtaLabel}
                </span>
                <Corners leftSrc="/developer/corner-58.svg" rightSrc="/developer/corner-55.svg" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
