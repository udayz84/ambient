"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { gilroyMedium, interRegular } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import type { PopupConfig } from "@/lib/popup";
import { validateBusinessEmail, WORK_EMAIL_HELP_TEXT } from "@/lib/business-email";
import { trackEvent } from "@/lib/analytics";

const SUCCESS_IMG = "/careers/apply-success.webp";

const FIELD_BOX =
  "h-[42px] w-full border-[0.5px] border-solid border-[#4a4a4a] bg-transparent px-[12px] text-[14px] leading-[21px] text-white outline-none placeholder:text-[#4a4a4a] focus:border-[rgba(255,255,255,0.5)]";

type Step = "form" | "confirmation";

export function ProductBriefModal({
  isOpen,
  title,
  onClose,
  config,
  pdfUrl,
  pdfName,
  formKey,
  ctaLabel,
  preview,
  showNameFields,
  successCopy,
  emailInputId,
  submitButtonId,
  closeButtonId,
}: {
  isOpen: boolean;
  title?: string;
  onClose: () => void;
  /** CMS form entry (page relation). Null = hardcoded fallback copy. */
  config?: PopupConfig;
  /** Optional PDF to download on successful submit. */
  pdfUrl?: string;
  pdfName?: string;
  formKey?: string;
  ctaLabel?: string;
  /** Optional ungated teaser text shown above the form (e.g. case-study excerpt). */
  preview?: string;
  /** Render First Name* + Last Name* inputs above the email field. */
  showNameFields?: boolean;
  /** Hide the newsletter opt-in checkbox (single-email-field variant). */
  showNewsletterCheckbox?: boolean;
  /** Per-instance confirmation copy override (falls back to config, then defaults). */
  successCopy?: { title: string; body: string; footer?: string };
  emailInputId?: string;
  submitButtonId?: string;
  closeButtonId?: string;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [isAnimating, setIsAnimating] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<Step>("form");

  const isTechPage = pathname?.startsWith("/technology");
  const finalEmailInputId =
    emailInputId ||
    (isTechPage ? "technology_page_request_info_modal_field_email" : undefined);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStep("form");
      setShouldRender(true);
      timeoutId = setTimeout(() => setIsAnimating(true), 50);
    } else {
      setIsAnimating(false);
      timeoutId = setTimeout(() => setShouldRender(false), 300);
    }
    return () => clearTimeout(timeoutId);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.addEventListener("mousedown", handleClickOutside);
    // Lock <html> as well: iOS Safari ignores body-level overflow:hidden for touch panning.
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.removeEventListener("mousedown", handleClickOutside);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!mounted || !shouldRender) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden">
      <div
        className={`absolute inset-0 transition-all duration-300 ${isAnimating ? "opacity-100 backdrop-blur-sm" : "opacity-0 backdrop-blur-none"}`}
        onClick={onClose}
        aria-hidden="true"
        style={{ background: "rgba(0,0,0,0.4)" }}
      />

      <div
        ref={modalRef}
        className={`relative w-[calc(100%-32px)] md:w-full max-w-[500px] mx-auto h-auto shrink-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-visible border-[0.5px] border-solid border-[#4a4a4a] bg-gradient-to-br from-[#121212] via-[#0a0f0a] to-[#0d140d] shadow-[0px_0px_50px_rgba(69,196,24,0.1)] ${
          isAnimating ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-4"
        }`}
      >
        <div className="absolute inset-0 z-0 opacity-20 overflow-hidden" style={{ backgroundImage: "linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
        
        <Corners leftSrc="/hero/corner-tag-1.svg" rightSrc="/hero/corner-tag-2.svg" />

        <button
          id={closeButtonId}
          data-analytics-id={closeButtonId}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-[16px] right-[16px] z-50 text-white hover:opacity-70 transition-opacity p-[4px]"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>

        <div className="relative z-10 p-[40px] pt-[48px] flex flex-col">
        {step === "form" && (
          <FormStep
            title={title}
            onClose={onClose}
            onSuccess={() => setStep("confirmation")}
            config={config}
            pdfUrl={pdfUrl}
            pdfName={pdfName}
            formKey={formKey}
            ctaLabel={ctaLabel}
            preview={preview}
            showNameFields={showNameFields}
            emailInputId={finalEmailInputId}
            submitButtonId={submitButtonId}
          />
        )}
        {step === "confirmation" && <ConfirmationStep onClose={onClose} config={config} downloadStarted={Boolean(pdfUrl)} successCopy={successCopy} />}
        </div>
      </div>
    </div>,
    document.body
  );
}

