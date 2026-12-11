"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { gilroySemiBold, interLight, interRegular } from "../hero/fonts";
import { GreenCtaCorners } from "../shared/GreenCtaCorners";
import { popupField, type PopupConfig } from "@/lib/popup";
import { validateBusinessEmail, WORK_EMAIL_HELP_TEXT } from "@/lib/business-email";
import {
  getHasCookieConsentSnapshot,
  subscribeCookieConsent,
  COOKIE_CONSENT_OPEN_EVENT,
} from "@/lib/cookie-consent";

const GREEN_CTA_SHADOW =
  "shadow-[0px_42px_107px_0px_rgba(69,196,24,0.2),0px_24.721px_32.257px_0px_rgba(83,216,36,0.15),0px_10.268px_13.398px_0px_rgba(83,216,36,0.15),0px_3.714px_4.846px_0px_rgba(83,216,36,0.1)]";

const DISMISSED_KEY = "newsletter-popup-dismissed";
// Valid submit persists across sessions — no popup again on this system.
// Close (X/Esc) only suppresses it for the current session.
const SUBSCRIBED_KEY = "newsletter-popup-subscribed";

export function NewsletterPopup({ config }: { config?: PopupConfig }) {
  const pathname = usePathname();
  const isCes2027 = pathname?.toLowerCase() === "/ces-2027";
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // CMS copy from the footer relation; null = hardcoded fallbacks.

  useEffect(() => {
    if (isCes2027) return;
    // Shows 8 seconds after page load (after cookie consent is decided);
    // stays dismissed for the rest of the session once closed or submitted.
    if (
      localStorage.getItem(SUBSCRIBED_KEY) ||
      sessionStorage.getItem(DISMISSED_KEY)
    )
      return;

    const POPUP_DELAY_MS = 8000;
    const STACKED_RETRY_MS = 5000;
    const MAX_STACKED_RETRIES = 6;
    let retryCount = 0;
    let timer: number | undefined;

    // Every site modal locks body scroll while open — use that as the
    // "another modal is in front" signal so the newsletter never stacks on
    // top of the SDK/booking/download forms; retry a few times instead.
    const openWhenFree = (delay: number) => {
      timer = window.setTimeout(() => {
        if (document.body.style.overflow === "hidden") {
          if (retryCount < MAX_STACKED_RETRIES) {
            retryCount += 1;
            openWhenFree(STACKED_RETRY_MS);
          }
          return;
        }
        setOpen(true);
      }, delay);
    };

    const scheduleShow = () => {
      if (
        localStorage.getItem(SUBSCRIBED_KEY) ||
        sessionStorage.getItem(DISMISSED_KEY)
      )
        return;
      // Priority order: First cookie consent, then newsletter
      if (!getHasCookieConsentSnapshot()) return;
      if (timer) window.clearTimeout(timer);
      openWhenFree(POPUP_DELAY_MS);
    };

    const startAfterLoad = () => {
      if (getHasCookieConsentSnapshot()) {
        scheduleShow();
      }
    };

    if (document.readyState === "complete") {
      startAfterLoad();
    } else {
      window.addEventListener("load", startAfterLoad, { once: true });
    }

    // When cookie consent is chosen (accept/reject), wait a full 8s before showing newsletter
    const unsubscribe = subscribeCookieConsent(() => {
      scheduleShow();
    });

    // If cookie banner is explicitly reopened, hide newsletter to prevent overlap
    const onCookieReopen = () => {
      if (timer) window.clearTimeout(timer);
      setOpen(false);
    };
    window.addEventListener(COOKIE_CONSENT_OPEN_EVENT, onCookieReopen);

    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener("load", startAfterLoad);
      unsubscribe();
      window.removeEventListener(COOKIE_CONSENT_OPEN_EVENT, onCookieReopen);
    };
  }, [isCes2027]);

  const close = () => {
    setOpen(false);
    sessionStorage.setItem(DISMISSED_KEY, "1");
  };

  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [open]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.reportValidity()) return;
    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") ?? "").trim();
    if (!email) return;

    const emailValidation = validateBusinessEmail(email);
    if (!emailValidation.valid) {
      setError(emailValidation.error!);
      return;
    }
    setError("");
    setLoading(true);

    fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        formKey: "newsletter",
        source: "newsletter-popup",
        popupId: config?.documentId,
      }),
    })
      .then(async (res) => {
        if (!res.ok) {
          const json = await res.json().catch(() => null);
          throw new Error(json?.error || "Submission failed. Please try again.");
        }
        localStorage.setItem(SUBSCRIBED_KEY, "1");
        setSubmitted(true);
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Submission failed. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    if (!submitted) return;
    const timer = window.setTimeout(() => close(), 4000);
    return () => window.clearTimeout(timer);
  }, [submitted]);

  if (isCes2027 || !open) return null;
  if (typeof document === "undefined") return null;

  return createPortal(
    <section
      aria-label="Newsletter signup"
      className="fixed bottom-[24px] right-[24px] z-[100] h-auto min-h-[220px] w-[450px] max-w-[calc(100vw-48px)] animate-popup-rise-in border-[0.5px] border-solid border-[rgba(240,240,240,0.3)] bg-[#141414] p-[20px] max-[767px]:right-[16px] max-[767px]:bottom-[16px] max-[767px]:w-[calc(100vw-32px)] max-[767px]:max-w-none"
      data-node-id="5558:8442"
      data-name="Newsletter popup"
    >
      <div
        className="flex w-full flex-col items-start gap-[12px]"
        data-node-id="5558:8501"
        data-name="Frame 2147240901"
      >
        {submitted ? (
          <div className="flex w-full flex-col items-start gap-[12px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/contact/success-icon.png"
              alt=""
              aria-hidden
              className="block h-[48px] w-[48px] object-contain"
            />
            <p
              className={`${gilroySemiBold.className} w-full text-[24px] leading-[36px] text-white not-italic`}
            >
              {config?.success_title ?? "Thank you for subscribing"}
            </p>
            <p
              className={`${interRegular.className} w-full text-[12px] leading-[18px] font-normal text-[#a4a4a4] not-italic [word-break:break-word]`}
            >
              {config?.success_text ?? `We'll let you know when there's news worth sharing.`}
            </p>
          </div>
        ) : (
        <>
        <div
          className="flex w-[315px] max-w-full flex-col items-start"
          data-node-id="5558:8500"
          data-name="Frame 2147240900"
        >
          <p
            className={`${gilroySemiBold.className} w-full text-[24px] leading-[36px] text-white not-italic`}
            data-node-id="5558:8446"
          >
            {config?.title ?? "Stay in the loop"}
          </p>
          <p
            className={`${interRegular.className} w-full text-[12px] leading-[18px] font-normal text-[#a4a4a4] not-italic [word-break:break-word]`}
            data-node-id="5558:8498"
          >
            {config?.description ?? `Get the latest in Edge AI, intelligent silicon & innovation.`}
          </p>
        </div>

        <form
          className="flex h-[48px] w-[410px] max-w-full shrink-0 items-center gap-[10px] max-[767px]:w-full"
          data-node-id="5558:8465"
          data-name="Frame 2147240807"
          onSubmit={handleSubmit}
        >
          <label htmlFor="newsletter-popup-email" className="sr-only">
            Business Email
          </label>
          <div
            className="flex h-full min-w-0 flex-1 items-start border-[0.5px] border-solid border-[#4a4a4a] p-[12px]"
            data-node-id="5558:8482"
            data-name="Input Field"
          >
            <input
              id="newsletter-popup-email"
              name="email"
              type="email"
              required
              placeholder={popupField(config, "email")?.placeholder ?? "Enter Your Business Email"}
              onChange={() => {
                if (error) setError("");
              }}
              className={`${interRegular.className} w-full border-0 bg-transparent text-[14px] leading-[21px] text-white outline-none placeholder:text-[#4a4a4a]`}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className={`${gilroySemiBold.className} relative block h-[48px] w-[140px] shrink-0 cursor-pointer overflow-hidden text-[14px] leading-[normal] whitespace-nowrap text-white uppercase not-italic ${GREEN_CTA_SHADOW}`}
            data-node-id="5558:8469"
            data-name="Cta"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
            />
            <span
              className="absolute top-[calc(50%-9px)] left-1/2 flex w-full -translate-x-1/2 items-center justify-center"
              data-node-id="5558:8470"
            >
              {loading ? "Submitting..." : "Submit"}
            </span>
            <GreenCtaCorners disableDots />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]"
            />
          </button>
        </form>

        {error ? (
          <p className={`${interRegular.className} w-[410px] max-w-full text-[11px] leading-[15px] text-[#ff6b6b] not-italic`} role="alert">
            {error}
          </p>
        ) : (
          <p className={`${interRegular.className} w-[410px] max-w-full text-[11px] leading-[15px] text-[#a4a4a4] not-italic`}>
            {WORK_EMAIL_HELP_TEXT}
          </p>
        )}

        <p
          className={`${interLight.className} w-[410px] max-w-full text-[10px] leading-[15px] font-light text-[#e8e8e8] not-italic [word-break:break-word]`}
          data-node-id="5558:8485"
        >
          {`By providing your email, you consent to receive promotional emails from Ambient, and acknowledge our `}
          <a
            href="/terms-conditions"
            className="underline decoration-solid [text-underline-position:from-font]"
          >
            terms &amp; conditions
          </a>
          {` along with our `}
          <a
            href="/privacy-policy"
            className="underline decoration-solid [text-underline-position:from-font]"
          >
            privacy policy
          </a>
          {`.`}
        </p>
        </>
        )}
      </div>

      {/* cancel */}
      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className="absolute top-[19.5px] right-[20.5px] block size-[40px] cursor-pointer overflow-clip"
        data-node-id="5558:8459"
        data-name="cancel-01"
      >
        <div
          className="absolute inset-[20.83%]"
          data-node-id="I5558:8459;2:3240"
          data-name="elements"
        >
          <div className="absolute inset-[-5.36%]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              loading="lazy"
              decoding="async"
              alt=""
              className="block size-full max-w-none"
              src="/contact/success-cancel-icon.svg"
              aria-hidden
            />
          </div>
        </div>
      </button>
    </section>,
    document.body
  );
}
