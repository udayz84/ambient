"use client";

/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRef } from "react";
import Link from "next/link";
import { useFadeIn, getFadeInClass } from "../shared/useFadeIn";
import { gilroyMedium, interRegular } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { useFitText } from "../shared/FitText";
import { mediaUrl } from "@/lib/strapi";
import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";

const TITLE_GRADIENT =
  "linear-gradient(131.785deg, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)";

const FALLBACK_HEADING = "Intelligence without boundaries.";
const FALLBACK_CTA = "Learn More";

const NAV_ARROW_LEFT = "/applications/nav-arrow-left.svg";
const NAV_ARROW_RIGHT = "/applications/nav-arrow-right.svg";

type Article = {
  title: string;
  body: string;
  image: string;
  imageW: number;
  imageH: number;
  objectBottom?: boolean;
  ctaLabel: string;
  ctaLink?: string;
};

const ARTICLES: Article[] = [
  {
    title: "Wearables",
    body: "Always-on biometric tracking and complex activity recognition running continuously on standard wearable batteries.",
    image: "/applications/card-center.webp",
    imageW: 205,
    imageH: 162,
    ctaLabel: FALLBACK_CTA,
  },
  {
    title: "Hearables",
    body: "Always-on wake-word detection and real-time audio enhancement running continuously on microscopic power budgets.",
    image: "/applications/card-right-mid.webp",
    imageW: 205,
    imageH: 162,
    ctaLabel: FALLBACK_CTA,
  },
  {
    title: "Smart Home",
    body: "True on-device voice processing and presence detection without sacrificing consumer privacy to the cloud.",
    image: "/applications/card-left-far.webp",
    imageW: 179,
    imageH: 162,
    ctaLabel: FALLBACK_CTA,
  },
  {
    title: "Industry 4.0",
    body: "High-frequency predictive maintenance and visual defect detection directly on the factory floor.",
    image: "/applications/card-left-mid.webp",
    imageW: 205,
    imageH: 162,
    ctaLabel: FALLBACK_CTA,
  },
  {
    title: "Medical Devices",
    body: "Clinical-grade monitoring and real-time anomaly detection deployed in miniaturized form factors.",
    image: "/applications/app-medical.webp",
    imageW: 205,
    imageH: 162,
    ctaLabel: FALLBACK_CTA,
  },
  {
    title: "Agriculture & Livestock",
    body: "Complex visual monitoring and behavioral tracking deployed in remote environments where cloud connectivity is impossible.",
    image: "/applications/card-right-far.webp",
    imageW: 179,
    imageH: 162,
    ctaLabel: FALLBACK_CTA,
  },
  {
    title: "Drones",
    body: "High-speed object detection and autonomous navigation processed natively without sacrificing critical flight time.",
    image: "/applications/app-drones.webp",
    imageW: 205,
    imageH: 162,
    ctaLabel: FALLBACK_CTA,
  },
  {
    title: "Robotics",
    body: "Instantaneous multi-sensor fusion and complex kinematic control operating completely untethered from the cloud.",
    image: "/applications/app-robotics.webp",
    imageW: 205,
    imageH: 162,
    ctaLabel: FALLBACK_CTA,
  },
  {
    title: "Automotive",
    body: "Ultra-low latency sensor fusion and continuous in-cabin monitoring executing natively for next-generation safety.",
    image: "/applications/app-automotive.webp",
    imageW: 285,
    imageH: 258,
    objectBottom: true,
    ctaLabel: FALLBACK_CTA,
  },
];

function SectionTitle({ heading }: { heading: string }) {
  const fitRef = useFitText<HTMLHeadingElement>({ maxLines: 2 });
  return (
    <div className="relative inline-block px-[14px]">
      <h2
        ref={fitRef}
        className={`${gilroyMedium.className} bg-clip-text text-center text-[46px] leading-[49px] font-medium text-transparent not-italic [word-break:break-word]`}
        style={{
          backgroundImage: TITLE_GRADIENT,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
        }}
        data-node-id="2438:3982"
      >
        {heading}
      </h2>
      <Corners />
    </div>
  );
}