function FormStep({
  title,
  onSuccess,
  config,
  pdfUrl,
  pdfName,
  formKey,
  ctaLabel,
  preview,
  showNameFields,
  showNewsletterCheckbox = true,
  emailInputId,
  submitButtonId,
}: {
  title?: string;
  onClose: () => void;
  onSuccess: () => void;
  config?: PopupConfig;
  pdfUrl?: string;
  pdfName?: string;
  formKey?: string;
  ctaLabel?: string;
  preview?: string;
  showNameFields?: boolean;
  showNewsletterCheckbox?: boolean;
  emailInputId?: string;
  submitButtonId?: string;
}) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [subscribed, setSubscribed] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const determinedFormKey = formKey || (pdfName?.toLowerCase().includes("whitepaper") ? "whitepaper" : "product-brief");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const emailValidation = validateBusinessEmail(email);
    if (!emailValidation.valid) {
      setEmailError(emailValidation.error!);
      return;
    }
    setEmailError("");

    setIsSubmitting(true);

    if (pdfUrl) {
      try {
        const opened = window.open(pdfUrl, "_blank", "noopener,noreferrer");
        if (!opened) {
          const a = document.createElement("a");
          a.href = pdfUrl;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          document.body.appendChild(a);
          a.click();
          a.remove();
        }
      } catch {
        const a = document.createElement("a");
        a.href = pdfUrl;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
    }

    fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        formKey: determinedFormKey,
        firstName: showNameFields && firstName.trim() ? firstName.trim() : undefined,
        lastName: showNameFields && lastName.trim() ? lastName.trim() : undefined,
        popupId: config?.documentId,
        resourceTitle: title || config?.title || undefined,
        documentName: pdfName || (pdfUrl ? pdfUrl.split("/").pop() : undefined),
        formTitle: config?.title || title || undefined,
        sourcePage: typeof window !== "undefined" ? window.location.pathname : undefined,
        consent: subscribed,
      }),
    })
      .then(async (res) => {
        if (!res.ok) {
          const json = await res.json().catch(() => null);
          throw new Error(json?.error || "Submission failed.");
        }
        // Lead captured + download opened — the measurable conversion moment.
        trackEvent("resource_download", {
          content: pdfName || (pdfUrl ? pdfUrl.split("/").pop() : undefined) || "unknown",
          form_key: determinedFormKey,
        });
        onSuccess();
      })
      .catch((err) => {
        setEmailError(err instanceof Error ? err.message : "Submission failed.");
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  return (
    <div className="flex flex-col">
      <div className="relative flex items-center justify-center mb-[24px]">
        <h2 className={`${gilroyMedium.className} text-[22px] leading-[28px] font-medium text-white not-italic text-center uppercase tracking-wide`}>
          {config?.title || title || "Request Information"}
        </h2>
      </div>

      <div className="h-px w-full bg-[rgba(255,255,255,0.1)] mb-[32px]" />

      {preview ? (
        <div className="flex flex-col gap-[8px] mb-[24px]">
          <p className="text-[11px] leading-[16px] font-medium uppercase tracking-[0.08em] text-[#6ced3f] not-italic">
            Preview
          </p>
          <p className="text-[14px] leading-[21px] font-normal text-[#a4a4a4] not-italic [word-break:break-word]">
            {preview}
          </p>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className={`${interRegular.className} flex flex-col gap-[24px] font-normal not-italic`}>
        {showNameFields ? (
          <div className="flex flex-col gap-[24px] sm:flex-row sm:gap-[18px]">
            <div className="flex min-w-0 flex-1 flex-col items-start gap-[8px]">
              <label className="text-[14px] leading-[21px] text-[#a4a4a4]">
                First Name*
              </label>
              <input
                className={FIELD_BOX}
                placeholder="Enter First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
              />
            </div>
            <div className="flex min-w-0 flex-1 flex-col items-start gap-[8px]">
              <label className="text-[14px] leading-[21px] text-[#a4a4a4]">
                Last Name*
              </label>
              <input
                className={FIELD_BOX}
                placeholder="Enter Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
              />
            </div>
          </div>
        ) : null}
        <div className="flex flex-col items-start gap-[8px]">
          <label className="text-[14px] leading-[21px] text-[#a4a4a4]">
            Business Email*
          </label>
          <input
            id={emailInputId}
            data-analytics-id={emailInputId}
            type="email"
            className={FIELD_BOX}
            placeholder="Enter Your Business Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError("");
            }}
            required
          />
          {emailError ? (
            <p className={`${interRegular.className} text-[11px] leading-[15px] text-[#ff6b6b] not-italic`} role="alert">
              {emailError}
            </p>
          ) : (
            <p className={`${interRegular.className} text-[11px] leading-[15px] text-[#a4a4a4] not-italic`}>
              {WORK_EMAIL_HELP_TEXT}
            </p>
          )}
        </div>

        {showNewsletterCheckbox ? (
        <label className="flex cursor-pointer items-center gap-[12px]">
          <span
            className={`relative flex size-[20px] shrink-0 items-center justify-center border-[0.5px] border-solid ${
              subscribed ? "border-[#6ced3f] bg-[#6ced3f]" : "border-[#4a4a4a] bg-transparent"
            }`}
          >
            {subscribed && (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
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
          <span className="text-[12px] leading-[18px] text-white">
            Sign Up for Newsletter and latest updates
          </span>
        </label>
        ) : null}

        <div className="pt-[16px] pb-[8px] flex justify-center">
          <button
            id={submitButtonId}
            data-analytics-id={submitButtonId}
            type="submit"
            disabled={isSubmitting}
            className={`${gilroyMedium.className} relative flex h-[48px] w-[180px] shrink-0 items-center justify-center text-[16px] leading-[28px] font-medium uppercase text-white shadow-[0px_42px_107px_0px_rgba(69,196,24,0.2),0px_24.721px_32.257px_0px_rgba(83,216,36,0.15),0px_10.268px_13.398px_0px_rgba(83,216,36,0.15),0px_3.714px_4.846px_0px_rgba(83,216,36,0.1)] transition-opacity hover:opacity-90 disabled:opacity-70`}
          >
            <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]" />
            <span aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]" />
            <span className="relative z-10">{isSubmitting ? "Submitting..." : config?.cta_label ?? ctaLabel ?? "Submit"}</span>
            <Corners leftSrc="/hero/corner-tag-1.svg" rightSrc="/hero/corner-tag-2.svg" className="z-20" />
          </button>
        </div>
      </form>
    </div>
  );
}

function ConfirmationStep({ onClose, config, downloadStarted, successCopy }: { onClose: () => void; config?: PopupConfig; downloadStarted?: boolean; successCopy?: { title: string; body: string; footer?: string } }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="flex flex-col items-center justify-center py-[20px] gap-[16px] text-center">
      <div className="relative size-[150px] shrink-0">
        <img loading="lazy" decoding="async"
          src={SUCCESS_IMG}
          alt="Success"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          aria-hidden
        />
      </div>

      <h2 className={`${gilroyMedium.className} text-[28px] leading-[36px] font-medium whitespace-nowrap text-white not-italic`}>
        {successCopy?.title ?? config?.success_title ?? "Thank you!"}
      </h2>

      <p className={`${interRegular.className} text-[14px] leading-[21px] font-normal text-[#a4a4a4] not-italic`}>
        {successCopy?.body ?? config?.success_text ?? (downloadStarted ? "Your download has started." : "We've received your request. The information has been sent to your email.")}
      </p>

      {successCopy?.footer ? (
        <p className={`${gilroyMedium.className} text-[18px] leading-[24px] font-medium whitespace-nowrap text-white not-italic`}>
          {successCopy.footer}
        </p>
      ) : null}
    </div>
  );
}
