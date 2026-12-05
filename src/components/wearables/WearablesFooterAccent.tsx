"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { gilroyMedium, interRegular } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { GreenCtaCorners } from "../shared/GreenCtaCorners";
import { useFitText } from "../shared/FitText";
import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";

const SHAPE = "/Rectangle 1618873545.png";

const TITLE_GRADIENT =
  "linear-gradient(107.367deg, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)";

const CTA_SHADOW =
  "shadow-[0px_42px_107px_0px_rgba(69,196,24,0.2),0px_24.721px_32.257px_0px_rgba(83,216,36,0.15),0px_10.268px_13.398px_0px_rgba(83,216,36,0.15),0px_3.714px_4.846px_0px_rgba(83,216,36,0.1)]";

type PanelData = {
  title: string;
  body: string;
  cta: string;
  ctaLeft?: string;
  href?: string;
};

const PANELS: PanelData[] = [
  {
    title: "Discuss Your Product Roadmap",
    body: "Explore how Ambient AI can unlock new capabilities in your wearable product. Strategic planning session with our applications team.",
    cta: "Schedule Strategy Call",
    href: "/contact#calendar",
  },
  {
    title: "Talk to a Hardware Engineer",
    body: "Be the first to access our upcoming Vision, Sound, and Industrial modules.",
    cta: "Schedule Technical Review",
    href: "/contact#calendar",
  },
];

function TitleFrameCorners() {
  return (
    <div className="pointer-events-none absolute left-px top-[1.03px] size-full">
      {/* Bottom-left */}
      <div className="absolute left-px top-[103.03px] h-[4px] w-[3.071px]">
        <img loading="lazy" decoding="async" alt="" src="/applications/wearables/vector-59.svg" className="block size-full max-w-none" />
      </div>
      {/* Bottom-right */}
      <div className="absolute left-[446.93px] top-[103.03px] flex h-[4px] w-[3.071px] items-center justify-center">
        <div className="-scale-y-100 flex-none rotate-180">
          <div className="h-[4px] w-[3.071px]">
            <img loading="lazy" decoding="async" alt="" src="/applications/wearables/vector-60.svg" className="block size-full max-w-none" />
          </div>
        </div>
      </div>
      {/* Top-left */}
      <div className="absolute left-px top-0 flex h-[4px] w-[3.071px] items-center justify-center">
        <div className="-scale-y-100 flex-none">
          <div className="h-[4px] w-[3.071px]">
            <img loading="lazy" decoding="async" alt="" src="/applications/wearables/vector-59.svg" className="block size-full max-w-none" />
          </div>
        </div>
      </div>
      {/* Top-right */}
      <div className="absolute left-[446.93px] top-0 flex h-[4px] w-[3.071px] items-center justify-center">
        <div className="flex-none rotate-180">
          <div className="h-[4px] w-[3.071px]">
            <img loading="lazy" decoding="async" alt="" src="/applications/wearables/vector-60.svg" className="block size-full max-w-none" />
          </div>
        </div>
      </div>
    </div>
  );
}