function ArticleCard({ article }: { article: Article }) {
  const { fadeRef, isVisible } = useFadeIn();

  return (
    <div
      ref={fadeRef}
      className={`relative flex h-[400px] w-full flex-col items-center gap-[16px] overflow-clip border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(0,0,0,0.5)] px-[16px] pt-[16px] pb-[24px] ${getFadeInClass(isVisible)}`}
      data-name="Article"
    >
      {/* Image */}
      <div className="relative h-[162px] w-full shrink-0">
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ width: article.imageW, height: article.imageH }}
        >
          <img loading="lazy" decoding="async"
            alt=""
            aria-hidden
            src={article.image}
            className={`pointer-events-none absolute inset-0 size-full max-w-none ${
              article.objectBottom ? "object-bottom" : "object-cover"
            }`}
          />
        </div>
      </div>

      {/* News section */}
      <div className="flex w-full flex-col items-center gap-[10px] text-center">
        <p
          className={`${gilroyMedium.className} w-full text-[22px] leading-[28px] tracking-[-0.4539px] text-white [word-break:break-word]`}
        >
          {article.title}
        </p>
        <p
          className={`${interRegular.className} w-full text-[16px] leading-[24px] font-normal text-[rgba(240,240,240,0.6)] [word-break:break-word]`}
        >
          {article.body}
        </p>
      </div>

      {/* CTA - Secondary — verticals without a page yet render a non-link
          "coming soon"-style chip instead of a dead anchor. */}
      {article.ctaLink ? (
        <Link href={article.ctaLink} className="relative mt-auto flex shrink-0 cursor-pointer items-center border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] px-[20px] py-[10px] transition-colors hover:bg-[rgba(240,240,240,0.1)]">
          <p
            className={`${gilroyMedium.className} max-w-full text-[16px] leading-[28px] uppercase whitespace-nowrap text-white overflow-hidden text-ellipsis`}
          >
            {article.ctaLabel}
          </p>
          <Corners />
        </Link>
      ) : (
        <span className="relative mt-auto flex shrink-0 items-center border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] px-[20px] py-[10px] opacity-60 select-none">
          <p
            className={`${gilroyMedium.className} max-w-full text-[16px] leading-[28px] uppercase whitespace-nowrap text-[#a4a4a4] overflow-hidden text-ellipsis`}
          >
            {article.ctaLabel}
          </p>
          <Corners />
        </span>
      )}

      {/* Card corners */}
      <Corners />
    </div>
  );
}

