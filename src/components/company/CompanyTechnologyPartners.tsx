/* eslint-disable @typescript-eslint/no-explicit-any */
import { Fragment } from "react";
import Image from "next/image";
import { mediaUrl } from "@/lib/strapi";
import { dmMono, gilroySemiBold } from "../hero/fonts";
import { EcosystemGridLine } from "../ecosystem/EcosystemGridLine";
import { Corners } from "../shared/Corners";
import {
  COMPANY_TECHNOLOGY_PARTNER_LOGO_NODES,
  TECHNOLOGY_PARTNERS_TITLE_GRADIENT,
} from "./company-technology-partners-data";

const FALLBACK_TITLE = "TECHNOLOGY PARTNERS";

const FALLBACK_TECH_PARTNERS = [
  { src: "/ecosystem/partners/tsmc.svg", width: 165, height: 48 },
  { src: "/ecosystem/partners/celus.svg", width: 165, height: 48 },
  { src: "/ecosystem/partners/edgeai.svg", width: 50, height: 50 },
  { src: "/ecosystem/logo-partner-4.svg", width: 35, height: 35 },
  { src: "/ecosystem/logo-octane.svg", width: 35, height: 35 },
];

function buildPartnerLogo(p: any, index: number) {
  const logoUrl = mediaUrl(p?.logo);
  if (!logoUrl) return null;
  const naturalW = p?.logo?.width ?? 100;
  const naturalH = p?.logo?.height ?? 30;
  const isFirstTwo = index < 2;
  const maxW = isFirstTwo ? 165 : 120;
  const maxH = isFirstTwo ? 52 : 40;
  const scale = isFirstTwo
    ? Math.min(maxW / naturalW, maxH / naturalH)
    : Math.min(maxW / naturalW, maxH / naturalH, 1);
  return {
    src: logoUrl,
    width: Math.max(1, Math.round(naturalW * scale)),
    height: Math.max(1, Math.round(naturalH * scale)),
  };
}

function getPartnerLogoScale(src: string, index: number) {
  if (index >= 2) return "";
  const isStrapiAsset = src.includes("logo_partner") || src.includes("blob.core.windows.net");
  if (isStrapiAsset) {
    if (index === 0) return "scale-[2.2] origin-center";
    if (index === 1) return "scale-[3.0] origin-center";
  }
  return "scale-[1.3] origin-center";
}

type CompanyTechnologyPartnersProps = {
  data?: any;
};

export function CompanyTechnologyPartners({ data }: CompanyTechnologyPartnersProps = {}) {
  const title = (data?.title as string) || FALLBACK_TITLE;

  const strapiPartners = Array.isArray(data?.partners) ? data.partners : null;
  const partnerLogos = strapiPartners
    ? (strapiPartners
        .map((p: any, i: number) => buildPartnerLogo(p, i))
        .filter(Boolean) as { src: string; width: number; height: number }[])
    : null;
  const displayLogos =
    partnerLogos && partnerLogos.length > 0
      ? partnerLogos
      : FALLBACK_TECH_PARTNERS;

  return (
    <section
      id="company-tech-partners"
      className="absolute top-[4584px] left-[118px] z-[8] h-[285px] w-[1204px] bg-black"
      data-node-id="2379:4669"
      data-name="Frame 1618875819"
      aria-label="Technology partners"
    >
      <p
        className={`${gilroySemiBold.className} absolute top-0 left-0 max-w-full bg-clip-text text-[56px] leading-[60px] font-semibold tracking-[-1.12px] text-transparent opacity-90 not-italic [word-break:break-word]`}
        style={{ backgroundImage: TECHNOLOGY_PARTNERS_TITLE_GRADIENT }}
        data-node-id="2379:4670"
      >
        {title}
      </p>

      <div
        className="absolute top-[60px] left-0 h-[225px] w-[1204px]"
        data-node-id="2379:4671"
      >
        <div className="relative flex h-full w-full items-center justify-between bg-[rgba(255,255,255,0.04)] px-[40px]">
          <div className="pointer-events-none absolute inset-0 z-[2]" aria-hidden>
            <Image
              src="/ecosystem/partner-frame-border.svg"
              alt=""
              fill
              className="object-fill"
              sizes="1204px"
            />
          </div>

          {displayLogos.map((logo, i) => {
            const isRevealingSoon = i >= 2;
            const logoScaleClass = getPartnerLogoScale(logo.src, i);
            return (
              <Fragment key={i}>
                <div
                  className="relative flex w-[175px] shrink-0 flex-col items-center justify-center gap-[12px] py-[20px]"
                  data-node-id={COMPANY_TECHNOLOGY_PARTNER_LOGO_NODES[i] ?? `2379:tp-logo-${i}`}
                  data-name="Stat"
                >
                  <div
                    className="relative shrink-0 overflow-visible flex items-center justify-center"
                    style={{ width: logo.width, height: logo.height }}
                    data-name="Icon"
                  >
                    <Image
                      src={logo.src}
                      alt=""
                      width={logo.width}
                      height={logo.height}
                      className={`block size-full max-w-none object-contain transition-all ${logoScaleClass} ${
                        isRevealingSoon
                          ? "brightness-0 opacity-80 drop-shadow-[0_0_8px_rgba(255,255,255,0.18)]"
                          : ""
                      }`}
                      unoptimized
                    />
                  </div>

                  {isRevealingSoon && (
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center border border-[#E2A740] bg-black/90 px-[10px] py-[5px] shadow-lg pointer-events-none z-10 whitespace-nowrap">
                      <span className={`${dmMono.className} flex items-center gap-[6px] text-[10px] uppercase tracking-[0.08em] text-[#E2A740]`}>
                        <span>|</span>
                        <span>REVEALING SOON</span>
                        <span>|</span>
                      </span>
                    </div>
                  )}
                </div>
                {i < displayLogos.length - 1 ? (
                  <EcosystemGridLine
                    nodeId={`2379:tp-grid-${i}`}
                    capTopNodeId={`2379:tp-ct-${i}`}
                    lineNodeId={`2379:tp-ln-${i}`}
                    capBottomNodeId={`2379:tp-cb-${i}`}
                  />
                ) : null}
              </Fragment>
            );
          })}

          <Corners
            leftSrc="/ecosystem/corner-tl.svg"
            rightSrc="/ecosystem/corner-tr.svg"
            className="z-[3]"
          />
        </div>
      </div>
    </section>
  );
}
