"use client";

import { useEffect, useState } from "react";
import { Hero } from "./Hero";
import { TagBadge } from "./TagBadge";
import { Corners } from "../shared/Corners";
import { useFitText } from "../shared/FitText";
import { gilroyMedium, gilroySemiBold, interRegular } from "./fonts";
import { mediaUrl } from "@/lib/strapi";
import { UpcomingProductsModal } from "./UpcomingProductsModal";
import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";
import {
  HeroAnnouncementTicker,
  type AnnouncementItem,
  type AnnouncementCta,
} from "./HeroAnnouncementTicker";

/* ---------------------------------------------------------------------------
 * Hero section wrapper — renders the main Hero (Slide 0) and announcement
 * slides (Slides 1+). The continuous running announcement ticker bar stays
 * docked at the bottom of the hero fold across all screen heights.
 *
 * Clicking any announcement in the running bar activates its full slide in
 * the hero above, where the user can view details and click "Book a meeting".
 * ------------------------------------------------------------------------- */

const DEFAULT_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    tag: "EVENT",
    title: "Ambient Scientific is going to be at Electronica Munich 2026",
    subtitle:
      "Join us in Munich to experience our groundbreaking mixed-signal AI silicon and live ultra-low-power demos.",
    ctas: [
      { label: "Book a meeting", href: "/CES-2027", primary: true },
      { label: "Learn more", href: "/news-listing", primary: false },
    ],
    image: "",
    imageAlt: "Electronica Munich 2026",
  },
  {
    tag: "PARTNERSHIP",
    title: "Ambient Scientific Partners with CELUS to Accelerate Edge AI Design",
    subtitle:
      "Enabling engineers worldwide to integrate always-on AI into smart devices faster and with microwatt power budgets.",
    ctas: [
      { label: "Read Announcement", href: "/news-listing", primary: true },
      { label: "Contact Us", href: "/contact", primary: false },
    ],
    image: "",
    imageAlt: "Ambient Scientific Partners with CELUS",
  },
  {
    tag: "NEW RELEASE",
    title: "GPX10 PRO DevKit is Now Shipping to Worldwide Developers",
    subtitle:
      "Plug-and-play evaluation kits to prototype always-on AI — from wake-word to sensor fusion — in days, not months.",
    ctas: [
      { label: "Shop DevKit", href: "/dvk", primary: true },
      { label: "Explore DVK", href: "/dvk", primary: false },
    ],
    image: "",
    imageAlt: "GPX10 PRO DevKit board",
  },
];

function cmsAnnouncements(data: any): AnnouncementItem[] {
  const list = (data?.announcements ?? [])
    .filter((a: any) => Boolean(a && (a.title || a.heading || a.headline)))
    .map((a: any) => {
      const rawCtas =
        Array.isArray(a.ctas) && a.ctas.length > 0
          ? a.ctas
          : [a.cta, a.secondary_cta].filter(Boolean);

      return {
        tag: a.tag || a.category || "ANNOUNCEMENT",
        title: a.title || a.heading || a.headline || "",
        subtitle: a.subtitle || a.subheading || a.description || "",
        ctas: rawCtas
          .filter((c: any) => Boolean(c && c.label))
          .map((c: any, index: number) => ({
            label: c.label || "",
            href: c.href || "#",
            primary: c.variant ? c.variant === "primary" : index === 0,
          })),
        image: mediaUrl(a.image) || "",
        imageAlt: a.image_alt || a.image?.alternativeText || "",
      };
    });

  return list.length > 0 ? list : DEFAULT_ANNOUNCEMENTS;
}

function AnnouncementCtaButton({
  cta,
  onClick,
}: {
  cta: AnnouncementCta;
  onClick: (href: string, label: string, e: React.MouseEvent) => void;
}) {
  const isExternal =
    cta.href.startsWith("http://") ||
    cta.href.startsWith("https://") ||
    cta.href.startsWith("//");

  return (
    <a
      href={cta.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      onClick={(e) => onClick(cta.href, cta.label, e)}
      className={`${
        cta.primary ? gilroySemiBold.className : interRegular.className
      } relative flex h-[42px] shrink-0 items-center justify-center px-[24px] text-[14px] leading-[normal] font-medium uppercase tracking-[-0.42px] whitespace-nowrap transition-opacity hover:opacity-90 ${
        cta.primary
          ? "text-white shadow-[0px_42px_107px_0px_rgba(83,216,36,0.2),0px_10.268px_13.398px_0px_rgba(83,216,36,0.15)]"
          : "border-[0.5px] border-solid border-[rgba(240,240,240,0.25)] bg-[rgba(255,255,255,0.06)] text-[#f0f0f0]"
      }`}
    >
      {cta.primary && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
        />
      )}
      {cta.primary && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]"
        />
      )}
      <span className="relative z-10">{cta.label}</span>
      <Corners className="z-20" />
    </a>
  );
}