export function ApplicationsPageArticles({ data }: { data?: any }) {
  const fitRef = useFitText<HTMLHeadingElement>({ maxLines: 2 });
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -340, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 340, behavior: "smooth" });
    }
  };

  const heading = data?.heading || FALLBACK_HEADING;

  const rawArticles = Array.isArray(data?.articles) ? data.articles : [];
  const articles: Article[] =
    rawArticles.length > 0
      ? rawArticles.map((a: any, i: number) => ({
          title: a?.title || ARTICLES[i]?.title || "",
          body: a?.body || ARTICLES[i]?.body || "",
          image: mediaUrl(a?.image) || ARTICLES[i]?.image || "",
          imageW: ARTICLES[i]?.imageW ?? 205,
          imageH: ARTICLES[i]?.imageH ?? 162,
          objectBottom: ARTICLES[i]?.objectBottom,
          ctaLabel: a?.cta_label || ARTICLES[i]?.ctaLabel || FALLBACK_CTA,
          ctaLink: a?.cta_href || ARTICLES[i]?.ctaLink || "",
        }))
      : ARTICLES;

  return (
    <section
      className="relative flex w-full justify-center overflow-hidden bg-black"
      data-node-id="2438:3980"
      data-name="Frame 1618875840"
      aria-label="Intelligence without boundaries"
    >
      {/* DESKTOP (>=600px) */}
      <TabletScaleCanvas className="hidden w-[1440px] shrink-0 flex-col items-center gap-[40px] pt-[96px] pb-[64px] min-[600px]:flex">
        <SectionTitle heading={heading} />
        <div className="grid grid-cols-[repeat(3,377px)] gap-[36px]">
          {articles.map((article) => (
            <ArticleCard key={article.title} article={article} />
          ))}
        </div>
      </TabletScaleCanvas>

      {/* MOBILE (<600px) — horizontal carousel per Figma 4032:5870 */}
      <div
        className="relative flex w-full flex-col items-center overflow-hidden pb-[30px] min-[600px]:hidden"
        data-node-id="4032:5870"
      >
        <style>{`.art-m-scroll::-webkit-scrollbar{display:none}.art-m-scroll{scrollbar-width:none;-ms-overflow-style:none}`}</style>

        {/* Top background strip removed per request */}
        {/* Bottom background strip */}
        <div
          className="pointer-events-none absolute bottom-0 left-[calc(50%+30px)] flex h-[341px] w-[1441px] -translate-x-1/2 items-center justify-center overflow-hidden"
          aria-hidden
        >
          <div className="-scale-y-100">
            <img loading="lazy" decoding="async" src="/applications/dvk-bottom.png" alt="" className="h-[341px] w-[1441px] object-cover" />
          </div>
        </div>

        {/* Title with corner brackets (node 4032:14134) */}
        <div className="relative z-10 mt-[36.5px] h-[79px] w-[353px]" data-name="Group 78">
          <h2
            ref={fitRef}
            className={`${gilroyMedium.className} absolute inset-0 flex items-center justify-center bg-clip-text text-center text-[36px] leading-[36px] font-medium text-transparent not-italic [word-break:break-word]`}
            style={{
              backgroundImage:
                "linear-gradient(107.453deg, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
            data-node-id="4032:14135"
          >
            <span className="w-full [word-break:break-word]">
              {heading}
            </span>
          </h2>

          <div className="absolute left-[351.5px] top-[4px] flex h-[4px] w-[2.346px] items-center justify-center">
            <div className="flex-none rotate-180">
              <div className="relative h-[4px] w-[2.346px]">
                <div className="absolute inset-[0_0_-12.5%_-21.31%]">
                  <img loading="lazy" decoding="async" alt="" aria-hidden src="/hero/corner-tag-2.svg" className="block size-full max-w-none" />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute left-[351.5px] top-[75px] flex h-[4px] w-[2.346px] items-center justify-center">
            <div className="-scale-y-100 flex-none rotate-180">
              <div className="relative h-[4px] w-[2.346px]">
                <div className="absolute inset-[0_0_-12.5%_-21.31%]">
                  <img loading="lazy" decoding="async" alt="" aria-hidden src="/hero/corner-tag-2.svg" className="block size-full max-w-none" />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute left-[-1.5px] top-[75px] h-[4px] w-[2.346px]">
            <div className="absolute inset-[0_0_-12.5%_-21.31%]">
              <img loading="lazy" decoding="async" alt="" aria-hidden src="/hero/corner-tag-1.svg" className="block size-full max-w-none" />
            </div>
          </div>
          <div className="absolute left-[-1.5px] top-[4px] flex h-[4px] w-[2.346px] items-center justify-center">
            <div className="-scale-y-100 flex-none">
              <div className="relative h-[4px] w-[2.346px]">
                <div className="absolute inset-[0_0_-12.5%_-21.31%]">
                  <img loading="lazy" decoding="async" alt="" aria-hidden src="/hero/corner-tag-1.svg" className="block size-full max-w-none" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Article carousel: horizontal snap-scroll (node 4032:14487) */}
        <div ref={scrollRef} className="art-m-scroll relative z-10 mt-[40px] flex w-full gap-[6px] overflow-x-auto px-[29.5px] snap-x snap-mandatory">
          {articles.map((article) => (
            <div key={article.title} className="w-[334px] shrink-0 snap-center">
              <ArticleCard article={article} />
            </div>
          ))}
        </div>

        {/* Navigation arrows (node 4032:5932) */}
        <div className="relative z-10 mt-[40px] flex gap-[20px]">
          <button type="button" onClick={scrollLeft} className="relative size-[44px] shrink-0 cursor-pointer" aria-label="Previous">
            <img loading="lazy" decoding="async" src={NAV_ARROW_LEFT} alt="" className="block size-full max-w-none" aria-hidden />
          </button>
          <button type="button" onClick={scrollRight} className="relative size-[44px] shrink-0 cursor-pointer" aria-label="Next">
            <img loading="lazy" decoding="async" src={NAV_ARROW_RIGHT} alt="" className="block size-full max-w-none" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
