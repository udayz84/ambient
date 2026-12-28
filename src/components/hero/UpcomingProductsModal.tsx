"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { gilroyMedium, interRegular } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { BOX_BORDER } from "../careers/careers-shared";
import { popupField, type PopupConfig } from "@/lib/popup";
import { validateBusinessEmail, WORK_EMAIL_HELP_TEXT } from "@/lib/business-email";

const PANEL_BG = "/form.png";
const SUCCESS_IMG = "/careers/apply-success.webp";

const MODEL_FORGE_ZIP_URL =
  "https://ambientwebasset.blob.core.windows.net/website-assets/Model_Forge_1.0.0.zip";
const MODEL_FORGE_ZIP_NAME = "Model_Forge_1.0.0.zip";

const FIELD_BOX =
  "h-[42px] w-full border-[0.5px] border-solid border-[#4a4a4a] bg-transparent px-[12px] text-[14px] leading-[21px] text-white outline-none placeholder:text-[#4a4a4a] focus:border-[rgba(255,255,255,0.5)]";

type Step = "form" | "confirmation";

// CHIP_OPTIONS removed as per request for free text input

export type UpcomingModalFormContext =
  | "datasheet"
  | "upcoming"
  | "usecase"
  | "evalkit"
  | "sdk"
  | "docs"
  | "som"
  | "som-ble"
  | "som-lte"
  | "som-waitlist"
  | "waitlist"
  | "case-study"
  | "hardware-design";