function AnnouncementSlide({
  announcement,
  onBackToHero,
  onCtaClick,
}: {
  announcement: AnnouncementItem;
  onBackToHero: () => void;
  onCtaClick: (href: string, label: string, e: React.MouseEvent) => void;
}) {
  const fitRef = useFitText<HTMLHeadingElement>({ maxLines: 2 });
  const fitRef2 = useFitText<HTMLHeadingElement>({ maxLines: 2 });

  return (
    <div className="absolute inset-0 flex flex-col justify-center overflow-hidden bg-black select-none">
      {/* Background image from Strapi if provided */}
      {announcement.image ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          loading="lazy"
          decoding="async"
          src={announcement.image}
          alt={announcement.imageAlt || announcement.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        /* High-tech ambient background pattern */
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute top-1/2 right-[10%] size-[600px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(83,216,36,0.08)_0%,rgba(0,0,0,0)_70%)] blur-[50px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.7)_55%,rgba(0,0,0,0.85)_100%)]" />
        </div>
      )}

      {/* Dark gradient scrims */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            "linear-gradient(to right, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.2) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 md:hidden"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.45) 45%, rgba(0,0,0,0.9) 100%)",
        }}
      />

      {/* Desktop Layout (>=600px) */}
      <TabletScaleCanvas className="relative hidden min-[600px]:block h-[876px] w-[1440px] shrink-0 mx-auto">
        {/* Decorative Vertical Framing Lines */}
        <div className="pointer-events-none absolute top-[79px] left-[95px] flex h-[821px] w-0 items-center justify-center opacity-40">
          <div className="flex-none rotate-90">
            <div className="relative h-0 w-[821px]">
              <div className="absolute inset-[-1px_0_0_0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/hero/line-82.svg" alt="" className="block size-full max-w-none" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute top-[260px] left-[130px] flex w-[700px] flex-col items-start gap-[18px] z-20">
          {/* Tag + Back to Overview button */}
          <div className="flex items-center gap-[14px]">
            <TagBadge label={announcement.tag} width={150} centerLabel />
            <button
              type="button"
              onClick={onBackToHero}
              className="flex items-center gap-[6px] rounded-full border border-white/20 bg-white/5 px-[12px] py-[4px] text-[12px] font-medium text-white/75 hover:text-white hover:border-[#53d824] hover:bg-[#53d824]/10 transition-all cursor-pointer"
            >
              <svg className="size-[12px]" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>Back to Overview</span>
            </button>
          </div>

          {/* Headline */}
          <h1
            ref={fitRef}
            className={`${gilroyMedium.className} bg-clip-text text-[46px] leading-[50px] font-medium text-transparent [word-break:break-word] not-italic`}
            style={{
              backgroundImage:
                "linear-gradient(101.005deg, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            {announcement.title}
          </h1>

          {/* Subtitle */}
          <p
            className={`${interRegular.className} w-[540px] max-w-full text-[16px] leading-[25px] font-normal text-[#f0f0f0] opacity-85 [word-break:break-word]`}>
            {announcement.subtitle}
          </p>

          {/* Action CTAs */}
          {announcement.ctas && announcement.ctas.length > 0 && (
            <div className="mt-[14px] flex items-center gap-[16px]">
              {announcement.ctas.map((cta, i) => (
                <AnnouncementCtaButton
                  key={`${cta.label || "btn"}-${i}`}
                  cta={cta}
                  onClick={onCtaClick}
                />
              ))}
            </div>
          )}
        </div>
      </TabletScaleCanvas>

      {/* Mobile Layout (<600px) */}
      <div className="relative flex min-[600px]:hidden w-full flex-col items-start gap-[16px] px-[24px] pt-[130px] pb-[90px] z-20">
        <div className="flex items-center gap-[12px]">
          <TagBadge label={announcement.tag} width={150} centerLabel />
          <button
            type="button"
            onClick={onBackToHero}
            className="flex items-center gap-[5px] rounded-full border border-white/20 bg-white/5 px-[10px] py-[3px] text-[11px] font-medium text-white/75 hover:text-white hover:border-[#53d824] transition-all cursor-pointer"
          >
            <svg className="size-[11px]" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>Overview</span>
          </button>
        </div>

        <h1
          ref={fitRef2}
          className={`${gilroyMedium.className} w-[320px] max-w-full md:w-auto md:max-w-[620px] bg-clip-text text-[34px] leading-[36px] font-medium text-transparent [word-break:break-word] not-italic`}
          style={{
            backgroundImage:
              "linear-gradient(100.849deg, rgb(255, 255, 255) 1.3527%, rgb(212, 233, 188) 55.161%, rgb(255, 255, 255) 111.67%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          {announcement.title}
        </h1>

        <p
          className={`${interRegular.className} w-full text-[14px] leading-[22px] font-normal text-[#f0f0f0] opacity-80 [word-break:break-word]`}
        >
          {announcement.subtitle}
        </p>

        {announcement.ctas && announcement.ctas.length > 0 && (
          <div className="mt-[12px] flex flex-col items-start gap-[12px] w-full">
            {announcement.ctas.map((cta, i) => (
              <AnnouncementCtaButton
                key={`${cta.label || "btn"}-${i}`}
                cta={cta}
                onClick={onCtaClick}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function HeroCarousel({ data, formConfig }: { data?: any; formConfig?: any }) {
  const [active, setActive] = useState(0); // 0 = main hero; 1+ = announcement slides
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const handleOpenModal = () => setIsModalOpen(true);
    window.addEventListener("open-upcoming-products-modal", handleOpenModal);
    return () => window.removeEventListener("open-upcoming-products-modal", handleOpenModal);
  }, []);

  const announcements = cmsAnnouncements(data);

  const handleCtaClick = (href: string, label: string, e: React.MouseEvent) => {
    const text = (label + " " + href).toUpperCase();
    if (
      text.includes("UPCOMING") ||
      text.includes("SIGN UP") ||
      text.includes("SIGNUP") ||
      text.includes("WAITLIST")
    ) {
      e.preventDefault();
      setIsModalOpen(true);
    }
  };

  const handleSelectAnnouncement = (index: number) => {
    // If clicking the announcement that is already active, toggle back to main hero
    if (active === index + 1) {
      setActive(0);
    } else {
      setActive(index + 1);
    }

    // Smoothly scroll back to the hero section if user had scrolled down
    const el = document.getElementById("home-hero");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (Math.abs(window.scrollY - top) > 100) {
        window.scrollTo({ top, behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="home-hero"
      className="relative -mt-[78px] flex flex-col items-center w-full justify-between overflow-x-clip bg-black scroll-mt-[90px] min-h-[100dvh]"
      aria-label="Featured"
    >
      {/* Hero Stage Container */}
      <div className="relative flex w-full flex-1 flex-col items-center justify-center min-h-[876px]">
        {/* Slide 0: Main Hero */}
        <div
          className={`w-full transition-opacity duration-600 ease-out ${
            active === 0
              ? "relative z-10 opacity-100"
              : "pointer-events-none absolute inset-0 z-0 opacity-0"
          }`}
          aria-hidden={active !== 0}
        >
          <Hero data={data} />
        </div>

        {/* Slides 1+: Announcement Slides */}
        {announcements.map((announcement, index) => {
          const slideIndex = index + 1;
          const isActive = active === slideIndex;

          return (
            <div
              key={`${announcement.title}-${index}`}
              className={`absolute inset-0 transition-opacity duration-600 ease-out ${
                isActive
                  ? "z-10 opacity-100"
                  : "pointer-events-none z-0 opacity-0"
              }`}
              aria-hidden={!isActive}
            >
              <AnnouncementSlide
                announcement={announcement}
                onBackToHero={() => setActive(0)}
                onCtaClick={handleCtaClick}
              />
            </div>
          );
        })}
      </div>

      {/* Docked Running Announcements Bar */}
      <HeroAnnouncementTicker
        announcements={announcements}
        activeIndex={active > 0 ? active - 1 : undefined}
        onSelectAnnouncement={handleSelectAnnouncement}
        onSelectOverview={() => setActive(0)}
      />

      <UpcomingProductsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        config={formConfig}
      />
    </section>
  );
}
