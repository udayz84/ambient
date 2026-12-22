/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import { gilroyMedium, gilroySemiBold, interRegular } from "../hero/fonts";
import { GreenCtaCorners } from "../shared/GreenCtaCorners";
import { PRIMARY_CTA_INSET, PRIMARY_CTA_SHADOW } from "./model-zoo-data";
import { popupField, type PopupConfig } from "@/lib/popup";
import { validateBusinessEmail, WORK_EMAIL_HELP_TEXT } from "@/lib/business-email";

// Confirmed correct by the client (22 Dec 2026): the "Download Models Zoo"
// panel delivers the Model Forge archive (1.55 GB) from blob storage.
const MODEL_ZOO_ZIP_URL =
  "https://ambientwebasset.blob.core.windows.net/website-assets/Model_Forge_1.0.0.zip";
const MODEL_ZOO_ZIP_NAME = "Model_Forge_1.0.0.zip";
const MODEL_ZOO_FILE_SIZE = "1.55 GB";
const MODEL_ZOO_FILE_OS = "Windows installer";

/**
 * Figma 5428:8536 — "Model zoo form" (700×800 panel), opened by the
 * "Request Model Zoo" CTA in ModelZooLibrary. Dark #141414 panel with the
 * notched-left shape (form-bg.svg), Back button 5428:8539, divider 5428:8653,
 * 620-wide form column 5428:8547 centered with a 24px upward nudge.
 */

const INPUT_CLS =
  "border-[0.5px] border-solid border-[#4a4a4a] bg-transparent p-[12px]";

/** Figma I5428:8548 — label (12/18 white) + control, 5px gap, 65px tall. */
function Field({
  label,
  htmlFor,
  className = "",
  children,
}: {
  label: string;
  htmlFor: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`flex w-full flex-col gap-[5px] ${className}`}>
      <label
        htmlFor={htmlFor}
        className={`${interRegular.className} text-[12px] leading-[18px] font-normal text-[#fafafa] not-italic`}
      >
        {label}
      </label>
      {children}
    </div>
  );
}

