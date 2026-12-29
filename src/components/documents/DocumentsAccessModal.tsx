"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { gilroyMedium, gilroySemiBold, interRegular } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { GreenCtaCorners } from "../shared/GreenCtaCorners";
import { validateBusinessEmail, WORK_EMAIL_HELP_TEXT } from "@/lib/business-email";

export const DOCUMENTS_SUBMITTED_KEY = "documents-access-submitted";
export const DOCUMENTS_PROFILE_KEY = "documents-access-profile";

export type DocumentsUserProfile = {
  firstName: string;
  lastName: string;
  email: string;
  company?: string;
  notes?: string;
};

const FIELD_BOX =
  "h-[46px] w-full border-[0.5px] border-solid border-[#4a4a4a] bg-white/[0.03] px-[14px] text-[16px] leading-[22px] text-white outline-none placeholder:text-[#666] focus:border-[#53d824] sm:h-[44px] sm:text-[14px] sm:leading-[21px]";

const GREEN_CTA_SHADOW =
  "shadow-[0px_42px_107px_0px_rgba(69,196,24,0.2),0px_24.721px_32.257px_0px_rgba(83,216,36,0.15),0px_10.268px_13.398px_0px_rgba(83,216,36,0.15),0px_3.714px_4.846px_0px_rgba(83,216,36,0.1)]";

