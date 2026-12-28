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
  const isAmbientCollaterals = Boolean(
    pathname?.toLowerCase().startsWith("/ambient-collaterals"),
  );
  const isSuppressedRoute = isCes2027 || isAmbientCollaterals;
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // CMS copy from the footer relation; null = hardcoded fallbacks.

  useEffect(() => {
    if (isSuppressedRoute || open) return;
    // Shows either after 10s staying in the hero section, or upon scrolling to
    // the 4th section (60% scroll depth on pages with fewer than 4 sections).
    // Stays dismissed for the rest of the session once closed or submitted.
    if (
      localStorage.getItem(SUBSCRIBED_KEY) ||
      sessionStorage.getItem(DISMISSED_KEY)
    )
      return;

    const HERO_DELAY_MS = 10000;
    const STACKED_RETRY_MS = 5000;
    const MAX_STACKED_RETRIES = 6;
    let retryCount = 0;
    let heroTimer: number | undefined;
    let retryTimer: number | undefined;
    let initRaf: number | undefined;
    let sectionObserver: IntersectionObserver | undefined;
    let hasTriggered = false;
    let scrollListenerActive = false;

    const clearHeroTimer = () => {
      if (heroTimer !== undefined) {
        window.clearTimeout(heroTimer);
        heroTimer = undefined;
      }
    };

    const cleanupTriggers = () => {
      clearHeroTimer();
      if (initRaf !== undefined) {
        window.cancelAnimationFrame(initRaf);
        initRaf = undefined;
      }
      if (sectionObserver) {
        sectionObserver.disconnect();
        sectionObserver = undefined;
      }
      if (scrollListenerActive) {
        window.removeEventListener("scroll", onScroll);
        scrollListenerActive = false;
      }
    };

    // Every site modal locks body scroll while open — use that as the
    // "another modal is in front" signal so the newsletter never stacks on
    // top of the SDK/booking/download forms; retry a few times instead.
    const tryOpen = () => {
      if (
        localStorage.getItem(SUBSCRIBED_KEY) ||
        sessionStorage.getItem(DISMISSED_KEY)
      )
        return;
      if (document.body.style.overflow === "hidden") {
        if (retryCount < MAX_STACKED_RETRIES) {
          retryCount += 1;
          retryTimer = window.setTimeout(tryOpen, STACKED_RETRY_MS);
        }
        return;
      }
      setOpen(true);
    };

    const triggerPopup = () => {
      if (hasTriggered) return;
      hasTriggered = true;
      cleanupTriggers();
      tryOpen();
    };

    const getPageSections = (): HTMLElement[] => {
      const main = document.querySelector("main");
      if (!main) return [];

      const isVisibleBlock = (el: Element): el is HTMLElement => {
        if (!(el instanceof HTMLElement)) return false;
        const tag = el.tagName;
        if (tag === "SCRIPT" || tag === "STYLE" || tag === "NAV") return false;
        const style = window.getComputedStyle(el);
        if (style.display === "none" || style.visibility === "hidden") return false;
        return el.getBoundingClientRect().height >= 80;
      };

      let blocks = Array.from(main.children).filter(isVisibleBlock);

      // Unwrap layout/scale wrappers (e.g. Partners, Contact, Developer) when
      // <main> only has 1-2 visible wrapper containers around the sections.
      for (let depth = 0; depth < 3 && blocks.length > 0 && blocks.length <= 2; depth++) {
        const inner = blocks.flatMap((b) => Array.from(b.children).filter(isVisibleBlock));
        if (inner.length <= blocks.length) break;
        blocks = inner;
      }

      return blocks;
    };

    const isInHero = (heroEl: HTMLElement | null): boolean => {
      if (!heroEl) return window.scrollY < 200;
      return heroEl.getBoundingClientRect().bottom > window.innerHeight * 0.35;
    };

    const syncHeroTimer = (heroEl: HTMLElement | null) => {
      if (hasTriggered) return;
      if (isInHero(heroEl)) {
        if (heroTimer === undefined) {
          heroTimer = window.setTimeout(triggerPopup, HERO_DELAY_MS);
        }
      } else {
        clearHeroTimer();
      }
    };

    const onScroll = () => {
      if (hasTriggered) return;
      const sections = getPageSections();
      const heroEl = sections[0] ?? null;
      const fourthEl = sections.length >= 4 ? sections[3] : null;

      syncHeroTimer(heroEl);

      if (fourthEl) {
        if (fourthEl.getBoundingClientRect().top <= window.innerHeight * 0.85) {
          triggerPopup();
        }
      } else {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;
        if (scrollable > 0 && window.scrollY / scrollable >= 0.6) {
          triggerPopup();
        }
      }
    };

    const armTriggers = () => {
      if (
        hasTriggered ||
        localStorage.getItem(SUBSCRIBED_KEY) ||
        sessionStorage.getItem(DISMISSED_KEY)
      )
        return;
      // Priority order: First cookie consent, then newsletter
      if (!getHasCookieConsentSnapshot()) return;

      cleanupTriggers();

      // Defer one frame so newly navigated page <main> sections are mounted.
      initRaf = window.requestAnimationFrame(() => {
        if (hasTriggered) return;
        const sections = getPageSections();
        const heroEl = sections[0] ?? null;
        const fourthEl = sections.length >= 4 ? sections[3] : null;

        syncHeroTimer(heroEl);

        if (fourthEl) {
          if (fourthEl.getBoundingClientRect().top <= window.innerHeight * 0.85) {
            triggerPopup();
            return;
          }
          if ("IntersectionObserver" in window) {
            sectionObserver = new IntersectionObserver(
              (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                  triggerPopup();
                }
              },
              { threshold: 0.1 },
            );
            sectionObserver.observe(fourthEl);
          }
        } else {
          const scrollable =
            document.documentElement.scrollHeight - window.innerHeight;
          if (scrollable > 0 && window.scrollY / scrollable >= 0.6) {
            triggerPopup();
            return;
          }
        }

        window.addEventListener("scroll", onScroll, { passive: true });
        scrollListenerActive = true;
      });
    };

    const startAfterLoad = () => {
      if (getHasCookieConsentSnapshot()) {
        armTriggers();
      }
    };

    if (document.readyState === "complete") {
      startAfterLoad();
    } else {
      window.addEventListener("load", startAfterLoad, { once: true });
    }

    // When cookie consent is chosen (accept/reject), arm newsletter triggers
    const unsubscribe = subscribeCookieConsent(() => {
      armTriggers();
    });

    // If cookie banner is explicitly reopened, hide newsletter to prevent overlap
    const onCookieReopen = () => {
      cleanupTriggers();
      if (retryTimer !== undefined) {
        window.clearTimeout(retryTimer);
        retryTimer = undefined;
      }
      setOpen(false);
    };
    window.addEventListener(COOKIE_CONSENT_OPEN_EVENT, onCookieReopen);

    return () => {
      cleanupTriggers();
      if (retryTimer !== undefined) {
        window.clearTimeout(retryTimer);
      }
      window.removeEventListener("load", startAfterLoad);
      unsubscribe();
      window.removeEventListener(COOKIE_CONSENT_OPEN_EVENT, onCookieReopen);
    };
  }, [isSuppressedRoute, open, pathname]);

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

  if (isSuppressedRoute || !open) return null;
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
