/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {
  gilroySemiBold,
  interMedium,
  interRegular,
} from "@/components/hero/fonts";
import { TabletScaleCanvas } from "@/components/shared/TabletScaleCanvas";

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
    desc: "Pick a pre-built AI model.",
  },
  {
    no: "02",
    title: "Deploy.",
    desc: "Send it to your smartphone.",
  },
  {
    no: "03",
    title: "Experience.",
    desc: "Watch AI run on real silicon.",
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
        <div className="w-[1240px] pb-[81px] pt-[80px]">
          {/* ------------------------------ Top Row ------------------------------ */}
          <div className="flex w-full flex-row items-stretch gap-[16px]">
            {/* Left: Copy + Steps */}
            <div className="flex min-w-0 flex-1 flex-col items-start">
              {/* Eyebrow (sample text) */}
              <div className="flex items-center gap-[14px]">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-[36px]"
                  style={{ background: GREEN_DARK }}
                />
                <span
                  className={`${interMedium.className} text-[12px] font-medium uppercase tracking-[0.08em] not-italic`}
                  style={{ color: GREEN_DARK }}
                >
                  {EYEBROW}
                </span>
              </div>

              {/* Title */}
              <h2
                className={`${gilroySemiBold.className} mt-[20px] m-0 text-[52px] font-semibold leading-[58px] tracking-[-0.01em] not-italic [word-break:break-word]`}
                style={{ color: TEXT_DARK }}
              >
                Give us 15 minutes.
                <br />
                <span style={{ color: GREEN_DARK }}>
                  We&apos;ll show you how to
                  <br />
                  get started.
                </span>
              </h2>

              {/* Description */}
              <p
                className={`${interRegular.className} mt-[20px] max-w-[560px] text-[16px] font-normal leading-[25px] [word-break:break-word]`}
                style={{ color: TEXT_GRAY }}
              >
                Discover a simpler way to evaluate on-device AI. Choose a
                supported model in NuraSync and deploy it directly to the
                NuraSense Evaluation Kit.
              </p>

              {/* Steps */}
              <div className="mt-[32px] grid w-full max-w-[600px] grid-cols-3 gap-[24px]">
                {STEPS.map((step) => (
                  <div
                    key={step.no}
                    className="flex flex-col items-start border-t"
                    style={{ borderColor: BORDER_LIGHT }}
                  >
                    <span
                      className={`${interMedium.className} mt-[12px] text-[11px] font-medium tracking-[0.06em] not-italic`}
                      style={{ color: TEXT_GRAY }}
                    >
                      {step.no}
                    </span>
                    <span
                      className={`${gilroySemiBold.className} mt-[4px] text-[20px] font-semibold leading-[26px] not-italic`}
                      style={{ color: TEXT_DARK }}
                    >
                      {step.title}
                    </span>
                    <span
                      className={`${interRegular.className} mt-[6px] text-[13px] font-normal leading-[19px] [word-break:break-word]`}
                      style={{ color: TEXT_GRAY }}
                    >
                      {step.desc}
                    </span>
                  </div>
                ))}
              </div>

              {/* Green Highlight Line */}
              <p
                className={`${gilroySemiBold.className} mt-[28px] text-[16px] font-semibold leading-[22px] not-italic`}
                style={{ color: GREEN_DARK }}
              >
                No code. No laptop. Just your expertise.
              </p>

              {/* Fine Print (sample text) */}
              <p
                className={`${interRegular.className} mt-[8px] max-w-[560px] text-[13px] font-normal leading-[19px] [word-break:break-word]`}
                style={{ color: TEXT_GRAY }}
              >
                For supported on-device evaluation, try the no-code workflow
                inside the NuraSync app.
              </p>

              {/* Link */}
              <Link
                href="/model-zoo"
                className={`${interMedium.className} mt-[20px] flex items-center gap-[6px] text-[14px] font-medium not-italic hover:underline`}
                style={{ color: GREEN_DARK }}
              >
                Experience No-Code Edge AI
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Right: Dark Media Card */}
            <div className="relative w-[564px] shrink-0 overflow-clip rounded-[16px] bg-[#0a0d0a]">
              <img
                src="/electronica/nurasync-evk-coin-cell.jpg"
                alt="NuraSync app running Application Forge, deploying a model to the NuraSense Evaluation Kit"
                className="pointer-events-none absolute inset-0 size-full object-cover opacity-80"
                loading="lazy"
                decoding="async"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.1) 30%, rgba(0,0,0,0.85) 100%)",
                }}
              />
              <div className="absolute bottom-0 left-0 flex w-full flex-col items-start p-[28px]">
                <span
                  className={`${interMedium.className} text-[11px] font-medium uppercase tracking-[0.08em] text-[#53d824] not-italic`}
                >
                  NuraSync + NuraSense (sample label)
                </span>
                <span
                  className={`${gilroySemiBold.className} mt-[8px] text-[26px] font-semibold leading-[32px] text-white not-italic`}
                >
                  Your phone. Your model.
                  <br />
                  Real silicon.
                </span>
                <span
                  className={`${interRegular.className} mt-[8px] text-[12px] font-normal leading-[17px] text-white/60 not-italic`}
                >
                  Compatible models deploy wirelessly to the Evaluation Kit
                  (sample caption).
                </span>
              </div>
            </div>
          </div>

          {/* ------------------------- Model Zoo Highlight Card ------------------------- */}
          <div
            className="mt-[48px] rounded-[16px] border p-[40px]"
            style={{ background: CARD_BG, borderColor: BORDER_LIGHT }}
          >
            <div className="flex w-full flex-row items-start gap-[40px]">
              {/* Left: 30+ */}
              <div className="flex w-[300px] shrink-0 flex-col items-start">
                <div className="flex items-center gap-[12px]">
                  <span
                    aria-hidden="true"
                    className="h-[2px] w-[28px]"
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
                  className={`${gilroySemiBold.className} mt-[16px] text-[72px] font-semibold leading-[72px] tracking-[-0.02em] not-italic`}
                  style={{ color: GREEN_DARK }}
                >
                  30+
                </span>
                <span
                  className={`${gilroySemiBold.className} mt-[8px] text-[20px] font-semibold leading-[26px] not-italic`}
                  style={{ color: TEXT_DARK }}
                >
                  Pre-built AI models.
                </span>
              </div>

              {/* Right: Copy + Cards */}
              <div className="flex min-w-0 flex-1 flex-col items-start">
                <h3
                  className={`${gilroySemiBold.className} m-0 text-[24px] font-semibold leading-[30px] not-italic`}
                  style={{ color: TEXT_DARK }}
                >
                  Don&apos;t start from scratch.
                  <br />
                  Start with possibilities.
                </h3>
                <p
                  className={`${interRegular.className} mt-[10px] text-[15px] font-normal leading-[22px] [word-break:break-word]`}
                  style={{ color: TEXT_GRAY }}
                >
                  Explore a growing library of ready-to-run models across
                  audio, motion and vision. Choose what fits your application,
                  or take your own supported model further with ModelForge.
                </p>
              </div>
            </div>

            {/* Modality Cards */}
            <div className="mt-[24px] grid w-full grid-cols-3 gap-[16px]">
              {MODALITY_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="flex flex-col items-start rounded-[10px] border p-[20px]"
                  style={{
                    background: SECTION_BG,
                    borderColor: BORDER_LIGHT,
                  }}
                >
                  <ModalityIcon kind={card.icon} />
                  <span
                    className={`${gilroySemiBold.className} mt-[14px] text-[18px] font-semibold leading-[24px] not-italic`}
                    style={{ color: TEXT_DARK }}
                  >
                    {card.title}
                  </span>
                  <span
                    className={`${interRegular.className} mt-[6px] text-[13px] font-normal leading-[19px] [word-break:break-word]`}
                    style={{ color: TEXT_GRAY }}
                  >
                    {card.desc}
                  </span>
                </div>
              ))}
            </div>

            {/* Bottom Row */}
            <div className="mt-[28px] flex w-full flex-row items-center justify-between gap-[24px]">
              <p
                className={`${gilroySemiBold.className} m-0 text-[16px] font-semibold leading-[22px] not-italic`}
                style={{ color: TEXT_DARK }}
              >
                The Model Zoo is your starting point, not your limitation.
              </p>
              <Link
                href="/model-zoo"
                className={`${gilroySemiBold.className} flex h-[44px] shrink-0 items-center gap-[6px] rounded-[10px] px-[20px] text-[14px] font-semibold not-italic transition-transform duration-200 hover:scale-[1.01]`}
                style={{ background: "#53D824", color: "#0A0A0A" }}
              >
                Try it for yourself
                <span aria-hidden="true">→</span>
              </Link>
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
        <div className="flex items-center gap-[12px]">
          <span aria-hidden="true" className="h-[2px] w-[28px]" style={{ background: GREEN_DARK }} />
          <span
            className={`${interMedium.className} text-[11px] font-medium uppercase tracking-[0.08em] not-italic`}
            style={{ color: GREEN_DARK }}
          >
            {EYEBROW}
          </span>
        </div>

        {/* Title */}
        <h2
          className={`${gilroySemiBold.className} mt-[18px] m-0 text-[32px] font-semibold leading-[38px] tracking-[-0.01em] not-italic [word-break:break-word]`}
          style={{ color: TEXT_DARK }}
        >
          Give us 15 minutes.
          <br />
          <span style={{ color: GREEN_DARK }}>
            We&apos;ll show you how to get started.
          </span>
        </h2>

        {/* Description */}
        <p
          className={`${interRegular.className} mt-[14px] w-full text-[16px] font-normal leading-[25px]`}
          style={{ color: TEXT_GRAY }}
        >
          Discover a simpler way to evaluate on-device AI. Choose a supported
          model in NuraSync and deploy it directly to the NuraSense Evaluation
          Kit.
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
          No code. No laptop. Just your expertise.
        </p>
        <p
          className={`${interRegular.className} mt-[6px] w-full text-[13px] font-normal leading-[19px]`}
          style={{ color: TEXT_GRAY }}
        >
          For supported on-device evaluation, try the no-code workflow inside
          the NuraSync app.
        </p>

        {/* Link */}
        <Link
          href="/model-zoo"
          className={`${interMedium.className} mt-[16px] flex items-center gap-[6px] text-[14px] font-medium not-italic hover:underline`}
          style={{ color: GREEN_DARK }}
        >
          Experience No-Code Edge AI
          <span aria-hidden="true">→</span>
        </Link>

        {/* Dark Media Card */}
        <div className="relative mt-[24px] aspect-[4/3] w-full overflow-clip rounded-[16px] bg-[#0a0d0a]">
          <img
            src="/electronica/nurasync-evk-coin-cell.jpg"
            alt="NuraSync app running Application Forge, deploying a model to the NuraSense Evaluation Kit"
            className="pointer-events-none absolute inset-0 size-full object-cover opacity-80"
            loading="lazy"
            decoding="async"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.1) 30%, rgba(0,0,0,0.85) 100%)",
            }}
          />
          <div className="absolute bottom-0 left-0 flex w-full flex-col items-start p-[20px]">
            <span
              className={`${interMedium.className} text-[10px] font-medium uppercase tracking-[0.08em] text-[#53d824] not-italic`}
            >
              NuraSync + NuraSense (sample label)
            </span>
            <span
              className={`${gilroySemiBold.className} mt-[6px] text-[22px] font-semibold leading-[28px] text-white not-italic`}
            >
              Your phone. Your model. Real silicon.
            </span>
            <span
              className={`${interRegular.className} mt-[6px] text-[12px] font-normal leading-[17px] text-white/60 not-italic`}
            >
              Compatible models deploy wirelessly to the Evaluation Kit
              (sample caption).
            </span>
          </div>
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
            Pre-built AI models.
          </span>

          <h3
            className={`${gilroySemiBold.className} mt-[20px] m-0 text-[20px] font-semibold leading-[26px] not-italic`}
            style={{ color: TEXT_DARK }}
          >
            Don&apos;t start from scratch. Start with possibilities.
          </h3>
          <p
            className={`${interRegular.className} mt-[8px] text-[14px] font-normal leading-[21px]`}
            style={{ color: TEXT_GRAY }}
          >
            Explore a growing library of ready-to-run models across audio,
            motion and vision. Choose what fits your application, or take your
            own supported model further with ModelForge.
          </p>

          <div className="mt-[16px] flex w-[calc(100%+40px)] snap-x snap-mandatory overflow-x-auto gap-[12px] mx-[-20px] px-[20px] pb-[8px]">
            {MODALITY_CARDS.map((card) => (
              <div
                key={card.title}
                className="flex w-[232px] shrink-0 snap-center flex-col items-start rounded-[10px] border p-[16px]"
                style={{ background: SECTION_BG, borderColor: BORDER_LIGHT }}
              >
                <ModalityIcon kind={card.icon} />
                <span
                  className={`${gilroySemiBold.className} mt-[12px] text-[16px] font-semibold leading-[22px] not-italic`}
                  style={{ color: TEXT_DARK }}
                >
                  {card.title}
                </span>
                <span
                  className={`${interRegular.className} mt-[4px] text-[13px] font-normal leading-[19px]`}
                  style={{ color: TEXT_GRAY }}
                >
                  {card.desc}
                </span>
              </div>
            ))}
          </div>

          <p
            className={`${gilroySemiBold.className} mt-[20px] text-[15px] font-semibold leading-[21px] not-italic`}
            style={{ color: TEXT_DARK }}
          >
            The Model Zoo is your starting point, not your limitation.
          </p>
          <Link
            href="/model-zoo"
            className={`${gilroySemiBold.className} mt-[14px] flex h-[44px] w-full items-center justify-center gap-[6px] rounded-[10px] px-[20px] text-[14px] font-semibold not-italic transition-transform duration-200 hover:scale-[1.01]`}
            style={{ background: "#53D824", color: "#0A0A0A" }}
          >
            Try it for yourself
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
