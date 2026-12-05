/* eslint-disable @next/next/no-img-element */
import {
  gilroySemiBold,
  interMedium,
  interRegular,
} from "@/components/hero/fonts";
import { TabletScaleCanvas } from "@/components/shared/TabletScaleCanvas";
import { ElectronicaEyebrow } from "./ElectronicaEyebrow";

/** Light-theme section tokens (per source screenshot). */
const SECTION_BG = "#F4F4EF";
const CARD_BG = "#FCFCFA";
const TEXT_DARK = "#141414";
const TEXT_GRAY = "#52525B";
const GREEN_DARK = "#3E8E1C";
const BORDER_LIGHT = "rgba(20,20,20,0.12)";

/** NOTE: eyebrow, small copy lines + media captions marked sample are SAMPLE text (source screenshot illegible). */
const EYEBROW = "YOUR IDEA. YOUR MODEL. YOUR NEXT INNOVATION";

const STEPS = [
  {
    no: "01",
    title: "Choose.",
    desc: "Pick a supported AI model.",
  },
  {
    no: "02",
    title: "Deploy.",
    desc: "Send it from your smartphone with NuraSync.",
  },
  {
    no: "03",
    title: "Experience.",
    desc: "Watch AI run on real silicon.",
  },
];

const EVK_BENEFIT_CARDS = [
  {
    title: "Evaluate Faster",
    desc: "Move from idea to on-device validation without a complex setup.",
    icon: "bolt" as const,
  },
  {
    title: "Real Hardware, Real Signals",
    desc: "Test supported AI models on GPX10-powered evaluation hardware.",
    icon: "chip" as const,
  },
  {
    title: "Built for Multiple Use Cases",
    desc: "Explore audio, motion and vision-ready workflows.",
    icon: "layers" as const,
  },
  {
    title: "A Better Starting Point",
    desc: "Reduce friction for teams exploring their next intelligent product.",
    icon: "rocket" as const,
  },
];

const MODALITY_CARDS = [
  {
    title: "Audio",
    desc: "Voice activity, keyword spotting and acoustic events.",
    icon: "audio" as const,
  },
  {
    title: "Motion",
    desc: "Fall detection, activity recognition and gestures.",
    icon: "motion" as const,
  },
  {
    title: "Vision",
    desc: "Face localisation, presence detection and more.",
    icon: "vision" as const,
  },
];

