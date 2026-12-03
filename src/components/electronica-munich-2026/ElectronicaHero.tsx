"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";
import {
  gilroySemiBold,
  interRegular,
  interMedium,
} from "@/components/hero/fonts";
import {
  PRIMARY_CTA_INSET,
  PRIMARY_CTA_SHADOW,
  HERO_TITLE_GRADIENT,
} from "@/components/products-page/products-data";
import { GreenCtaCorners } from "@/components/shared/GreenCtaCorners";
import { TabletScaleCanvas } from "@/components/shared/TabletScaleCanvas";
import { ElectronicaDemoForm } from "./ElectronicaDemoForm";

const GIVEAWAY_IMAGE = "/electronica/nurasense-eval-kit-hardware.jpg";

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

  const isVirtual = mode === "virtual";

  const primaryCta = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
      />
      <span className="relative flex items-center gap-[8px] overflow-hidden px-[4px]">
        <svg
          aria-hidden="true"
          className="size-[14px] shrink-0 text-white"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect width="18" height="18" x="3" y="4" rx="2" />
          <path d="M16 2v4" />
          <path d="M8 2v4" />
          <path d="M3 10h18" />
        </svg>
        <span className="text-[14px] font-semibold uppercase tracking-[0.02em] text-white not-italic">
          Book a Virtual Demo
        </span>
      </span>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${PRIMARY_CTA_INSET}`}
      />
      <GreenCtaCorners />
    </>
  );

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
        {/* Left Column: Eyebrow, Title, Giveaway, Copy, CTA   */}
        {/* --------------------------------------------------+ */}
        <div className="absolute left-[100px] top-[64px] z-20 flex w-[660px] flex-col items-start">
          {/* Eyebrow: Dash + Label */}
          <div className="flex items-center gap-[14px]">
            <span aria-hidden="true" className="h-[2px] w-[36px] bg-[#53d824]" />
            <span
              className={`${interMedium.className} text-[12px] font-medium uppercase tracking-[0.08em] text-[#f0f0f0] not-italic`}
            >
              Ambient Scientific Presents · CES 2027
            </span>
          </div>

          {/* Title — Global Pearl Gradient + Ambient Green Accent */}
          <h1
            className={`${gilroySemiBold.className} mt-[22px] m-0 bg-clip-text text-[48px] font-semibold leading-[54px] tracking-[-0.01em] text-transparent not-italic [word-break:break-word]`}
            style={{
              backgroundImage: HERO_TITLE_GRADIENT,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            Edge AI
            <br />
            <span
              className="text-[#53d824]"
              style={{
                WebkitTextFillColor: "#53d824",
              }}
            >
              Wonder Room.
            </span>
          </h1>

          {/* Giveaway Card */}
          <div className="mt-[24px] flex w-[460px] items-center gap-[16px] rounded-[10px] border border-[rgba(83,216,36,0.45)] bg-[rgba(83,216,36,0.05)] p-[12px]">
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

          {/* Description */}
          <p
            className={`${interRegular.className} mt-[24px] max-w-[640px] text-[16px] font-normal leading-[26px] text-[#f0f0f0] opacity-85 [word-break:break-word]`}
          >
            Step beyond the exhibition floor into our private suite at The
            Venetian Las Vegas. Experience always-on AI on real silicon, deploy
            intelligence from your smartphone and discover what you could build
            next.
          </p>

          {/* Divider */}
          <div aria-hidden="true" className="mt-[26px] h-px w-full bg-white/15" />

          {/* Not Attending Block — switches the form into virtual-demo mode */}
          <div
            role="button"
            tabIndex={0}
            onClick={handleBookVirtual}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") handleBookVirtual();
            }}
            className="mt-[24px] cursor-pointer select-none focus:outline-none"
          >
            <h3
              className={`${gilroySemiBold.className} text-[24px] font-semibold leading-[30px] not-italic ${
                isVirtual ? "text-[#53d824]" : "text-white"
              }`}
            >
              Not attending CES 2027?
            </h3>
            <p
              className={`${interRegular.className} mt-[6px] text-[15px] font-normal leading-[22px] text-white/70 not-italic`}
            >
              Book a virtual demo at a time that works for you.
            </p>
          </div>

          {/* Secondary CTA — Global Primary Button Style */}
          <button
            type="button"
            onClick={handleBookVirtual}
            className={`${PRIMARY_CTA_SHADOW} ${gilroySemiBold.className} relative mt-[20px] flex h-[48px] shrink-0 cursor-pointer items-center justify-center overflow-hidden px-[26px] transition-transform duration-200 hover:scale-[1.01]`}
          >
            {primaryCta}
          </button>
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
        {/* Eyebrow: Dash + Label */}
        <div className="flex items-center gap-[12px]">
          <span aria-hidden="true" className="h-[2px] w-[28px] bg-[#53d824]" />
          <span
            className={`${interMedium.className} text-[11px] font-medium uppercase tracking-[0.08em] text-[#f0f0f0] not-italic`}
          >
            Ambient Scientific Presents · CES 2027
          </span>
        </div>

        {/* Title */}
        <h1
          className={`${gilroySemiBold.className} mt-[18px] m-0 bg-clip-text text-[36px] font-semibold leading-[42px] tracking-[-0.01em] text-transparent not-italic [word-break:break-word]`}
          style={{
            backgroundImage: HERO_TITLE_GRADIENT,
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          Edge AI
          <br />
          <span
            className="text-[#53d824]"
            style={{
              WebkitTextFillColor: "#53d824",
            }}
          >
            Wonder Room.
          </span>
        </h1>

        {/* Giveaway Card */}
        <div className="mt-[20px] flex w-full flex-col items-start gap-[12px] rounded-[10px] border border-[rgba(83,216,36,0.45)] bg-[rgba(83,216,36,0.05)] p-[12px] sm:flex-row sm:items-center">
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
              NuraSense Evaluation Kit
            </span>
            <span
              className={`${interRegular.className} mt-[4px] text-[13px] font-normal leading-[18px] text-white/60 not-italic`}
            >
              Book a demo for a chance to win.
            </span>
          </div>
        </div>

        {/* Description */}
        <p
          className={`${interRegular.className} mt-[20px] w-full text-[16px] font-normal leading-[26px] text-[#f0f0f0] opacity-85`}
        >
          Step beyond the exhibition floor into our private suite at The
          Venetian Las Vegas. Experience always-on AI on real silicon, deploy
          intelligence from your smartphone and discover what you could build
          next.
        </p>

        {/* Divider */}
        <div aria-hidden="true" className="mt-[24px] h-px w-full bg-white/15" />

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
            className={`${gilroySemiBold.className} text-[22px] font-semibold leading-[28px] not-italic ${
              isVirtual ? "text-[#53d824]" : "text-white"
            }`}
          >
            Not attending CES 2027?
          </h3>
          <p
            className={`${interRegular.className} mt-[6px] text-[15px] font-normal leading-[22px] text-white/70 not-italic`}
          >
            Book a virtual demo at a time that works for you.
          </p>
        </div>

        {/* Secondary CTA */}
        <button
          type="button"
          onClick={handleBookVirtual}
          className={`${PRIMARY_CTA_SHADOW} ${gilroySemiBold.className} relative mt-[18px] flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center overflow-hidden transition-transform duration-200 hover:scale-[1.01]`}
        >
          {primaryCta}
        </button>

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
