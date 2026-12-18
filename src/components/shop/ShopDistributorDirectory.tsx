"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { dmMono, gilroyMedium, interMedium, interRegular } from "../hero/fonts";
import { TagBadge } from "../hero/TagBadge";
import { PartnersDropdown } from "../partners/partners-shared";
import { Corners } from "../shared/Corners";
import { useFadeIn } from "../shared/useFadeIn";
import {
  DIRECTORY_COPY,
  DISTRIBUTORS,
  DISTRIBUTOR_MAP_NODES,
  DISTRIBUTOR_REGIONS,
  type Distributor,
} from "./shop-data";
import { scrollToSection } from "./shop-shared";

function CoverageMap({
  activeRegion,
  onRegionSelect,
}: {
  activeRegion: string;
  onRegionSelect: (region: string) => void;
}) {
  return (
    <div className="flex w-full flex-col gap-[12px]">
      <div className="relative aspect-[16/10] w-full border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-black/40 backdrop-blur-[8px] sm:aspect-[1204/392]">
        <Corners />

        {/* World dot-grid map (same asset family as Contact & Partners) */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-25" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            loading="lazy"
            decoding="async"
            src="/contact/map-base.svg"
            alt=""
            className="absolute inset-0 block size-full max-w-none object-cover object-center"
          />
        </div>

        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 120%, rgba(83,216,36,0.08), transparent 60%)",
          }}
          aria-hidden
        />

        {DISTRIBUTOR_MAP_NODES.map((node) => {
          const isSelected = activeRegion === node.region;
          return (
            <button
              key={node.region}
              type="button"
              onClick={() => {
                onRegionSelect(node.region);
                scrollToSection("distributor-grid");
              }}
              aria-label={`Filter distributors in ${node.region}`}
              title={`Filter distributors in ${node.region}`}
              className="group/node absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-[6px]"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <span className="relative flex size-[14px] items-center justify-center">
                <span
                  className="animate-partners-node-blink absolute size-[14px] rounded-full bg-[rgba(83,216,36,0.35)]"
                  aria-hidden
                />
                <span
                  className={`absolute size-[8px] rounded-full bg-[#53d824] shadow-[0px_0px_12px_0px_rgba(83,216,36,0.9)] transition-transform duration-200 ${
                    isSelected ? "scale-125" : "group-hover/node:scale-125"
                  }`}
                  aria-hidden
                />
              </span>
              <span
                className={`${dmMono.className} absolute top-[calc(50%-10px)] hidden h-[20px] items-center border-[0.5px] border-solid px-[7px] text-[10px] leading-[13px] tracking-[0.7px] whitespace-nowrap uppercase transition-colors duration-200 sm:flex ${
                  node.labelSide === "left"
                    ? "right-[calc(50%+12px)]"
                    : "left-[calc(50%+12px)]"
                } ${
                  isSelected
                    ? "border-[rgba(83,216,36,0.8)] bg-[rgba(12,32,8,0.9)] text-[#53d824]"
                    : "border-[rgba(240,240,240,0.25)] bg-[rgba(0,0,0,0.72)] text-[#ecfae5] group-hover/node:border-[rgba(83,216,36,0.6)] group-hover/node:text-[#a9e28c]"
                }`}
              >
                {node.region}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mobile quick-select region chips (since map node labels hide on <640px) */}
      <div className="flex flex-wrap gap-[8px] sm:hidden">
        {DISTRIBUTOR_REGIONS.map((region) => {
          const isSelected = activeRegion === region;
          return (
            <button
              key={region}
              type="button"
              onClick={() => onRegionSelect(isSelected ? DIRECTORY_COPY.allRegionsLabel : region)}
              className={`${dmMono.className} inline-flex items-center gap-[6px] border-[0.5px] border-solid px-[10px] py-[6px] text-[10px] leading-[14px] tracking-[0.6px] uppercase transition-colors ${
                isSelected
                  ? "border-[rgba(83,216,36,0.8)] bg-[rgba(83,216,36,0.14)] text-[#53d824]"
                  : "border-[rgba(240,240,240,0.2)] bg-black/40 text-[#ecfae5]"
              }`}
            >
              <span className="size-[5px] rounded-full bg-[#53d824]" aria-hidden />
              {region}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function DistributorCard({ distributor }: { distributor: Distributor }) {
  return (
    <article className="group/card relative flex flex-col justify-between border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(21,21,21,0.35)] p-[20px] backdrop-blur-[8px] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-[3px] hover:border-[rgba(83,216,36,0.5)] hover:shadow-[0px_20px_48px_0px_rgba(83,216,36,0.15)] sm:p-[24px]">
      <Corners />

      <div>
        <div className="flex w-full items-start gap-[14px] sm:gap-[16px]">
          <div className="relative flex h-[48px] w-[80px] shrink-0 items-center justify-center overflow-hidden border-[0.5px] border-[rgba(255,255,255,0.14)] bg-white p-[6px]">
            {distributor.logo ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                loading="lazy"
                decoding="async"
                src={distributor.logo}
                alt={`${distributor.name} logo`}
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <>
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-b from-[#53d824] to-[#2c7213]"
                />
                <span
                  className={`${gilroyMedium.className} relative text-[16px] leading-[20px] font-medium tracking-[0.5px] text-[#091804]`}
                >
                  {distributor.monogram}
                </span>
              </>
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
            <h3
              className={`${gilroyMedium.className} text-[20px] leading-[26px] font-medium text-white md:text-[22px] md:leading-[28px]`}
            >
              {distributor.name}
            </h3>
            <span
              className={`${dmMono.className} inline-flex min-h-[20px] w-fit max-w-full items-center border-[0.5px] border-solid border-[rgba(83,216,36,0.35)] bg-[rgba(83,216,36,0.08)] px-[8px] py-[2px] text-[10px] leading-[14px] tracking-[0.7px] text-[#a9e28c] uppercase`}
            >
              {distributor.regionLabel}
            </span>
          </div>
        </div>

        <p
          className={`${interRegular.className} mt-[16px] text-[14px] leading-[21px] font-normal text-[#a4a4a4] md:text-[15px] md:leading-[22px]`}
        >
          {distributor.description}
        </p>
      </div>

      <div className="mt-[20px] flex items-center justify-end border-t-[0.5px] border-solid border-[rgba(240,240,240,0.15)] pt-[16px]">
        <Link
          href={distributor.contactHref}
          className={`${interMedium.className} group/connect flex items-center gap-[8px] text-[12px] leading-[18px] font-medium tracking-[0.36px] whitespace-nowrap text-[#a9e28c] uppercase transition-colors duration-200 hover:text-[#53d824]`}
        >
          {DIRECTORY_COPY.ctaLabel}
          <svg
            viewBox="0 0 14 8"
            className="h-[8px] w-[14px] shrink-0 transition-transform duration-200 group-hover/connect:translate-x-[4px]"
            fill="none"
            aria-hidden
          >
            <path
              d="M0 4H12M9 1L12.5 4L9 7"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </article>
  );
}

export function ShopDistributorDirectory() {
  const { fadeRef, isVisible } = useFadeIn<HTMLElement>();
  const fadeCls = isVisible
    ? "animate-hero-text-fade-in opacity-0"
    : "translate-y-[25px] opacity-0";

  const ALL = DIRECTORY_COPY.allRegionsLabel;
  const [regionFilter, setRegionFilter] = useState<string>(ALL);

  const regionOptions = [ALL, ...DISTRIBUTOR_REGIONS];

  const filteredDistributors = useMemo(() => {
    if (regionFilter === ALL) return DISTRIBUTORS;
    return DISTRIBUTORS.filter((dist) =>
      dist.regions.includes(regionFilter as (typeof DISTRIBUTOR_REGIONS)[number]),
    );
  }, [regionFilter, ALL]);

  return (
    <section
      id="distributors"
      ref={fadeRef}
      className={`relative mx-auto flex w-full scroll-mt-[96px] justify-center bg-black py-[56px] md:py-[80px] ${fadeCls} transform-gpu`}
      aria-label="Distributor directory and global coverage"
    >
      {/* Subtle top hairline separator */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-px w-full max-w-[1204px] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="flex w-full max-w-[1204px] flex-col items-center gap-[28px] px-[20px] md:gap-[36px] md:px-[32px] xl:px-0">
        <div className="flex flex-col items-center gap-[14px]">
          <TagBadge label="Global Coverage" />
          <div className="relative w-fit max-w-full px-[14px] py-[6px]">
            <h2
              className={`${gilroyMedium.className} bg-clip-text text-center text-[26px] leading-[32px] font-medium text-transparent not-italic sm:text-[34px] sm:leading-[40px] md:text-[42px] md:leading-[48px]`}
              style={{
                backgroundImage:
                  "linear-gradient(101.272deg, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
            >
              {DIRECTORY_COPY.heading}
            </h2>
            <Corners />
          </div>
        </div>

        <p
          className={`${interRegular.className} max-w-[700px] text-center text-[14px] leading-[22px] font-normal text-[#f0f0f0] opacity-70 sm:text-[15px] md:text-[16px] md:leading-[24px]`}
        >
          {DIRECTORY_COPY.subheading}
        </p>

        {/* Lead-in global node map */}
        <CoverageMap
          activeRegion={regionFilter}
          onRegionSelect={(region) => setRegionFilter(region)}
        />

        {/* Filter bar */}
        <div className="flex w-full flex-col items-stretch justify-between gap-[12px] sm:flex-row sm:items-center sm:gap-[14px]">
          <div className="flex flex-col gap-[10px] sm:flex-row sm:items-center">
            <PartnersDropdown
              label={DIRECTORY_COPY.filterLabel}
              options={regionOptions}
              value={regionFilter === ALL ? "" : regionFilter}
              onChange={(val) => setRegionFilter(val || ALL)}
              className="w-full sm:w-[300px]"
            />
            {regionFilter !== ALL ? (
              <button
                type="button"
                onClick={() => setRegionFilter(ALL)}
                className={`${dmMono.className} cursor-pointer self-start text-[11px] leading-[16px] tracking-[0.8px] text-[#a9e28c] uppercase underline-offset-4 hover:underline sm:self-center`}
              >
                Show all
              </button>
            ) : null}
          </div>

          <p
            className={`${dmMono.className} text-[11px] leading-[16px] tracking-[1px] text-[#8a8a8a] uppercase`}
          >
            {filteredDistributors.length} of {DISTRIBUTORS.length} distributors
          </p>
        </div>

        {/* Distributor card grid */}
        <div
          id="distributor-grid"
          className="grid w-full scroll-mt-[240px] grid-cols-1 gap-[16px] sm:scroll-mt-[320px] sm:gap-[20px] md:grid-cols-2 md:scroll-mt-[360px] lg:grid-cols-3"
        >
          {filteredDistributors.map((distributor) => (
            <DistributorCard key={distributor.id} distributor={distributor} />
          ))}
        </div>
      </div>
    </section>
  );
}
