"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
import { useState, useCallback, useRef, useEffect, Fragment } from "react";
import Image from "next/image";
import { mediaUrl } from "@/lib/strapi";
import { gilroyExtraBold, gilroyMedium, interRegular, interMedium } from "../hero/fonts";
import { CategoryDivider } from "./ApplicationsCategoryNav";
import { Corners } from "../shared/Corners";
import { useFitText } from "../shared/FitText";
import { GreenCtaCorners } from "../shared/GreenCtaCorners";

const tabCornerTl = "/applications/corners/tab-corner-tl.svg";
const tabCornerTr = "/applications/corners/tab-corner-tr.svg";

const GREEN_CTA_SHADOW =
  "shadow-[0px_42px_107px_0px_rgba(69,196,24,0.2),0px_24.721px_32.257px_0px_rgba(83,216,36,0.15),0px_10.268px_13.398px_0px_rgba(83,216,36,0.15),0px_3.714px_4.846px_0px_rgba(83,216,36,0.1)]";

const MOBILE_HERO_IMAGES: Record<string, string> = {};

type ApplicationsMobileProps = {
  tabs?: any[];
  featureCards?: any[];
  data?: any;
  categoryActiveIndex: number;
  setCategoryActiveIndex: (index: number) => void;
};

export function ApplicationsMobile({
  tabs = [],
  featureCards = [],
  data,
  categoryActiveIndex,
  setCategoryActiveIndex,
}: ApplicationsMobileProps) {
  const fitRef = useFitText<HTMLHeadingElement>({ maxLines: 2 });
  const fitRef2 = useFitText<HTMLParagraphElement>({ maxLines: 1 });
  const [, setActiveIndex] = useState(0);
  const features = featureCards.length ? featureCards : [];

  const activeTab = tabs[categoryActiveIndex]?.label || "";
  const activeTabData = tabs.find(
    (t) => (t?.label || "").toUpperCase() === activeTab.toUpperCase()
  );
  const imgSrc =
    mediaUrl(activeTabData?.mobile_hero_image) ||
    mediaUrl(activeTabData?.hero_image) ||
    MOBILE_HERO_IMAGES[activeTab] ||
    "";
  const watermarkText =
    activeTabData?.watermark_text || "";

  const heading = data?.heading || "";
  const headingLines = heading.split("\n");
  const headingLine1 = headingLines[0] || "";
  const headingLine2 = headingLines.slice(1).join("\n") || "";
  const subtitle = data?.subtitle || "";
  const cta = data?.cta || {};
  const ctaLabel = cta.label || "";
  const ctaHref = cta.href || "";

  const goNext = useCallback(() => {
    setCategoryActiveIndex((categoryActiveIndex + 1) % tabs.length);
    setActiveIndex(0);
  }, [categoryActiveIndex, tabs.length, setCategoryActiveIndex]);
  const goPrev = useCallback(() => {
    setCategoryActiveIndex((categoryActiveIndex - 1 + tabs.length) % tabs.length);
    setActiveIndex(0);
  }, [categoryActiveIndex, tabs.length, setCategoryActiveIndex]);

  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const isHorizontal = useRef<boolean | null>(null);
  const touchStartTime = useRef<number>(0);

  const mouseStartX = useRef<number | null>(null);
  const mouseStartTime = useRef<number>(0);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = Date.now();
    isHorizontal.current = null;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const currentX = e.touches[0].clientX;
    const currentY = e.touches[0].clientY;
    const deltaX = currentX - touchStartX.current;
    const deltaY = currentY - touchStartY.current;

    if (isHorizontal.current === null) {
      if (Math.abs(deltaX) > 8 || Math.abs(deltaY) > 8) {
        isHorizontal.current = Math.abs(deltaX) > Math.abs(deltaY);
      }
    }

    if (isHorizontal.current) {
      const clampedOffset = Math.max(-120, Math.min(120, deltaX));
      setDragOffset(clampedOffset);
    }
  };

  const handleTouchEnd = () => {
    if (touchStartX.current !== null && isHorizontal.current) {
      const duration = Date.now() - touchStartTime.current;
      const isQuickFlick = duration < 300 && Math.abs(dragOffset) > 25;
      const passedThreshold = Math.abs(dragOffset) > 40;

      if (passedThreshold || isQuickFlick) {
        if (dragOffset < 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
    isHorizontal.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    mouseStartX.current = e.clientX;
    mouseStartTime.current = Date.now();
    setIsDragging(true);
    setDragOffset(0);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (mouseStartX.current === null) return;
    const deltaX = e.clientX - mouseStartX.current;
    const clampedOffset = Math.max(-120, Math.min(120, deltaX));
    setDragOffset(clampedOffset);
  };

  const handleMouseUp = () => {
    if (mouseStartX.current !== null) {
      const duration = Date.now() - mouseStartTime.current;
      const isQuickFlick = duration < 300 && Math.abs(dragOffset) > 25;
      const passedThreshold = Math.abs(dragOffset) > 40;

      if (passedThreshold || isQuickFlick) {
        if (dragOffset < 0) {
          goNext();
        } else {
          goPrev();
        }
      }
    }
    mouseStartX.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeTabRef.current && scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const activeTab = activeTabRef.current;

      const containerWidth = container.offsetWidth;
      const activeTabLeft = activeTab.offsetLeft;
      const activeTabWidth = activeTab.offsetWidth;

      const scrollPosition = activeTabLeft - containerWidth / 2 + activeTabWidth / 2;
      container.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      });
    }
  }, [categoryActiveIndex]);

  return (
    <div className="relative flex w-full max-w-full flex-col items-center overflow-hidden bg-black py-[48px]">
      <style>{`
        .scrollbar-none::-webkit-scrollbar { display: none; }
        @keyframes slideFadeIn {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-fade { animation: slideFadeIn 0.3s ease-out forwards; }
      `}</style>

      {/* Header Block with Brackets */}
      <div className="relative flex w-full flex-col items-center px-[16px]">
        <div className="relative inline-grid grid-cols-[max-content] grid-rows-[max-content] place-items-start leading-[0]">
          <h2
            ref={fitRef}
            className={`${gilroyMedium.className} relative col-start-1 row-start-1 mt-[7px] ml-[3px] w-[300px] bg-clip-text text-center text-[32px] leading-[36px] font-medium text-transparent [word-break:break-word] not-italic sm:w-[350px] sm:text-[36px]`}
            style={{
              backgroundImage:
                "linear-gradient(107.454deg, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)",
            }}
          >
            {headingLine1} <br />
            {headingLine2}
          </h2>

          <div className="relative col-start-1 row-start-1 mt-0 ml-[303.65px] flex size-[4px] items-center justify-center sm:ml-[353.65px]">
            <div className="rotate-180 flex-none">
              <div className="relative size-[4px]">
                <div className="absolute inset-[0_0_-12.5%_-12.5%]">
                  <Image src="/hero/corner-tag-2.svg" alt="" fill className="object-contain" aria-hidden />
                </div>
              </div>
            </div>
          </div>
          <div className="relative col-start-1 row-start-1 mt-[64px] ml-[303.65px] flex size-[4px] items-center justify-center sm:mt-[70px] sm:ml-[353.65px]">
            <div className="-scale-y-100 rotate-180 flex-none">
              <div className="relative size-[4px]">
                <div className="absolute inset-[0_0_-12.5%_-12.5%]">
                  <Image src="/hero/corner-tag-2.svg" alt="" fill className="object-contain" aria-hidden />
                </div>
              </div>
            </div>
          </div>
          <div className="relative col-start-1 row-start-1 mt-[64px] ml-0 size-[4px] sm:mt-[70px]">
            <div className="absolute inset-[0_0_-12.5%_-12.5%]">
              <Image src="/hero/corner-tag-1.svg" alt="" fill className="object-contain" aria-hidden />
            </div>
          </div>
          <div className="relative col-start-1 row-start-1 mt-0 ml-0 flex size-[4px] items-center justify-center">
            <div className="-scale-y-100 flex-none">
              <div className="relative size-[4px]">
                <div className="absolute inset-[0_0_-12.5%_-12.5%]">
                  <Image src="/hero/corner-tag-1.svg" alt="" fill className="object-contain" aria-hidden />
                </div>
              </div>
            </div>
          </div>
        </div>

        <p
          className={`${interRegular.className} mt-[10px] w-full max-w-[343px] text-center text-[14px] leading-[16px] font-normal text-white not-italic [word-break:break-word]`}
        >
          {subtitle}
        </p>
      </div>

      {/* Category Navigation Selector (Mobile) */}
      <div className="mt-[24px] w-full overflow-hidden flex justify-center">
        <div
          ref={scrollContainerRef}
          className="flex h-[52px] w-full max-w-full items-center overflow-x-auto px-[24px] scrollbar-none"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {tabs.map((tab, index) => {
            const label = tab?.label ?? `Tab ${index}`;
            const isActive = index === categoryActiveIndex;
            const dividerVariant =
              index === categoryActiveIndex
                ? "before-active"
                : index === categoryActiveIndex + 1
                ? "after-active"
                : "normal";

            return (
              <Fragment key={label}>
                <CategoryDivider variant={dividerVariant} />
                <button
                  type="button"
                  ref={index === categoryActiveIndex ? activeTabRef : null}
                  onClick={() => setCategoryActiveIndex(index)}
                  className={`${interRegular.className} relative flex h-[52px] shrink-0 cursor-pointer items-center justify-center px-[20px] text-[16px] leading-[24px] font-normal whitespace-nowrap not-italic transition-colors ${
                    isActive ? "text-[#0e1a0e]" : "text-[#666] hover:text-[#aaa]"
                  }`}
                >
                  {isActive ? (
                    <span className="pointer-events-none absolute inset-y-[4px] inset-x-[13px] overflow-clip bg-[#f0f0f0]">
                      <Corners leftSrc={tabCornerTl} rightSrc={tabCornerTr} />
                    </span>
                  ) : null}
                  <span className="relative">{label}</span>
                </button>
              </Fragment>
            );
          })}
          <CategoryDivider
            variant={
              categoryActiveIndex === tabs.length - 1
                ? "after-active"
                : "normal"
            }
          />
        </div>
      </div>

      {/* Draggable Swiper Area (Hero Visual + Feature Cards) */}
      <div
        className="relative w-full flex flex-col items-center cursor-grab active:cursor-grabbing select-none [touch-action:pan-y]"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{
          transform: `translateX(${dragOffset * 0.35}px)`,
          transition: isDragging ? "none" : "transform 400ms cubic-bezier(0.4,0,0.2,1)",
        }}
      >
        {/* Hero Section (Watermark + Image) */}
        <div className="relative mt-[32px] flex w-full flex-col items-center justify-start min-h-[240px] overflow-visible">
          {activeTabData?.isBuild ? (
            (() => {
              const buildData = activeTabData?.buildData;
              const bgImg = mediaUrl(buildData?.background_image) || "/products/build-bg.png";
              const line1 = buildData?.watermark_line_1 || "BUILD YOUR";
              const line2 = buildData?.watermark_line_2 || "APPLICATION";
              const cubeImg = mediaUrl(buildData?.cube_image) || "/products/build-custom-cube.png";
              const ctaLabel = buildData?.cta_label || "Explore Model Zoo";
              const ctaHref = buildData?.cta_href || "/model-zoo";

              return (
                <div className="relative flex flex-col w-full items-center justify-center px-[16px] min-h-[360px]">
                  <div className="absolute inset-0 pointer-events-none z-[-1] opacity-40 translate-y-[40px]">
                    <img loading="lazy" decoding="async" src={bgImg} alt="" className="size-full object-cover" />
                  </div>

                  <h3
                    className={`${gilroyExtraBold.className} absolute left-1/2 top-[10%] -translate-x-1/2 w-full px-[16px] text-center uppercase tracking-[0.5px] bg-clip-text text-transparent not-italic text-[13vw] sm:text-[60px] leading-[1.1] z-0 whitespace-nowrap`}
                    style={{ backgroundImage: "linear-gradient(180deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.05) 75%, rgba(255, 255, 255, 0) 100%)", WebkitBackgroundClip: "text", backgroundClip: "text" }}
                    aria-hidden
                  >
                    {line1}
                  </h3>
                  
                  <div className="relative flex items-center justify-center mt-[40px] mb-[40px] w-full z-10">
                    <img loading="lazy" decoding="async"
                      alt="Build Custom Application"
                      src={cubeImg}
                      className="relative z-10 h-auto w-full max-w-[360px] object-contain"
                    />
                  </div>

                  <h3
                    className={`${gilroyExtraBold.className} absolute left-1/2 bottom-[20%] -translate-x-1/2 w-full px-[16px] text-center uppercase tracking-[0.5px] bg-clip-text text-transparent not-italic text-[13vw] sm:text-[60px] leading-[1.1] z-0 whitespace-nowrap`}
                    style={{ backgroundImage: "linear-gradient(180deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.05) 75%, rgba(255, 255, 255, 0) 100%)", WebkitBackgroundClip: "text", backgroundClip: "text" }}
                    aria-hidden
                  >
                    {line2}
                  </h3>

                  <div className="relative z-20 mt-[32px] mb-[24px]">
                    <a
                      id="homepage_applications_cta_explore_model_zoo"
                      data-analytics-id="homepage_applications_cta_explore_model_zoo"
                      href={ctaHref}
                      className={`${GREEN_CTA_SHADOW} ${gilroyMedium.className} pointer-events-auto relative flex h-[48px] w-[223px] shrink-0 items-center justify-center overflow-hidden`}
                    >
                      <span
                        aria-hidden
                        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
                      />
                      <span className="relative max-w-full overflow-hidden text-ellipsis text-[14px] sm:text-[16px] leading-[28px] font-medium uppercase whitespace-nowrap text-white not-italic">
                        {ctaLabel}
                      </span>
                      <span
                        aria-hidden
                        className={`pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]`}
                      />
                      <GreenCtaCorners />
                    </a>
                  </div>
                </div>
              );
            })()
          ) : (
            <>
              {/* Watermark Text */}
              <p
                ref={fitRef2}
                className={`${gilroyExtraBold.className} absolute top-0 z-0 w-full text-center text-[14.5vw] sm:text-[60px] leading-[1.1] font-extrabold tracking-[1px] whitespace-nowrap text-transparent uppercase not-italic`}
                style={{ backgroundImage: "linear-gradient(180deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0.05) 75%, rgba(255, 255, 255, 0) 100%)", WebkitBackgroundClip: "text", backgroundClip: "text" }}
              >
                {watermarkText}
              </p>

              {/* Hero Image */}
              <div className="relative z-10 mt-[24px] flex w-full justify-center px-[20px]">
                {imgSrc ? (
                  <img loading="lazy" decoding="async"
                    alt=""
                    src={imgSrc}
                    className="h-auto max-h-[360px] w-[80%] object-contain drop-shadow-2xl"
                    aria-hidden
                  />
                ) : null}
              </div>
            </>
          )}
        </div>

        {!activeTabData?.isBuild && (
          /* Feature Cards */
          <div className="relative z-20 mt-[-36px] grid w-full max-w-[343px] md:max-w-[620px] grid-cols-2 gap-[12px] md:gap-[20px]">
            {features.map((feature, idx) => (
              <div key={idx} className="relative w-full border border-white/20 bg-[#000000] p-[16px] md:p-[24px]">
                {activeTab === "AUTOMOTIVE" && idx === 0 && (
                  <img loading="lazy" decoding="async"
                    src="/applications/indicator-vertical.svg"
                    alt=""
                    className="absolute -top-[92px] left-[18px] h-[92px] w-[22px] pointer-events-none z-20"
                    aria-hidden
                  />
                )}

                <Corners />

                <h4 className={`${gilroyMedium.className} text-[16px] md:text-[20px] leading-[22px] md:leading-[26px] text-white [word-break:break-word]`}>
                  {feature.title}
                </h4>
                <p className={`${interRegular.className} mt-[12px] text-[12px] md:text-[14px] leading-[18px] md:leading-[22px] text-[#f0f0f0] opacity-65 [word-break:break-word]`}>
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {!activeTabData?.isBuild && (
        <>
          {/* Navigation Arrows */}
          <div className="mt-[24px] flex items-center justify-center gap-[16px]">
            <button
              type="button"
              onClick={goPrev}
              className="size-[44px] relative"
              aria-label="Previous Feature"
            >
              <img loading="lazy" decoding="async"
                alt=""
                src="/platform-scale/nav-left.svg"
                className="absolute inset-0 block size-full max-w-none"
                aria-hidden
              />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="size-[44px] relative"
              aria-label="Next Feature"
            >
              <img loading="lazy" decoding="async"
                alt=""
                src="/platform-scale/nav-right.svg"
                className="absolute inset-0 block size-full max-w-none"
                aria-hidden
              />
            </button>
          </div>

          <a
            href={ctaHref}
            className={`${interMedium.className} relative mt-[32px] flex h-[48px] w-[237px] items-center justify-center ${GREEN_CTA_SHADOW}`}
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 overflow-hidden z-[2] shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)] rounded-[inherit]"
            />
            <p className="relative z-10 flex max-w-full items-center gap-[10px] text-[12px] leading-[28px] font-medium whitespace-nowrap text-white uppercase not-italic overflow-hidden [word-break:break-word]">
              {ctaLabel}
            </p>
            <GreenCtaCorners />
          </a>
        </>
      )}
    </div>
  );
}