export function DocumentsAccessModal({
  isOpen,
  onUnlocked,
}: {
  isOpen: boolean;
  onUnlocked: () => void;
}) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    const prevRootOverflow = root.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      root.style.overflow = prevRootOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!submitted) return;
    const timer = window.setTimeout(() => {
      onUnlocked();
    }, 1800);
    return () => window.clearTimeout(timer);
  }, [submitted, onUnlocked]);

  if (!isOpen || typeof document === "undefined") return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedFirst = firstName.trim();
    const trimmedLast = lastName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedFirst) {
      setError("Please enter your first name.");
      return;
    }
    if (!trimmedLast) {
      setError("Please enter your last name.");
      return;
    }

    const emailValidation = validateBusinessEmail(trimmedEmail);
    if (!emailValidation.valid) {
      setError(emailValidation.error!);
      return;
    }

    setError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          formKey: "documents-access",
          firstName: trimmedFirst,
          lastName: trimmedLast,
          company: company.trim() || undefined,
          details: notes.trim() || undefined,
          formTitle: "Documents Access",
          sourcePage: "/documents",
          consent: true,
        }),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => null);
        throw new Error(json?.error || "Submission failed. Please try again.");
      }

      localStorage.setItem(DOCUMENTS_SUBMITTED_KEY, "1");
      localStorage.setItem(
        DOCUMENTS_PROFILE_KEY,
        JSON.stringify({
          firstName: trimmedFirst,
          lastName: trimmedLast,
          email: trimmedEmail,
          company: company.trim() || undefined,
          notes: notes.trim() || undefined,
        } satisfies DocumentsUserProfile),
      );
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Submission failed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex animate-popup-backdrop-in items-center justify-center bg-black/85 p-[12px] backdrop-blur-sm sm:p-[24px]"
      role="dialog"
      aria-modal="true"
      aria-label="Access Technical Documents"
    >
      <div
        className="relative flex max-h-[calc(100dvh-24px)] w-full max-w-[520px] animate-popup-rise-in flex-col overflow-hidden border-[0.5px] border-solid border-[rgba(240,240,240,0.3)] bg-[#141414] shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:max-h-[calc(100dvh-48px)]"
        onClick={(e) => e.stopPropagation()}
      >
        <Corners />

        {submitted ? (
          <div className="flex flex-col items-center justify-center gap-[16px] px-[20px] py-[36px] text-center sm:px-[32px] sm:py-[44px]">
            <img
              src="/contact/success-icon.png"
              alt=""
              aria-hidden
              className="size-[80px] object-contain sm:size-[96px]"
            />
            <h2
              className={`${gilroySemiBold.className} text-[24px] leading-[32px] text-white not-italic sm:text-[28px] sm:leading-[36px]`}
            >
              Thank you!
            </h2>
            <p
              className={`${interRegular.className} max-w-[380px] text-[14px] leading-[21px] text-[#a4a4a4] not-italic`}
            >
              Access granted. You can now browse and download all Ambient Scientific documents.
            </p>
            <button
              type="button"
              onClick={onUnlocked}
              className={`${gilroySemiBold.className} relative mt-[6px] flex h-[48px] w-full max-w-[240px] cursor-pointer items-center justify-center text-[14px] tracking-[0.04em] uppercase text-white ${GREEN_CTA_SHADOW}`}
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
              />
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]"
              />
              <span className="relative z-10">Browse Documents</span>
              <GreenCtaCorners disableDots />
            </button>
          </div>
        ) : (
          <>
            {/* Fixed modal header */}
            <div className="shrink-0 border-b border-white/10 px-[18px] pt-[20px] pb-[16px] sm:px-[28px] sm:pt-[26px] sm:pb-[18px]">
              <p
                className={`${interRegular.className} text-[11px] leading-[15px] tracking-[0.08em] uppercase text-[#6ced3f] not-italic`}
              >
                Required for Document Access
              </p>
              <h2
                className={`${gilroyMedium.className} mt-[4px] text-[20px] leading-[26px] font-medium text-white not-italic sm:text-[24px] sm:leading-[30px]`}
              >
                Access Technical Documents
              </h2>
              <p
                className={`${interRegular.className} mt-[4px] text-[13px] leading-[18px] text-[#a4a4a4] not-italic`}
              >
                Please fill in your details below to unlock all PDFs, whitepapers, and SDK archives.
              </p>
            </div>

            {/* Scrollable form body */}
            <form
              data-lenis-prevent="true"
              onSubmit={handleSubmit}
              className={`${interRegular.className} flex flex-1 flex-col gap-[14px] overflow-y-auto overscroll-contain px-[18px] pt-[18px] pb-[max(20px,env(safe-area-inset-bottom))] font-normal not-italic sm:gap-[16px] sm:px-[28px] sm:pt-[22px] sm:pb-[26px]`}
            >
              <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
                <div className="flex flex-col gap-[6px]">
                  <label
                    htmlFor="doc-first-name"
                    className="text-[12px] leading-[16px] text-white/90"
                  >
                    First Name <span className="text-[#6ced3f]">*</span>
                  </label>
                  <input
                    id="doc-first-name"
                    type="text"
                    required
                    autoComplete="given-name"
                    placeholder="Enter first name"
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      if (error) setError("");
                    }}
                    className={FIELD_BOX}
                  />
                </div>

                <div className="flex flex-col gap-[6px]">
                  <label
                    htmlFor="doc-last-name"
                    className="text-[12px] leading-[16px] text-white/90"
                  >
                    Last Name <span className="text-[#6ced3f]">*</span>
                  </label>
                  <input
                    id="doc-last-name"
                    type="text"
                    required
                    autoComplete="family-name"
                    placeholder="Enter last name"
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                      if (error) setError("");
                    }}
                    className={FIELD_BOX}
                  />
                </div>
              </div>

              <div className="flex flex-col gap-[6px]">
                <label
                  htmlFor="doc-email"
                  className="text-[12px] leading-[16px] text-white/90"
                >
                  Company Email <span className="text-[#6ced3f]">*</span>
                </label>
                <input
                  id="doc-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  className={FIELD_BOX}
                />
                <p className="text-[11px] leading-[15px] text-[#8a8a8a]">
                  {WORK_EMAIL_HELP_TEXT}
                </p>
              </div>

              <div className="flex flex-col gap-[6px]">
                <label
                  htmlFor="doc-company"
                  className="text-[12px] leading-[16px] text-white/90"
                >
                  Company Name{" "}
                  <span className="text-[11px] text-[#7a7a7a]">(Optional)</span>
                </label>
                <input
                  id="doc-company"
                  type="text"
                  autoComplete="organization"
                  placeholder="Enter your company name"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className={FIELD_BOX}
                />
              </div>

              <div className="flex flex-col gap-[6px]">
                <label
                  htmlFor="doc-notes"
                  className="text-[12px] leading-[16px] text-white/90"
                >
                  Anything you&apos;d like to share?{" "}
                  <span className="text-[11px] text-[#7a7a7a]">(Optional)</span>
                </label>
                <textarea
                  id="doc-notes"
                  rows={2}
                  placeholder="Tell us about your project, use case, or questions..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="min-h-[76px] w-full resize-none border-[0.5px] border-solid border-[#4a4a4a] bg-white/[0.03] px-[14px] py-[10px] text-[16px] leading-[22px] text-white outline-none placeholder:text-[#666] focus:border-[#53d824] sm:text-[14px] sm:leading-[21px]"
                />
              </div>

              {error ? (
                <p
                  className="text-[12px] leading-[17px] text-[#ff6b6b]"
                  role="alert"
                >
                  {error}
                </p>
              ) : null}

              <div className="pt-[6px]">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`${gilroySemiBold.className} relative flex h-[48px] w-full cursor-pointer items-center justify-center text-[14px] tracking-[0.04em] uppercase text-white transition-opacity hover:opacity-95 disabled:opacity-60 ${GREEN_CTA_SHADOW}`}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]"
                  />
                  <span className="relative z-10">
                    {isSubmitting ? "Submitting..." : "Unlock Documents"}
                  </span>
                  <GreenCtaCorners disableDots />
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
