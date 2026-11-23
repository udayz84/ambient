"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import Image from "next/image";
import { useState } from "react";
import { mediaUrl } from "@/lib/strapi";
import { dmMono, gilroyMedium, gilroySemiBold, interLight, interRegular, interSemiBold } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { GreenCtaCorners } from "../shared/GreenCtaCorners";
import { useFitText } from "../shared/FitText";
import { ContactBookingPopup } from "./ContactBookingPopup";
import { ContactSuccessPopup } from "./ContactSuccessPopup";
import { UpcomingProductsModal } from "../hero/UpcomingProductsModal";
import { validateBusinessEmail, WORK_EMAIL_HELP_TEXT } from "@/lib/business-email";

const GREEN_CTA_SHADOW =
  "shadow-[0px_42px_107px_0px_rgba(69,196,24,0.2),0px_24.721px_32.257px_0px_rgba(83,216,36,0.15),0px_10.268px_13.398px_0px_rgba(83,216,36,0.15),0px_3.714px_4.846px_0px_rgba(83,216,36,0.1)]";

function gradient(deg: string) {
  return `linear-gradient(${deg}, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)`;
}

function SectionTitle({
  children,
  deg,
  className = "",
}: {
  children: React.ReactNode;
  deg: string;
  className?: string;
}) {
  const fitRef = useFitText<HTMLHeadingElement>({ maxLines: 2 });
  return (
    <h2
      ref={fitRef}
      className={`${gilroyMedium.className} max-w-[327px] bg-clip-text text-center text-[28px] leading-[34px] font-medium text-transparent [word-break:break-word] not-italic ${className}`}
      style={{ backgroundImage: gradient(deg) }}
    >
      {children}
    </h2>
  );
}

function GreenCta({
  children,
  href = "#",
  onClick,
  disabled = false,
  loading = false,
  id,
  download,
  target,
  rel,
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  id?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
}) {
  const className = `${interSemiBold.className} relative flex h-[48px] w-full items-center justify-center gap-[10px] overflow-hidden ${GREEN_CTA_SHADOW} disabled:cursor-not-allowed disabled:opacity-70`;
  const content = (
    <>
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]" />
      <span aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]" />
      {loading ? (
        <span
          className="relative size-[18px] shrink-0 animate-spin rounded-full border-2 border-white/30 border-t-white"
          aria-hidden
        />
      ) : null}
      <span className="relative text-[13px] leading-[normal] font-semibold uppercase whitespace-nowrap text-white not-italic">
        {loading ? "Loading..." : children}
      </span>
      <GreenCtaCorners />
    </>
  );

  if (onClick) {
    return (
      <button
        id={id}
        data-analytics-id={id}
        type="button"
        onClick={onClick}
        disabled={disabled || loading}
        aria-busy={loading}
        className={className}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      id={id}
      data-analytics-id={id}
      href={href}
      className={className}
      target={target}
      rel={rel}
      download={download}
    >
      {content}
    </a>
  );
}

