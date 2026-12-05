"use client";

import Image from "next/image";
import { useState } from "react";
import { mediaUrl, type StrapiMedia } from "@/lib/strapi";
import { gilroyMedium, interRegular } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { WhiteTag } from "./WhiteTag";
import { GreenCta } from "./GreenCta";

import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";

const FALLBACK_HERO_IMAGE = "/news-listing/hero-bg.webp";

type NewsHeroSlide = {
  tag?: { text?: string } | string | null;
  title?: string | null;
  subtitle?: string | null;
  cta_label?: string | null;
  cta_href?: string | null;
  background_image?: StrapiMedia;
  alt?: string | null;
};

type NewsListingHeroProps = {
  data?: (NewsHeroSlide & { slides?: NewsHeroSlide[] | null }) | null;
};

export function NewsListingHero({ data }: NewsListingHeroProps = {}) {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  // Top-level hero fields form the first slide (when populated), followed by any entries in `data.slides`.
  const hasTopLevelSlide = Boolean(
    data &&
      (data.title ||
        data.subtitle ||
        data.tag ||
        data.cta_label ||
        data.background_image)
  );
  const extraSlides: NewsHeroSlide[] = Array.isArray(data?.slides) ? data.slides : [];
  const slides: NewsHeroSlide[] = [
    ...(hasTopLevelSlide && data ? [data] : []),
    ...extraSlides,
  ];

  const safeIndex = slides.length > 0 ? Math.min(currentSlideIndex, slides.length - 1) : 0;
  const currentSlide: NewsHeroSlide = slides[safeIndex] || {};

  // Main banner uses currentSlide
  const mainBackgroundImage = mediaUrl(currentSlide.background_image) || FALLBACK_HERO_IMAGE;
  const tagText =
    typeof currentSlide.tag === "string"
      ? currentSlide.tag
      : currentSlide.tag?.text || "";
  const title = currentSlide.title || "";
  const subtitle = currentSlide.subtitle || "";
  const ctaLabel = currentSlide.cta_label || "";
  const ctaHref = currentSlide.cta_href || "#";
  // Dynamic pagination text based on actual slide count (e.g. 01/01, 01/02, 01/03)
  const paginationText =
    slides.length > 0
      ? `${String(safeIndex + 1).padStart(2, "0")}/${String(slides.length).padStart(2, "0")}`
      : "00/00";

  const handlePrev = () => {
    setCurrentSlideIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlideIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      className="relative -mt-[78px] flex w-full justify-center overflow-hidden bg-[#040404]"
      data-node-id="2653:685"
      data-name="Desktop - 8"
      aria-label="News listing hero"
    >
      {/* DESKTOP (>=600px) — exact Figma layout */}
      <TabletScaleCanvas className="relative hidden h-[667px] w-[1440px] shrink-0 min-[600px]:block mx-auto">
        {/* Image frame: 1440x638 at top-[29px], horizontally centered */}
        <div
          className="absolute left-1/2 top-[29px] h-[638px] w-[1440px] -translate-x-1/2 overflow-clip transition-opacity duration-500"
          data-node-id="2653:686"
          data-name="Image"
        >
          {mainBackgroundImage ? (
            <Image
              src={mainBackgroundImage}
              alt={currentSlide?.alt || ""}
              fill
              sizes="1440px"
              className="object-cover animate-hero-text-fade-in"
              priority
            />
          ) : null}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(185.739deg, rgba(25, 25, 25, 0) 58.395%, rgb(4, 4, 4) 88.066%)",
            }}
          />

          {/* Side fades so the 1440px image blends into the dark page on wider screens */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(90deg, rgb(4, 4, 4) 0%, rgba(4, 4, 4, 0) 7%, rgba(4, 4, 4, 0) 93%, rgb(4, 4, 4) 100%)",
            }}
          />

          {/* Left caption overlay */}
          <div
            className="absolute left-[80px] top-[389px] flex w-[407px] flex-col gap-[12px] px-[16px] animate-hero-text-fade-in"
            data-node-id="2653:693"
          >
            <WhiteTag label={tagText} nodeId="2653:687" />
            <div className="flex w-full flex-col gap-[12px]">
              <h2
                className={`${gilroyMedium.className} w-full text-[22px] leading-[28px] font-medium text-white opacity-90 not-italic [word-break:break-word]`}
                data-node-id="2653:695"
              >
                {title}
              </h2>
              <p
                className={`${interRegular.className} w-full text-[14px] leading-[21px] font-normal text-[#d2d2d2] opacity-90 not-italic [word-break:break-word] min-[1024px]:text-[16px] min-[1024px]:leading-[24px]`}
                data-node-id="2653:696"
              >
                {subtitle}
              </p>
            </div>
            <GreenCta label={ctaLabel} href={ctaHref} nodeId="2653:697" />
          </div>

          {/* Slider controls */}
          <div className="absolute right-[106px] bottom-[24px] z-10 flex items-center gap-[12px]">
            <button
              onClick={handlePrev}
              className="relative flex h-[48px] w-[48px] items-center justify-center border border-white/30 bg-white/10 transition-colors hover:bg-white/20"
              aria-label="Previous slide"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
              <Corners />
            </button>
            <span className={`${interRegular.className} text-[14px] leading-[18px] font-normal text-[#D2D2D2] min-[1024px]:text-[16px] min-[1024px]:leading-[24px]`}>
              {paginationText}
            </span>
            <button
              onClick={handleNext}
              className="relative flex h-[48px] w-[48px] items-center justify-center border border-white/30 bg-white/10 transition-colors hover:bg-white/20"
              aria-label="Next slide"
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              <Corners />
            </button>
          </div>
        </div>
      </TabletScaleCanvas>

      {/* MOBILE (<600px) — exact Figma mobile layout (393×690 frame) */}
      <div className="relative w-full min-[600px]:hidden">
        {/* Image area: full-bleed background with gradient overlay */}
        <div className="relative h-[487px] w-full overflow-hidden" data-name="Image">
          {mainBackgroundImage ? (
            <Image
              src={mainBackgroundImage}
              alt={currentSlide?.alt || ""}
              fill
              sizes="100vw"
              className="object-cover animate-hero-text-fade-in"
              priority
            />
          ) : null}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(179.96262284694768deg, rgba(25, 25, 25, 0) 42.734%, rgb(4, 4, 4) 72.236%)",
            }}
          />

          {/* Caption overlay — bottom of image area */}
          <div className="absolute bottom-[15px] left-[20px] right-[18px] flex flex-col gap-[15px] animate-hero-text-fade-in">
            <WhiteTag label={tagText} widthClass="w-[120px]" />
            <h2
              className={`${gilroyMedium.className} w-full text-[22px] leading-[28px] font-medium text-white opacity-90 not-italic [word-break:break-word]`}
              data-node-id="4153:8670"
            >
              {title}
            </h2>
            <p
              className={`${interRegular.className} w-full text-[14px] leading-[21px] font-normal text-[#d2d2d2] opacity-90 not-italic [word-break:break-word] min-[1024px]:text-[16px] min-[1024px]:leading-[24px]`}
              data-node-id="4153:8674"
            >
              {subtitle}
            </p>
            <GreenCta
              label={ctaLabel}
              href={ctaHref}
              widthClass="w-full"
              textSizeClass="text-[14px]"
            />
          </div>
        </div>

        {/* Pagination indicator + Featured card */}
        <div className="flex flex-col-reverse gap-[16px] px-[19px] pt-[15px] pb-[30px]">
          <div className="flex justify-end">
            {/* Slider controls */}
            <div className="flex items-center gap-[12px] w-fit">
              <button
                onClick={handlePrev}
                className="relative flex h-[40px] w-[40px] items-center justify-center border border-white/30 bg-white/10 transition-colors hover:bg-white/20"
                aria-label="Previous slide"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M12 19l-7-7 7-7" /></svg>
                <Corners />
              </button>
              <span className={`${interRegular.className} text-[13px] leading-[18px] font-normal text-[#D2D2D2]`}>
                {paginationText}
              </span>
              <button
                onClick={handleNext}
                className="relative flex h-[40px] w-[40px] items-center justify-center border border-white/30 bg-white/10 transition-colors hover:bg-white/20"
                aria-label="Next slide"
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                <Corners />
              </button>
            </div>
          </div>


        </div>
      </div>
    </section>
  );
}
