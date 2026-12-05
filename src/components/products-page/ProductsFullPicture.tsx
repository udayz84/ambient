"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */

import { Fragment } from "react";
import Image from "next/image";
import { useFadeIn, getFadeInClass } from "../shared/useFadeIn";
import { useFitText } from "../shared/FitText";
import { Corners } from "../shared/Corners";
import { mediaUrl } from "@/lib/strapi";
import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";
import { dmMono, gilroyMedium, gilroySemiBold, interRegular } from "../hero/fonts";

/**
 * Specs & Full Picture section.
 * Eyebrow chip + gradient title + 9 balanced spec cards in a 3-column layout.
 */

/* ---- Assets ---- */
const AURORA = "/products/fullpicture-aurora.webp";
const TITLE_CORNER_L = "/products/fp-title-corner-left.svg";
const TITLE_CORNER_R = "/products/fp-title-corner-right.svg";

/* Per-card icons */
const ICON_CONTROL = "/products/fullpicture/icon-control.svg";
const ICON_SENSING = "/products/fullpicture/icon-sensing.svg";
const ICON_TEMPERATURE = "/products/fullpicture/icon-temperature.svg";
const ICON_PACKAGE = "/products/fullpicture/icon-package.svg";
const ICON_SECURITY = "/products/fullpicture/icon-security.svg";
const ICON_PERIPHERALS = "/products/fullpicture/icon-peripherals.svg";
const ICON_MEMORY = "/products/fullpicture/icon-memory.svg";
const ICON_POWER = "/products/fullpicture/icon-power.svg";

/* ---- Tokens ---- */
const TITLE_GRADIENT =
  "linear-gradient(112.899deg, rgb(255,255,255) 1.3527%, rgb(212,233,188) 55.161%, rgb(255,255,255) 111.67%)";
const ICON_TILE_BG =
  "radial-gradient(60% 75% at 50% 0%, rgba(57,74,54,1) 0%, rgba(43,54,41,1) 50%, rgba(29,34,28,1) 100%)";
const HEADER_COLOR = "#21570e";
const PLUS_GREEN = "#3a9719";
const patternGreen = (deg: number) =>
  `linear-gradient(${deg}deg, rgba(188,229,174,0) 30.174%, rgb(188,229,174) 76.687%)`;

const FALLBACK_HEADING = "The full picture.";
const FALLBACK_MENU = "Specs & resources";

export type SpecCardData = {
  id: string;
  title: string;
  iconSrc: string;
  patternGradient: string;
  plusColor: string;
  isGrid?: boolean;
  items: string[];
};

