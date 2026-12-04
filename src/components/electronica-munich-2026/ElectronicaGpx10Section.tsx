/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {
  gilroySemiBold,
  interMedium,
  interRegular,
} from "@/components/hero/fonts";
import { TabletScaleCanvas } from "@/components/shared/TabletScaleCanvas";
import { ElectronicaEyebrow } from "./ElectronicaEyebrow";

/** Placeholder visual — swap for the GPX10 Pro die/chip macro shot when available. */
const CHIP_IMAGE = "/electronica/gpx10-pro-chip-render.jpg";

const EYEBROW = "AMBIENT SCIENTIFIC · GPX10 PRO";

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
          {/* Eyebrow */}
          <ElectronicaEyebrow label={EYEBROW} />

          {/* Feature Row: Copy + Chip Image */}
          <div className="mt-[28px] flex w-full flex-row items-center gap-[32px]">
            {/* Left: Copy Stack */}
            <div className="flex w-[620px] shrink-0 flex-col items-start">
              <h2
                className={`${gilroySemiBold.className} m-0 text-[52px] font-semibold leading-[58px] tracking-[-0.01em] text-white not-italic [word-break:break-word]`}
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
                className={`${gilroySemiBold.className} mt-[28px] m-0 text-[64px] font-semibold leading-[68px] tracking-[-0.01em] text-white not-italic`}
              >
                GPX10 <span className="text-[#53d824]">PRO</span>
              </p>

              {/* Tagline */}
              <p
                className={`${gilroySemiBold.className} mt-[16px] m-0 text-[22px] font-semibold leading-[30px] text-white not-italic`}
              >
                Built for AI. Engineered around energy.
              </p>

              {/* Description */}
              <p
                className={`${interRegular.className} mt-[14px] max-w-[560px] text-[18px] font-normal leading-[28px] text-[#f0f0f0] opacity-90 [word-break:break-word]`}
              >
                A fully programmable, ultra-low-power AI system-on-chip
                designed to bring continuous neural intelligence to
                energy-constrained devices.
              </p>

              {/* Explore Link */}
              <Link
                href="/products"
                className={`${interMedium.className} mt-[20px] flex items-center gap-[6px] text-[16px] font-medium text-[#53d824] not-italic hover:underline`}
              >
                Explore GPX10 Pro with our engineers
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Right: Chip Image Card */}
            <div className="relative min-h-[480px] min-w-0 flex-1 overflow-clip rounded-[12px] border-[0.5px] border-solid border-[rgba(240,240,240,0.2)]">
              <img
                src={CHIP_IMAGE}
                alt="GPX10 Pro processor — illustrative render"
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
                  GPX10 Pro — illustrative processor render
                </span>
              </div>
            </div>
          </div>
        </div>
      </TabletScaleCanvas>

      {/* =========================================================================
          MOBILE VIEWPORT (< 600px) — same content & hierarchy, single column.
          ========================================================================= */}
      <div className="relative z-20 flex w-full flex-col items-start px-[20px] py-[48px] min-[600px]:hidden">
        {/* Eyebrow */}
        <ElectronicaEyebrow label={EYEBROW} />

        {/* Title */}
        <h2
          className={`${gilroySemiBold.className} mt-[18px] m-0 text-[34px] font-semibold leading-[40px] tracking-[-0.01em] text-white not-italic [word-break:break-word]`}
        >
          Extraordinary intelligence.
          <br />
          <span className="text-[#53d824]">Remarkably little silicon.</span>
        </h2>

        {/* Product Wordmark */}
        <p
          className={`${gilroySemiBold.className} mt-[20px] m-0 text-[46px] font-semibold leading-[50px] tracking-[-0.01em] text-white not-italic`}
        >
          GPX10 <span className="text-[#53d824]">PRO</span>
        </p>

        {/* Tagline */}
        <p
          className={`${gilroySemiBold.className} mt-[12px] m-0 text-[20px] font-semibold leading-[26px] text-white not-italic`}
        >
          Built for AI. Engineered around energy.
        </p>

        {/* Description */}
        <p
          className={`${interRegular.className} mt-[12px] w-full text-[17px] font-normal leading-[26px] text-[#f0f0f0] opacity-90`}
        >
          A fully programmable, ultra-low-power AI system-on-chip designed to
          bring continuous neural intelligence to energy-constrained devices.
        </p>

        {/* Explore Link */}
        <Link
          href="/products"
          className={`${interMedium.className} mt-[16px] flex items-center gap-[6px] text-[15px] font-medium text-[#53d824] not-italic hover:underline`}
        >
          Explore GPX10 Pro with our engineers
          <span aria-hidden="true">→</span>
        </Link>

        {/* Chip Image Card */}
        <div className="relative mt-[24px] aspect-[4/3] w-full overflow-clip rounded-[12px] border-[0.5px] border-solid border-[rgba(240,240,240,0.2)]">
          <img
            src={CHIP_IMAGE}
            alt="GPX10 Pro processor — illustrative render"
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
              GPX10 Pro — illustrative processor render
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
