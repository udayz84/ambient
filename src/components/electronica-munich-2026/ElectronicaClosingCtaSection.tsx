import {
  gilroySemiBold,
  interMedium,
  interRegular,
} from "@/components/hero/fonts";
import { TabletScaleCanvas } from "@/components/shared/TabletScaleCanvas";
import { ElectronicaDemoFormSelfContained } from "./ElectronicaDemoForm";

/** NOTE: Eyebrow is best-guess read; checklist items transcribed from source screenshot. */
const EYEBROW = "YOUR NEXT INNOVATION STARTS HERE";

const CHECKLIST = [
  "Private, complimentary 30-minute CES session",
  "Real hardware and no-code AI deployment",
  "A chance to win an EVK, subject to eligibility",
];

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="mt-[2px] size-[16px] shrink-0 text-[#53d824]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export function ElectronicaClosingCtaSection() {
  return (
    <section
      aria-label="You've seen what's possible — book your Wonder Room demo"
      className="relative flex w-full justify-center overflow-hidden bg-black text-white"
    >
      {/* Background Subtle Radial Glow (matches hero) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 30% 50%, rgba(83, 216, 36, 0.07) 0%, rgba(0, 0, 0, 0) 60%)",
        }}
      />

      {/* =========================================================================
          DESKTOP & TABLET VIEWPORT (>= 600px) — 1440px canvas (source of truth).
          ========================================================================= */}
      <TabletScaleCanvas className="relative hidden h-[860px] w-[1440px] shrink-0 min-[600px]:block">
        {/* Left: Copy + Checklist */}
        <div className="absolute left-[100px] top-[80px] z-20 flex w-[660px] flex-col items-start">
          {/* Eyebrow */}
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
            className={`${gilroySemiBold.className} mt-[22px] m-0 text-[48px] font-semibold leading-[54px] tracking-[-0.01em] text-white not-italic [word-break:break-word]`}
          >
            You&apos;ve seen what&apos;s
            <br />
            possible.
            <br />
            <span className="text-[#53d824]">
              Now let&apos;s see what
              <br />
              you can build.
            </span>
          </h2>

          {/* Description */}
          <p
            className={`${interRegular.className} mt-[24px] max-w-[560px] text-[16px] font-normal leading-[25px] text-[#f0f0f0] opacity-85 [word-break:break-word]`}
          >
            Step inside the Edge AI Wonder Room. Explore your ideas with our
            engineers and stand a chance to take home a NuraSense Evaluation
            Kit.
          </p>

          {/* Virtual Demo Line */}
          <p
            className={`${interRegular.className} mt-[20px] text-[16px] font-normal leading-[24px] text-white not-italic`}
          >
            Not attending CES? Request a virtual demonstration instead.
          </p>

          {/* Checklist */}
          <div className="mt-[20px] w-full max-w-[560px]">
            {CHECKLIST.map((item, i) => (
              <div
                key={item}
                className={`flex items-start gap-[12px] py-[14px] ${i > 0 ? "border-t border-white/10" : ""}`}
              >
                <CheckIcon />
                <span
                  className={`${interRegular.className} text-[15px] font-normal leading-[22px] text-white not-italic`}
                >
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Demo Booking Form Card (same form as the hero) */}
        <div className="absolute left-[820px] top-[80px] z-20 w-[520px]">
          <ElectronicaDemoFormSelfContained />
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
          className={`${gilroySemiBold.className} mt-[18px] m-0 text-[34px] font-semibold leading-[40px] tracking-[-0.01em] text-white not-italic [word-break:break-word]`}
        >
          You&apos;ve seen what&apos;s possible.
          <br />
          <span className="text-[#53d824]">
            Now let&apos;s see what you can build.
          </span>
        </h2>

        {/* Description */}
        <p
          className={`${interRegular.className} mt-[16px] w-full text-[16px] font-normal leading-[25px] text-[#f0f0f0] opacity-85`}
        >
          Step inside the Edge AI Wonder Room. Explore your ideas with our
          engineers and stand a chance to take home a NuraSense Evaluation
          Kit.
        </p>

        {/* Virtual Demo Line */}
        <p
          className={`${interRegular.className} mt-[14px] w-full text-[16px] font-normal leading-[24px] text-white not-italic`}
        >
          Not attending CES? Request a virtual demonstration instead.
        </p>

        {/* Checklist */}
        <div className="mt-[16px] w-full">
          {CHECKLIST.map((item, i) => (
            <div
              key={item}
              className={`flex items-start gap-[12px] py-[12px] ${i > 0 ? "border-t border-white/10" : ""}`}
            >
              <CheckIcon />
              <span
                className={`${interRegular.className} text-[15px] font-normal leading-[22px] text-white not-italic`}
              >
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* Form Card */}
        <div className="mt-[24px] w-full">
          <ElectronicaDemoFormSelfContained />
        </div>
      </div>
    </section>
  );
}
