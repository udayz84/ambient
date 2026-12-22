"use client";

import { useState } from "react";
import {
  gilroySemiBold,
  interMedium,
  interRegular,
} from "@/components/hero/fonts";
import {
  PRIMARY_CTA_INSET,
  PRIMARY_CTA_SHADOW,
} from "@/components/products-page/products-data";
import { GreenCtaCorners } from "@/components/shared/GreenCtaCorners";
import type { DemoFormMode } from "./ElectronicaHero";
import { ElectronicaEyebrow } from "./ElectronicaEyebrow";

const VIRTUAL_OPTION = "Not attending CES 2027";

const VISIT_DATE_OPTIONS = [
  "January 6",
  "January 7",
  "January 8",
  "January 9",
  VIRTUAL_OPTION,
];

const TIME_SLOT_OPTIONS = [
  "10:00 AM – 11:00 AM",
  "11:00 AM – 12:00 PM",
  "12:00 PM – 1:00 PM",
  "1:00 PM – 2:00 PM",
  "2:00 PM – 3:00 PM",
  "3:00 PM – 4:00 PM",
  "4:00 PM – 5:00 PM",
  "5:00 PM – 6:00 PM",
];

/**
 * Self-contained variant that owns its own mode state — used by sections
 * that render the demo form without the hero's toggle controls.
 */
export function ElectronicaDemoFormSelfContained({
  submitId,
}: {
  submitId?: string;
} = {}) {
  const [mode, setMode] = useState<DemoFormMode>("onsite");
  return (
    <ElectronicaDemoForm
      mode={mode}
      onModeChange={setMode}
      submitId={submitId}
    />
  );
}

