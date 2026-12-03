"use client";

import { useState } from "react";
import {
  gilroySemiBold,
  interMedium,
  interRegular,
} from "@/components/hero/fonts";
import { TabletScaleCanvas } from "@/components/shared/TabletScaleCanvas";

/** Light-theme tokens (same palette as the Get Started section). */
const SECTION_BG = "#F4F4EF";
const TEXT_DARK = "#141414";
const TEXT_GRAY = "#52525B";
const GREEN_DARK = "#3E8E1C";
const BORDER_LIGHT = "rgba(20,20,20,0.12)";

/** FAQs — final copy. Bracketed values in Q1 ([hotel or venue], [ride arrangements if confirmed]) are intentional placeholders pending details. */
const FAQS = [
  {
    q: "Where is the suite?",
    a: "We're at [hotel or venue] in Las Vegas. Your confirmation includes the suite number, directions, and [ride arrangements if confirmed].",
  },
  {
    q: "Can I bring a teammate?",
    a: "Yes. A booking covers up to three people.",
  },
  {
    q: "Do I need a laptop or an SDK?",
    a: "The hands-on demo uses a smartphone and a NuraSense EVK. We'll have the setup ready.",
  },
  {
    q: "Can I bring my own model?",
    a: "Yes, tell us after booking. We'll review your model and confirm what we can run at the session.",
  },
  {
    q: "Will I receive an EVK?",
    a: "Kits are allocated to eligible attending teams planning a product evaluation, subject to availability. We'll confirm your allocation separately.",
  },
  {
    q: "Can I join remotely?",
    a: "Can't make it to Las Vegas? Request a virtual demo and we'll follow up with available times.",
  },
];

export function ElectronicaFaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => setOpenIndex((prev) => (prev === i ? null : i));

  return (
    <section
      aria-label="Before you visit — FAQ"
      className="relative flex w-full justify-center overflow-hidden"
      style={{ background: SECTION_BG }}
    >
      {/* =========================================================================
          DESKTOP & TABLET VIEWPORT (>= 600px) — 1440px canvas (source of truth).
          ========================================================================= */}
      <TabletScaleCanvas className="relative hidden w-[1440px] shrink-0 flex-col items-center min-[600px]:flex mx-auto">
        <div className="w-[1240px] pb-[81px] pt-[80px]">
          <div className="flex w-full flex-row items-start gap-[40px]">
            {/* ------------------------- Left: Sticky Intro ------------------------- */}
            <div className="flex w-[380px] shrink-0 flex-col items-start">
              {/* Eyebrow */}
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
                  Need to know
                </span>
              </div>

              {/* Title */}
              <h2
                className={`${gilroySemiBold.className} mt-[20px] m-0 text-[56px] font-semibold leading-[60px] tracking-[-0.01em] not-italic [word-break:break-word]`}
                style={{ color: TEXT_DARK }}
              >
                Before you
                <br />
                visit.
              </h2>

              {/* Subtitle */}
              <p
                className={`${interRegular.className} mt-[16px] max-w-[320px] text-[16px] font-normal leading-[25px] [word-break:break-word]`}
                style={{ color: TEXT_GRAY }}
              >
                Everything you need to know about your Wonder Room experience.
              </p>

              {/* Link */}
              <a
                href="#book-demo"
                className={`${interMedium.className} mt-[20px] flex items-center gap-[6px] text-[14px] font-medium not-italic hover:underline`}
                style={{ color: GREEN_DARK }}
              >
                Book your experience
                <span aria-hidden="true">→</span>
              </a>
            </div>

            {/* ------------------------- Right: FAQ Accordion ------------------------- */}
            <div className="flex min-w-0 flex-1 flex-col">
              {FAQS.map((faq, i) => {
                const isOpen = openIndex === i;
                return (
                  <div
                    key={faq.q}
                    className={i > 0 ? "border-t" : ""}
                    style={{ borderColor: BORDER_LIGHT }}
                  >
                    <button
                      type="button"
                      onClick={() => toggle(i)}
                      aria-expanded={isOpen}
                      className="flex w-full cursor-pointer items-center justify-between gap-[24px] py-[22px] text-left"
                    >
                      <span
                        className={`${gilroySemiBold.className} text-[17px] font-semibold leading-[23px] not-italic [word-break:break-word]`}
                        style={{ color: TEXT_DARK }}
                      >
                        {faq.q}
                      </span>
                      <svg
                        aria-hidden="true"
                        className="size-[16px] shrink-0 transition-transform duration-200"
                        style={{
                          color: TEXT_DARK,
                          transform: isOpen ? "rotate(45deg)" : "none",
                        }}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <path d="M12 5v14" />
                        <path d="M5 12h14" />
                      </svg>
                    </button>
                    {/* Smooth expand/collapse (site pattern: max-height transition) */}
                    <div
                      className={`overflow-hidden transition-[max-height] duration-300 ease-out ${
                        isOpen ? "max-h-[200px]" : "max-h-0"
                      }`}
                    >
                      <p
                        className={`${interRegular.className} max-w-[640px] pb-[22px] text-[14px] font-normal leading-[21px] [word-break:break-word]`}
                        style={{ color: TEXT_GRAY }}
                      >
                        {faq.a}
                      </p>
                    </div>
                  </div>
                );
              })}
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
            Need to know
          </span>
        </div>

        {/* Title */}
        <h2
          className={`${gilroySemiBold.className} mt-[18px] m-0 text-[40px] font-semibold leading-[44px] tracking-[-0.01em] not-italic [word-break:break-word]`}
          style={{ color: TEXT_DARK }}
        >
          Before you visit.
        </h2>

        {/* Subtitle */}
        <p
          className={`${interRegular.className} mt-[12px] w-full text-[16px] font-normal leading-[25px]`}
          style={{ color: TEXT_GRAY }}
        >
          Everything you need to know about your Wonder Room experience.
        </p>

        {/* Link */}
        <a
          href="#book-demo"
          className={`${interMedium.className} mt-[14px] flex items-center gap-[6px] text-[14px] font-medium not-italic hover:underline`}
          style={{ color: GREEN_DARK }}
        >
          Book your experience
          <span aria-hidden="true">→</span>
        </a>

        {/* FAQ Accordion */}
        <div className="mt-[28px] flex w-full flex-col">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div
                key={faq.q}
                className={i > 0 ? "border-t" : ""}
                style={{ borderColor: BORDER_LIGHT }}
              >
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-[16px] py-[18px] text-left"
                >
                  <span
                    className={`${gilroySemiBold.className} text-[16px] font-semibold leading-[22px] not-italic [word-break:break-word]`}
                    style={{ color: TEXT_DARK }}
                  >
                    {faq.q}
                  </span>
                  <svg
                    aria-hidden="true"
                    className="size-[16px] shrink-0 transition-transform duration-200"
                    style={{
                      color: TEXT_DARK,
                      transform: isOpen ? "rotate(45deg)" : "none",
                    }}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  >
                    <path d="M12 5v14" />
                    <path d="M5 12h14" />
                  </svg>
                </button>
                {/* Smooth expand/collapse (site pattern: max-height transition) */}
                <div
                  className={`overflow-hidden transition-[max-height] duration-300 ease-out ${
                    isOpen ? "max-h-[200px]" : "max-h-0"
                  }`}
                >
                  <p
                    className={`${interRegular.className} pb-[18px] text-[14px] font-normal leading-[21px] [word-break:break-word]`}
                    style={{ color: TEXT_GRAY }}
                  >
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
