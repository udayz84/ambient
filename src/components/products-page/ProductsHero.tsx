"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */

import { GreenCtaCorners } from "../shared/GreenCtaCorners";
import { useFitText } from "../shared/FitText";
import { mediaUrl } from "@/lib/strapi";
import { gilroyMedium, interRegular } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { AnimatedDotsBackground } from "../shared/AnimatedDotsBackground";
import { TagBadge } from "../hero/TagBadge";
import { ProductsScrollIndicator } from "./ProductsScrollIndicator";
import { UpcomingProductsModal } from "../hero/UpcomingProductsModal";
import { ProductBriefModal } from "./ProductBriefModal";
import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";
import { useState } from "react";
import {
  CORNER_LEFT,
  CORNER_RIGHT,
  HERO_TITLE_GRADIENT,
  PRIMARY_CTA_INSET,
  PRIMARY_CTA_SHADOW,
  SECONDARY_CTA_BG,
} from "./products-data";

const FALLBACK_TITLE = "Full AI inference. \nOn a coin cell.";
const FALLBACK_SUBTITLE =
  "The world's first energy-aware AI processor running real neural networks, not rule-based shortcuts, at microwatt power. Built on the A-Cube architecture.";
const FALLBACK_PRIMARY = { label: "Request Evaluation Kit", href: "/evk" };
const FALLBACK_SECONDARY = {
  label: "Download Product Brief",
  href: "/GPX10-Pro-Product-Brief.pdf",
};

function splitLines(value: string): string[] {
  return value.split("\n");
}