export function UpcomingProductsModal({
  isOpen,
  onClose,
  formContext = "upcoming",
  config,
  pdfUrl,
  pdfName,
  closeLabel,
  title,
  productVariant,
  hideVariantDropdown,
  tags,
  preview,
  downloadOptions,
}: {
  isOpen: boolean;
  onClose: () => void;
  formContext?: UpcomingModalFormContext;
  /** CMS form entry (page relation). Null = hardcoded fallback copy. */
  config?: PopupConfig;
  /** Optional PDF to download on successful submit. */
  pdfUrl?: string;
  pdfName?: string;
  /** Confirmation close-button label (defaults to "Back to Homepage"). */
  closeLabel?: string;
  title?: string;
  productVariant?: string;
  hideVariantDropdown?: boolean;
  tags?: string[];
  /** Optional ungated teaser text shown above the form (e.g. case-study excerpt). */
  preview?: string;
  /** Post-submit download choices (e.g. Datasheet / SDK). When present, the
   *  confirmation step renders one button per option and skips the
   *  auto-download so the visitor picks what they want. */
  downloadOptions?: Array<{ label: string; url: string; name?: string }>;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [step, setStep] = useState<Step>("form");
  const [submittedVariant, setSubmittedVariant] = useState<string | undefined>(undefined);
  const [mobileSdkEmail, setMobileSdkEmail] = useState<{ email: string; sent: boolean } | null>(null);
  const [fetchedConfig, setFetchedConfig] = useState<PopupConfig | null>(null);
  const activeConfig = config || fetchedConfig;

  useEffect(() => {
    if (!isOpen || config) return;
    const strapiBase = (process.env.NEXT_PUBLIC_STRAPI_URL || "http://127.0.0.1:1338").replace(/\/+$/, "");
    fetch(`${strapiBase}/api/popups?populate=*`)
      .then((r) => r.json())
      .then((res) => {
        const list = res?.data || [];
        const match = list.find((p: { title?: string }) => {
          const t = (p.title || "").toLowerCase();
          if (formContext === "usecase") return t.includes("use case");
          if (formContext === "evalkit") return t.includes("eval kit");
          if (formContext === "sdk") return t.includes("sdk");
          if (formContext === "docs") return t.includes("documentation") || t.includes("docs");
          if (formContext === "waitlist" || formContext === "som-waitlist") return t.includes("waitlist");
          if (formContext?.startsWith("som")) return t.includes("som");
          if (formContext === "case-study") return t.includes("case study");
          if (formContext === "upcoming") return t.includes("upcoming");
          return false;
        });
        if (match) setFetchedConfig(match);
      })
      .catch(() => {});
  }, [isOpen, config, formContext]);

  const effectiveDownloadUrl = downloadOptions?.length
    ? undefined
    : pdfUrl ?? (formContext === "sdk" ? MODEL_FORGE_ZIP_URL : formContext === "docs" ? "/Technical-Documents-Ambient-Scientific.zip" : undefined);
  const effectiveDownloadName =
    pdfName ?? (formContext === "sdk" ? MODEL_FORGE_ZIP_NAME : formContext === "docs" ? "Technical-Documents-Ambient-Scientific.zip" : undefined);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStep("form");
      setSubmittedVariant(undefined);
      setMobileSdkEmail(null);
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
    <div className="fixed inset-0 z-[100] flex items-center justify-end overflow-hidden">
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${isAnimating ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
        aria-hidden="true"
        style={{ background: "rgba(0,0,0,0.6)" }}
      />

      <div
        ref={modalRef}
        className={`relative h-full w-full md:w-[700px] shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isAnimating ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="absolute left-[10px] right-[10px] top-[10px] bottom-[10px] md:inset-0">
          <img loading="lazy" decoding="async"
            src={PANEL_BG}
            alt=""
            className="pointer-events-none absolute inset-0 block size-full max-w-none"
            aria-hidden
          />
        </div>

        {step === "form" && (
          <FormStep
            onClose={onClose}
            onSuccess={(variant) => {
              if (variant) setSubmittedVariant(variant);
              setStep("confirmation");
            }}
            onMobileSdkEmail={(info) => setMobileSdkEmail(info)}
            formContext={formContext}
            config={activeConfig}
            pdfUrl={effectiveDownloadUrl}
            pdfName={effectiveDownloadName}
            title={title}
            productVariant={productVariant}
            hideVariantDropdown={hideVariantDropdown}
            tags={tags}
            preview={preview}
          />
        )}
        {step === "confirmation" && (
          <ConfirmationStep
            onClose={onClose}
            config={activeConfig}
            downloadStarted={Boolean(effectiveDownloadUrl)}
            downloadUrl={effectiveDownloadUrl}
            downloadName={effectiveDownloadName}
            closeLabel={closeLabel}
            formContext={formContext}
            productVariant={submittedVariant ?? productVariant}
            downloadOptions={downloadOptions}
            mobileSdkEmail={mobileSdkEmail}
          />
        )}
      </div>
    </div>,
    document.body
  );
}

function FormStep({
  onClose,
  onSuccess,
  onMobileSdkEmail,
  formContext,
  config,
  pdfUrl,
  pdfName,
  title,
  productVariant,
  hideVariantDropdown,
  tags,
  preview,
}: {
  onClose: () => void;
  onSuccess: (variant?: string) => void;
  onMobileSdkEmail?: (info: { email: string; sent: boolean }) => void;
  formContext: UpcomingModalFormContext;
  config?: PopupConfig;
  pdfUrl?: string;
  pdfName?: string;
  title?: string;
  productVariant?: string;
  hideVariantDropdown?: boolean;
  tags?: string[];
  /** Ungated teaser text shown above the form (matches ProductBriefModal). */
  preview?: string;
}) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [useCaseDetails, setUseCaseDetails] = useState("");
  const [emailError, setEmailError] = useState("");
  const [subscribed, setSubscribed] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const pathname = usePathname();
  const isEvkPage = pathname?.startsWith("/dvk") || pathname?.startsWith("/evk");
  const isTechPage = pathname?.startsWith("/technology");

  const isEvalKit = formContext === "evalkit";
  const isSdk = formContext === "sdk";
  const isSom =
    formContext === "som" ||
    formContext === "som-ble" ||
    formContext === "som-lte" ||
    formContext === "som-waitlist";
  const isSomBle = formContext === "som-ble";
  const isSomLte = formContext === "som-lte";
  const somPrefix = isSomBle
    ? "som_page_som_ble_interest"
    : isSomLte
    ? "som_page_som_lte_interest"
    : "som_page_som_interest";

  const evalKitPrefix = isTechPage
    ? "technology_page_eval_kit"
    : isEvkPage
    ? "evk_page_eval_kit"
    : "product_page_eval_kit";

  const firstNameId = isEvalKit
    ? `${evalKitPrefix}_form_field_first_name`
    : isSdk
    ? "product_page_sdk_request_form_field_first_name"
    : isSom
    ? `${somPrefix}_form_field_first_name`
    : undefined;

  const lastNameId = isEvalKit
    ? `${evalKitPrefix}_form_field_last_name`
    : isSdk
    ? "product_page_sdk_request_form_field_last_name"
    : isSom
    ? `${somPrefix}_form_field_last_name`
    : undefined;

  const emailId = isEvalKit
    ? `${evalKitPrefix}_form_field_email`
    : isSdk
    ? "product_page_sdk_request_form_field_email"
    : isSom
    ? `${somPrefix}_form_field_email`
    : undefined;

  const companyId = isEvalKit
    ? `${evalKitPrefix}_form_field_company`
    : isSdk
    ? "product_page_sdk_request_form_field_company"
    : isSom
    ? `${somPrefix}_form_field_company`
    : undefined;

  const variantId = isSom ? `${somPrefix}_dropdown_module_variant` : undefined;

  const detailsId = isEvalKit
    ? isTechPage
      ? "technology_page_eval_kit_form_field_chip_name"
      : `${evalKitPrefix}_form_field_intended_application`
    : isSdk
    ? "product_page_sdk_request_form_field_chip_name"
    : isSom
    ? `${somPrefix}_form_field_intended_application`
    : undefined;

  const submitId = isEvalKit
    ? `${evalKitPrefix}_form_button_submit`
    : isSdk
    ? "product_page_sdk_request_form_button_submit"
    : isSom
    ? `${somPrefix}_form_button_submit`
    : undefined;
  const initialSomVariant: "BLE" | "LTE" =
    productVariant?.includes("LTE") || formContext === "som-lte" ? "LTE" : "BLE";
  const [somVariant, setSomVariant] = useState<"BLE" | "LTE">(initialSomVariant);

  // Only the BLE/LTE family-card drawers carry a module variant; the plain
  // "som" and "som-waitlist" drawers are generic (no chip, no variant payload).
  const isSomVariant = isSomBle || isSomLte;
  const resolvedVariant = isSomVariant
    ? (somVariant === "LTE" ? "SOM (LTE)" : "SOM (BLE)")
    : productVariant;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const emailValidation = validateBusinessEmail(email);
    if (!emailValidation.valid) {
      setEmailError(emailValidation.error!);
      return;
    }
    setEmailError("");

    setIsSubmitting(true);

    try {
      // Map formContext to Mailchimp form key
      const formKeyMap: Record<string, string> = {
        datasheet: "product-datasheet",
        upcoming: "upcoming-products",
        usecase: "upcoming-usecase",
        evalkit: "upcoming-evalkit",
        sdk: "upcoming-sdk",
        docs: "developer-docs",
        som: "upcoming-som",
        "som-ble": "upcoming-som-ble",
        "som-lte": "upcoming-som-lte",
        "som-waitlist": "upcoming-som-waitlist",
        waitlist: "upcoming-waitlist",
        "case-study": "case-study",
        "hardware-design": "upcoming-hardware-design",
      };
      let formKey = formKeyMap[formContext] || "upcoming-products";
      if (isSomVariant) {
        formKey = somVariant === "LTE" ? "upcoming-som-lte" : "upcoming-som-ble";
      }

      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        keepalive: true,
        body: JSON.stringify({
          email,
          formKey,
          firstName: firstName || undefined,
          lastName: lastName || undefined,
          company: formContext === "evalkit" && company.trim() ? company.trim() : undefined,
          product: resolvedVariant,
          variant: isSomVariant ? somVariant : undefined,
          documentName: pdfName || undefined,
          formTitle: config?.title || title || undefined,
          sourcePage: pathname || undefined,
          popupId: config?.documentId,
          consent: subscribed,
          details: useCaseDetails.trim() || undefined,
          tags: tags?.length ? tags : undefined,
        }),
      });

      if (!res.ok) {
        const json = await res.json().catch(() => null);
        throw new Error(json?.error || "Submission failed. Please try again.");
      }

      // Once a visitor fills the case-study gate, remember them — every later
      // "READ CASE STUDY" click (any page) opens the PDF without the form.
      if (formContext === "case-study") {
        try { localStorage.setItem("as_case_study_unlocked", "1"); } catch {}
      }

      // On phones the ModelForge SDK is a 1.55 GB Windows installer — email
      // the download link instead of starting the download (desktop keeps the
      // automatic download).
      const skipMobileDownload =
        formContext === "sdk" &&
        typeof window !== "undefined" &&
        window.matchMedia("(max-width: 599px)").matches;

      // Trigger file download (ZIP or PDF) upon successful submission in a new context without navigating the page
      if (pdfUrl && !skipMobileDownload) {
        const isZip = pdfUrl.endsWith(".zip");
        if (isZip) {
          const a = document.createElement("a");
          a.href = pdfUrl;
          a.download = pdfName ?? "";
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          document.body.appendChild(a);
          a.click();
          a.remove();
        } else {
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
      }

      if (skipMobileDownload) {
        try {
          const linkRes = await fetch("/api/email-download-link", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, file: "sdk" }),
          });
          const linkJson = await linkRes.json().catch(() => null);
          onMobileSdkEmail?.({ email, sent: Boolean(linkRes.ok && linkJson?.ok) });
        } catch {
          onMobileSdkEmail?.({ email, sent: false });
        }
      }

      onSuccess(resolvedVariant);
    } catch (err) {
      setEmailError(err instanceof Error ? err.message : "Submission failed. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="absolute left-[20px] top-[20px] md:left-[40px] md:top-[30px] flex h-[48px] items-center gap-[15px] md:gap-[25px]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Back"
          className={`relative flex size-[44px] shrink-0 cursor-pointer items-center justify-center ${BOX_BORDER}`}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
          <Corners leftSrc="/careers/corner-menu-tl.svg" rightSrc="/careers/corner-menu-tr.svg" />
        </button>
        <h2 className={`${gilroyMedium.className} text-[16px] md:text-[22px] leading-[normal] font-medium text-white not-italic`}>
          {title ?? config?.title ?? (
            formContext === "usecase"
              ? "Discuss Your Use Case"
              : formContext === "evalkit"
              ? "Request An Eval Kit"
              : formContext === "sdk"
              ? "Request The SDK"
              : formContext === "docs"
              ? "Access Developer Documentation"
              : formContext === "som"
              ? "Register SOM Interest"
              : formContext === "som-ble"
              ? "Register SOM (BLE) Interest"
              : formContext === "som-lte"
              ? "Register SOM (LTE) Interest"
              : formContext === "som-waitlist"
              ? "Join the SOM Waitlist"
              : formContext === "waitlist"
              ? "Join The Waitlist"
              : formContext === "case-study"
              ? "Read The Case Study"
              : "Sign Up For Upcoming Products"
          )}
        </h2>
      </div>

      <div className="absolute left-0 top-[80px] md:top-[108px] h-px w-full bg-[rgba(255,255,255,0.1)]" />

      <form
        onSubmit={handleSubmit}
        className={`${interRegular.className} absolute bottom-[40px] left-[20px] right-[20px] top-[100px] md:bottom-[40px] md:left-[40px] md:right-[40px] md:top-[138px] flex flex-col gap-[24px] overflow-y-auto pr-[8px] font-normal not-italic`}
      >
        <input type="text" name="website_hp" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        {preview ? (
          <div className="flex flex-col gap-[8px]">
            <p className="text-[11px] leading-[16px] font-medium uppercase tracking-[0.08em] text-[#6ced3f] not-italic">
              Preview
            </p>
            <p className="text-[14px] leading-[21px] font-normal text-[#a4a4a4] not-italic [word-break:break-word]">
              {preview}
            </p>
          </div>
        ) : null}
        {resolvedVariant && (
          <div className="flex items-center gap-2">
            <span className="text-[12px] uppercase tracking-wider text-[#a8ed90]">
              [ Module: {resolvedVariant} ]
            </span>
          </div>
        )}

        <div className="flex flex-col md:flex-row gap-[18px]">
          <Field label={popupField(config, "first_name")?.label ?? "First Name*"} className="min-w-0 flex-1">
            <input
              id={firstNameId}
              data-analytics-id={firstNameId}
              className={FIELD_BOX}
              placeholder={popupField(config, "first_name")?.placeholder ?? "Enter First Name"}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </Field>
          <Field label={popupField(config, "last_name")?.label ?? "Last Name*"} className="min-w-0 flex-1">
            <input
              id={lastNameId}
              data-analytics-id={lastNameId}
              className={FIELD_BOX}
              placeholder={popupField(config, "last_name")?.placeholder ?? "Enter Last Name"}
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </Field>
        </div>

        <Field label="Business Email*" className="w-full">
          <input
            id={emailId}
            data-analytics-id={emailId}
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
            <p className={`${interRegular.className} mt-[4px] text-[11px] leading-[15px] text-[#ff6b6b] not-italic`} role="alert">
              {emailError}
            </p>
          ) : (
            <p className={`${interRegular.className} mt-[4px] text-[11px] leading-[15px] text-[#a4a4a4] not-italic`}>
              {WORK_EMAIL_HELP_TEXT}
            </p>
          )}
        </Field>

        {formContext === "evalkit" ? (
          <Field label="Company*" className="w-full">
            <input
              className={FIELD_BOX}
              placeholder="Enter Your Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              required
            />
          </Field>
        ) : null}

        {formContext === "evalkit" || formContext === "usecase" ? (
          <Field
            label={formContext === "evalkit" ? "Use case" : "Tell us about your use case"}
            className="w-full"
          >
            <textarea
              className="h-[90px] w-full resize-none border-[0.5px] border-solid border-[#4a4a4a] bg-transparent px-[12px] py-[12px] text-[14px] leading-[21px] text-white outline-none placeholder:text-[#4a4a4a] focus:border-[rgba(255,255,255,0.5)]"
              placeholder={formContext === "evalkit" ? "Tell us about your use case" : "Describe your use case"}
              value={useCaseDetails}
              onChange={(e) => setUseCaseDetails(e.target.value)}
            />
          </Field>
        ) : null}

        {formContext === "usecase" ? (
          <Field label="Tell us about your use case" className="w-full">
            <textarea
              className="h-[90px] w-full resize-none border-[0.5px] border-solid border-[#4a4a4a] bg-transparent px-[12px] py-[12px] text-[14px] leading-[21px] text-white outline-none placeholder:text-[#4a4a4a] focus:border-[rgba(255,255,255,0.5)]"
              placeholder="Describe your use case"
              value={useCaseDetails}
              onChange={(e) => setUseCaseDetails(e.target.value)}
            />
          </Field>
        ) : null}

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

        <div className="pt-[8px]">
          <button
            id={submitId}
            data-analytics-id={submitId}
            type="submit"
            disabled={isSubmitting}
            className={`${gilroyMedium.className} relative flex h-[48px] w-[140px] shrink-0 items-center justify-center text-[16px] leading-[28px] font-medium uppercase text-white shadow-[0px_42px_107px_0px_rgba(69,196,24,0.2),0px_24.721px_32.257px_0px_rgba(83,216,36,0.15),0px_10.268px_13.398px_0px_rgba(83,216,36,0.15),0px_3.714px_4.846px_0px_rgba(83,216,36,0.1)] transition-opacity hover:opacity-90 disabled:opacity-70`}
          >
            <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]" />
            <span aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]" />
            <span className="relative z-10">{isSubmitting ? "Submitting..." : config?.cta_label ?? "Submit"}</span>
            <Corners leftSrc="/hero/corner-tag-1.svg" rightSrc="/hero/corner-tag-2.svg" className="z-20" />
          </button>
        </div>
      </form>
    </>
  );
}