export function ElectronicaDemoForm({
  mode,
  onModeChange,
  submitId,
}: {
  mode: DemoFormMode;
  onModeChange: (mode: DemoFormMode) => void;
  submitId?: string;
}) {
  const isVirtual = mode === "virtual";

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [subscribed, setSubscribed] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const inputClasses = `${interRegular.className} h-[44px] w-full rounded-[8px] border border-white/10 bg-[#121612] px-[14px] text-[14px] text-white outline-none placeholder:text-[#525a52] transition-colors focus:border-[#53d824] focus:bg-[#141a14]`;

  const selectClasses = `${inputClasses} appearance-none pl-[14px] pr-[36px]`;

  const labelClasses = `${interMedium.className} text-[13px] font-medium leading-[18px] text-white not-italic`;

  const chevron = (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute right-[14px] top-1/2 size-[14px] -translate-y-1/2 text-white/60"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );

  const handleDateChange = (value: string) => {
    if (value === VIRTUAL_OPTION) {
      onModeChange("virtual");
    } else {
      onModeChange("onsite");
      setVisitDate(value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid company email address.");
      return;
    }

    setIsSubmitting(true);
    let serverError: string | null = null;
    try {
      const details = isVirtual
        ? "Not attending CES 2027 | Virtual demo requested"
        : [timeSlot ? `Preferred time slot: ${timeSlot}` : ""]
            .filter(Boolean)
            .join(" | ") || undefined;

      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          formKey: "ces-2027-demo",
          firstName: firstName || undefined,
          lastName: lastName || undefined,
          demoType: isVirtual ? "virtual" : "onsite",
          visitDate: isVirtual ? VIRTUAL_OPTION : visitDate || undefined,
          timeSlot: isVirtual
            ? "Book a virtual demo with us"
            : timeSlot || undefined,
          formSource: submitId || undefined,
          sourcePage: "/CES-2027",
          details: details || undefined,
          consent: subscribed,
          tags: isVirtual
            ? ["ces-2027", "ces-2027-demo", "virtual-demo"]
            : ["ces-2027", "ces-2027-demo"],
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        // Surface the server's message (e.g. the business-email rule) — not a generic error.
        serverError = data?.error ?? null;
        throw new Error(serverError ?? "Submission failed");
      }
    } catch (err) {
      console.error("[electronica-demo-form] submit error:", err);
      setError(
        serverError ??
          "Something went wrong while submitting. Please try again in a moment.",
      );
      setIsSubmitting(false);
      return;
    }
    setIsSubmitting(false);
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "ces_demo_request_success",
    });
    setIsSubmitted(true);
  };

  return (
    <div className="relative rounded-[16px] border border-[#53d824]/40 bg-[#0a0d0a] p-[20px] shadow-[0_0_35px_rgba(83,216,36,0.06)] min-[600px]:p-[28px]">
      {isSubmitted ? (
        <div className="flex flex-col items-center justify-center py-[56px] text-center">
          <div className="mb-[16px] flex size-[52px] items-center justify-center rounded-full border border-[#53d824] bg-[#53d824]/10 text-[#53d824]">
            <svg
              className="size-[28px]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h3
            className={`${gilroySemiBold.className} text-[24px] font-semibold text-white`}
          >
            Request received!
          </h3>
          <p
            className={`${interRegular.className} mt-[10px] max-w-[400px] text-[15px] leading-[22px] text-[#d1d5db]`}
          >
            {isVirtual
              ? "Thank you — your virtual demo request is in. We'll confirm your slot by email, and EVK winners will be notified after CES 2027."
              : "Thank you — your Wonder Room demo request is in. We'll confirm your slot by email before CES 2027, and EVK winners will be notified after the show."}
          </p>
        </div>
      ) : (
        <>
          {/* Card Eyebrow */}
          <ElectronicaEyebrow label="Edge AI Wonder Room · CES 2027" />

          {/* Card Title */}
          <h2
            className={`${gilroySemiBold.className} mt-[10px] m-0 text-[26px] font-semibold leading-[34px] text-white not-italic`}
          >
            Book a demo.
            <br />
            <span className="text-[#53d824]">
              Stand a chance to win an EVK.
            </span>
          </h2>

          <form onSubmit={handleSubmit} noValidate={false} className="mt-[22px] flex flex-col">
            {/* First / Last Name Row */}
            <div className="flex flex-col gap-[16px] min-[600px]:flex-row min-[600px]:gap-[12px]">
              <div className="flex min-w-0 flex-1 flex-col">
                <label htmlFor="evk-first-name" className={labelClasses}>
                  First name <span className="text-white/70">*</span>
                </label>
                <input
                  id="evk-first-name"
                  type="text"
                  required
                  autoComplete="given-name"
                  placeholder="First name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className={`${inputClasses} mt-[6px]`}
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <label htmlFor="evk-last-name" className={labelClasses}>
                  Last name <span className="text-white/70">*</span>
                </label>
                <input
                  id="evk-last-name"
                  type="text"
                  required
                  autoComplete="family-name"
                  placeholder="Last name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className={`${inputClasses} mt-[6px]`}
                />
              </div>
            </div>

            {/* Company Email */}
            <div className="mt-[16px] flex flex-col">
              <label htmlFor="evk-email" className={labelClasses}>
                Company email address <span className="text-white/70">*</span>
              </label>
              <input
                id="evk-email"
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`${inputClasses} mt-[6px]`}
              />
            </div>

            {/* Visit Date */}
            <div className="mt-[16px] flex flex-col">
              <label htmlFor="evk-date" className={labelClasses}>
                When would you like to visit us?{" "}
                <span className="text-white/70">*</span>
              </label>
              <div className="relative mt-[6px]">
                <select
                  id="evk-date"
                  required
                  value={isVirtual ? VIRTUAL_OPTION : visitDate}
                  onChange={(e) => handleDateChange(e.target.value)}
                  className={`${selectClasses} ${
                    isVirtual || visitDate !== "" ? "text-white" : "text-[#525a52]"
                  }`}
                >
                  <option value="" disabled>
                    Select your preferred date
                  </option>
                  {VISIT_DATE_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#121612] text-white">
                      {option}
                    </option>
                  ))}
                </select>
                {chevron}
              </div>
            </div>

            {/* Time Slot — locked when "Not attending CES 2027" is selected */}
            <div className="mt-[16px] flex flex-col">
              <label htmlFor="evk-time" className={labelClasses}>
                Your preferred time slot <span className="text-white/70">*</span>
              </label>
              <div className="relative mt-[6px]">
                {isVirtual ? (
                  <select
                    id="evk-time"
                    disabled
                    aria-label="Book a virtual demo with us"
                    className={`${selectClasses} cursor-not-allowed text-white/40`}
                    value="Book a virtual demo with us"
                    onChange={() => {}}
                  >
                    <option value="Book a virtual demo with us">
                      Book a virtual demo with us
                    </option>
                  </select>
                ) : (
                  <select
                    id="evk-time"
                    required
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className={`${selectClasses} ${timeSlot === "" ? "text-[#525a52]" : "text-white"}`}
                  >
                    <option value="" disabled>
                      Select your preferred time
                    </option>
                    {TIME_SLOT_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#121612] text-white">
                        {option}
                      </option>
                    ))}
                  </select>
                )}
                {chevron}
              </div>
            </div>

            {/* Note Box */}
            <div className="mt-[16px] rounded-[8px] border border-[rgba(83,216,36,0.2)] bg-[rgba(83,216,36,0.08)] px-[14px] py-[10px]">
              <p
                className={`${interRegular.className} text-[12px] font-normal leading-[17px] text-[#e5f0e0] not-italic`}
              >
                {isVirtual
                  ? "Virtual demo slots are not confirmed bookings. We'll email you to confirm the exact time."
                  : "Select a date or request a virtual demo. CES preferences are not confirmed bookings."}
              </p>
            </div>

            {/* Newsletter opt-in */}
            <label className="mt-[16px] flex cursor-pointer items-center gap-[10px]">
              <span
                className={`relative flex size-[18px] shrink-0 items-center justify-center rounded-[4px] border ${
                  subscribed ? "border-[#53d824] bg-[#53d824]" : "border-white/20 bg-transparent"
                }`}
              >
                {subscribed && (
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#0a0d0a" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
                <input
                  type="checkbox"
                  className="absolute inset-0 cursor-pointer opacity-0"
                  checked={subscribed}
                  onChange={(e) => setSubscribed(e.target.checked)}
                />
              </span>
              <span className="text-[12px] font-normal leading-[17px] text-[#e5f0e0] not-italic">
                Sign Up for Newsletter and latest updates
              </span>
            </label>

            {/* Error */}
            {error ? (
              <p
                className={`${interRegular.className} mt-[12px] text-[13px] font-normal leading-[18px] text-[#ff7a7a] not-italic`}
                role="alert"
              >
                {error}
              </p>
            ) : null}

            {/* Submit — Global Primary CTA */}
            <button
              id={submitId}
              data-analytics-id={submitId}
              type="submit"
              disabled={isSubmitting}
              className={`${PRIMARY_CTA_SHADOW} ${gilroySemiBold.className} relative mt-[20px] flex h-[48px] w-full shrink-0 cursor-pointer items-center justify-center overflow-hidden transition-transform duration-200 hover:scale-[1.005] disabled:opacity-60`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
              />
              <span className="relative text-[15px] font-semibold uppercase tracking-[0.02em] text-white not-italic">
                {isSubmitting
                  ? "Submitting..."
                  : isVirtual
                    ? "Book a Virtual Demo"
                    : "Submit My Request"}
              </span>
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 ${PRIMARY_CTA_INSET}`}
              />
              <GreenCtaCorners />
            </button>

            {/* Legal */}
            <p
              className={`${interRegular.className} mt-[12px] text-[11px] font-normal leading-[16px] text-white/50 not-italic`}
            >
              By submitting, you agree to be contacted about your selection
              experience. Guaranty eligibility and privacy terms apply.
            </p>
          </form>
        </>
      )}
    </div>
  );
}