function CtaPanel({ data }: { data: PanelData }) {
  const fitRef = useFitText<HTMLParagraphElement>({ maxLines: 2 });
  return (
    <div className="relative h-[320px] w-[558px] shrink-0">
      {/* Shape background */}
      <div className="pointer-events-none absolute left-[0.5px] top-[0.12px] h-[319.572px] w-[557.336px]">
        <img loading="lazy" decoding="async"
          alt=""
          src={SHAPE}
          className="absolute inset-0 block size-full max-w-none"
          aria-hidden
        />
      </div>
      {/* Content — vertically centered */}
      <div className="absolute left-[52px] top-[calc(50%-6px)] w-[450px] -translate-y-1/2">
        <div className="flex w-full flex-col gap-[36px]">
          {/* Title with frame */}
          <div className="relative h-[108px] w-full">
            <p
              ref={fitRef}
              className={`${gilroyMedium.className} absolute top-[7.03px] left-1/2 w-[473.877px] -translate-x-1/2 bg-clip-text text-center text-[46px] leading-[49px] font-medium text-transparent not-italic [word-break:break-word]`}
              style={{
                backgroundImage: TITLE_GRADIENT,
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
            >
              {data.title}
            </p>
            <TitleFrameCorners />
          </div>
          {/* Body + CTA */}
          <div className="flex w-full flex-col gap-[20px]">
            <p
              className={`${interRegular.className} w-full h-[72px] flex items-center justify-center text-center text-[16px] leading-[24px] tracking-[-0.3125px] text-white not-italic [word-break:break-word]`}
            >
              {data.body}
            </p>
            {/* CTA */}
            <Link
              href={data.href || "/contact#calendar"}
              className={`${gilroyMedium.className} relative flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center transition-opacity duration-200 hover:opacity-90 active:opacity-80 ${CTA_SHADOW}`}
              data-name="Cta"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
              />
              <p
                className="relative z-10 whitespace-nowrap text-[16px] leading-[28px] font-medium text-white uppercase not-italic"
              >
                {data.cta}
              </p>
              <GreenCtaCorners />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WearablesFooterAccent({ data }: { data?: any }) {
  const dataPanels: any[] = Array.isArray(data?.panels) ? data.panels : [];
  const panels = PANELS.map((fb, i) => {
    const p = dataPanels[i];
    if (!p) return fb;
    return {
      ...fb,
      title: p.title || fb.title,
      body: p.body || fb.body,
      cta: p.cta_label || fb.cta,
      href: p.cta_href || fb.href || "/contact#calendar",
    };
  });
  return (
    <section
      className="relative z-20 mb-0 min-[600px]:[margin-bottom:calc(-409px*var(--tablet-zoom,1))] flex w-full justify-center overflow-x-clip bg-transparent"
      data-name="Footer CTA"
      aria-label="Contact options"
    >
      {/* DESKTOP (>=600px) */}
      <TabletScaleCanvas className="relative hidden w-[1440px] shrink-0 min-[600px]:block">
        <div className="flex w-full justify-center gap-[84px] pt-[89.5px]">
          {panels.map((panel) => (
            <CtaPanel key={panel.title} data={panel} />
          ))}
        </div>
      </TabletScaleCanvas>

      {/* MOBILE (<600px) */}
      <div className="relative flex w-full flex-col items-center gap-[14px] px-[20px] pt-[43px] pb-[20px] min-[600px]:hidden">
        {panels.map((panel) => (
          <div key={panel.title} className="relative w-full">
            {/* Shape background */}
            <div className="pointer-events-none absolute inset-0">
              <img loading="lazy" decoding="async"
                alt=""
                src={SHAPE}
                className="absolute inset-0 block size-full max-w-none"
                aria-hidden
              />
            </div>
            {/* Content */}
            <div className="relative flex w-full flex-col items-center gap-[24px] px-[28px] py-[28px]">
              <div className="relative w-full">
                <p
                  className={`${gilroyMedium.className} bg-clip-text text-center text-[26px] leading-[30px] font-medium text-transparent not-italic [word-break:break-word]`}
                  style={{
                    backgroundImage: TITLE_GRADIENT,
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                  }}
                >
                  {panel.title}
                </p>
                <Corners
                  leftSrc="/applications/wearables/vector-59.svg"
                  rightSrc="/applications/wearables/vector-60.svg"
                />
              </div>
              <p
                className={`${interRegular.className} w-full text-center text-[13px] leading-[20px] tracking-[-0.3125px] text-white not-italic`}
              >
                {panel.body}
              </p>
              {/* CTA */}
              <Link
                href={panel.href || "/contact#calendar"}
                className={`${gilroyMedium.className} relative flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center transition-opacity duration-200 hover:opacity-90 active:opacity-80 ${CTA_SHADOW}`}
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
                />
                <p className="relative z-10 whitespace-nowrap text-[14px] leading-[28px] font-medium text-white uppercase not-italic">
                  {panel.cta}
                </p>
                <GreenCtaCorners />
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]"
                />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
