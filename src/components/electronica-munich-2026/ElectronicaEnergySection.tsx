/* eslint-disable @next/next/no-img-element */
import {
  gilroySemiBold,
  interMedium,
  interRegular,
} from "@/components/hero/fonts";
import { TabletScaleCanvas } from "@/components/shared/TabletScaleCanvas";

/** Placeholder visual — swap for the coin-cell battery shot when available. */
const FEATURE_IMAGE = "/electronica/coin-cell-battery.jpg";

/** NOTE: Eyebrow + card descriptions + image caption are SAMPLE text (source screenshot was illegible). */
const EYEBROW = "AMBIENT SCIENTIFIC · GPX10 PRO";

const CARDS = [
  {
    title: "Microwatt power",
    desc: "Real intelligence active within constrained energy budgets.",
    icon: "bolt" as const,
  },
  {
    title: "Real AI performance",
    desc: "Runs real neural networks on-device with production-ready performance.",
    icon: "chip" as const,
  },
  {
    title: "Entirely on-device",
    desc: "Real-time inference without cloud round-trips.",
    icon: "diamond" as const,
  },
  {
    title: "Fully programmable",
    desc: "Build around your application, not a fixed-function engine.",
    icon: "code" as const,
  },
];

function CardIcon({ kind }: { kind: "bolt" | "chip" | "diamond" | "code" }) {
  const commonProps = {
    "aria-hidden": true,
    className: "size-[28px] text-[#53d824]",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (kind === "bolt") {
    return (
      <svg {...commonProps}>
        <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8z" />
      </svg>
    );
  }
  if (kind === "chip") {
    return (
      <svg {...commonProps}>
        <rect x="5" y="5" width="14" height="14" rx="2" />
        <rect x="10" y="10" width="4" height="4" />
        <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
      </svg>
    );
  }
  if (kind === "diamond") {
    return (
      <svg {...commonProps}>
        <rect
          x="4.9"
          y="4.9"
          width="14.2"
          height="14.2"
          rx="1"
          transform="rotate(45 12 12)"
        />
      </svg>
    );
  }
  return (
    <svg {...commonProps}>
      <path d="m8 8-5 4 5 4" />
      <path d="m16 8 5 4-5 4" />
      <path d="m13.5 5-3 14" />
    </svg>
  );
}

export function ElectronicaEnergySection() {
  return (
    <section
      aria-label="Micropower — real AI on a coin cell"
      className="relative flex w-full justify-center overflow-hidden bg-black text-white"
    >
      {/* =========================================================================
          DESKTOP & TABLET VIEWPORT (>= 600px) — 1440px canvas (source of truth).
          ========================================================================= */}
      <TabletScaleCanvas className="relative hidden w-[1440px] shrink-0 flex-col items-center min-[600px]:flex mx-auto">
        <div className="w-[1240px] pb-[81px] pt-[80px]">
          {/* Eyebrow: Dash + Label (sample text) */}
          <div className="flex items-center gap-[14px]">
            <span aria-hidden="true" className="h-[2px] w-[36px] bg-[#53d824]" />
            <span
              className={`${interMedium.className} text-[12px] font-medium uppercase tracking-[0.08em] text-[#53d824] not-italic`}
            >
              {EYEBROW}
            </span>
          </div>

          {/* Title */}
          <h2
            className={`${gilroySemiBold.className} mt-[20px] m-0 max-w-[960px] text-[46px] font-semibold leading-[52px] tracking-[-0.01em] text-white not-italic [word-break:break-word]`}
          >
            The remarkable part isn&apos;t just what it does.
            <br />
            <span className="text-[#53d824]">
              It&apos;s how little energy it takes to do it.
            </span>
          </h2>

          {/* Subtitle */}
          <p
            className={`${interRegular.className} mt-[16px] max-w-[520px] text-[16px] font-normal leading-[25px] text-[#f0f0f0] opacity-85 [word-break:break-word]`}
          >
            Real neural networks. Real-world signals. Real-time decisions,
            directly on the device.
          </p>

          {/* Feature Row: Image Card + 2×2 Benefit Grid */}
          <div className="mt-[32px] flex w-full flex-row items-stretch gap-[16px]">
            {/* Left: Image Card with Overlay Copy */}
            <div className="relative h-[560px] w-[600px] shrink-0 overflow-clip rounded-[12px] border-[0.5px] border-solid border-[rgba(240,240,240,0.2)]">
              <img
                src={FEATURE_IMAGE}
                alt="CR2032 coin-cell battery powering 3 months of continuous on-device AI"
                className="pointer-events-none absolute inset-0 size-full object-cover"
                loading="lazy"
                decoding="async"
              />
              {/* Bottom fade for overlay legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.85) 100%)",
                }}
              />
              {/* Overlay Copy */}
              <div className="absolute bottom-0 left-0 flex w-full flex-col items-start p-[28px]">
                <span
                  className={`${interMedium.className} text-[12px] font-medium uppercase tracking-[0.08em] text-[#53d824] not-italic`}
                >
                  Up to
                </span>
                <span
                  className={`${gilroySemiBold.className} mt-[6px] text-[64px] font-semibold leading-[64px] tracking-[-0.01em] text-[#53d824] not-italic`}
                >
                  3 months.
                </span>
                <span
                  className={`${gilroySemiBold.className} mt-[8px] text-[20px] font-semibold leading-[26px] text-white not-italic`}
                >
                  On a single coin-cell battery.
                </span>
                <span
                  className={`${interRegular.className} mt-[8px] text-[12px] font-normal leading-[17px] text-white/60 not-italic`}
                >
                  Sample caption — continuous neural inference for months, not
                  hours, on a coin cell.
                </span>
              </div>
            </div>

            {/* Right: 2×2 Benefit Cards */}
            <div className="grid min-w-0 flex-1 grid-cols-2 grid-rows-2 gap-[16px]">
              {CARDS.map((card) => (
                <div
                  key={card.title}
                  className="flex h-full flex-col items-start justify-center rounded-[8px] border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(255,255,255,0.04)] p-[28px]"
                >
                  <CardIcon kind={card.icon} />
                  <h3
                    className={`${gilroySemiBold.className} mt-[16px] text-[22px] font-semibold leading-[28px] text-white not-italic`}
                  >
                    {card.title}
                  </h3>
                  <p
                    className={`${interRegular.className} mt-[8px] text-[16px] font-normal leading-[24px] text-[rgba(240,240,240,0.6)] not-italic [word-break:break-word]`}
                  >
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Closing Line */}
          <p
            className={`${gilroySemiBold.className} mt-[28px] text-[18px] font-semibold leading-[24px] text-white not-italic`}
          >
            Build AI around your battery. Not the other way around.
          </p>
        </div>
      </TabletScaleCanvas>

      {/* =========================================================================
          MOBILE VIEWPORT (< 600px) — same content & hierarchy, single column.
          ========================================================================= */}
      <div className="relative z-20 flex w-full flex-col items-start px-[20px] py-[48px] min-[600px]:hidden">
        {/* Eyebrow */}
        <div className="flex items-center gap-[12px]">
          <span aria-hidden="true" className="h-[2px] w-[28px] bg-[#53d824]" />
          <span
            className={`${interMedium.className} text-[11px] font-medium uppercase tracking-[0.08em] text-[#53d824] not-italic`}
          >
            {EYEBROW}
          </span>
        </div>

        {/* Title */}
        <h2
          className={`${gilroySemiBold.className} mt-[18px] m-0 text-[30px] font-semibold leading-[36px] tracking-[-0.01em] text-white not-italic [word-break:break-word]`}
        >
          The remarkable part isn&apos;t just what it does.
          <br />
          <span className="text-[#53d824]">
            It&apos;s how little energy it takes to do it.
          </span>
        </h2>

        {/* Subtitle */}
        <p
          className={`${interRegular.className} mt-[14px] w-full text-[16px] font-normal leading-[25px] text-[#f0f0f0] opacity-85`}
        >
          Real neural networks. Real-world signals. Real-time decisions,
          directly on the device.
        </p>

        {/* Image Card */}
        <div className="relative mt-[24px] aspect-[4/3] w-full overflow-clip rounded-[12px] border-[0.5px] border-solid border-[rgba(240,240,240,0.2)]">
          <img
            src={FEATURE_IMAGE}
            alt="CR2032 coin-cell battery powering 3 months of continuous on-device AI"
            className="pointer-events-none absolute inset-0 size-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0) 40%, rgba(0,0,0,0.85) 100%)",
            }}
          />
          <div className="absolute bottom-0 left-0 flex w-full flex-col items-start p-[20px]">
            <span
              className={`${interMedium.className} text-[11px] font-medium uppercase tracking-[0.08em] text-[#53d824] not-italic`}
            >
              Up to
            </span>
            <span
              className={`${gilroySemiBold.className} mt-[4px] text-[44px] font-semibold leading-[44px] tracking-[-0.01em] text-[#53d824] not-italic`}
            >
              3 months.
            </span>
            <span
              className={`${gilroySemiBold.className} mt-[6px] text-[18px] font-semibold leading-[24px] text-white not-italic`}
            >
              On a single coin-cell battery.
            </span>
            <span
              className={`${interRegular.className} mt-[6px] text-[12px] font-normal leading-[17px] text-white/60 not-italic`}
            >
              Sample caption — continuous neural inference for months, not
              hours, on a coin cell.
            </span>
          </div>
        </div>

        {/* Benefit Cards — horizontally scrollable on mobile */}
        <div className="mt-[16px] flex w-[calc(100%+40px)] snap-x snap-mandatory overflow-x-auto gap-[16px] mx-[-20px] px-[20px] pb-[8px]">
          {CARDS.map((card) => (
            <div
              key={card.title}
              className="flex w-[232px] shrink-0 snap-center flex-col items-start rounded-[8px] border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(255,255,255,0.04)] p-[16px]"
            >
              <CardIcon kind={card.icon} />
              <h3
                className={`${gilroySemiBold.className} mt-[12px] text-[18px] font-semibold leading-[24px] text-white not-italic`}
              >
                {card.title}
              </h3>
              <p
                className={`${interRegular.className} mt-[6px] text-[14px] font-normal leading-[20px] text-[rgba(240,240,240,0.6)] not-italic`}
              >
                {card.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Closing Line */}
        <p
          className={`${gilroySemiBold.className} mt-[24px] text-[17px] font-semibold leading-[23px] text-white not-italic`}
        >
          Build AI around your battery. Not the other way around.
        </p>
      </div>
    </section>
  );
}