export function ProductsHero({ data, evalkitForm }: { data?: any; evalkitForm?: any }) {
  const title = data?.title || FALLBACK_TITLE;
  const titleLines = splitLines(title);
  const subtitle = data?.subtitle || FALLBACK_SUBTITLE;
  const primary = {
    label: data?.primary_button?.label ?? FALLBACK_PRIMARY.label,
    href: data?.primary_button?.href ?? FALLBACK_PRIMARY.href,
  };
  const secondary = {
    label: data?.secondary_button?.label ?? FALLBACK_SECONDARY.label,
    href: data?.secondary_button?.href ?? FALLBACK_SECONDARY.href,
  };
  const chipsetImage = mediaUrl(data?.chipset_image);
  const chipsetImageMobile = mediaUrl(data?.chipset_image_mobile) || chipsetImage;
  const strapiTags = Array.isArray(data?.tags) ? data.tags : [];
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [datasheetGateOpen, setDatasheetGateOpen] = useState(false);
  // Download policy (updated 22 Dec 2026): the product datasheet/brief is
  // GATED behind the email form per client request; whitepaper stays a link.

  return (
    <>
      {/* DESKTOP (>=600px) — hero canvas, source of truth (Figma 2900:418) */}
      <div
        className="relative mx-auto -mt-[78px] hidden w-full justify-center overflow-x-clip bg-black min-[600px]:flex"
        data-node-id="2900:418"
        data-name="Hero Section"
        aria-label="Products"
      >
        <TabletScaleCanvas className="relative h-[876px] w-[1440px] shrink-0 min-[600px]:block">
          {chipsetImage ? (
            <div className="pointer-events-none absolute inset-0 size-full overflow-hidden" aria-hidden>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt=""
                src={chipsetImage}
                className="absolute inset-0 size-full max-w-none object-cover"
              />
            </div>
          ) : null}
          <div className="relative h-full w-[1440px]">
            <ProductsHeroDesktop
              titleLines={titleLines}
              subtitle={subtitle}
              primary={primary}
              secondary={secondary}
              strapiTags={strapiTags}
              onCtaClick={(e, label) => {
                e.preventDefault();
                if (label === (secondary.label || "Download Product Brief")) {
                  setDatasheetGateOpen(true);
                } else {
                  setIsModalOpen(true);
                }
              }}
            />
          </div>
          {/* Blend the coin image's bright right edge into black on screens
              wider than the 1442 canvas. */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-0 right-0 hidden h-full w-[360px] min-[1442px]:block"
            style={{
              background:
                "linear-gradient(270deg, rgba(0,0,0,0.7) 6%, rgba(0,0,0,0.55) 22%, rgba(0,0,0,0.25) 52%, rgba(0,0,0,0) 100%)",
            }}
          />
        </TabletScaleCanvas>
      </div>

      {/* MOBILE (<1024px) — basic stacked layout */}
      <ProductsHeroMobile
        titleLines={titleLines}
        subtitle={subtitle}
        primary={primary}
        secondary={secondary}
        chipsetImage={chipsetImageMobile}
        strapiTags={strapiTags}
        onCtaClick={(e, label) => {
          e.preventDefault();
          if (label === (secondary.label || "Download Product Brief")) {
            setDatasheetGateOpen(true);
          } else {
            setIsModalOpen(true);
          }
        }}
      />

      <ProductBriefModal
        isOpen={datasheetGateOpen}
        onClose={() => setDatasheetGateOpen(false)}
        title={secondary.label || "Download Product Datasheet"}
        pdfUrl={secondary.href && secondary.href !== "#" ? secondary.href : "/GPX10-Pro-Product-Brief.pdf"}
        pdfName={(secondary.href && secondary.href !== "#" ? secondary.href : "/GPX10-Pro-Product-Brief.pdf").split("/").pop()}
        showNewsletterCheckbox={false}
      />

      <UpcomingProductsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        formContext="evalkit"
        config={evalkitForm || data?.evalkit_form}
        closeLabel="Back to Products"
      />
    </>
  );
}

function ProductsHeroDesktop({
  titleLines,
  subtitle,
  primary,
  secondary,
  strapiTags,
  onCtaClick,
}: {
  titleLines: string[];
  subtitle: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  strapiTags: any[];
  onCtaClick: (e: React.MouseEvent, label: string) => void;
}) {
  const fitRef = useFitText<HTMLHeadingElement>({});
  return (
    <>
      <div className="relative mt-[78px] h-[798px] w-full">

      {/* Left vertical guide line — 2900:421 (h-821) */}
      <div className="pointer-events-none absolute top-0 left-[95px] flex h-[821px] w-0 items-center justify-center">
        <div className="flex-none rotate-90">
          <div
            className="relative h-0 w-[821px]"
            data-node-id="2900:421"
            data-name="Line 82"
          >
            <div className="absolute inset-[-1px_0_0_0]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero/line-82.svg"
                alt=""
                className="block size-full max-w-none"
                aria-hidden
              />
            </div>
          </div>
        </div>
      </div>
      {/* Left line cap — 2900:422 */}
      <div
        className="pointer-events-none absolute top-[-2px] left-[93px] h-[4px] w-[5px]"
        data-node-id="2900:422"
        data-name="Vector"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero/line-cap-left.svg"
          alt=""
          className="absolute inset-0 block size-full max-w-none"
          aria-hidden
        />
      </div>

      {/* Right vertical guide line — 2900:423 (h-597) */}
      <div className="pointer-events-none absolute top-0 right-[95px] flex h-[597px] w-0 items-center justify-center">
        <div className="flex-none rotate-90">
          <div
            className="relative h-0 w-[597px]"
            data-node-id="2900:423"
            data-name="Line 83"
          >
            <div className="absolute inset-[-0.5px_0]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero/line-83.svg"
                alt=""
                className="block size-full max-w-none"
                aria-hidden
              />
            </div>
          </div>
        </div>
      </div>
      {/* Right line cap — 2900:424 */}
      <div
        className="pointer-events-none absolute top-[-2px] left-[1344.5px] h-[4px] w-[5px]"
        data-node-id="2900:424"
        data-name="Vector"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/hero/line-cap-right.svg"
          alt=""
          className="absolute inset-0 block size-full max-w-none"
          aria-hidden
        />
      </div>

      {/* Menu container — 2900:571 (left=100, top=359) */}
      <div
        className="absolute flex items-start gap-[15px]"
        style={{ left: 100, top: 359 }}
        data-node-id="2900:571"
        data-name="Menu Container"
      >
        {(Array.isArray(strapiTags) && strapiTags.length > 0
          ? strapiTags
          : [{ text: "GPX10PRO  ·  A-CUBE ARCHITECTURE" }]
        ).map((t: any, i: number) => (
          <TagBadge
            key={i}
            label={t.text}
            width="max-content"
            centerLabel
            nodeId="2900:545"
          />
        ))}
      </div>

      {/* Title + description — 2900:463 (left=100, top=417.87, w=442) */}
      <div
        className={`${gilroyMedium.className} absolute flex flex-col items-start gap-[15px] not-italic [word-break:break-word] animate-hero-text-fade-in opacity-0`}
        style={{ left: 100, top: 417.86553955078125, width: 442, animationDelay: "200ms" }}
        data-node-id="2900:463"
        data-name="Container"
      >
        <h1
          ref={fitRef}
          className="min-w-full w-[min-content] shrink-0 bg-clip-text text-[46px] leading-[49px] font-medium text-transparent"
          style={{
            backgroundImage: HERO_TITLE_GRADIENT,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
          data-node-id="2900:464"
          data-name="Title"
        >
          {titleLines.map((line, i) => (
            <span key={i} className="block leading-[49px] [word-break:break-word]">{line}</span>
          ))}
        </h1>
        <p
          className={`${interRegular.className} w-[419px] shrink-0 text-[16px] leading-[24px] font-normal text-[#f0f0f0] opacity-80 [word-break:break-word]`}
          data-node-id="2900:465"
          data-name="Description"
        >
          {subtitle}
        </p>
      </div>

      {/* CTA row — 2900:572 (left=100, top=634.87, gap=24) */}
      <div
        className="absolute flex items-start gap-[24px]"
        style={{ left: 100, top: 634.86553955078125 }}
        data-node-id="2900:572"
        data-name="Frame 1984079464"
      >
        <PrimaryCta href={primary.href} label={primary.label} onClick={onCtaClick}>{primary.label}</PrimaryCta>
        <SecondaryCta
          href={secondary.href && secondary.href !== "#" ? secondary.href : "/GPX10-Pro-Product-Brief.pdf"}
          onClick={(e, label) => onCtaClick(e, label)}
          label={secondary.label}
        >
          {secondary.label}
        </SecondaryCta>
      </div>

      {/* Scroll indicator — 2900:460 (left=1335.5, top=696) */}
        <ProductsScrollIndicator />
        </div>
    </>
  );
}

function PrimaryCta({
  children,
  href,
  label,
  onClick,
}: {
  children: React.ReactNode;
  href: string;
  label: string;
  onClick?: (e: React.MouseEvent, label: string) => void;
}) {
  return (
    <a
      href={href}
      onClick={onClick ? (e) => onClick(e, label) : undefined}
      className={`${PRIMARY_CTA_SHADOW} ${gilroyMedium.className} relative flex h-[48px] w-auto min-w-[223px] px-[24px] shrink-0 items-center justify-center overflow-hidden`}
      data-node-id="2900:573"
      data-name="Cta"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
      />
      <AnimatedDotsBackground />
      <span className="relative max-w-full text-[16px] leading-[28px] font-medium uppercase whitespace-nowrap text-white not-italic">
        {children}
      </span>
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-0 rounded-[inherit] ${PRIMARY_CTA_INSET}`}
      />
      <GreenCtaCorners />
    </a>
  );
}

function SecondaryCta({
  children,
  href,
  label,
  onClick,
  download,
  target,
  rel,
  id = "product_page_hero_cta_download_product_brief",
}: {
  children: React.ReactNode;
  href: string;
  label: string;
  onClick?: (e: React.MouseEvent, label: string) => void;
  download?: boolean | string;
  target?: string;
  rel?: string;
  id?: string;
}) {
  const sharedClassName = `${gilroyMedium.className} relative flex h-[48px] w-auto min-w-[255px] shrink-0 items-center justify-center overflow-clip border-[0.5px] border-solid border-[rgba(240,240,240,0.25)] cursor-pointer`;
  const inner = (
    <>
      <span className="relative max-w-full px-[24px] py-[10px] text-[16px] leading-[28px] font-medium uppercase whitespace-nowrap text-white not-italic">
        {children}
      </span>
      <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        id={id}
        data-analytics-id={id}
        onClick={(e) => onClick(e, label)}
        className={sharedClassName}
        style={{ backgroundColor: SECONDARY_CTA_BG }}
        data-node-id="2900:584"
        data-name="CTA - Secondary"
      >
        {inner}
      </button>
    );
  }

  return (
    <a
      id={id}
      data-analytics-id={id}
      href={href}
      download={download}
      target={target}
      rel={rel}
      className={sharedClassName}
      style={{ backgroundColor: SECONDARY_CTA_BG }}
      data-node-id="2900:584"
      data-name="CTA - Secondary"
    >
      {inner}
    </a>
  );
}

function ProductsHeroMobile({
  titleLines,
  subtitle,
  primary,
  secondary,
  chipsetImage,
  strapiTags,
  onCtaClick,
}: {
  titleLines: string[];
  subtitle: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  chipsetImage: string | null;
  strapiTags: any[];
  onCtaClick: (e: React.MouseEvent, label: string) => void;
}) {
  const fitRef = useFitText<HTMLHeadingElement>({});
  return (
    <section
      className="relative -mt-[78px] w-full bg-black min-[600px]:hidden"
      aria-label="Products"
    >
      <div className="relative flex w-full flex-col pt-[120px] pb-[40px]">
        {/* Background vertical lines connecting to Navbar */}
        <div className="pointer-events-none absolute top-0 bottom-0 left-[26px] z-0">
          <div className="absolute top-0 left-1/2 h-full w-[1px] -translate-x-1/2 overflow-hidden">
            <div className="absolute top-0 left-0 h-full w-[821px] origin-top-left rotate-90 opacity-60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero/line-82.svg"
                alt=""
                className="block size-full max-w-none"
                aria-hidden
              />
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute top-0 bottom-0 right-[26px] z-0">
          <div className="absolute top-0 left-1/2 h-full w-[1px] -translate-x-1/2 overflow-hidden">
            <div className="absolute top-0 left-0 h-full w-[821px] origin-top-left rotate-90 opacity-60">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero/line-83.svg"
                alt=""
                className="block size-full max-w-none"
                aria-hidden
              />
            </div>
          </div>
        </div>

        {/* Content wrapper */}
        <div 
          className="relative z-10 flex flex-col items-center px-[24px] animate-hero-text-fade-in opacity-0"
          style={{ animationDelay: "200ms" }}
        >
          {/* Tag Badge */}
          <div className="mb-[32px] flex w-full justify-center">
            {(Array.isArray(strapiTags) && strapiTags.length > 0
              ? strapiTags
              : [{ text: "GPX10PRO  ·  A-CUBE ARCHITECTURE" }]
            ).map((t: any, i: number) => (
              <TagBadge
                key={i}
                label={t.text}
                width="max-content"
                centerLabel
                nodeId={`mobile:tags-${i}`}
              />
            ))}
          </div>

          {/* Title Area with Corners */}
          <div className="relative inline-flex flex-col items-center p-[16px] mb-[8px]">
            <h1
              ref={fitRef}
              className={`${gilroyMedium.className} w-[320px] max-w-full bg-clip-text text-[36px] leading-[40px] font-medium text-transparent not-italic [word-break:break-word] text-center`}
              style={{
                backgroundImage: HERO_TITLE_GRADIENT,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
            >
              {titleLines.map((line, i) => (
                 <span key={i} className="block">{line}</span>
              ))}
            </h1>
            <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
          </div>

          <p
            className={`${interRegular.className} w-[332px] max-w-full text-[14px] leading-[21px] font-normal text-[#f0f0f0] opacity-80 text-center`}
          >
            {subtitle}
          </p>

          {/* Inline Image */}
          <div className="relative mt-[40px] mb-[40px] flex w-[calc(100%+48px)] -mx-[24px] justify-center">
            {chipsetImage ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                alt=""
                src={chipsetImage}
                className="relative z-10 h-auto w-full max-w-none object-contain drop-shadow-2xl scale-[1.15]"
              />
            ) : null}
          </div>

          {/* CTA Buttons */}
          <div className="flex w-full flex-col gap-[16px]">
            <a
              href={primary.href}
              onClick={(e) => onCtaClick(e, primary.label)}
              className={`${PRIMARY_CTA_SHADOW} ${gilroyMedium.className} relative flex h-[48px] w-full shrink-0 items-center justify-center overflow-hidden`}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
              />
              <AnimatedDotsBackground />
              <span className="relative max-w-full overflow-hidden text-ellipsis text-[16px] leading-[28px] font-medium uppercase whitespace-nowrap text-white not-italic">
                {primary.label}
              </span>
              <span
                aria-hidden
                className={`pointer-events-none absolute inset-0 rounded-[inherit] ${PRIMARY_CTA_INSET}`}
              />
              <GreenCtaCorners />
            </a>
            <a
              href={secondary.href && secondary.href !== "#" ? secondary.href : "/GPX10-Pro-Product-Brief.pdf"}
              onClick={(e) => {
                e.preventDefault();
                onCtaClick(e, secondary.label);
              }}
              id="product_page_hero_cta_download_product_brief"
              data-analytics-id="product_page_hero_cta_download_product_brief"
              className={`${gilroyMedium.className} relative flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center overflow-clip border-[0.5px] border-solid border-[rgba(240,240,240,0.25)]`}
              style={{ backgroundColor: SECONDARY_CTA_BG }}
            >
              <span className="relative max-w-full overflow-hidden text-ellipsis px-[20px] py-[10px] text-[14px] leading-[28px] font-medium uppercase whitespace-nowrap text-white not-italic">
                {secondary.label}
              </span>
              <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
