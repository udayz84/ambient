import {
  gilroySemiBold,
  interMedium,
  interRegular,
} from "@/components/hero/fonts";
import { TabletScaleCanvas } from "@/components/shared/TabletScaleCanvas";

/** NOTE: Eyebrow + pillar card descriptions + spec values marked sample are SAMPLE text (source screenshot illegible). */
const EYEBROW = "A NEW FOUNDATION FOR AI";

const PILLARS = [
  {
    name: "CubicCore™",
    desc: "Energy-efficient AI computation (sample description)",
  },
  {
    name: "SenseMesh™",
    desc: "Sensor fusion and event-driven acquisition (sample description)",
  },
  {
    name: "ModelForge™",
    desc: "Model-to-silicon development workflow",
  },
];

const SPEC_ROWS: { label: string; value: string }[] = [
  { label: "Host processor", value: "Arm Cortex — M4F" },
  { label: "Power architecture", value: "Event power domains (sample)" },
  { label: "Networks supported", value: "CNN, RNN, LSTM, GRU" },
  { label: "Analog interface", value: "DMA + low-power ADC" },
  { label: "Interfaces", value: "SPI, I2C, I2S, UART, GPIO" },
  { label: "Package", value: "128 RAM, 6 × 6 mm (sample)" },
];

export function ElectronicaArchitectureSection() {
  return (
    <section
      aria-label="A-Core architecture — we rethought AI processing"
      className="relative flex w-full justify-center overflow-hidden bg-black text-white"
    >
      {/* =========================================================================
          DESKTOP & TABLET VIEWPORT (>= 600px) — 1440px canvas (source of truth).
          ========================================================================= */}
      <TabletScaleCanvas className="relative hidden w-[1440px] shrink-0 flex-col items-center min-[600px]:flex mx-auto">
        <div className="w-[1240px] pb-[81px] pt-[80px]">
          <div className="flex w-full flex-row items-stretch gap-[16px]">
            {/* ------------------------------ Left: Copy ------------------------------ */}
            <div className="flex min-w-0 flex-1 flex-col items-start">
              {/* Eyebrow: Dash + Label (sample text) */}
              <div className="flex items-center gap-[14px]">
                <span
                  aria-hidden="true"
                  className="h-[2px] w-[36px] bg-[#53d824]"
                />
                <span
                  className={`${interMedium.className} text-[12px] font-medium uppercase tracking-[0.08em] text-[#53d824] not-italic`}
                >
                  {EYEBROW}
                </span>
              </div>

              {/* Title */}
              <h2
                className={`${gilroySemiBold.className} mt-[20px] m-0 text-[40px] font-semibold leading-[46px] tracking-[-0.01em] text-white not-italic [word-break:break-word]`}
              >
                We didn&apos;t just optimize AI processing.
                <br />
                We rethought its architecture.
              </h2>

              {/* Description */}
              <p
                className={`${interRegular.className} mt-[16px] max-w-[560px] text-[16px] font-normal leading-[25px] text-[#f0f0f0] opacity-85 [word-break:break-word]`}
              >
                Ambient&apos;s proprietary A-Core™ architecture combines
                in-memory analog computation with digital control to reduce
                energy overhead from moving data between compute and memory.
              </p>

              {/* Pillar Cards */}
              <div className="mt-[24px] grid w-full grid-cols-3 gap-[12px]">
                {PILLARS.map((pillar) => (
                  <div
                    key={pillar.name}
                    className="flex flex-col items-start rounded-[8px] border-[0.5px] border-solid border-[rgba(83,216,36,0.3)] bg-[rgba(83,216,36,0.08)] p-[16px]"
                  >
                    <span
                      className={`${gilroySemiBold.className} text-[18px] font-semibold leading-[24px] text-[#53d824] not-italic`}
                    >
                      {pillar.name}
                    </span>
                    <span
                      className={`${interRegular.className} mt-[6px] text-[14px] font-normal leading-[20px] text-[rgba(240,240,240,0.6)] not-italic [word-break:break-word]`}
                    >
                      {pillar.desc}
                    </span>
                  </div>
                ))}
              </div>

              {/* Closing Line */}
              <p
                className={`${gilroySemiBold.className} mt-[36px] text-[18px] font-semibold leading-[24px] text-white not-italic`}
              >
                Build the product you imagined. Not the one your power budget
                forced you to.
              </p>
            </div>

            {/* ------------------------- Right: Spec Table Card ------------------------- */}
            <div className="w-[560px] shrink-0 rounded-[12px] border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(255,255,255,0.03)] p-[28px]">
              <span
                className={`${interMedium.className} text-[12px] font-medium uppercase tracking-[0.08em] text-[#53d824] not-italic`}
              >
                GPX10 Pro · Technical Specifications
              </span>

              <div className="mt-[16px] flex flex-col">
                {SPEC_ROWS.map((row, i) => (
                  <div
                    key={row.label}
                    className={`flex items-center justify-between gap-[24px] py-[16px] ${i > 0 ? "border-t border-[rgba(240,240,240,0.15)]" : ""}`}
                  >
                    <span
                      className={`${interRegular.className} text-[16px] font-normal leading-[22px] text-white/50 not-italic`}
                    >
                      {row.label}
                    </span>
                    <span
                      className={`${interMedium.className} text-right text-[16px] font-medium leading-[22px] text-white not-italic`}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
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
          className={`${gilroySemiBold.className} mt-[18px] m-0 text-[28px] font-semibold leading-[34px] tracking-[-0.01em] text-white not-italic [word-break:break-word]`}
        >
          We didn&apos;t just optimize AI processing. We rethought its
          architecture.
        </h2>

        {/* Description */}
        <p
          className={`${interRegular.className} mt-[14px] w-full text-[16px] font-normal leading-[25px] text-[#f0f0f0] opacity-85`}
        >
          Ambient&apos;s proprietary A-Core™ architecture combines in-memory
          analog computation with digital control to reduce energy overhead
          from moving data between compute and memory.
        </p>

        {/* Pillar Cards — horizontally scrollable on mobile */}
        <div className="mt-[20px] flex w-[calc(100%+40px)] snap-x snap-mandatory overflow-x-auto gap-[12px] mx-[-20px] px-[20px] pb-[8px]">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.name}
              className="flex w-[260px] shrink-0 snap-center flex-col items-start rounded-[8px] border-[0.5px] border-solid border-[rgba(83,216,36,0.3)] bg-[rgba(83,216,36,0.08)] p-[16px]"
            >
              <span
                className={`${gilroySemiBold.className} text-[16px] font-semibold leading-[22px] text-[#53d824] not-italic`}
              >
                {pillar.name}
              </span>
              <span
                className={`${interRegular.className} mt-[6px] text-[14px] font-normal leading-[20px] text-[rgba(240,240,240,0.6)] not-italic`}
              >
                {pillar.desc}
              </span>
            </div>
          ))}
        </div>

        {/* Spec Table Card */}
        <div className="mt-[24px] w-full rounded-[12px] border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(255,255,255,0.03)] p-[20px]">
          <span
            className={`${interMedium.className} text-[11px] font-medium uppercase tracking-[0.08em] text-[#53d824] not-italic`}
          >
            GPX10 Pro · Technical Specifications
          </span>
          <div className="mt-[12px] flex flex-col">
            {SPEC_ROWS.map((row, i) => (
              <div
                key={row.label}
                className={`flex flex-col items-start gap-[2px] py-[12px] ${i > 0 ? "border-t border-[rgba(240,240,240,0.15)]" : ""}`}
              >
                <span
                  className={`${interRegular.className} text-[13px] font-normal leading-[18px] text-white/50 not-italic`}
                >
                  {row.label}
                </span>
                <span
                  className={`${interMedium.className} text-[15px] font-medium leading-[21px] text-white not-italic`}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Line */}
        <p
          className={`${gilroySemiBold.className} mt-[24px] text-[17px] font-semibold leading-[23px] text-white not-italic`}
        >
          Build the product you imagined. Not the one your power budget forced
          you to.
        </p>
      </div>
    </section>
  );
}