const FALLBACK_SPECS: Record<string, SpecCardData> = {
  "ai cores": {
    id: "spec-ai-cores",
    title: "AI Cores",
    iconSrc: ICON_CONTROL,
    patternGradient: patternGreen(140.837),
    plusColor: PLUS_GREEN,
    items: [
      "5x Always ON AI cores",
      "5x AI Cores in Non Always ON domain for additional workload",
      "Dedicated Preprocessing stages - FFT (256 point), Square, Shift and log",
    ],
  },
  control: {
    id: "spec-control",
    title: "Control",
    iconSrc: ICON_CONTROL,
    patternGradient: patternGreen(140.837),
    plusColor: HEADER_COLOR,
    items: ["ARM Cortex-M4F (32-bit, FPU)"],
  },
  package: {
    id: "spec-package",
    title: "Package",
    iconSrc: ICON_PACKAGE,
    patternGradient: patternGreen(149.492),
    plusColor: PLUS_GREEN,
    items: ["128BGA Package", "8mm×8mm", "CSP 3.2×3.2 mm On demand"],
  },
  "sensing & analog": {
    id: "spec-sensing-analog",
    title: "Sensing & Analog",
    iconSrc: ICON_SENSING,
    patternGradient: patternGreen(140.837),
    plusColor: PLUS_GREEN,
    items: [
      "14-bit SAR_ADC",
      "PGA",
      "Sensor-fusion DMA",
      "Low Battery Indication",
    ],
  },
  security: {
    id: "spec-security",
    title: "Security",
    iconSrc: ICON_SECURITY,
    patternGradient: patternGreen(160.745),
    plusColor: PLUS_GREEN,
    items: ["128 Bit KEY AES-DES"],
  },
  power: {
    id: "spec-power",
    title: "Power",
    iconSrc: ICON_POWER,
    patternGradient: patternGreen(140.837),
    plusColor: HEADER_COLOR,
    items: [
      "Core 1.2V (0.9V - 1.3V) + Analog I/O 3.3V (1.8V - 3.3V)",
      "Two Power Domains (Always On and Non Always On)",
    ],
  },
  memory: {
    id: "spec-memory",
    title: "Memory",
    iconSrc: ICON_MEMORY,
    patternGradient: patternGreen(135.759),
    plusColor: PLUS_GREEN,
    items: [
      "120KB L0 RAM for input operands and coefficients for AI Processor cores",
      "2MB unified L1 SRAM",
      "64KB retention RAM",
      "32KB Video buffer",
      "16KB multi bank buffer for sensor fusion",
    ],
  },
  peripherals: {
    id: "spec-peripherals",
    title: "Peripherals",
    iconSrc: ICON_PERIPHERALS,
    patternGradient: patternGreen(129.172),
    plusColor: PLUS_GREEN,
    isGrid: true,
    items: [
      "QPI",
      "SPI",
      "I2C Master",
      "I2C Slave",
      "UART",
      "GPIO",
      "I2S Master",
      "DVP",
      "ADC",
    ],
  },
  temperature: {
    id: "spec-temperature",
    title: "Temperature",
    iconSrc: ICON_TEMPERATURE,
    patternGradient: patternGreen(160.745),
    plusColor: PLUS_GREEN,
    items: ["-40 to +85°C"],
  },
};

/**
 * 3x3 Grid layout mapping:
 * Row 1 (Core Pillars): AI Cores, Sensing & Analog, Memory
 * Row 2 (Subsystems & Connectivity): Package, Peripherals, Power
 * Row 3 (Control, Security, Range): Control, Security, Temperature
 *
 * This ensures all 3 columns share identical row heights, aligning
 * perfectly at the top, between rows, and at the bottom edge.
 */
const GRID_KEYS: string[] = [
  "ai cores",
  "sensing & analog",
  "memory",
  "package",
  "peripherals",
  "power",
  "control",
  "security",
  "temperature",
];

const COLUMNS = GRID_KEYS;

function splitLinesFilter(value: string | undefined | null): string[] {
  if (!value) return [];
  return value
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
}

function CornerTick({
  src,
  placement,
}: {
  src: string;
  placement: "tl" | "tr" | "bl" | "br";
}) {
  const posClass =
    placement === "tl"
      ? "left-0 top-0"
      : placement === "tr"
        ? "right-0 top-0"
        : placement === "bl"
          ? "bottom-0 left-0"
          : "bottom-0 right-0";
  const flipClass =
    placement === "tl"
      ? "-scale-y-100"
      : placement === "tr"
        ? "rotate-180"
        : placement === "br"
          ? "-scale-y-100 rotate-180"
          : "";
  const inner = (
    <div className="absolute inset-[0_0_-12.5%_-12.5%]">
      <img
        loading="lazy"
        decoding="async"
        alt=""
        className="block max-w-none size-full"
        src={src}
        aria-hidden
      />
    </div>
  );
  return (
    <div
      className={`absolute ${posClass} size-[4px] ${flipClass ? "flex items-center justify-center" : ""}`}
      aria-hidden
    >
      {flipClass ? (
        <div className={`${flipClass} flex-none`}>
          <div className="relative size-[4px]">{inner}</div>
        </div>
      ) : (
        inner
      )}
    </div>
  );
}