export function ModelZooRequestForm({ onClose, config }: { onClose: () => void; /** CMS form entry (model-zoo-page request_form relation). Null = hardcoded fallback copy. */ config?: PopupConfig }) {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  const [consent, setConsent] = useState(false);
  const [subscribed, setSubscribed] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [linkState, setLinkState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const emailValidation = validateBusinessEmail(values.email);
    if (!emailValidation.valid) {
      setError(emailValidation.error!);
      return;
    }

    setLoading(true);
    try {
      const fullName = `${values.firstName.trim()} ${values.lastName.trim()}`.trim();

      const res = await fetch("/api/contact-submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          track: "developer",
          popupId: config?.documentId,
          email: values.email.trim(),
          message: "",
          subscribed,
          fields: {
            "Full name": fullName,
            "First name": values.firstName.trim(),
            "Last name": values.lastName.trim(),
            "Company Email ID": values.email.trim(),
            Source: "Model Zoo request",
          },
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || "Submission failed. Please try again.");
      }

      // Trigger the file download from blob storage upon submission, then show
      // the confirmation screen (the panel no longer closes itself).
      const a = document.createElement("a");
      a.href = MODEL_ZOO_ZIP_URL;
      a.download = MODEL_ZOO_ZIP_NAME;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      a.remove();

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  // "Email me this download link" — the visitor gets the blob URL by email
  // (handy for a 1.55 GB file). The link itself lives server-side; the client
  // only sends the email address.
  const emailDownloadLink = async () => {
    if (linkState === "sending" || linkState === "sent") return;
    setLinkState("sending");
    try {
      const res = await fetch("/api/email-download-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: values.email.trim() }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.ok) throw new Error(json?.error || "send failed");
      setLinkState("sent");
    } catch {
      setLinkState("error");
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 animate-popup-backdrop-in bg-black/80"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Request Model Zoo"
      data-node-id="5428:8536"
      data-name="Model zoo form"
    >
      <div
        className="animate-popup-slide-in-right absolute inset-y-0 right-0 flex w-full max-w-[700px] flex-col overflow-y-auto bg-[#141414]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Panel background — 5428:8537 (#141414, notched left edge, 0.3 stroke) */}
        <img
          alt=""
          src="/model-zoo/form-bg.svg"
          className="pointer-events-none absolute inset-0 size-full max-w-none object-fill hidden min-[560px]:block"
          aria-hidden
        />

        {/* Header with Back button — 5428:8538 */}
        <div className="relative z-10 flex h-[72px] shrink-0 items-center border-b-[0.5px] border-solid border-[rgba(240,240,240,0.3)] px-[20px] min-[560px]:h-[104px] min-[560px]:px-[40px]">
          <button
            type="button"
            onClick={onClose}
            className="flex cursor-pointer items-center gap-[16px] min-[560px]:gap-[25px]"
            aria-label="Back"
            data-node-id="5428:8538"
          >
            <span className="block size-[36px] shrink-0 min-[560px]:size-[44px]" data-node-id="5428:8539" data-name="Menu">
              <img alt="" src="/model-zoo/form-back.svg" className="size-full" />
            </span>
            <p className={`${gilroyMedium.className} text-[18px] leading-[24px] font-medium text-white not-italic whitespace-nowrap min-[560px]:text-[22px] min-[560px]:leading-[28px]`} data-node-id="5428:8546">
              Back
            </p>
          </button>
        </div>

        {/* Form content — natural top alignment directly beneath divider */}
        <div className="relative z-10 flex flex-1 flex-col px-[20px] pt-[28px] pb-[36px] min-[560px]:px-[40px] min-[560px]:pt-[32px] min-[560px]:pb-[48px]">
          {submitted ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-[24px] py-[56px] text-center">
              <div className="flex size-[52px] items-center justify-center rounded-full border border-[#53d824] bg-[#53d824]/10 text-[#53d824]">
                <svg className="size-[28px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h2 className={`${gilroyMedium.className} text-[30px] leading-[38px] font-medium text-white not-italic min-[560px]:text-[38px] min-[560px]:leading-[47px]`}>
                Thank you!
              </h2>
              <p className={`${interRegular.className} max-w-[540px] text-[14px] leading-[21px] font-normal text-[#a4a4a4] not-italic`}>
                Your Model Zoo download has started.
              </p>
              <p className={`${interRegular.className} text-[12px] leading-[18px] font-normal text-[#8a8a8a] not-italic`}>
                {MODEL_ZOO_ZIP_NAME} · {MODEL_ZOO_FILE_SIZE} · {MODEL_ZOO_FILE_OS}
              </p>
              <p className={`${gilroySemiBold.className} text-[22px] leading-[28px] font-semibold text-white not-italic`}>
                Happy building!
              </p>

              {/* Email me the download link */}
              <div className="flex flex-col items-center gap-[8px]">
                <button
                  type="button"
                  onClick={emailDownloadLink}
                  disabled={linkState === "sending" || linkState === "sent"}
                  className="relative flex h-[42px] w-full max-w-[320px] shrink-0 cursor-pointer items-center justify-center gap-[8px] border-[0.5px] border-solid border-[#4a4a4a] bg-transparent px-[16px] transition-colors duration-200 hover:border-[rgba(255,255,255,0.5)] disabled:cursor-default disabled:opacity-70"
                >
                  <span className={`${interRegular.className} text-[13px] leading-[19px] font-normal text-white not-italic`}>
                    {linkState === "sending"
                      ? "Sending…"
                      : linkState === "sent"
                      ? "Link sent to your email ✓"
                      : "Email me this download link"}
                  </span>
                </button>
                {linkState === "error" ? (
                  <p className={`${interRegular.className} text-[12px] leading-[18px] font-normal text-[#ff6b6b] not-italic`} role="alert">
                    Could not send the link right now. Please try again.
                  </p>
                ) : null}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className={`relative mt-[8px] block h-[48px] w-[140px] shrink-0 cursor-pointer disabled:opacity-60 ${PRIMARY_CTA_SHADOW} ${gilroySemiBold.className}`}
              >
                <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]" />
                <span className="absolute inset-0 flex items-center justify-center text-[14px] leading-[normal] font-semibold text-white uppercase not-italic whitespace-nowrap">
                  Close
                </span>
                <span aria-hidden className={`pointer-events-none absolute inset-0 rounded-[inherit] ${PRIMARY_CTA_INSET}`} />
                <GreenCtaCorners disableDots />
              </button>
            </div>
          ) : (
          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-[620px] flex-col gap-[20px] min-[560px]:gap-[24px]"
            data-node-id="5428:8547"
          >
            {/* First Name + Last Name */}
            <div className="flex w-full flex-col gap-[16px] min-[560px]:flex-row min-[560px]:gap-[18px]">
              <Field label={popupField(config, "first_name")?.label ?? "First Name*"} htmlFor="mz-first-name" className="min-[560px]:flex-1">
                <input
                  id="mz-first-name"
                  type="text"
                  required
                  value={values.firstName}
                  onChange={set("firstName")}
                  placeholder={popupField(config, "first_name")?.placeholder ?? "Enter First Name"}
                  className={`${INPUT_CLS} ${interRegular.className} h-[42px] w-full text-[14px] leading-[21px] text-white outline-none placeholder:text-[#4a4a4a] not-italic`}
                />
              </Field>
              <Field label={popupField(config, "last_name")?.label ?? "Last Name*"} htmlFor="mz-last-name" className="min-[560px]:flex-1">
                <input
                  id="mz-last-name"
                  type="text"
                  required
                  value={values.lastName}
                  onChange={set("lastName")}
                  placeholder={popupField(config, "last_name")?.placeholder ?? "Enter Last Name"}
                  className={`${INPUT_CLS} ${interRegular.className} h-[42px] w-full text-[14px] leading-[21px] text-white outline-none placeholder:text-[#4a4a4a] not-italic`}
                />
              </Field>
            </div>

            {/* Business Email */}
            <Field label="Business Email*" htmlFor="mz-email" className="w-full">
              <input
                id="mz-email"
                type="email"
                required
                value={values.email}
                onChange={(e) => {
                  set("email")(e);
                  if (error) setError("");
                }}
                placeholder="Enter Business Email"
                className={`${INPUT_CLS} ${interRegular.className} h-[42px] w-full text-[14px] leading-[21px] text-white outline-none placeholder:text-[#4a4a4a] not-italic`}
              />
              {error ? (
                <p className={`${interRegular.className} text-[11px] leading-[15px] text-[#ff6b6b] not-italic`} role="alert">
                  {error}
                </p>
              ) : (
                <p className={`${interRegular.className} text-[11px] leading-[15px] text-[#a4a4a4] not-italic`}>
                  {WORK_EMAIL_HELP_TEXT}
                </p>
              )}
            </Field>

            {/* Newsletter opt-in */}
            <label className="flex w-full cursor-pointer items-center gap-[12px]">
              <span
                className={`relative size-[20px] shrink-0 border-[0.5px] border-solid ${
                  subscribed ? "border-[#53d824] bg-[#53d824]" : "border-[#4a4a4a] bg-[#212121]"
                }`}
              >
                {subscribed && (
                  <svg className="absolute inset-0 size-full p-[2px] text-[#091804]" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={subscribed}
                  onChange={(e) => setSubscribed(e.target.checked)}
                />
              </span>
              <span className={`${interRegular.className} text-[12px] leading-[18px] font-normal text-white not-italic`}>
                Sign Up for Newsletter and latest updates
              </span>
            </label>

            {/* Consent + Submit — 5428:8638 */}
            <div className="flex w-full flex-col gap-[16px] min-[560px]:flex-row min-[560px]:items-center min-[560px]:justify-between" data-node-id="5428:8638">
              <label className="flex w-full max-w-[480px] cursor-pointer items-center gap-[12px]" data-node-id="5428:8639" data-name="Check Box">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="sr-only"
                />
                <span
                  className={`relative size-[20px] shrink-0 border-[0.5px] border-solid ${
                    consent ? "border-[#53d824] bg-[#53d824]" : "border-[#4a4a4a] bg-[#212121]"
                  }`}
                  data-node-id="1793:6402"
                >
                  {consent ? (
                    <svg className="absolute inset-0 size-full p-[2px] text-[#091804]" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ) : null}
                </span>
                <span className={`${interRegular.className} text-[12px] leading-[18px] font-normal text-white not-italic`} data-node-id="5428:8641">
                  By submitting the above form, you consent to our{" "}
                  <a href="/terms-conditions" className="underline">terms and conditions</a>
                  .
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className={`relative block h-[48px] w-full min-[560px]:w-[140px] shrink-0 cursor-pointer disabled:opacity-60 ${PRIMARY_CTA_SHADOW} ${gilroySemiBold.className}`}
                aria-label="Submit"
                data-node-id="5428:8642"
                data-name="Cta"
              >
                <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]" />
                <span className="absolute inset-0 flex items-center justify-center text-[14px] leading-[normal] font-semibold text-white uppercase not-italic whitespace-nowrap" data-node-id="5428:8643">
                  {loading ? "Submitting…" : config?.cta_label ?? "submit"}
                </span>
                <span aria-hidden className={`pointer-events-none absolute inset-0 rounded-[inherit] ${PRIMARY_CTA_INSET}`} />
                <GreenCtaCorners disableDots />
              </button>
            </div>

            {error && error !== WORK_EMAIL_HELP_TEXT && error !== "Please enter a valid email address." ? (
              <p className={`${interRegular.className} text-[12px] leading-[18px] text-red-500 not-italic`} role="alert">
                {error}
              </p>
            ) : null}
          </form>
          )}
        </div>
      </div>
    </div>
  );
}
