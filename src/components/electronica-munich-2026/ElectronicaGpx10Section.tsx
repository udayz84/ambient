/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {
  gilroySemiBold,
  interMedium,
  interRegular,
} from "@/components/hero/fonts";
import { TabletScaleCanvas } from "@/components/shared/TabletScaleCanvas";

/** Placeholder visual — swap for the GPX10 Pro die/chip macro shot when available. */
const CHIP_IMAGE = "/electronica/grinn-som-board.jpg";

/** NOTE: Eyebrow + image caption + two stat sublabels + disclaimer are SAMPLE text (source screenshot illegible). */
const EYEBROW = "AMBIENT SCIENTIFIC · GPX10 PRO";

const STATS: { value: string; label: string }[] = [
  { value: "512 GOPS", label: "Peak AI compute" },
  { value: "<100 µW", label: "Always-on AI power draw" },
  { value: "2 MB", label: "Unified on-chip SRAM" },
  { value: "10", label: "NPU engines (sample label)" },
  { value: "2,560", label: "MACs per cycle" },
  { value: "8 × 8 mm", label: "Package dimensions" },
];

export function ElectronicaGpx10Section() {
  return (
    <section
      aria-label="GPX10 Pro — Extraordinary intelligence. Remarkably little silicon."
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

          {/* Feature Row: Copy + Chip Image */}
          <div className="mt-[24px] flex w-full flex-row items-start gap-[16px]">
            {/* Left: Copy Stack */}
            <div className="flex w-[620px] shrink-0 flex-col items-start">
              <h2
                className={`${gilroySemiBold.className} m-0 text-[46px] font-semibold leading-[52px] tracking-[-0.01em] text-white not-italic [word-break:break-word]`}
              >
                Extraordinary
                <br />
                intelligence.
                <br />
                <span className="text-[#53d824]">
                  Remarkably little
                  <br />
                  silicon.
                </span>
              </h2>

              {/* Product Wordmark */}
              <p
                className={`${gilroySemiBold.className} mt-[24px] m-0 text-[56px] font-semibold leading-[60px] tracking-[-0.01em] text-white not-italic`}
              >
                GPX10 <span className="text-[#53d824]">PRO</span>
              </p>

              {/* Tagline */}
              <p
                className={`${gilroySemiBold.className} mt-[12px] m-0 text-[18px] font-semibold leading-[24px] text-white not-italic`}
              >
                Built for AI. Engineered around energy.
              </p>

              {/* Description */}
              <p
                className={`${interRegular.className} mt-[12px] max-w-[560px] text-[16px] font-normal leading-[25px] text-[#f0f0f0] opacity-85 [word-break:break-word]`}
              >
                A fully programmable, ultra-low-power AI system-on-chip
                designed to bring continuous neural intelligence to
                energy-constrained devices.
              </p>

              {/* Explore Link */}
              <Link
                href="/products"
                className={`${interMedium.className} mt-[16px] flex items-center gap-[6px] text-[14px] font-medium text-[#53d824] not-italic hover:underline`}
              >
                Explore GPX10 Pro with our engineers
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Right: Chip Image Card */}
            <div className="relative min-h-[420px] min-w-0 flex-1 overflow-clip rounded-[12px] border-[0.5px] border-solid border-[rgba(240,240,240,0.2)]">
              <img
                src={CHIP_IMAGE}
                alt="GPX10 Pro AI system-on-chip — placeholder visual"
                className="pointer-events-none absolute inset-0 size-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.7) 100%)",
                }}
              />
              {/* Caption badge (sample text) */}
              <div className="absolute bottom-[16px] left-[16px] rounded-[6px] border-[0.5px] border-solid border-[rgba(240,240,240,0.25)] bg-[rgba(0,0,0,0.6)] px-[12px] py-[6px]">
                <span
                  className={`${interMedium.className} text-[11px] font-medium uppercase tracking-[0.06em] text-white/80 not-italic`}
                >
                  GPX10 Pro silicon — production package
                </span>
              </div>
            </div>
          </div>

          {/* Stats Grid: 3 × 2 with hairline dividers */}
          <div className="mt-[48px] grid w-full grid-cols-3">
            {STATS.map((stat, i) => {
              const isRowStart = i % 3 === 0;
              const showLeftBorder = i % 3 !== 0;
              const showTopBorder = i >= 3;
              return (
                <div
                  key={stat.value + stat.label}
                  className={`flex flex-col items-start px-[28px] py-[24px] ${showLeftBorder ? "border-l border-[rgba(240,240,240,0.15)]" : ""} ${showTopBorder ? "border-t border-[rgba(240,240,240,0.15)]" : ""} ${isRowStart ? "pl-0" : ""}`}
                >
                  <span
                    className={`${gilroySemiBold.className} text-[48px] font-semibold leading-[52px] text-white not-italic`}
                  >
                    {stat.value}
                  </span>
                  <span
                    className={`${interRegular.className} mt-[6px] text-[16px] font-normal leading-[22px] text-white/50 not-italic`}
                  >
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Disclaimer (sample text) */}
          <p
            className={`${interRegular.className} mt-[16px] text-[13px] font-normal leading-[18px] text-white/40 not-italic`}
          >
            Measured at typical workloads. Actual results vary by application
            and model configuration.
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
          Extraordinary intelligence.
          <br />
          <span className="text-[#53d824]">Remarkably little silicon.</span>
        </h2>

        {/* Product Wordmark */}
        <p
          className={`${gilroySemiBold.className} mt-[20px] m-0 text-[40px] font-semibold leading-[44px] tracking-[-0.01em] text-white not-italic`}
        >
          GPX10 <span className="text-[#53d824]">PRO</span>
        </p>

        {/* Tagline */}
        <p
          className={`${gilroySemiBold.className} mt-[10px] m-0 text-[17px] font-semibold leading-[23px] text-white not-italic`}
        >
          Built for AI. Engineered around energy.
        </p>

        {/* Description */}
        <p
          className={`${interRegular.className} mt-[10px] w-full text-[16px] font-normal leading-[25px] text-[#f0f0f0] opacity-85`}
        >
          A fully programmable, ultra-low-power AI system-on-chip designed to
          bring continuous neural intelligence to energy-constrained devices.
        </p>

        {/* Explore Link */}
        <Link
          href="/products"
          className={`${interMedium.className} mt-[14px] flex items-center gap-[6px] text-[14px] font-medium text-[#53d824] not-italic hover:underline`}
        >
          Explore GPX10 Pro with our engineers
          <span aria-hidden="true">→</span>
        </Link>

        {/* Chip Image Card */}
        <div className="relative mt-[24px] aspect-[4/3] w-full overflow-clip rounded-[12px] border-[0.5px] border-solid border-[rgba(240,240,240,0.2)]">
          <img
            src={CHIP_IMAGE}
            alt="GPX10 Pro AI system-on-chip — placeholder visual"
            className="pointer-events-none absolute inset-0 size-full object-cover"
            loading="lazy"
            decoding="async"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.7) 100%)",
            }}
          />
          <div className="absolute bottom-[12px] left-[12px] rounded-[6px] border-[0.5px] border-solid border-[rgba(240,240,240,0.25)] bg-[rgba(0,0,0,0.6)] px-[10px] py-[5px]">
            <span
              className={`${interMedium.className} text-[10px] font-medium uppercase tracking-[0.06em] text-white/80 not-italic`}
            >
              GPX10 Pro silicon — production package
            </span>
          </div>
        </div>

        {/* Stats (stacked) */}
        <div className="mt-[28px] flex w-full flex-col">
          {STATS.map((stat, i) => (
            <div
              key={stat.value + stat.label}
              className={`flex flex-col items-start py-[16px] ${i > 0 ? "border-t border-[rgba(240,240,240,0.15)]" : ""}`}
            >
              <span
                className={`${gilroySemiBold.className} text-[36px] font-semibold leading-[40px] text-white not-italic`}
              >
                {stat.value}
              </span>
              <span
                className={`${interRegular.className} mt-[2px] text-[15px] font-normal leading-[21px] text-white/50 not-italic`}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <p
          className={`${interRegular.className} mt-[14px] text-[13px] font-normal leading-[18px] text-white/40 not-italic`}
        >
          Measured at typical workloads. Actual results vary by application
          and model configuration.
        </p>
      </div>
    </section>
  );
}
