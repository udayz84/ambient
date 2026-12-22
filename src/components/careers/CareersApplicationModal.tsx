"use client";
/* eslint-disable @typescript-eslint/no-explicit-any, react-hooks/set-state-in-effect */

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gilroyMedium, gilroySemiBold, interLight, interRegular } from "../hero/fonts";
import { BOX_BORDER } from "./careers-shared";
import { Corners } from "../shared/Corners";

const PANEL_BG = "/form.png";
const SUCCESS_IMG = "/careers/apply-success.webp";

/** Country calling codes for the phone field (India default). */
const CALLING_CODES = [
  { value: "+91", label: "+91 India" },
  { value: "+1", label: "+1 USA / Canada" },
  { value: "+44", label: "+44 United Kingdom" },
  { value: "+61", label: "+61 Australia" },
  { value: "+49", label: "+49 Germany" },
  { value: "+33", label: "+33 France" },
  { value: "+31", label: "+31 Netherlands" },
  { value: "+971", label: "+971 UAE" },
  { value: "+966", label: "+966 Saudi Arabia" },
  { value: "+65", label: "+65 Singapore" },
  { value: "+60", label: "+60 Malaysia" },
  { value: "+62", label: "+62 Indonesia" },
  { value: "+63", label: "+63 Philippines" },
  { value: "+81", label: "+81 Japan" },
  { value: "+86", label: "+86 China" },
  { value: "+852", label: "+852 Hong Kong" },
  { value: "+82", label: "+82 South Korea" },
  { value: "+27", label: "+27 South Africa" },
  { value: "+20", label: "+20 Egypt" },
  { value: "+52", label: "+52 Mexico" },
  { value: "+55", label: "+55 Brazil" },
  { value: "+39", label: "+39 Italy" },
  { value: "+34", label: "+34 Spain" },
];

const GREEN_CTA_SHADOW =
  "shadow-[0px_42px_107px_0px_rgba(69,196,24,0.2),0px_24.721px_32.257px_0px_rgba(83,216,36,0.15),0px_10.268px_13.398px_0px_rgba(83,216,36,0.15),0px_3.714px_4.846px_0px_rgba(83,216,36,0.1)]";

type Step = "description" | "form" | "confirmation";

export function CareersApplicationModal({
  isOpen,
  onClose,
  jobTitle,
  location,
  roles,
  jobDescription,
  config,
  initialStep,
}: {
  isOpen: boolean;
  onClose: () => void;
  jobTitle?: string;
  location?: string;
  roles?: string[];
  /** Popup entry (careers-page application_form): success copy + recipients. */
  config?: any;
  jobDescription?: {
    about_role?: string;
    responsibilities?: string;
    perks_benefits?: string;
  };
  initialStep?: Step;
}) {
  const modalRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);
  const [mounted, setMounted] = useState(false);
  const defaultStep: Step =
    initialStep || (jobTitle === "General Application" ? "form" : "description");
  const [step, setStep] = useState<Step>(defaultStep);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    if (isOpen) {
      setStep(defaultStep);
      setShouldRender(true);
      timeoutId = setTimeout(() => setIsAnimating(true), 50);
    } else {
      setIsAnimating(false);
      timeoutId = setTimeout(() => setShouldRender(false), 300);
    }

    return () => clearTimeout(timeoutId);
  }, [isOpen, defaultStep]);

  useEffect(() => {
    if (!isOpen) return;

    // Pause locomotiveScroll / lenis so the background page is completely frozen
    const ls = (window as unknown as { locomotiveScroll?: any }).locomotiveScroll;
    if (ls && typeof ls.stop === "function") {
      ls.stop();
    } else if (ls?.lenisInstance && typeof ls.lenisInstance.stop === "function") {
      ls.lenisInstance.stop();
    }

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

      // Resume locomotiveScroll / lenis
      if (ls && typeof ls.start === "function") {
        ls.start();
      } else if (ls?.lenisInstance && typeof ls.lenisInstance.start === "function") {
        ls.lenisInstance.start();
      }
    };
  }, [isOpen, onClose]);

  if (!mounted || !shouldRender) return null;

  const handleClose = () => {
    onClose();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-end overflow-hidden"
      data-lenis-prevent="true"
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 transition-opacity duration-300 ${isAnimating ? "opacity-100" : "opacity-0"}`}
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Panel — 700 x 800 shaped container (form.png defines the silhouette via its alpha channel); shared across all steps, slides in from the right */}
      <div
        ref={modalRef}
        data-lenis-prevent="true"
        onWheel={(e) => e.stopPropagation()}
        className={`relative h-full w-full md:h-[800px] md:w-[700px] shrink-0 overflow-hidden transition-all duration-300 ease-out ${isAnimating ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"}`}
      >
        {/* Background — Rectangle 1618873545 */}
        <img loading="lazy" decoding="async"
          src={PANEL_BG}
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          aria-hidden
        />

        {step === "description" && (
          <DescriptionStep
            jobTitle={jobTitle}
            location={location}
            onApply={() => setStep("form")}
            onClose={handleClose}
            jobDescription={jobDescription}
          />
        )}

        {step === "form" && (
          <FormStep
            jobTitle={jobTitle}
            location={location}
            roles={roles}
            onClose={handleClose}
            onSubmit={() => setStep("confirmation")}
            config={config}
          />
        )}

        {step === "confirmation" && <ConfirmationStep onClose={handleClose} config={config} />}
      </div>
    </div>,
    document.body
  );
}