function BenefitIcon({ kind }: { kind: "bolt" | "chip" | "layers" | "rocket" }) {
  const commonProps = {
    "aria-hidden": true,
    className: "size-[22px] shrink-0 text-[#3E8E1C]",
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
  if (kind === "layers") {
    return (
      <svg {...commonProps}>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 12 12 17 22 12" />
        <polyline points="2 17 12 22 22 17" />
      </svg>
    );
  }
  return (
    <svg {...commonProps}>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}

function ModalityIcon({ kind }: { kind: "audio" | "motion" | "vision" }) {
  const commonProps = {
    "aria-hidden": true,
    className: "size-[28px] text-[#3E8E1C]",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  if (kind === "audio") {
    return (
      <svg {...commonProps}>
        <path d="M3 10v4M7 6v12M11 3v18M15 8v8M19 5v14" />
      </svg>
    );
  }
  if (kind === "motion") {
    return (
      <svg {...commonProps}>
        <path d="M2 12h4l3-8 4 16 3-8h6" />
      </svg>
    );
  }
  return (
    <svg {...commonProps}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
    </svg>
  );
}

export function ElectronicaGetStartedSection() {
  return (
    <section
      aria-label="Give us 15 minutes — get started with on-device AI"
      className="relative flex w-full justify-center overflow-hidden text-white"
      style={{ background: SECTION_BG }}
    >
      {/* =========================================================================
          DESKTOP & TABLET VIEWPORT (>= 600px) — 1440px canvas (source of truth).
          ========================================================================= */}
      <TabletScaleCanvas className="relative hidden w-[1440px] shrink-0 flex-col items-center min-[600px]:flex mx-auto">
        <div className="w-[1240px] pb-[56px] pt-[56px]">
          {/* ------------------------------ Top Row ------------------------------ */}
          <div className="flex w-full flex-row items-stretch gap-[24px]">
            {/* Left: Copy + Steps */}
            <div className="flex min-w-0 flex-1 flex-col items-start">
              {/* Eyebrow */}
              <ElectronicaEyebrow label={EYEBROW} variant="light" />

              {/* Title */}
              <h2
                className={`${gilroySemiBold.className} mt-[18px] m-0 text-[48px] font-semibold leading-[54px] tracking-[-0.01em] not-italic [word-break:break-word]`}
                style={{ color: TEXT_DARK }}
              >
                Give us 15 minutes.
                <br />
                <span style={{ color: GREEN_DARK }}>
                  We&apos;ll show you why
                  <br />
                  NuraSense EVK matters.
                </span>
              </h2>

              {/* Description */}
              <p
                className={`${interRegular.className} mt-[16px] max-w-[540px] text-[15px] font-normal leading-[23px] [word-break:break-word]`}
                style={{ color: TEXT_GRAY }}
              >
                NuraSense EVK helps teams evaluate on-device AI faster by moving
                from model to real hardware quickly, using NuraSync and the
                Model Zoo.
              </p>

              {/* Steps */}
              <div className="mt-[24px] grid w-full max-w-[560px] grid-cols-3 gap-[20px]">
                {STEPS.map((step) => (
                  <div
                    key={step.no}
                    className="flex flex-col items-start border-t"
                    style={{ borderColor: BORDER_LIGHT }}
                  >
                    <span
                      className={`${interMedium.className} mt-[10px] text-[11px] font-medium tracking-[0.06em] not-italic`}
                      style={{ color: TEXT_GRAY }}
                    >
                      {step.no}
                    </span>
                    <span
                      className={`${gilroySemiBold.className} mt-[4px] text-[18px] font-semibold leading-[24px] not-italic`}
                      style={{ color: TEXT_DARK }}
                    >
                      {step.title}
                    </span>
                    <span
                      className={`${interRegular.className} mt-[4px] text-[13px] font-normal leading-[18px] [word-break:break-word]`}
                      style={{ color: TEXT_GRAY }}
                    >
                      {step.desc}
                    </span>
                  </div>
                ))}
              </div>

              {/* Green Highlight Line */}
              <p
                className={`${gilroySemiBold.className} mt-[22px] text-[16px] font-semibold leading-[22px] not-italic`}
                style={{ color: GREEN_DARK }}
              >
                No code. No laptop. Faster evaluation.
              </p>

              {/* Download NuraSense Product Brief CTA */}
              <a
                href="https://ambientwebasset.blob.core.windows.net/website-assets/NuraSense-Product-Brief.pdf"
                download="NuraSense-Product-Brief.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={`${gilroySemiBold.className} mt-[16px] inline-flex h-[42px] items-center justify-center rounded-[8px] px-[20px] text-[14px] font-semibold not-italic transition-transform duration-200 hover:scale-[1.01]`}
                style={{ background: "#53D824", color: "#0A0A0A" }}
              >
                Download NuraSense Product Brief
              </a>
            </div>

            {/* Right: Dark Media Card */}
            <div className="relative w-[620px] shrink-0 overflow-clip rounded-[16px] bg-[#0a0d0a]">
              <img
                src="/electronica/nurasync-evk-coin-cell.jpg"
                alt="NuraSync app deploying a model wirelessly to the NuraSense Evaluation Kit"
                className="pointer-events-none absolute inset-0 size-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>

          {/* ------------------------- Model Zoo & EVK Highlight Card ------------------------- */}
          <div
            className="relative mt-[32px] overflow-hidden rounded-[16px] border p-[36px]"
            style={{ background: CARD_BG, borderColor: BORDER_LIGHT }}
          >
            <div className="flex w-full flex-row items-stretch gap-[32px]">
              {/* Left Column: Ambient Model Zoo + 30+ */}
              <div className="relative flex w-[236px] shrink-0 flex-col items-start justify-between">
                <div className="flex flex-col items-start">
                  <div className="flex items-center gap-[10px]">
                    <span
                      aria-hidden="true"
                      className="h-[2px] w-[24px]"
                      style={{ background: GREEN_DARK }}
                    />
                    <span
                      className={`${interMedium.className} text-[11px] font-medium uppercase tracking-[0.08em] not-italic`}
                      style={{ color: GREEN_DARK }}
                    >
                      Ambient Model Zoo
                    </span>
                  </div>
                  <span
                    className={`${gilroySemiBold.className} mt-[14px] text-[68px] font-semibold leading-[68px] tracking-[-0.02em] not-italic`}
                    style={{ color: GREEN_DARK }}
                  >
                    30+
                  </span>
                  <span
                    className={`${gilroySemiBold.className} mt-[6px] text-[20px] font-semibold leading-[26px] not-italic`}
                    style={{ color: TEXT_DARK }}
                  >
                    Pre-built AI models
                  </span>
                </div>

                {/* Subtle Dotted Wave Accent */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 90"
                  className="pointer-events-none mt-[16px] w-[220px] opacity-35"
                  fill="none"
                >
                  {Array.from({ length: 18 }).map((_, col) =>
                    Array.from({ length: 6 }).map((__, row) => {
                      const x = 6 + col * 12;
                      const y =
                        45 +
                        Math.sin(col * 0.45 + row * 0.35) * 18 +
                        (row - 2.5) * 7;
                      return (
                        <circle
                          key={`${col}-${row}`}
                          cx={x}
                          cy={y}
                          r={1.3}
                          fill="#53D824"
                        />
                      );
                    }),
                  )}
                </svg>
              </div>

              {/* Right Column: Why teams start with NuraSense EVK */}
              <div className="flex min-w-0 flex-1 flex-col items-start">
                <h3
                  className={`${gilroySemiBold.className} m-0 text-[28px] font-semibold leading-[34px] not-italic`}
                  style={{ color: TEXT_DARK }}
                >
                  Why teams start with NuraSense EVK.
                </h3>
                <p
                  className={`${interRegular.className} mt-[8px] max-w-[740px] text-[14px] font-normal leading-[21px] [word-break:break-word]`}
                  style={{ color: TEXT_GRAY }}
                >
                  Accelerate proof-of-concept work and validate edge-AI ideas on
                  real hardware before deeper development, using 30+
                  ready-to-run models and a 15-minute, no-code workflow.
                </p>

                {/* 4 EVK Benefit Cards */}
                <div className="mt-[20px] grid w-full grid-cols-4 gap-[12px]">
                  {EVK_BENEFIT_CARDS.map((card) => (
                    <div
                      key={card.title}
                      className="flex flex-col items-start rounded-[10px] border p-[16px]"
                      style={{
                        background: SECTION_BG,
                        borderColor: BORDER_LIGHT,
                      }}
                    >
                      <BenefitIcon kind={card.icon} />
                      <span
                        className={`${gilroySemiBold.className} mt-[10px] text-[15px] font-semibold leading-[20px] not-italic`}
                        style={{ color: TEXT_DARK }}
                      >
                        {card.title}
                      </span>
                      <span
                        className={`${interRegular.className} mt-[4px] text-[12px] font-normal leading-[17px] [word-break:break-word]`}
                        style={{ color: TEXT_GRAY }}
                      >
                        {card.desc}
                      </span>
                    </div>
                  ))}
                </div>

                {/* 3 Modality Cards */}
                <div className="mt-[12px] grid w-full grid-cols-3 gap-[12px]">
                  {MODALITY_CARDS.map((card) => (
                    <div
                      key={card.title}
                      className="flex flex-row items-start gap-[12px] rounded-[10px] border p-[16px]"
                      style={{
                        background: SECTION_BG,
                        borderColor: BORDER_LIGHT,
                      }}
                    >
                      <div className="mt-[2px] shrink-0">
                        <ModalityIcon kind={card.icon} />
                      </div>
                      <div className="flex min-w-0 flex-col items-start">
                        <span
                          className={`${gilroySemiBold.className} text-[15px] font-semibold leading-[20px] not-italic`}
                          style={{ color: TEXT_DARK }}
                        >
                          {card.title}
                        </span>
                        <span
                          className={`${interRegular.className} mt-[4px] text-[12px] font-normal leading-[17px] [word-break:break-word]`}
                          style={{ color: TEXT_GRAY }}
                        >
                          {card.desc}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Row */}
                <div className="mt-[20px] flex w-full flex-row items-center justify-between gap-[24px]">
                  <p
                    className={`${gilroySemiBold.className} m-0 text-[15px] font-semibold leading-[21px] not-italic`}
                    style={{ color: TEXT_DARK }}
                  >
                    The Model Zoo is your starting point, not your limitation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </TabletScaleCanvas>

      {/* =========================================================================
          MOBILE VIEWPORT (< 600px) — same content & hierarchy, single column.
          ========================================================================= */}
      <div
        className="relative z-20 flex w-full flex-col items-start px-[20px] py-[48px] min-[600px]:hidden"
        style={{ background: SECTION_BG }}
      >
        {/* Eyebrow */}
        <ElectronicaEyebrow label={EYEBROW} variant="light" />

        {/* Title */}
        <h2
          className={`${gilroySemiBold.className} mt-[18px] m-0 text-[32px] font-semibold leading-[38px] tracking-[-0.01em] not-italic [word-break:break-word]`}
          style={{ color: TEXT_DARK }}
        >
          Give us 15 minutes.
          <br />
          <span style={{ color: GREEN_DARK }}>
            We&apos;ll show you why NuraSense EVK matters.
          </span>
        </h2>

        {/* Description */}
        <p
          className={`${interRegular.className} mt-[14px] w-full text-[16px] font-normal leading-[25px]`}
          style={{ color: TEXT_GRAY }}
        >
          NuraSense EVK helps teams evaluate on-device AI faster by moving from
          model to real hardware quickly, using NuraSync and the Model Zoo.
        </p>

        {/* Steps */}
        <div className="mt-[24px] flex w-full flex-col">
          {STEPS.map((step, i) => (
            <div
              key={step.no}
              className={`flex flex-col items-start py-[14px] ${i > 0 ? "border-t" : ""}`}
              style={{ borderColor: BORDER_LIGHT }}
            >
              <span
                className={`${interMedium.className} text-[11px] font-medium tracking-[0.06em] not-italic`}
                style={{ color: TEXT_GRAY }}
              >
                {step.no}
              </span>
              <span
                className={`${gilroySemiBold.className} mt-[2px] text-[18px] font-semibold leading-[24px] not-italic`}
                style={{ color: TEXT_DARK }}
              >
                {step.title}
              </span>
              <span
                className={`${interRegular.className} mt-[4px] text-[13px] font-normal leading-[19px]`}
                style={{ color: TEXT_GRAY }}
              >
                {step.desc}
              </span>
            </div>
          ))}
        </div>

        {/* Green Highlight */}
        <p
          className={`${gilroySemiBold.className} mt-[20px] text-[15px] font-semibold leading-[21px] not-italic`}
          style={{ color: GREEN_DARK }}
        >
          No code. No laptop. Faster evaluation.
        </p>

        {/* Download NuraSense Product Brief CTA */}
        <a
          href="https://ambientwebasset.blob.core.windows.net/website-assets/NuraSense-Product-Brief.pdf"
          download="NuraSense-Product-Brief.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={`${gilroySemiBold.className} mt-[14px] inline-flex h-[42px] items-center justify-center rounded-[8px] px-[20px] text-[14px] font-semibold not-italic transition-transform duration-200 hover:scale-[1.01]`}
          style={{ background: "#53D824", color: "#0A0A0A" }}
        >
          Download NuraSense Product Brief
        </a>

        {/* Dark Media Card */}
        <div className="relative mt-[24px] aspect-[4/3] w-full overflow-clip rounded-[16px] bg-[#0a0d0a]">
          <img
            src="/electronica/nurasync-evk-coin-cell.jpg"
            alt="NuraSync app deploying a model wirelessly to the NuraSense Evaluation Kit"
            className="pointer-events-none absolute inset-0 size-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </div>

        {/* Model Zoo Highlight Card */}
        <div
          className="mt-[32px] w-full rounded-[16px] border p-[20px]"
          style={{ background: CARD_BG, borderColor: BORDER_LIGHT }}
        >
          <div className="flex items-center gap-[12px]">
            <span aria-hidden="true" className="h-[2px] w-[28px]" style={{ background: GREEN_DARK }} />
            <span
              className={`${interMedium.className} text-[11px] font-medium uppercase tracking-[0.08em] not-italic`}
              style={{ color: GREEN_DARK }}
            >
              Ambient Model Zoo
            </span>
          </div>
          <span
            className={`${gilroySemiBold.className} mt-[12px] text-[56px] font-semibold leading-[56px] tracking-[-0.02em] not-italic`}
            style={{ color: GREEN_DARK }}
          >
            30+
          </span>
          <span
            className={`${gilroySemiBold.className} mt-[6px] text-[18px] font-semibold leading-[24px] not-italic`}
            style={{ color: TEXT_DARK }}
          >
            Pre-built AI models
          </span>

          <h3
            className={`${gilroySemiBold.className} mt-[20px] m-0 text-[20px] font-semibold leading-[26px] not-italic`}
            style={{ color: TEXT_DARK }}
          >
            Why teams start with NuraSense EVK.
          </h3>
          <p
            className={`${interRegular.className} mt-[8px] text-[14px] font-normal leading-[21px]`}
            style={{ color: TEXT_GRAY }}
          >
            Accelerate proof-of-concept work and validate edge-AI ideas on real
            hardware before deeper development, using 30+ ready-to-run models
            and a 15-minute, no-code workflow.
          </p>

          <div className="mt-[16px] grid w-full grid-cols-2 gap-[10px]">
            {EVK_BENEFIT_CARDS.map((card) => (
              <div
                key={card.title}
                className="flex flex-col items-start rounded-[10px] border p-[14px]"
                style={{ background: SECTION_BG, borderColor: BORDER_LIGHT }}
              >
                <BenefitIcon kind={card.icon} />
                <span
                  className={`${gilroySemiBold.className} mt-[8px] text-[14px] font-semibold leading-[19px] not-italic`}
                  style={{ color: TEXT_DARK }}
                >
                  {card.title}
                </span>
                <span
                  className={`${interRegular.className} mt-[4px] text-[12px] font-normal leading-[17px]`}
                  style={{ color: TEXT_GRAY }}
                >
                  {card.desc}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-[12px] flex w-full flex-col gap-[10px]">
            {MODALITY_CARDS.map((card) => (
              <div
                key={card.title}
                className="flex flex-row items-start gap-[12px] rounded-[10px] border p-[14px]"
                style={{ background: SECTION_BG, borderColor: BORDER_LIGHT }}
              >
                <div className="mt-[2px] shrink-0">
                  <ModalityIcon kind={card.icon} />
                </div>
                <div className="flex min-w-0 flex-col items-start">
                  <span
                    className={`${gilroySemiBold.className} text-[15px] font-semibold leading-[20px] not-italic`}
                    style={{ color: TEXT_DARK }}
                  >
                    {card.title}
                  </span>
                  <span
                    className={`${interRegular.className} mt-[2px] text-[13px] font-normal leading-[18px]`}
                    style={{ color: TEXT_GRAY }}
                  >
                    {card.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <p
            className={`${gilroySemiBold.className} mt-[20px] text-[15px] font-semibold leading-[21px] not-italic`}
            style={{ color: TEXT_DARK }}
          >
            The Model Zoo is your starting point, not your limitation.
          </p>
        </div>
      </div>
    </section>
  );
}
