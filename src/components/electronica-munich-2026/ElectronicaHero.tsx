"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import {
  gilroySemiBold,
  interRegular,
  interMedium,
} from "@/components/hero/fonts";
import { HERO_TITLE_GRADIENT } from "@/components/products-page/products-data";
import { TabletScaleCanvas } from "@/components/shared/TabletScaleCanvas";
import { ElectronicaDemoForm } from "./ElectronicaDemoForm";
import { ElectronicaEyebrow } from "./ElectronicaEyebrow";

const GIVEAWAY_IMAGE = "/electronica/nurasense-eval-kit-hardware.jpg";
const SUITE_IMAGE = "/electronica/venetian-private-suite.jpg";

export type DemoFormMode = "onsite" | "virtual";

export function ElectronicaHero() {
  const [mode, setMode] = useState<DemoFormMode>("onsite");
  const formAnchorRef = useRef<HTMLDivElement>(null);

  const handleBookVirtual = () => {
    setMode("virtual");
    formAnchorRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section
      id="book-demo"
      aria-label="Edge AI Wonder Room — Book a Demo"
      className="relative flex w-full justify-center overflow-hidden bg-black text-white"
    >
      {/* Background Subtle Radial Glow (Ambient Design System) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(circle at 70% 40%, rgba(83, 216, 36, 0.07) 0%, rgba(0, 0, 0, 0) 60%)",
        }}
      />

      {/* =========================================================================
          DESKTOP & TABLET VIEWPORT (>= 600px)
          Canvas Width: 1440px (source of truth).
          TabletScaleCanvas auto-scales proportionately down to 600px / 768px tablet
          with exact ±0px deviation from desktop specifications.
          ========================================================================= */}
      <TabletScaleCanvas className="relative hidden h-[880px] w-[1440px] shrink-0 min-[600px]:block">
        {/* --------------------------------------------------+ */}
        {/* Left Column: Eyebrow, Title, Copy, Suite, Giveaway */}
        {/* --------------------------------------------------+ */}
        <div className="absolute left-[100px] top-[64px] z-20 flex w-[660px] flex-col items-start">
          {/* Eyebrow */}
          <ElectronicaEyebrow label="Ambient Scientific Presents · CES 2027" />

          {/* Title — Global Pearl Gradient + Ambient Green Accent */}
          <h1
            className={`${gilroySemiBold.className} mt-[18px] m-0 bg-clip-text text-[48px] font-semibold leading-[54px] tracking-[-0.01em] text-transparent not-italic [word-break:break-word]`}
            style={{
              backgroundImage: HERO_TITLE_GRADIENT,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            Edge AI{" "}
            <span
              className="text-[#53d824]"
              style={{
                WebkitTextFillColor: "#53d824",
              }}
            >
              Wonder Room.
            </span>
          </h1>

          {/* Description */}
          <p
            className={`${interRegular.className} mt-[14px] max-w-[640px] text-[16px] font-normal leading-[24px] text-[#f0f0f0] opacity-85 [word-break:break-word]`}
          >
            Step beyond the exhibition floor into Ambient&apos;s private suite
            at The Venetian Las Vegas. Experience always-on AI on real silicon,
            deploy intelligence from your smartphone, and discover what you
            could build next.
          </p>

          {/* Suite Visual + Overlapping Giveaway Card */}
          <div className="relative mt-[20px] w-full">
            <div className="relative h-[310px] w-full overflow-hidden rounded-[12px] border border-white/15">
              <img
                src={SUITE_IMAGE}
                alt="The Venetian Las Vegas Private Suite"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Giveaway Card overlapping bottom of suite visual */}
            <div className="relative z-10 -mt-[64px] ml-[44px] flex w-[460px] items-center gap-[16px] rounded-[10px] border border-[rgba(83,216,36,0.45)] bg-[#0b130a]/95 p-[12px] shadow-[0_12px_32px_rgba(0,0,0,0.75)] backdrop-blur-md">
              <img
                src={GIVEAWAY_IMAGE}
                alt="NuraSense Evaluation Kit with GPX10 Pro Silicon"
                className="h-[96px] w-[176px] shrink-0 rounded-[6px] object-cover"
              />
              <div className="flex min-w-0 flex-col items-start">
                <span
                  className={`${interMedium.className} text-[11px] font-medium uppercase tracking-[0.08em] text-[#53d824] not-italic`}
                >
                  The Giveaway
                </span>
                <span
                  className={`${gilroySemiBold.className} mt-[4px] text-[20px] font-semibold leading-[26px] text-white not-italic`}
                >
                  NuraSense
                  <br />
                  Evaluation Kit
                </span>
                <span
                  className={`${interRegular.className} mt-[4px] text-[13px] font-normal leading-[18px] text-white/60 not-italic`}
                >
                  Book a demo for a chance to win.
                </span>
              </div>
            </div>
          </div>

          {/* Not Attending Block — switches the form into virtual-demo mode */}
          <div
            role="button"
            tabIndex={0}
            onClick={handleBookVirtual}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handleBookVirtual();
            }}
            className="mt-[20px] cursor-pointer select-none focus:outline-none"
          >
            <h3
              className={`${gilroySemiBold.className} text-[22px] font-semibold leading-[28px] text-[#53d824] not-italic`}
            >
              Not attending CES 2027?
            </h3>
            <p
              className={`${interRegular.className} mt-[4px] text-[14px] font-normal leading-[20px] text-white/70 not-italic`}
            >
              Book a virtual demo at a time that works for you.
            </p>
          </div>
        </div>

        {/* --------------------------------------------------+ */}
        {/* Right Column: Demo Booking Form Card                */}
        {/* --------------------------------------------------+ */}
        <div ref={formAnchorRef} className="absolute left-[820px] top-[64px] z-20 w-[520px]">
          <ElectronicaDemoForm mode={mode} onModeChange={setMode} />
        </div>

        {/* --------------------------------------------------+ */}
        {/* Bottom Stats Row                                    */}
        {/* --------------------------------------------------+ */}
        <div className="absolute inset-x-[100px] bottom-[44px] z-20">
          <div className="grid grid-cols-3 divide-x divide-white/10 border-t border-white/15 pt-[24px]">
            <div className="flex flex-col items-start pr-[32px]">
              <span
                className={`${gilroySemiBold.className} text-[22px] font-semibold leading-[28px] text-white not-italic`}
              >
                Jan 6–9, 2027
              </span>
              <span
                className={`${interRegular.className} mt-[4px] text-[14px] font-normal leading-[20px] text-white/60 not-italic`}
              >
                CES · Las Vegas
              </span>
            </div>
            <div className="flex flex-col items-start px-[32px]">
              <span
                className={`${gilroySemiBold.className} text-[22px] font-semibold leading-[28px] text-white not-italic`}
              >
                Private suite
              </span>
              <span
                className={`${interRegular.className} mt-[4px] text-[14px] font-normal leading-[20px] text-white/60 not-italic`}
              >
                The Venetian Las Vegas
              </span>
            </div>
            <div className="flex flex-col items-start pl-[32px]">
              <span
                className={`${gilroySemiBold.className} text-[22px] font-semibold leading-[28px] text-white not-italic`}
              >
                30 minutes
              </span>
              <span
                className={`${interRegular.className} mt-[4px] text-[14px] font-normal leading-[20px] text-white/60 not-italic`}
              >
                Complimentary hands-on session
              </span>
            </div>
          </div>
        </div>
      </TabletScaleCanvas>

      {/* =========================================================================
          MOBILE VIEWPORT (< 600px)
          Source of truth remains the 1440px desktop canvas above. Mobile adapts
          the same content & hierarchy into a single column.
          ========================================================================= */}
      <div className="relative z-20 flex w-full flex-col items-start px-[20px] py-[40px] min-[600px]:hidden">
        {/* Eyebrow */}
        <ElectronicaEyebrow label="Ambient Scientific Presents · CES 2027" />

        {/* Title */}
        <h1
          className={`${gilroySemiBold.className} mt-[18px] m-0 bg-clip-text text-[36px] font-semibold leading-[42px] tracking-[-0.01em] text-transparent not-italic [word-break:break-word]`}
          style={{
            backgroundImage: HERO_TITLE_GRADIENT,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          Edge AI{" "}
          <span
            className="text-[#53d824]"
            style={{
              WebkitTextFillColor: "#53d824",
            }}
          >
            Wonder Room.
          </span>
        </h1>

        {/* Description */}
        <p
          className={`${interRegular.className} mt-[16px] w-full text-[16px] font-normal leading-[24px] text-[#f0f0f0] opacity-85`}
        >
          Step beyond the exhibition floor into Ambient&apos;s private suite at
          The Venetian Las Vegas. Experience always-on AI on real silicon,
          deploy intelligence from your smartphone, and discover what you could
          build next.
        </p>

        {/* Suite Visual */}
        <div className="relative mt-[20px] h-[200px] w-full overflow-hidden rounded-[12px] border border-white/15">
          <img
            src={SUITE_IMAGE}
            alt="The Venetian Las Vegas Private Suite"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Giveaway Card */}
        <div className="mt-[16px] flex w-full flex-col items-start gap-[12px] rounded-[10px] border border-[rgba(83,216,36,0.45)] bg-[rgba(83,216,36,0.05)] p-[12px] sm:flex-row sm:items-center">
          <img
            src={GIVEAWAY_IMAGE}
            alt="NuraSense Evaluation Kit with GPX10 Pro Silicon"
            className="h-[140px] w-full shrink-0 rounded-[6px] object-cover sm:h-[96px] sm:w-[176px]"
          />
          <div className="flex min-w-0 flex-col items-start">
            <span
              className={`${interMedium.className} text-[11px] font-medium uppercase tracking-[0.08em] text-[#53d824] not-italic`}
            >
              The Giveaway
            </span>
            <span
              className={`${gilroySemiBold.className} mt-[4px] text-[20px] font-semibold leading-[26px] text-white not-italic`}
            >
              NuraSense Evaluation Kit
            </span>
            <span
              className={`${interRegular.className} mt-[4px] text-[13px] font-normal leading-[18px] text-white/60 not-italic`}
            >
              Book a demo for a chance to win.
            </span>
          </div>
        </div>

        {/* Not Attending Block — switches the form into virtual-demo mode */}
        <div
          role="button"
          tabIndex={0}
          onClick={handleBookVirtual}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") handleBookVirtual();
          }}
          className="mt-[20px] cursor-pointer select-none focus:outline-none"
        >
          <h3
            className={`${gilroySemiBold.className} text-[22px] font-semibold leading-[28px] text-[#53d824] not-italic`}
          >
            Not attending CES 2027?
          </h3>
          <p
            className={`${interRegular.className} mt-[4px] text-[14px] font-normal leading-[20px] text-white/70 not-italic`}
          >
            Book a virtual demo at a time that works for you.
          </p>
        </div>

        {/* Form Card */}
        <div ref={formAnchorRef} className="mt-[28px] w-full">
          <ElectronicaDemoForm mode={mode} onModeChange={setMode} />
        </div>

        {/* Stats Row */}
        <div className="mt-[28px] w-full">
          <div className="flex flex-col divide-y divide-white/10 border-t border-white/15">
            <div className="flex flex-col items-start py-[16px]">
              <span
                className={`${gilroySemiBold.className} text-[20px] font-semibold leading-[26px] text-white not-italic`}
              >
                Jan 6–9, 2027
              </span>
              <span
                className={`${interRegular.className} mt-[2px] text-[14px] font-normal leading-[20px] text-white/60 not-italic`}
              >
                CES · Las Vegas
              </span>
            </div>
            <div className="flex flex-col items-start py-[16px]">
              <span
                className={`${gilroySemiBold.className} text-[20px] font-semibold leading-[26px] text-white not-italic`}
              >
                Private suite
              </span>
              <span
                className={`${interRegular.className} mt-[2px] text-[14px] font-normal leading-[20px] text-white/60 not-italic`}
              >
                The Venetian Las Vegas
              </span>
            </div>
            <div className="flex flex-col items-start py-[16px]">
              <span
                className={`${gilroySemiBold.className} text-[20px] font-semibold leading-[26px] text-white not-italic`}
              >
                30 minutes
              </span>
              <span
                className={`${interRegular.className} mt-[2px] text-[14px] font-normal leading-[20px] text-white/60 not-italic`}
              >
                Complimentary hands-on session
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