/* ----------------------------- Description ----------------------------- */

function DescriptionStep({
  jobTitle,
  location,
  onApply,
  onClose,
  jobDescription,
}: {
  jobTitle?: string;
  location?: string;
  onApply: () => void;
  onClose: () => void;
  jobDescription?: {
    about_role?: string;
    responsibilities?: string;
    perks_benefits?: string;
  };
}) {
  const aboutRole = jobDescription?.about_role || "Lead the strategy, roadmap, and execution of next-generation Edge AI semiconductor products, collaborating with engineering, AI, software, and business teams to deliver innovative solutions. Define product requirements, prioritize features, analyze market trends, and drive successful product launches. Work closely with customers and stakeholders to ensure Ambient Scientific's ultra-low-power AI processors meet evolving industry needs while accelerating the adoption of intelligent edge computing technologies.";
  
  const responsibilities = jobDescription?.responsibilities
    ? jobDescription.responsibilities.split("\n").filter((l) => l.trim())
    : [
        "Define and execute the product vision, strategy, and roadmap for Ambient Scientific's Edge AI and semiconductor solutions.",
        "Gather customer, partner, and market insights to identify product opportunities and drive innovation.",
        "Collaborate with hardware, AI, firmware, and software engineering teams throughout the product lifecycle.",
        "Translate business goals into clear product requirements, user stories, and technical specifications.",
        "Prioritize features, manage product backlogs, and ensure timely delivery of high-impact releases.",
        "Work closely with sales, marketing, and business development teams to support product positioning, launches, and customer engagements.",
        "Monitor industry trends, competitive landscape, and emerging AI technologies to maintain product leadership.",
        "Define and track product KPIs, analyze performance metrics, and continuously optimize product success.",
      ];

  const perks = jobDescription?.perks_benefits
    ? jobDescription.perks_benefits.split("\n").filter((l) => l.trim())
    : [
        "Competitive salary with performance-based incentives and long-term career growth opportunities.",
        "Work on cutting-edge Edge AI and semiconductor technologies alongside industry experts.",
        "Collaborative, innovation-driven culture with opportunities to influence product strategy and business decisions.",
        "Comprehensive health benefits, paid time off, and flexible work arrangements to support work-life balance.",
        "Access to continuous learning, technical training, conferences, and professional development programs.",
      ];

  return (
    <>
      <PanelHeader
        jobTitle={jobTitle}
        location={location}
        onClose={onClose}
        cta={
          <GreenCta label="Apply Now" width="w-[140px]" onClick={onApply} />
        }
      />
      <Divider />

      <div
        data-lenis-prevent="true"
        onWheel={(e) => e.stopPropagation()}
        className={`${interRegular.className} custom-scrollbar absolute bottom-[40px] left-[20px] right-[20px] top-[100px] md:bottom-[80px] md:left-[40px] md:right-[40px] md:top-[143px] flex flex-col gap-[24px] overflow-y-auto overscroll-contain pb-[20px] pr-[8px] font-normal text-[#a4a4a4] not-italic`}
      >
        <section className="flex flex-col gap-[10px]">
          <h3 className="text-[20px] leading-[27px] font-normal text-white">About the Role</h3>
          <p className="text-[12px] leading-[18px]">{aboutRole}</p>
        </section>

        <section className="flex flex-col gap-[10px]">
          <h3 className="text-[20px] leading-[27px] font-normal text-white">Key Responsibilities</h3>
          <ul className="block list-disc text-[12px] leading-[18px]">
            {responsibilities.map((item, i) => (
              <li key={i} className="ms-[18px] leading-[18px]">{item}</li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-[10px]">
          <h3 className="text-[20px] leading-[27px] font-normal text-white">Perks and Benefits</h3>
          <ul className="block list-disc text-[12px] leading-[18px]">
            {perks.map((item, i) => (
              <li key={i} className="ms-[18px] leading-[18px]">{item}</li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}

/* -------------------------------- Form --------------------------------- */

const FIELD_BOX =
  "h-[42px] w-full border-[0.5px] border-solid border-[#4a4a4a] bg-transparent px-[12px] text-[14px] leading-[21px] text-white outline-none placeholder:text-[#4a4a4a] focus:border-[rgba(255,255,255,0.5)]";

function Field({
  label,
  children,
  className = "w-full",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-[5px] ${className}`}>
      <span className={`${interRegular.className} text-[12px] leading-[18px] font-normal text-white not-italic`}>
        {label}
      </span>
      {children}
    </div>
  );
}

function FormStep({
  jobTitle,
  location,
  roles,
  onClose,
  onSubmit,
  config,
}: {
  jobTitle?: string;
  location?: string;
  roles?: string[];
  onClose: () => void;
  onSubmit: () => void;
  config?: any;
}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [callingCode, setCallingCode] = useState("");
  const [phone, setPhone] = useState("");
  const [role, setRole] = useState(jobTitle || "Senior Product Manager");
  const [otherRole, setOtherRole] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [coverLetter, setCoverLetter] = useState("");
  const [consent, setConsent] = useState(false);
  const [subscribed, setSubscribed] = useState(true);
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const roleOptions = Array.from(new Set([jobTitle || "Senior Product Manager", ...(roles ?? [])]));

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setErrorMessage("");

    if (!callingCode) {
      setStatus("error");
      setErrorMessage("Please select your country calling code.");
      return;
    }

    const formData = new FormData();
    formData.append("fullName", fullName);
    formData.append("email", email);
    formData.append("phone", `${callingCode}${phone}`);
    formData.append("role", role);
    formData.append("otherRole", otherRole);
    formData.append("coverLetter", coverLetter);
    formData.append("consent", String(consent));
    formData.append("subscribed", String(subscribed));
    if (resumeFile) formData.append("resume", resumeFile);
    if (config?.documentId) formData.append("popupId", String(config.documentId));

    try {
      const res = await fetch("/api/job-applicants", { method: "POST", body: formData });
      const payload = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        throw new Error(payload.error || "Could not submit your application.");
      }
      onSubmit();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  const submitting = status === "submitting";

  return (
    <>
      <PanelHeader jobTitle={jobTitle} location={location} onClose={onClose} />
      <Divider />

      <form
        data-lenis-prevent="true"
        onWheel={(e) => e.stopPropagation()}
        onSubmit={handleSubmit}
        className={`${interRegular.className} absolute bottom-[40px] left-[20px] right-[20px] top-[100px] md:bottom-[40px] md:left-[40px] md:right-[40px] md:top-[138px] flex flex-col gap-[24px] overflow-y-auto overscroll-contain pr-[8px] font-normal not-italic`}
      >
        {/* Full name */}
        <Field label="Full name*">
          <input
            className={FIELD_BOX}
            placeholder="Enter Your Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </Field>

        {/* Email + Phone */}
        <div className="flex flex-col md:flex-row gap-[18px]">
          <Field label="Email*" className="min-w-0 flex-1">
            <input
              type="email"
              className={FIELD_BOX}
              placeholder="Enter Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Field>
          <Field label="Phone Number*" className="min-w-0 flex-1">
            <div className="flex h-[42px] w-full items-center gap-[6px] border-[0.5px] border-solid border-[#4a4a4a] bg-transparent px-[12px] focus-within:border-[rgba(255,255,255,0.5)]">
              <div className="relative flex shrink-0 items-center gap-[2px]">
                <img loading="lazy" decoding="async"
                  src="/careers/chevron-down.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="size-[24px] shrink-0"
                  aria-hidden
                />
                <select
                  aria-label="Country calling code"
                  className="absolute inset-0 cursor-pointer appearance-none bg-transparent opacity-0"
                  value={callingCode}
                  onChange={(e) => setCallingCode(e.target.value)}
                >
                  <option value="" disabled className="bg-[#121212] text-white">
                    Code
                  </option>
                  {CALLING_CODES.map((code) => (
                    <option key={code.value} value={code.value} className="bg-[#121212] text-white">
                      {code.label}
                    </option>
                  ))}
                </select>
                <span className={`text-[14px] leading-[21px] ${callingCode ? "text-white" : "text-[#4a4a4a]"}`}>
                  {callingCode || "Code"}
                </span>
              </div>
              <span className="h-[18px] w-px shrink-0 bg-[#4a4a4a]" aria-hidden />
              <input
                className="min-w-0 flex-1 bg-transparent text-[14px] leading-[21px] text-white outline-none placeholder:text-[#4a4a4a]"
                placeholder="Enter Your Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
          </Field>
        </div>

        {/* Role applying for + Didn't find a role */}
        <div className="flex flex-col md:flex-row gap-[18px]">
          <Field label="Role applying for*" className="min-w-0 flex-1">
            <div className="relative h-[42px] w-full border-[0.5px] border-solid border-[#4a4a4a] bg-transparent focus-within:border-[rgba(255,255,255,0.5)]">
              <select
                className={`${interRegular.className} h-full w-full appearance-none bg-transparent px-[12px] pr-[40px] text-[14px] leading-[21px] font-normal text-white outline-none not-italic`}
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                {roleOptions.map((r) => (
                  <option key={r} value={r} className="bg-[#121212] text-white">
                    {r}
                  </option>
                ))}
              </select>
              <img loading="lazy" decoding="async"
                src="/careers/chevron-down.svg"
                alt=""
                width={24}
                height={24}
                className="pointer-events-none absolute right-[9px] top-1/2 size-[24px] -translate-y-1/2"
                aria-hidden
              />
            </div>
          </Field>
          <Field label="Didn’t find a role" className="min-w-0 flex-1">
            <input
              className={FIELD_BOX}
              placeholder="Enter Role"
              value={otherRole}
              onChange={(e) => setOtherRole(e.target.value)}
            />
          </Field>
        </div>

        {/* Upload CV */}
        <Field label="Upload CV*" className="w-full md:w-[301px]">
          <label className="relative flex h-[42px] w-full cursor-pointer items-center justify-between border-[0.5px] border-solid border-[#4a4a4a] bg-transparent px-[12px] focus-within:border-[rgba(255,255,255,0.5)]">
            <span
              className={`truncate text-[14px] leading-[21px] ${resumeFile ? "text-white" : "text-[#4a4a4a]"}`}
            >
              {resumeFile?.name || "Upload CV here"}
            </span>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#a4a4a4"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-[24px] shrink-0"
              aria-hidden
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <input
              type="file"
              className="hidden"
              disabled={submitting}
              onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
            />
          </label>
        </Field>

        {/* Cover Letter */}
        <Field label="Cover Letter">
          <textarea
            className="h-[90px] w-full resize-none border-[0.5px] border-solid border-[#4a4a4a] bg-transparent px-[12px] py-[12px] text-[14px] leading-[21px] text-white outline-none placeholder:text-[#4a4a4a] focus:border-[rgba(255,255,255,0.5)]"
            placeholder="Enter your letter (if any)"
            value={coverLetter}
            onChange={(e) => setCoverLetter(e.target.value)}
          />
        </Field>

        {/* Newsletter opt-in */}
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

        {/* Consent + Submit */}
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-[18px] md:gap-[18px]">
          <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-[12px]">
            <span
              className={`relative flex size-[20px] shrink-0 items-center justify-center border-[0.5px] border-solid ${
                consent ? "border-[#6ced3f] bg-[#6ced3f]" : "border-[#4a4a4a] bg-transparent"
              }`}
            >
              {consent && (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
              <input
                type="checkbox"
                className="absolute inset-0 cursor-pointer opacity-0"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
              />
            </span>
            <span className="text-[12px] leading-[18px] text-white">
              By submitting the above form, you consent to our{" "}
              <span className="underline underline-offset-2">Terms and Conditions</span>.
            </span>
          </label>

          <GreenCta
            label={submitting ? "Submitting…" : "Submit"}
            width="w-[140px]"
            type="submit"
            disabled={submitting}
          />
        </div>

        {status === "error" && (
          <p className="text-[12px] leading-[18px] font-normal text-[#ff6b6b] not-italic">
            {errorMessage}
          </p>
        )}
      </form>
    </>
  );
}

/* ----------------------------- Confirmation ---------------------------- */

function ConfirmationStep({ onClose, config }: { onClose: () => void; config?: any }) {
  return (
    <>
      {/* Close (X) — top right */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-[20px] top-[20px] md:right-[40px] md:top-[40px] flex size-[40px] shrink-0 cursor-pointer items-center justify-center"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </svg>
      </button>

      <div className="absolute left-1/2 top-[calc(50%-27.5px)] flex w-full px-[20px] md:px-0 md:w-[620px] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[24px]">
        {/* Success illustration */}
        <div className="relative size-[250px] shrink-0">
          <img loading="lazy" decoding="async"
            src={SUCCESS_IMG}
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
            aria-hidden
          />
        </div>

        <h2 className={`${gilroyMedium.className} text-center text-[30px] md:text-[38px] leading-[40px] md:leading-[47px] font-medium whitespace-nowrap text-white not-italic`}>
          {config?.success_title ?? "Thank you for applying!"}
        </h2>

        <p className={`${interRegular.className} w-full md:w-[540px] text-center text-[12px] leading-[18px] font-normal text-[#a4a4a4] not-italic`}>
          {config?.success_text ?? "We've received your application and truly appreciate your interest in this opportunity. Our team will review your profile and get in touch if your experience aligns with our requirements."}
        </p>

        <p className={`${gilroyMedium.className} w-full md:w-[540px] text-center text-[22px] leading-[28px] font-medium text-white not-italic`}>
          Stay tuned and best of luck!
        </p>

        <GreenCta
          label="Back to Homepage"
          width="w-[200px]"
          href="/"
          onClick={onClose}
        />
      </div>
    </>
  );
}

/* ------------------------------ Shared bits ----------------------------- */

function PanelHeader({
  jobTitle,
  location = "Bengaluru",
  onClose,
  cta,
}: {
  jobTitle?: string;
  location?: string;
  onClose: () => void;
  cta?: React.ReactNode;
}) {
  return (
    <div
      className={`absolute left-[20px] top-[20px] md:left-[40px] md:top-[30px] flex h-[48px] items-center ${cta ? "w-[calc(100%-40px)] md:w-[620px] justify-between" : "gap-[15px] md:gap-[25px]"}`}
    >
      <div className="flex h-full min-w-0 items-center gap-[15px] md:gap-[25px]">
        <MenuButton onClick={onClose} />
        <div className="flex h-full min-w-0 flex-col justify-between">
          <h2
            className={`${gilroyMedium.className} truncate text-[16px] md:text-[22px] leading-[normal] md:leading-[28px] font-medium text-white not-italic [word-break:break-word]`}
          >
            {jobTitle || "Senior Product Manager"}
          </h2>
          <div
            className={`${interLight.className} flex gap-[10px] md:gap-[20px] text-[10px] leading-[15px] font-light text-white not-italic`}
          >
            {jobTitle !== "General Application" && <span>10+ Years Experience</span>}
            <span>{location || "Bengaluru"}</span>
          </div>
        </div>
      </div>
      {cta}
    </div>
  );
}

function Divider() {
  return <div className="absolute left-0 top-[80px] md:top-[108px] h-px w-full bg-[rgba(255,255,255,0.1)]" />;
}

function MenuButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Back"
      className={`relative flex size-[44px] shrink-0 cursor-pointer items-center justify-center ${BOX_BORDER}`}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M19 12H5" />
        <path d="M12 19l-7-7 7-7" />
      </svg>
      <Corners leftSrc="/careers/corner-menu-tl.svg" rightSrc="/careers/corner-menu-tr.svg" />
    </button>
  );
}

function GreenCta({
  label,
  width = "w-[140px]",
  onClick,
  href,
  type = "button",
  disabled = false,
}: {
  label: string;
  width?: string;
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const className = `${gilroySemiBold.className} ${GREEN_CTA_SHADOW} relative flex h-[48px] ${width} shrink-0 cursor-pointer items-center justify-center overflow-hidden ${disabled ? "pointer-events-none opacity-60" : ""}`;

  const inner = (
    <>
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]" />
      <span className="relative z-10 text-[14px] font-semibold leading-[normal] whitespace-nowrap text-white uppercase not-italic">
        {label}
      </span>
      <span aria-hidden className="pointer-events-none absolute inset-0 z-[2] shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]" />
      <CtaCorners />
    </>
  );

  if (href) {
    return (
      <a href={href} className={className} onClick={onClick}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} className={className} onClick={onClick}>
      {inner}
    </button>
  );
}

function CtaCorners() {
  return (
    <>
      <div className="pointer-events-none absolute -top-[0.5px] right-0 z-20 flex size-[4px] items-center justify-center">
        <div className="rotate-180 flex-none">
          <div className="relative size-[4px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src="/careers/corner-apply-tr.svg" alt="" className="block size-full max-w-none" aria-hidden />
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute -top-[0.5px] left-0 z-20 flex size-[4px] items-center justify-center">
        <div className="-scale-y-100 flex-none">
          <div className="relative size-[4px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src="/careers/corner-apply-tl.svg" alt="" className="block size-full max-w-none" aria-hidden />
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 right-0 z-20 flex size-[4px] items-center justify-center">
        <div className="-scale-x-100 flex-none">
          <div className="relative size-[4px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src="/careers/corner-apply-tr.svg" alt="" className="block size-full max-w-none" aria-hidden />
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-0 left-0 z-20 flex size-[4px] items-center justify-center">
        <div className="flex-none">
          <div className="relative size-[4px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img loading="lazy" decoding="async" src="/careers/corner-apply-tl.svg" alt="" className="block size-full max-w-none" aria-hidden />
          </div>
        </div>
      </div>
    </>
  );
}