function WhiteCta({
  children,
  href = "#",
  id,
  target,
  rel,
  download,
  onClick,
}: {
  children: React.ReactNode;
  href?: string;
  id?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
  onClick?: () => void;
}) {
  const className = `${interSemiBold.className} relative flex h-[48px] w-full items-center justify-center overflow-hidden shadow-[0px_24.721px_16.129px_rgba(255,255,255,0.15)]`;
  const content = (
    <>
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-white" />
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40 mix-blend-plus-lighter"
        style={{ backgroundImage: "url(/contact/cta-texture.webp)", backgroundSize: "307.2px 307.2px" }}
      />
      <span className="relative text-[13px] leading-[normal] font-semibold uppercase whitespace-nowrap text-[#121212] not-italic">
        {children}
      </span>
      <GreenCtaCorners />
    </>
  );

  if (onClick) {
    return (
      <button
        id={id}
        data-analytics-id={id}
        type="button"
        onClick={onClick}
        className={className}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      id={id}
      data-analytics-id={id}
      href={href}
      target={target}
      rel={rel}
      download={download}
      className={className}
    >
      {content}
    </a>
  );
}

function SectionWrap({
  children,
  className = "",
  id,
  "aria-label": ariaLabel,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  "aria-label"?: string;
}) {
  return (
    <section id={id} aria-label={ariaLabel} className={`relative flex w-full flex-col items-center px-[24px] py-[56px] ${className}`}>
      {children}
    </section>
  );
}

const RESOURCE_CTA_IDS = [
  "contact_page_immediate_resources_cta_download_datasheets_sdk",
  "contact_page_immediate_resources_cta_download_press_kit",
  "contact_page_immediate_resources_cta_case_studies_whitepapers",
];

function getResourceCtaId(cta: { label?: string }, index: number): string | undefined {
  const label = (cta.label || "").toLowerCase();
  if (label.includes("datasheet") || label.includes("sdk")) {
    return "contact_page_immediate_resources_cta_download_datasheets_sdk";
  }
  if (label.includes("press")) {
    return "contact_page_immediate_resources_cta_download_press_kit";
  }
  if (label.includes("case") || label.includes("whitepaper")) {
    return "contact_page_immediate_resources_cta_case_studies_whitepapers";
  }
  return RESOURCE_CTA_IDS[index];
}

const MODEL_FORGE_ZIP_URL =
  "https://ambientwebasset.blob.core.windows.net/website-assets/Model_Forge_1.0.0.zip";
const PRESS_KIT_ZIP_FALLBACK = "/Ambient-Press-Kit.zip";

function resolveResourceHref(
  href: string | undefined,
  label: string | undefined,
  pressKitHref?: string | null
): string {
  const cleanHref = (href || "").trim();
  const l = (label || "").toLowerCase();
  const isPress = l.includes("press");
  const isSdkOrDatasheet = l.includes("datasheet") || l.includes("sdk");

  if (isPress) {
    if (cleanHref && cleanHref !== "#" && !cleanHref.startsWith("/news-listing")) return cleanHref;
    if (pressKitHref) return pressKitHref;
    return PRESS_KIT_ZIP_FALLBACK;
  }

  if (isSdkOrDatasheet) {
    if (cleanHref && cleanHref !== "#") return cleanHref;
    return MODEL_FORGE_ZIP_URL;
  }

  if (cleanHref && cleanHref !== "#") return cleanHref;
  if (l.includes("whitepaper") || l.includes("case")) return "/resources#whitepapers";
  return cleanHref || "#";
}

/* ---------------------------------- HERO ---------------------------------- */
function ContactHeroMobile({
  data,
  pressKitHref,
}: {
  data?: any;
  pressKitHref?: string | null;
}) {
  const fitRef = useFitText<HTMLHeadingElement>({});
  const [isSdkModalOpen, setIsSdkModalOpen] = useState(false);

  const heroData = data?.hero;
  const resourcesData = data?.resources;
  const bg = mediaUrl(heroData?.mobile_background_image) || mediaUrl(heroData?.background_image);
  const titleLines = (heroData?.title || "").split("\n");
  const subtitle = heroData?.subtitle || "";
  const heading = resourcesData?.heading || "";
  const ctas: ReadonlyArray<{ label: string; href: string; variant: string }> =
    Array.isArray(resourcesData?.ctas) ? resourcesData.ctas : [];

  return (
    <>
      <section
        className="relative w-full overflow-hidden bg-black pt-[100px]"
        aria-label="Contact hero"
        data-node-id="3229:7781"
        data-name="Banner"
      >
        <div className="relative mx-auto w-full" style={{ height: 761 }}>
          {/* hand image background — full width, height 518, top 60 */}
          <div
            className="pointer-events-none absolute left-0 right-0 overflow-hidden"
            style={{ top: 60, height: 518 }}
            aria-hidden
          >
            {bg ? (
              <Image
                src={bg}
                alt={heroData?.mobile_background_image_alt || heroData?.background_image_alt || ""}
                fill
                className="object-cover"
                sizes="100vw"
                priority
              />
            ) : null}
            <div
              className="absolute inset-0"
              style={{ backgroundImage: "linear-gradient(177.572deg, rgba(0, 0, 0, 0) 74.733%, rgb(0, 0, 0) 100.97%)" }}
            />
          </div>

          {/* section title — top 0, left/right 20, title + subtitle */}
          <div
            className="absolute left-[20px] right-[20px] top-0 flex flex-col items-center justify-center gap-[15px]"
            data-node-id="3229:7785"
          >
            <div
              className="relative flex w-full items-center justify-center py-[7px]"
              data-node-id="3229:8704"
            >
              <Corners />
              <h1
                ref={fitRef}
                className={`${gilroyMedium.className} w-[241.258px] bg-clip-text text-center text-[36px] leading-[36px] font-medium text-transparent [word-break:break-word] not-italic`}
                style={{ backgroundImage: "linear-gradient(102.228deg, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)" }}
                data-node-id="3229:8705"
              >
                {titleLines[0] && <span className="block leading-[36px]">{titleLines[0]}</span>}
                {titleLines[1] && <span className="block leading-[36px]">{titleLines[1]}</span>}
              </h1>
            </div>
            <p
              className={`${interRegular.className} w-[308px] text-center text-[14px] leading-[21px] font-normal text-[#f0f0f0] opacity-80 not-italic [word-break:break-word]`}
              data-node-id="3229:7787"
            >
              {subtitle}
            </p>
          </div>

          {/* resources article — top 449, overlaps lower part of hand image */}
          <div
            className="absolute left-[20px] right-[20px] flex flex-col gap-[20px] overflow-clip border-[0.5px] border-solid border-white/20 bg-transparent p-[24px]"
            style={{ top: 449 }}
            data-node-id="3229:8713"
            data-name="Article"
          >
            <Corners />
            <p
              className={`${gilroyMedium.className} w-full text-center text-[22px] leading-[28px] font-medium text-white not-italic [word-break:break-word]`}
              data-node-id="3229:8716"
            >
              {heading}
            </p>
            <div className="flex w-full flex-col gap-[20px]">
              {ctas.map((cta, index) => {
                const ctaId = getResourceCtaId(cta, index);
                const labelLower = (cta.label || "").toLowerCase();
                const isSdk = labelLower.includes("datasheet") || labelLower.includes("sdk") || index === 0;

                if (isSdk) {
                  return cta.variant === "primary" || cta.variant === "green" ? (
                    <GreenCta
                      key={index}
                      id={ctaId}
                      onClick={() => setIsSdkModalOpen(true)}
                    >
                      {cta.label}
                    </GreenCta>
                  ) : (
                    <WhiteCta
                      key={index}
                      id={ctaId}
                      onClick={() => setIsSdkModalOpen(true)}
                    >
                      {cta.label}
                    </WhiteCta>
                  );
                }

                const href = resolveResourceHref(cta.href, cta.label, pressKitHref);
                const isDownload =
                  href.endsWith(".pdf") ||
                  href.endsWith(".zip") ||
                  href.includes(".zip") ||
                  href.includes("Model_Forge") ||
                  href.includes("Press-Kit");

                return cta.variant === "primary" || cta.variant === "green" ? (
                  <GreenCta
                    key={index}
                    id={ctaId}
                    href={href}
                    target={isDownload ? "_blank" : undefined}
                    rel={isDownload ? "noopener noreferrer" : undefined}
                    download={isDownload ? true : undefined}
                  >
                    {cta.label}
                  </GreenCta>
                ) : (
                  <WhiteCta
                    key={index}
                    id={ctaId}
                    href={href}
                    target={isDownload ? "_blank" : undefined}
                    rel={isDownload ? "noopener noreferrer" : undefined}
                    download={isDownload ? true : undefined}
                  >
                    {cta.label}
                  </WhiteCta>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <UpcomingProductsModal
        isOpen={isSdkModalOpen}
        onClose={() => setIsSdkModalOpen(false)}
        formContext="sdk"
      />
    </>
  );
}

function LocationCard({ title, address, iconPosition }: { title: string; address: React.ReactNode; iconPosition: "left" | "right" }) {
  const isRight = iconPosition === "right";
  return (
    <div
      className={`relative flex h-[107px] w-[343px] items-center bg-[rgba(0,0,0,0.5)] border-[0.474px] border-solid border-[rgba(240,240,240,0.2)] ${isRight ? "justify-center gap-[9px]" : "gap-[4px] pl-[4.019px] pr-[9.981px]"}`}
    >
      {/* Location icon tile (83x85) — gradient square 67.587x69.5 + 24.806 pin */}
      <div className={`relative h-[85px] w-[83px] shrink-0 ${isRight ? "order-2" : "order-1"}`}>
        <div
          className="absolute bg-gradient-to-b from-[#53d824] to-[#2c7213]"
          style={{ left: 7.98, top: 7.5, width: 67.587, height: 69.5 }}
        />
        <div className="absolute left-1/2 top-1/2 h-[24.806px] w-[24.806px] -translate-x-1/2 -translate-y-1/2">
          <Image
            src="/contact/location-icon.svg"
            alt=""
            width={25}
            height={25}
            className="h-[24.806px] w-[24.806px]"
            aria-hidden
          />
        </div>
      </div>
      {/* Title + address */}
      <div className={`flex flex-col items-start ${isRight ? "order-1 w-[214px]" : "order-2 w-[242px]"}`}>
        <p className={`${gilroyMedium.className} text-[18px] leading-[26.545px] font-medium text-white not-italic [word-break:break-word]`}>
          {title}
        </p>
        <div className={`${interRegular.className} text-[14px] leading-[18px] font-normal text-[#a4a4a4] not-italic [word-break:break-word]`}>
          {address}
        </div>
      </div>
    </div>
  );
}

/* ----------------------- MAP CONNECTOR INDICATOR -------------------------- */
// Recreates the Figma connector (Group 93/94/95): a 1.5px solid #6FE047 line
// ending in a layered diamond marker (20px #53D824 @40% blur glow + 6px #DEF5C0
// core). The diamond bbox (28.284) sits with a 4px glow margin from the edge,
// so its center is 18.142px from the indicator edge.
function MapIndicator({
  centerX,
  top,
  height,
  diamondAt,
}: {
  centerX: number;
  top: number;
  height: number;
  diamondAt: "top" | "bottom";
}) {
  const centerFromEdge = 18.142;
  return (
    <div
      className="pointer-events-none absolute"
      style={{ left: centerX, top, width: 28.284, height, transform: "translateX(-50%)" }}
      aria-hidden
    >
      <div
        className="absolute left-1/2 w-[1.5px] -translate-x-1/2 bg-[#6FE047]"
        style={
          diamondAt === "top"
            ? { top: centerFromEdge, bottom: 0 }
            : { top: 0, bottom: centerFromEdge }
        }
      />
      <div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          width: 28.284,
          height: 28.284,
          ...(diamondAt === "top" ? { top: 4 } : { bottom: 4 }),
        }}
      >
        <div
          className="absolute left-1/2 top-1/2 size-[20px] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#53D824]/40"
          style={{ filter: "blur(2px)" }}
        />
        <div className="absolute left-1/2 top-1/2 size-[6px] -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#DEF5C0]" />
      </div>
    </div>
  );
}

const MAP_LOCATIONS = [
  {
    iconPosition: "left" as const,
    cardTop: 240,
    connector: { centerX: 24.14, top: 260, height: 381.28, diamondAt: "bottom" as const },
  },
  {
    iconPosition: "right" as const,
    cardTop: 380,
    cardLeft: 29,
    connector: { centerX: 357.14, top: 480, height: 202.28, diamondAt: "bottom" as const },
  },
  {
    iconPosition: "left" as const,
    cardTop: 740,
    connector: { centerX: 282.43, top: 638, height: 155, diamondAt: "top" as const },
  },
];

function ContactMapMobile({ data }: { data?: any }) {
  const fitRef = useFitText<HTMLHeadingElement>({ maxLines: 2 });

  const globeImage = mediaUrl(data?.globe_image);
  const mapBase = mediaUrl(data?.map_base);
  const headingText = data?.heading || "";
  const headingLines = headingText.includes("\n")
    ? headingText.split("\n")
    : headingText.replace(/\.\s+/, ".\n").split("\n");
  const subtitle = data?.subtitle || "";
  const strapiLocations: ReadonlyArray<any> = Array.isArray(data?.locations)
    ? data.locations
    : [];
  // Render every CMS location. Layout metadata cycles through the designed
  // 3-slot templates so any count is supported while preserving the layout.
  const mergedLocations = strapiLocations.map((remote: any, index: number) => {
    const layout = MAP_LOCATIONS[index] || MAP_LOCATIONS[index % MAP_LOCATIONS.length];
    return {
      ...layout,
      title: remote.title || "",
      address: remote.address || "",
    };
  });

  return (
    <SectionWrap aria-label="Global offices" className="!px-0 !py-0 h-[939px] w-full max-w-[393px] mx-auto overflow-hidden bg-black relative">
      {/* Background Globe Image — mobile crop per Figma (1365.19x692.08 placed at left -485.6, top 692) */}
      <div
        className="pointer-events-none absolute left-[-485.6px] top-[692px] h-[692.08px] w-[1365.19px] overflow-hidden"
        aria-hidden
      >
        {globeImage ? (
          <Image
            src={globeImage}
            alt={data?.globe_image_alt || ""}
            fill
            className="object-cover object-top"
            sizes="393px"
          />
        ) : null}
      </div>

      {/* Dotted map-base grid (background mapping) per Figma — at section (-38, 587), 497.39x162.35 */}
      <div
        className="pointer-events-none absolute left-[-38px] top-[587px] h-[162.353px] w-[497.388px] opacity-20"
        aria-hidden
      >
        {mapBase ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img loading="lazy" decoding="async" src={mapBase} alt={data?.map_base_alt || ""} className="block size-full max-w-none object-cover" />
        ) : null}
      </div>

      <div className="relative z-10 flex flex-col items-center w-full pt-[30px] h-full">
        <div className="relative flex flex-col items-center gap-[10px] w-full">
          <div className="relative flex w-[350px] items-center justify-center py-[7px]">
            <Corners />
            <h2
              ref={fitRef}
              className={`${gilroyMedium.className} bg-clip-text text-center text-[36px] leading-[36px] font-medium text-transparent [word-break:break-word] not-italic`}
              style={{
                backgroundImage: "linear-gradient(107.454deg, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
            >
              {headingLines[0]}
              {headingLines[1] && (<><br />{headingLines[1]}</>)}
            </h2>
          </div>
          <p className={`${interRegular.className} w-[316px] text-center text-[14px] leading-[16px] font-normal text-[#f0f0f0] opacity-65 not-italic [word-break:break-word]`}>
            {subtitle}
          </p>
        </div>

        {/* Lines and Cards Container */}
        <div className="absolute top-[0px] left-0 w-full h-full pointer-events-none">
          {mergedLocations.map((loc, index) => (
            <MapIndicator key={`indicator-${index}`} {...loc.connector} />
          ))}

          {mergedLocations.map((loc, index) => (
            <div
              key={`card-${index}`}
              className="absolute pointer-events-auto"
              style={{
                top: loc.cardTop,
                left: loc.cardLeft !== undefined ? loc.cardLeft : 20,
              }}
            >
              <LocationCard
                title={loc.title}
                address={loc.address}
                iconPosition={loc.iconPosition}
              />
            </div>
          ))}
        </div>
      </div>
    </SectionWrap>
  );
}

/* -------------------------------- SCHEDULE -------------------------------- */
const SCHEDULE_CARDS = [
  {
    widthClass: "w-fit px-[20px]",
  },
  {
    widthClass: "w-fit px-[20px]",
  },
];

function ContactScheduleMobile({ data, bookingForm }: { data?: any; bookingForm?: any }) {
  const fitRef = useFitText<HTMLHeadingElement>({ maxLines: 2 });

  const [bookingCard, setBookingCard] = useState<number | null>(null);
  const [bookedLabel, setBookedLabel] = useState("");
  const [bookedCalendlyUrl, setBookedCalendlyUrl] = useState("");
  const heading = data?.heading || "";
  const subtitle = data?.subtitle || "";
  const strapiCards: ReadonlyArray<any> = Array.isArray(data?.cards)
    ? data.cards
    : [];
  // Render every CMS card. Layout metadata (widths) cycles through the
  // designed 2-card templates so any count is supported.
  const mergedCards = strapiCards.map((remote: any, index: number) => {
    const layout = SCHEDULE_CARDS[index] || SCHEDULE_CARDS[index % SCHEDULE_CARDS.length];
    return {
      ...layout,
      tag: remote.tag || "",
      title: remote.title || "",
      description: remote.description || "",
      ctaLabel: remote.cta_label || "",
      ctaHref: remote.cta_href || "",
      remoteImage: mediaUrl(remote.image),
    };
  });

  return (
    <SectionWrap id="calendar" aria-label="Schedule a Consultation" className="scroll-mt-[90px]">
      <div id="schedule" className="scroll-mt-[90px]" />
      <div className="flex flex-col items-center gap-[10px] w-[350px]">
        <div className="relative flex w-full items-center justify-center py-[7px]">
          <Corners />
          <h2
            ref={fitRef}
            className={`${gilroyMedium.className} bg-clip-text text-center text-[36px] leading-[36px] font-medium text-transparent [word-break:break-word] not-italic`}
            style={{ backgroundImage: "linear-gradient(107.454deg, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)" }}
          >
            {heading}
          </h2>
        </div>
        <p className={`${interRegular.className} w-[min-content] min-w-full text-center text-[14px] leading-[16px] font-normal text-[#f0f0f0] opacity-65 not-italic [word-break:break-word]`}>
          {subtitle}
        </p>
      </div>

      <div className="mt-[24px] flex w-[353px] flex-col gap-[24px]">
        {mergedCards.map((card, index) => {
          const isCommercial = index % 2 === 1;
          const imageFinal = card.remoteImage;
          return (
            <article
              key={`schedule-card-${index}`}
              className="relative flex flex-col h-[361px] overflow-clip border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-transparent pt-[16px] px-[16px] pb-[24px]"
            >
              <Corners />

              {/* Image Container Wrapper to match desktop scaling exactly */}
              <div className="pointer-events-none absolute bottom-0 right-0 z-0 h-[242px] w-[227px] overflow-hidden">
                {imageFinal ? (
                  isCommercial ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img loading="lazy" decoding="async"
                      src={imageFinal}
                      alt=""
                      className="absolute h-[80%] left-[5%] top-[20%] w-[125%] max-w-none"
                    />
                  ) : (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img loading="lazy" decoding="async"
                      src={imageFinal}
                      alt=""
                      className="absolute h-[151%] left-[-15.13%] top-[-10%] w-[110.37%] max-w-none"
                    />
                  )
                ) : null}
              </div>

              <div className="flex flex-col items-start gap-[20px] w-full relative z-10 pointer-events-none">
                <div className="relative flex h-[26px] w-[180px] items-center justify-center border-[0.5px] border-solid border-white/20 bg-[rgba(255,255,255,0.06)] pointer-events-auto">
                  <Corners />
                  <span className={`${dmMono.className} max-w-full overflow-hidden text-ellipsis whitespace-nowrap text-[13px] leading-[19.5px] uppercase tracking-[-0.03em] text-[#ecfae5] not-italic`}>
                    {card.tag}
                  </span>
                  <div className="absolute left-[6.48px] top-1/2 h-[12px] w-px -translate-y-1/2 bg-white opacity-30" />
                  <div className="absolute left-[170.48px] top-1/2 h-[12px] w-px -translate-y-1/2 bg-white opacity-30" />
                </div>

                <div className="flex flex-col items-start gap-[10px] w-full pointer-events-auto">
                  <h3 className={`${gilroyMedium.className} text-[16px] leading-[18px] font-medium text-white not-italic [word-break:break-word]`}>
                    {card.title}
                  </h3>
                  <p className={`${interRegular.className} text-[14px] leading-[21px] font-normal text-[rgba(240,240,240,0.6)] not-italic [word-break:break-word]`}>
                    {card.description}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setBookingCard(index)}
                className="relative mt-[24px] flex h-[48px] w-fit cursor-pointer items-center justify-center gap-[8px] px-[20px] py-[14px] drop-shadow-[0px_24.721px_16.129px_rgba(255,255,255,0.15),0px_10.268px_6.699px_rgba(255,255,255,0.15),0px_3.714px_2.423px_rgba(255,255,255,0.1)] z-10"
              >
                <span aria-hidden className="pointer-events-none absolute inset-0 bg-white" />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-[length:307.2px_307.2px] bg-top-left opacity-40 mix-blend-plus-lighter"
                  style={{ backgroundImage: "url(/contact/cta-texture.webp)" }}
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_18px_0px_rgba(255,255,255,0.6)]"
                />
                <Image src="/contact/calendar-icon.svg" alt="" width={20} height={20} className="relative z-10 size-[20px] shrink-0" aria-hidden />
                <span className={`${gilroySemiBold.className} relative z-10 text-[12px] leading-[normal] font-semibold uppercase whitespace-nowrap text-[#151515] not-italic`}>
                  {card.ctaLabel}
                </span>
              </button>
            </article>
          );
        })}
      </div>

      {(() => {
        const activeCalendlyUrl =
          bookingCard !== null && mergedCards[bookingCard]?.ctaHref
            ? mergedCards[bookingCard].ctaHref
            : "https://calendly.com/ambientscientific/schedule-meeting";
        return (
          <ContactBookingPopup
            key={bookingCard === null ? "closed" : `booking-${bookingCard}`}
            open={bookingCard !== null}
            config={bookingForm}
            meetingTitle={bookingCard !== null ? mergedCards[bookingCard]?.title || "Product Demo" : "Product Demo"}
            meetingDescription={
              bookingCard !== null
                ? mergedCards[bookingCard]?.description ||
                "This is an example of a meeting you would have with a potential customer to demonstrate your product."
                : ""
            }
            recipientEmail={
              bookingCard === null
                ? undefined
                : bookingCard % 2 === 1
                  ? "chandra@ambientscientific.ai"
                  : "saharsh@ambientscientific.ai"
            }
            calendlyUrl={activeCalendlyUrl}
            onClose={() => setBookingCard(null)}
            onBooked={(label) => {
              setBookedLabel(label);
              setBookedCalendlyUrl(activeCalendlyUrl);
              setBookingCard(null);
            }}
          />
        );
      })()}

      <ContactSuccessPopup
        open={Boolean(bookedLabel)}
        dateLabel={bookedLabel}
        calendlyUrl={bookedCalendlyUrl || "https://calendly.com/ambientscientific/schedule-meeting"}
        onClose={() => {
          setBookedLabel("");
          setBookedCalendlyUrl("");
        }}
      />
    </SectionWrap>
  );
}

/* ---------------------------------- FORM ---------------------------------- */
type TrackId = "sales" | "developer" | "media";

const TRACK_ANALYTICS_IDS: Record<TrackId, string> = {
  sales: "contact_page_message_track_card_sales_enterprise",
  developer: "contact_page_message_track_card_developer_support",
  media: "contact_page_message_track_card_media_press",
};

const TRACKS: { id: TrackId }[] = [
  { id: "sales" },
  { id: "developer" },
  { id: "media" },
];

const FORM_FIELDS = [
  { type: "text" },
  { type: "text" },
  { type: "text" },
  { type: "text" },
  { type: "email" },
  { type: "tel" },
];

const CONTACT_INPUT_IDS = [
  "contact_page_message_form_field_first_name",
  "contact_page_message_form_field_last_name",
  "contact_page_message_form_field_company_name",
  "contact_page_message_form_field_job_title",
  "contact_page_message_form_field_corporate_email",
  "contact_page_message_form_field_phone_number",
];

function getContactFieldId(label: string, index: number): string {
  const l = (label || "").toLowerCase();
  if (l.includes("first")) return "contact_page_message_form_field_first_name";
  if (l.includes("last")) return "contact_page_message_form_field_last_name";
  if (l.includes("company")) return "contact_page_message_form_field_company_name";
  if (l.includes("title") || l.includes("job")) return "contact_page_message_form_field_job_title";
  if (l.includes("email") || l.includes("corporate")) return "contact_page_message_form_field_corporate_email";
  if (l.includes("phone")) return "contact_page_message_form_field_phone_number";
  return CONTACT_INPUT_IDS[index] || `contact_page_message_form_field_${index}`;
}

function mapInputTypeMobile(fieldType: string | undefined | null): string {
  switch (fieldType) {
    case "email":
      return "email";
    case "phone":
      return "tel";
    default:
      return "text";
  }
}

const DEFAULT_CONTACT_MOBILE_FIELDS = [
  { label: "First name", placeholder: "First name", type: "text" },
  { label: "Last name", placeholder: "Last name", type: "text" },
  { label: "Company name", placeholder: "Company name", type: "text" },
  { label: "Job title", placeholder: "Job title", type: "text" },
  { label: "Business Email", placeholder: "Business Email", type: "email" },
  { label: "Phone number", placeholder: "Phone number", type: "tel" },
];

function ContactFormMobile({ data }: { data?: any }) {
  const [activeTrackId, setActiveTrackId] = useState<TrackId>("sales");
  const [subscribed, setSubscribed] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const heading = data?.heading || "";
  const subtitle = data?.subtitle || "";
  const messageHeading = data?.message_heading || "";
  const checkboxLabel = data?.checkbox_label || "";
  const submitLabel = data?.submit_label || "";
  const submitHref = data?.submit_href || "";

  const strapiTracks: ReadonlyArray<any> = Array.isArray(data?.tracks)
    ? data.tracks
    : [];
  const mergedTracks = TRACKS.map((track, index) => {
    const remote = strapiTracks[index];
    if (!remote) return { ...track, title: "", description: "", remoteIcon: null, strapiFields: [] };
    return {
      ...track,
      title: remote.label || "",
      description: remote.description || "",
      remoteIcon: mediaUrl(remote.icon),
      strapiFields: Array.isArray(remote.form) ? remote.form : [],
    };
  });

  const activeMergedTrack = mergedTracks.find((t) => t.id === activeTrackId);
  const currentStrapiFields: ReadonlyArray<any> =
    activeMergedTrack?.strapiFields || [];

  // Separate Strapi fields: textarea fields go to the bottom section, others to the inputs
  const strapiInputFields = currentStrapiFields.filter(
    (f: any) => f.field_type !== "textarea",
  );
  const strapiTextareaField = currentStrapiFields.find(
    (f: any) => f.field_type === "textarea",
  );

  // Build input fields from Strapi data where available (with defaults)
  const mergedFields = FORM_FIELDS.map((fallback, index) => {
    const remote = strapiInputFields[index];
    const defaultField = DEFAULT_CONTACT_MOBILE_FIELDS[index] || {
      label: `Field ${index + 1}`,
      placeholder: "",
      type: "text",
    };
    const isEmailField = remote ? mapInputTypeMobile(remote.field_type) === "email" : defaultField.type === "email";
    const label = isEmailField ? "Business Email" : (remote?.label || defaultField.label);
    const placeholder = isEmailField ? "Business Email" : (remote?.placeholder || defaultField.placeholder);
    return {
      label,
      placeholder,
      type: remote ? mapInputTypeMobile(remote.field_type) : defaultField.type,
      analyticsId: getContactFieldId(label, index),
    };
  });

  // Bottom textarea from Strapi data
  const textareaLabel = strapiTextareaField?.label || "Message";
  const textareaPlaceholder = strapiTextareaField?.placeholder || "Tell us about your project...";

  const setFieldValue = (label: string, value: string) =>
    setValues((prev) => ({ ...prev, [label]: value }));

  const emailFieldValue = () => {
    const emailLabel = strapiInputFields.find(
      (f: any) => f.field_type === "email",
    )?.label;
    if (emailLabel && values[emailLabel]) return values[emailLabel].trim();
    const key = Object.keys(values).find((k) => /e-?mail/i.test(k));
    if (key && values[key]) return values[key].trim();
    const emailField = mergedFields.find((f) => f.type === "email");
    if (emailField && values[emailField.label]) return values[emailField.label].trim();
    return "";
  };

  const onSubmit = async () => {
    const email = emailFieldValue();
    const emailValidation = validateBusinessEmail(email);
    if (!emailValidation.valid) {
      setError(emailValidation.error!);
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/contact-submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          track: activeTrackId,
          email,
          fields: values,
          message: message.trim(),
          subscribed,
        }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.ok) {
        throw new Error(json?.error || "Submission failed.");
      }
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not submit right now. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SectionWrap aria-label="Contact form" className="!pb-[20px] relative z-10 mb-0">
      <div className="flex flex-col items-center gap-[12px] relative z-10">
        <SectionTitle deg="119.522deg">{heading}</SectionTitle>
        <p className={`${interRegular.className} max-w-[327px] text-center text-[14px] leading-[22px] font-normal text-[#f0f0f0] opacity-70 not-italic [word-break:break-word]`}>
          {subtitle}
        </p>
      </div>

      {/* Track selector */}
      <div className="mt-[24px] flex w-full flex-col gap-[10px] relative z-10">
        {mergedTracks.map((track) => {
          const selected = activeTrackId === track.id;
          const iconSrc = track.remoteIcon;
          return (
            <button
              key={track.id}
              id={TRACK_ANALYTICS_IDS[track.id]}
              data-analytics-id={TRACK_ANALYTICS_IDS[track.id]}
              type="button"
              onClick={() => setActiveTrackId(track.id)}
              aria-pressed={selected}
              className={`relative flex items-start gap-[14px] p-[16px] text-left transition-colors ${selected
                  ? "border-[1.5px] border-solid border-[rgba(83,216,36,0.4)] bg-transparent"
                  : "border-[0.5px] border-solid border-white/15 bg-transparent"
                }`}
            >
              <Corners />
              <div className="relative size-[28px] shrink-0">
                {iconSrc ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img loading="lazy" decoding="async"
                    alt=""
                    src={iconSrc}
                    className={`absolute inset-0 size-full object-contain ${selected ? "opacity-100" : "opacity-70 brightness-0 invert"}`}
                    aria-hidden
                  />
                ) : null}
              </div>
              <div className="flex flex-1 flex-col gap-[4px]">
                <p className={`${gilroyMedium.className} text-[16px] leading-[20px] font-medium text-white not-italic [word-break:break-word]`}>
                  {track.title}
                </p>
                <p className={`${interRegular.className} text-[12px] leading-[18px] font-normal text-[#a4a4a4] not-italic [word-break:break-word]`}>
                  {track.description}
                </p>
              </div>
              <span
                className={`relative mt-[2px] size-[18px] shrink-0 overflow-clip rounded-full ${selected ? "bg-[#53d824]" : "bg-[#e2f9da] opacity-50"
                  }`}
                aria-hidden
              >
                <span className="absolute top-1/2 left-1/2 size-[8px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#091804]" />
              </span>
            </button>
          );
        })}
      </div>

      {/* Form */}
      <div className="relative mt-[48px] w-full overflow-clip border-[1.5px] border-solid border-[rgba(83,216,36,0.25)] bg-transparent p-[20px] z-10">
        <Corners />
        <p className={`${gilroyMedium.className} mb-[16px] text-[20px] leading-[26px] font-medium text-white not-italic [word-break:break-word]`}>
          {messageHeading}
        </p>

        <div className="flex flex-col gap-[14px]">
          {mergedFields.map((field, index) => (
            <div key={`field-${index}`} className="flex flex-col gap-[6px]">
              <label className={`${interLight.className} text-[11px] leading-[15px] font-light text-white not-italic [word-break:break-word]`}>
                {field.label}
              </label>
              <input
                id={field.analyticsId}
                data-analytics-id={field.analyticsId}
                type={field.type}
                placeholder={field.placeholder}
                value={values[field.label] ?? ""}
                onChange={(event) => setFieldValue(field.label, event.target.value)}
                className={`${interRegular.className} h-[44px] w-full border-[0.5px] border-solid border-[#4a4a4a] bg-transparent px-[12px] text-[14px] font-normal text-white outline-none placeholder:text-[#4a4a4a] not-italic`}
              />
              {field.type === "email" && (
                <p className={`${interRegular.className} text-[11px] leading-[15px] text-[#a4a4a4] not-italic`}>
                  {WORK_EMAIL_HELP_TEXT}
                </p>
              )}
            </div>
          ))}

          <div className="flex flex-col gap-[6px]">
            <label className={`${interLight.className} text-[11px] leading-[15px] font-light text-white not-italic`}>
              {textareaLabel}
            </label>
            <textarea
              id="contact_page_message_form_field_message"
              data-analytics-id="contact_page_message_form_field_message"
              placeholder={textareaPlaceholder}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className={`${interRegular.className} h-[110px] w-full resize-none border-[0.5px] border-solid border-[#4a4a4a] bg-transparent p-[12px] text-[14px] font-normal text-white outline-none placeholder:text-[#4a4a4a] not-italic`}
            />
          </div>

          <label className="flex cursor-pointer items-center gap-[12px] py-[4px]">
            <input
              id="contact_page_message_form_checkbox_newsletter_signup"
              data-analytics-id="contact_page_message_form_checkbox_newsletter_signup"
              type="checkbox"
              checked={subscribed}
              onChange={(event) => setSubscribed(event.target.checked)}
              className="sr-only"
            />
            <span
              className={`relative size-[20px] shrink-0 border-[0.5px] border-solid ${subscribed ? "border-[#53d824] bg-[#53d824]" : "border-[#4a4a4a]"
                }`}
            >
              {subscribed ? (
                <svg className="absolute inset-0 size-full p-[2px] text-[#091804]" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : null}
            </span>
            <span className={`${interRegular.className} text-[13px] leading-[18px] font-normal text-white not-italic`}>
              {checkboxLabel}
            </span>
          </label>

          <GreenCta
            id="contact_page_message_form_button_send_message"
            href={submitHref}
            onClick={submitted ? undefined : onSubmit}
            disabled={submitted}
            loading={loading}
          >
            {submitted ? "Submitted" : submitLabel}
          </GreenCta>

          {error ? (
            <p
              className={`${interRegular.className} text-[12px] leading-[18px] font-normal text-[#ff6b6b] not-italic`}
              role="alert"
            >
              {error}
            </p>
          ) : null}
        </div>
      </div>
    </SectionWrap>
  );
}

/* --------------------------------- PAGE ----------------------------------- */
export function ContactMobile({
  data,
  bookingForm,
  pressKitHref,
}: {
  data?: any;
  bookingForm?: any;
  pressKitHref?: string | null;
}) {
  return (
    <div className="flex w-full flex-col">
      <ContactHeroMobile data={data} pressKitHref={pressKitHref} />
      <ContactScheduleMobile data={data?.schedule} bookingForm={bookingForm} />
      <ContactMapMobile data={data?.map} />
      <ContactFormMobile data={data?.form} />
    </div>
  );
}