/** Shared download trigger — zips download via anchor, everything else opens
 *  in a new tab (with an anchor fallback if the popup is blocked). */
function triggerDownload(url: string, name?: string) {
  if (typeof window === "undefined") return;
  const isZip = url.endsWith(".zip");
  if (isZip) {
    const a = document.createElement("a");
    a.href = url;
    a.download = name ?? "";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();
    return;
  }
  try {
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) {
      const a = document.createElement("a");
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  } catch {
    const a = document.createElement("a");
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }
}

function ConfirmationStep({
  onClose,
  config,
  downloadStarted,
  downloadUrl,
  downloadName,
  closeLabel,
  formContext,
  productVariant,
  downloadOptions,
  mobileSdkEmail,
}: {
  onClose: () => void;
  config?: PopupConfig;
  downloadStarted?: boolean;
  downloadUrl?: string;
  downloadName?: string;
  closeLabel?: string;
  formContext?: string;
  productVariant?: string;
  downloadOptions?: Array<{ label: string; url: string; name?: string }>;
  mobileSdkEmail?: { email: string; sent: boolean } | null;
}) {
  const resolvedVariant =
    productVariant ??
    (formContext === "som-ble" ? "SOM (BLE)" : formContext === "som-lte" ? "SOM (LTE)" : undefined);

  return (
    <>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-[20px] top-[20px] md:right-[40px] md:top-[30px] flex size-[44px] items-center justify-center text-white"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </svg>
      </button>

      <div className="absolute left-1/2 top-[calc(50%-27.5px)] flex w-full px-[20px] md:px-0 md:w-[620px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[24px]">
        <div className="relative size-[250px] shrink-0">
          <img loading="lazy" decoding="async"
            src={SUCCESS_IMG}
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            aria-hidden
          />
        </div>

        <h2 className={`${gilroyMedium.className} text-center text-[30px] md:text-[38px] leading-[40px] md:leading-[47px] font-medium whitespace-nowrap text-white not-italic`}>
          {/* SDK success copy is fixed per client spec — CMS popups carry generic
              newsletter copy that must not override the download-ready message. */}
          {formContext === "sdk"
            ? mobileSdkEmail
              ? "Thank you!"
              : "Your download is ready!"
            : config?.success_title ?? (
            formContext === "docs"
              ? "Thank you!"
              : formContext === "case-study"
              ? "Thank you!"
              : formContext === "evalkit" || formContext === "usecase" || formContext === "hardware-design"
              ? "Thank you for your interest!"
              : formContext === "som-waitlist"
              ? "Thank you for joining the waitlist!"
              : "Thank you for signing up!"
          )}
        </h2>

        <p className={`${interRegular.className} w-full md:w-[540px] text-center text-[12px] leading-[18px] font-normal text-[#a4a4a4] not-italic`}>
          {formContext === "sdk" ? (
            downloadOptions?.length
              ? "Thanks! Choose what you’d like to download below."
              : mobileSdkEmail
              ? mobileSdkEmail.sent
                ? `We’ve emailed the download link to ${mobileSdkEmail.email}. It’s a 1.55 GB Windows installer, so it’s best opened on a computer.`
                : "We’ve received your request. We’ll email you the download link shortly."
              : downloadStarted
              ? "Your download has started. ModelForge SDK (1.55 GB) is downloading to your device."
              : "We’ve received your request. We’ll email you the download link shortly."
          ) : (
            config?.success_text ?? (downloadOptions?.length
              ? "Thanks! Choose what you’d like to download below."
              : downloadStarted
              ? (formContext === "docs"
                  ? "Your developer documentation (ZIP) is downloading to your device."
                  : formContext === "datasheet"
                  ? "Your datasheet is opening in a new tab."
                  : "Your case study PDF is opening in a new tab.")
              : resolvedVariant
              ? `We’ve received your interest in ${resolvedVariant}. Our team will keep you updated on availability and news.`
              : formContext === "usecase"
              ? "Someone from our team will connect with you shortly to discuss your use case."
              : formContext === "evalkit" || formContext === "hardware-design"
              ? "Someone from our team will connect with you shortly to help with your evaluation kit and use case."
              : formContext === "som"
              ? "We’ve received your interest in our System on Module (SOM). Our team will keep you updated on availability and news."
              : formContext === "som-waitlist"
              ? "You’re on the SOM waitlist. Our team will keep you updated on availability and news."
              : "We’ve received your interest. Our team will keep you updated on the latest news and availability for our upcoming products.")
          )}
        </p>

        {formContext === "sdk" && (downloadStarted || mobileSdkEmail) ? (
          <p className={`${interRegular.className} text-[12px] leading-[18px] font-normal text-[#8a8a8a] not-italic`}>
            {MODEL_FORGE_ZIP_NAME} · 1.55 GB · Windows installer
          </p>
        ) : null}

        <p className={`${gilroyMedium.className} w-full md:w-[540px] text-center text-[22px] leading-[28px] font-medium text-white not-italic`}>
          {downloadOptions?.length
            ? "Happy building!"
            : formContext === "sdk" && (downloadStarted || mobileSdkEmail)
            ? "Happy building!"
            : downloadStarted
            ? "Enjoy the read!"
            : "Stay tuned!"}
        </p>

        {downloadOptions?.length ? (
          <div className="flex flex-col items-center gap-[12px]">
            {downloadOptions.map((option) => (
              <button
                key={option.label}
                type="button"
                onClick={() => triggerDownload(option.url, option.name)}
                className={`${gilroyMedium.className} relative flex h-[48px] w-[260px] shrink-0 cursor-pointer items-center justify-center gap-[10px] border border-white/20 bg-[rgba(226,241,202,0.12)] px-[20px] py-[10px] transition-colors hover:bg-[rgba(226,241,202,0.2)]`}
              >
                <svg
                  className="size-[16px] shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <span className="text-[14px] leading-[28px] font-medium uppercase whitespace-nowrap text-white">
                  {option.label}
                </span>
              </button>
            ))}
          </div>
        ) : null}

        {downloadStarted && downloadUrl && (
          <a
            href={downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            download={downloadUrl.endsWith(".pdf") ? undefined : downloadName}
            className="text-[13px] text-[#86efac] underline underline-offset-4 hover:text-[#bbf7d0] transition-colors cursor-pointer"
          >
            {downloadUrl.endsWith(".pdf")
              ? "Click here if the PDF didn't open automatically"
              : "Click here if the download didn't start automatically"}
          </a>
        )}

        <button
          onClick={onClose}
          type="button"
          className={`${gilroyMedium.className} relative flex h-[48px] w-[200px] shrink-0 items-center justify-center text-[16px] leading-[28px] font-medium uppercase text-white shadow-[0px_42px_107px_0px_rgba(69,196,24,0.2),0px_24.721px_32.257px_0px_rgba(83,216,36,0.15),0px_10.268px_13.398px_0px_rgba(83,216,36,0.15),0px_3.714px_4.846px_0px_rgba(83,216,36,0.1)] transition-opacity hover:opacity-90`}
        >
          <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]" />
          <span aria-hidden className="pointer-events-none absolute inset-0 shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]" />
          <span className="relative z-10">{closeLabel ?? (formContext === "som" || formContext === "som-ble" || formContext === "som-lte" || formContext === "som-waitlist" ? "Back to SOM page" : "Back to Homepage")}</span>
          <Corners leftSrc="/hero/corner-tag-1.svg" rightSrc="/hero/corner-tag-2.svg" className="z-20" />
        </button>
      </div>
    </>
  );
}

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col items-start gap-[8px] ${className}`}>
      <label className="text-[14px] leading-[21px] text-white">
        {label}
      </label>
      {children}
    </div>
  );
}