function MenuChip({ label }: { label: string }) {
  return (
    <div
      className={`${dmMono.className} bg-[rgba(255,255,255,0.06)] flex gap-[6px] h-[27px] items-center overflow-clip px-[24px] relative shrink-0 border-[0.5px] border-solid border-[rgba(240,240,240,0.25)]`}
      data-node-id="3710:1910"
      data-name="Menu"
    >
      <Corners leftSrc="/hero/vector-57.svg" rightSrc="/hero/vector-55.svg" />
      <p className="[text-box-edge:cap_alphabetic] [text-box-trim:trim-both] [word-break:break-word] leading-[24px] not-italic relative shrink-0 text-[#ecfae5] text-[16px] tracking-[-0.403px] uppercase whitespace-nowrap">
        {label}
      </p>
      <div
        className="absolute bg-white h-[12.399px] left-[12px] opacity-60 top-1/2 -translate-y-1/2 w-[2.067px]"
        aria-hidden
      />
      <div
        className="absolute bg-white h-[12.399px] opacity-60 right-[12px] top-1/2 -translate-y-1/2 w-[2.067px]"
        aria-hidden
      />
    </div>
  );
}

function GradientTitleBlock({ heading }: { heading: string }) {
  const fitRef = useFitText<HTMLHeadingElement>({ maxLines: 2 });
  return (
    <div className="flex flex-col items-center px-[10px] relative shrink-0">
      <h2
        ref={fitRef}
        className={`${gilroyMedium.className} [word-break:break-word] bg-clip-text m-0 leading-[49px] not-italic relative shrink-0 text-[46px] text-center text-transparent whitespace-nowrap`}
        style={{
          backgroundImage: TITLE_GRADIENT,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
      >
        {heading}
      </h2>
      <CornerTick src={TITLE_CORNER_L} placement="tl" />
      <CornerTick src={TITLE_CORNER_R} placement="tr" />
      <CornerTick src={TITLE_CORNER_L} placement="bl" />
      <CornerTick src={TITLE_CORNER_R} placement="br" />
    </div>
  );
}

function SpecCardView({ card }: { card: SpecCardData }) {
  const { fadeRef, isVisible } = useFadeIn();

  return (
    <div
      ref={fadeRef}
      className={`relative flex flex-col h-full bg-[#1d201d] border border-solid border-[rgba(51,51,51,0.12)] overflow-hidden rounded-[12px] transition-all duration-300 hover:border-[rgba(110,237,63,0.3)] ${getFadeInClass(isVisible)}`}
      style={{
        boxShadow: "0 6px 24px rgba(0, 0, 0, 0.35)",
      }}
    >
      {/* Light face background */}
      <div className="absolute inset-0 bg-[#dbe8c8]" aria-hidden />

      {/* Pattern gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{ backgroundImage: card.patternGradient }}
        aria-hidden
      />

      {/* Header */}
      <div className="relative flex items-center justify-between border-b border-solid border-[rgba(51,51,51,0.12)] px-[18px] pt-[14px] pb-[10px] shrink-0">
        <h3
          className={`${gilroySemiBold.className} m-0 text-[18px] leading-[24px] font-semibold tracking-[0.6px] uppercase whitespace-nowrap not-italic`}
          style={{ color: HEADER_COLOR }}
        >
          {card.title}
        </h3>
        <div
          className="flex size-[30px] shrink-0 items-center justify-center overflow-hidden rounded-[5.895px]"
          style={{ backgroundImage: ICON_TILE_BG }}
          aria-hidden
        >
          <img
            loading="lazy"
            decoding="async"
            alt=""
            src={card.iconSrc}
            className="block size-[20px] object-contain"
            aria-hidden
          />
        </div>
      </div>

      {/* Items */}
      {card.isGrid ? (
        <div className="relative grid grid-cols-3 gap-x-[8px] gap-y-[8px] p-[16px] flex-1 items-center">
          {card.items.map((text, i) => (
            <div key={i} className="flex items-center gap-[5px]">
              <span
                className="font-bold text-[15px] leading-none shrink-0"
                style={{ color: card.plusColor }}
              >
                +
              </span>
              <span
                className={`${interRegular.className} text-[13.5px] leading-[18px] text-black whitespace-nowrap`}
              >
                {text}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative flex flex-col p-[16px] gap-[10px] flex-1 justify-center">
          {card.items.map((text, i) => (
            <Fragment key={i}>
              {i > 0 && (
                <div
                  className="h-px w-full bg-[rgba(51,51,51,0.06)]"
                  aria-hidden
                />
              )}
              <div className="flex items-start gap-[8px]">
                <span
                  className="mt-[1px] font-bold text-[15px] leading-[20px] shrink-0"
                  style={{ color: card.plusColor }}
                >
                  +
                </span>
                <span
                  className={`${interRegular.className} text-[14.5px] leading-[20px] font-normal text-black [word-break:break-word]`}
                >
                  {text}
                </span>
              </div>
            </Fragment>
          ))}
        </div>
      )}
    </div>
  );
}

function SpecCardMobileView({ card }: { card: SpecCardData }) {
  const { fadeRef, isVisible } = useFadeIn();

  return (
    <div
      ref={fadeRef}
      className={`relative flex flex-col overflow-hidden rounded-[12px] bg-[#dbe8c8] p-[16px] ${getFadeInClass(isVisible)}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{ backgroundImage: card.patternGradient }}
        aria-hidden
      />
      <div className="relative flex w-full items-center justify-between border-b border-solid border-[rgba(51,51,51,0.12)] pb-[10px]">
        <h3
          className={`${gilroySemiBold.className} m-0 text-[17px] leading-[20px] font-semibold tracking-[0.6px] uppercase whitespace-nowrap not-italic`}
          style={{ color: HEADER_COLOR }}
        >
          {card.title}
        </h3>
        <div
          className="flex size-[28px] shrink-0 items-center justify-center overflow-hidden rounded-[5.895px]"
          style={{ backgroundImage: ICON_TILE_BG }}
          aria-hidden
        >
          <img
            loading="lazy"
            decoding="async"
            alt=""
            src={card.iconSrc}
            className="block size-[19px] object-contain"
            aria-hidden
          />
        </div>
      </div>
      {card.isGrid ? (
        <div className="relative mt-[12px] grid grid-cols-3 gap-x-[8px] gap-y-[8px]">
          {card.items.map((text, i) => (
            <div key={i} className="flex items-center gap-[4px]">
              <span
                className="font-bold text-[14px] leading-none shrink-0"
                style={{ color: card.plusColor }}
              >
                +
              </span>
              <span
                className={`${interRegular.className} text-[13px] leading-[16px] text-black whitespace-nowrap`}
              >
                {text}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="relative mt-[12px] flex flex-col gap-[10px]">
          {card.items.map((text, i) => (
            <div key={i} className="flex items-start gap-[8px]">
              <span
                className="mt-[1px] font-bold text-[14px] leading-[18px] shrink-0"
                style={{ color: card.plusColor }}
              >
                +
              </span>
              <span
                className={`${interRegular.className} text-[14px] leading-[20px] font-normal text-black [word-break:break-word]`}
              >
                {text}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProductsFullPicture({ data }: { data?: any }) {
  const heading = data?.heading || FALLBACK_HEADING;
  const menuLabel = data?.menu_text || FALLBACK_MENU;
  const aurora = mediaUrl(data?.background_image) || AURORA;

  const strapiCallouts: Record<string, { iconUrl: string | null; items: string[] }> = {};
  if (Array.isArray(data?.callouts)) {
    for (const c of data.callouts) {
      if (c?.label) {
        strapiCallouts[c.label.toLowerCase().trim()] = {
          iconUrl: mediaUrl(c?.icon) || null,
          items: splitLinesFilter(c?.items),
        };
      }
    }
  }

  const getCardData = (key: string): SpecCardData => {
    const fallback = FALLBACK_SPECS[key] || {
      id: `spec-${key}`,
      title: key.toUpperCase(),
      iconSrc: ICON_CONTROL,
      patternGradient: patternGreen(140),
      plusColor: PLUS_GREEN,
      items: [],
    };
    const strapiData = strapiCallouts[key];
    if (strapiData && strapiData.items.length > 0) {
      return {
        ...fallback,
        items: strapiData.items,
        iconSrc: strapiData.iconUrl || fallback.iconSrc,
      };
    }
    return fallback;
  };

  const allKeys = Array.from(
    new Set([
      ...GRID_KEYS,
      ...Object.keys(strapiCallouts).filter((k) => !GRID_KEYS.includes(k)),
    ])
  );

  return (
    <>
      {/* DESKTOP (>=600px) — 1440px Canvas with Aurora Backdrops */}
      <section
        className="relative hidden w-full justify-center bg-black overflow-hidden min-[600px]:flex"
        aria-label="The full picture"
      >
        <TabletScaleCanvas
          className="relative hidden h-[930px] w-[1440px] shrink-0 min-[600px]:block"
          data-node-id="3309:2368"
          data-name="Desktop - 16"
        >
          {/* Bottom aurora (rotated 180°) */}
          <div
            className="absolute flex h-[486px] items-center justify-center left-1/2 -translate-x-1/2 top-[444px] w-[100vw] min-w-[1440px]"
            data-node-id="3309:2369"
          >
            <div className="flex-none rotate-180 w-full h-full">
              <div className="h-[486px] relative w-full" data-name="footer">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  src={aurora}
                  style={{ objectFit: "fill" }}
                  aria-hidden
                />
              </div>
            </div>
          </div>

          {/* Top aurora (mirrored) */}
          <div
            className="absolute flex h-[463px] items-center justify-center left-1/2 -translate-x-1/2 top-[-18.5px] w-[100vw] min-w-[1440px]"
            data-node-id="3309:2370"
          >
            <div className="-scale-y-100 flex-none rotate-180 w-full h-full">
              <div className="h-[463px] relative w-full" data-name="footer">
                <div aria-hidden className="absolute inset-0 pointer-events-none">
                  <div className="absolute bg-black inset-0" />
                  <img
                    loading="lazy"
                    decoding="async"
                    alt=""
                    className="absolute w-full h-full"
                    src={aurora}
                    style={{ objectFit: "fill" }}
                    aria-hidden
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Centered Content Block */}
          <div
            className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col gap-[36px] items-center left-1/2 top-1/2 w-[1222px]"
            data-node-id="3713:1975"
          >
            {/* Heading */}
            <div
              className="flex flex-col gap-[20px] items-center relative shrink-0 w-[800px]"
              data-node-id="3309:2371"
              data-name="Heading"
            >
              <MenuChip label={menuLabel} />
              <div
                className="flex flex-col gap-[20px] items-center justify-center relative shrink-0"
                data-node-id="3309:2372"
                data-name="Section Title"
              >
                <GradientTitleBlock heading={heading} />
              </div>
            </div>

            {/* 3x3 Spec Cards Grid — aligns top and bottom perfectly across all 3 columns */}
            <div className="grid grid-cols-3 gap-[20px] w-full items-stretch">
              {GRID_KEYS.map((key) => (
                <SpecCardView key={key} card={getCardData(key)} />
              ))}
            </div>
          </div>
        </TabletScaleCanvas>
      </section>

      {/* MOBILE (<600px) */}
      <section
        className="relative w-full overflow-hidden bg-black px-[24px] pt-[40px] pb-[40px] min-[600px]:hidden"
        aria-label="The full picture"
      >
        <div className="flex flex-col items-center gap-[20px]">
          <MenuChip label={menuLabel} />
          <h2
            className={`${gilroyMedium.className} [word-break:break-word] bg-clip-text m-0 max-w-full text-center text-[30px] leading-[34px] font-medium text-transparent not-italic`}
            style={{
              backgroundImage: TITLE_GRADIENT,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            {heading}
          </h2>
        </div>

        <div className="mt-[32px] grid grid-cols-1 gap-[16px]">
          {allKeys.map((key) => (
            <SpecCardMobileView key={key} card={getCardData(key)} />
          ))}
        </div>
      </section>
    </>
  );
}
