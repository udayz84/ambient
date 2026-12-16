"use client";

import Link from "next/link";
import { gilroyMedium } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { GreenCtaCorners } from "../shared/GreenCtaCorners";
import { RepelDots } from "../shared/RepelDots";

const GREEN_CTA_SHADOW =
  "shadow-[0px_42px_107px_0px_rgba(69,196,24,0.2),0px_24.721px_32.257px_0px_rgba(83,216,36,0.15),0px_10.268px_13.398px_0px_rgba(83,216,36,0.15),0px_3.714px_4.846px_0px_rgba(83,216,36,0.1)]";

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function ShopGreenCta({
  children,
  href,
  onClick,
  className = "",
  external = false,
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  external?: boolean;
}) {
  const cls = `${gilroyMedium.className} relative inline-flex h-[48px] shrink-0 cursor-pointer items-center justify-center overflow-hidden ${GREEN_CTA_SHADOW} transition-opacity hover:opacity-95 ${className}`;

  const inner = (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]"
      />
      <RepelDots />
      <span className="relative flex h-full items-center justify-center px-[22px] text-[15px] leading-[24px] font-medium whitespace-nowrap text-white uppercase not-italic">
        {children}
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]"
      />
      <GreenCtaCorners />
    </>
  );

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={cls}>
        {inner}
      </button>
    );
  }

  if (external || href?.startsWith("http")) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cls}
      >
        {inner}
      </a>
    );
  }

  if (href?.startsWith("#")) {
    return (
      <a
        href={href}
        onClick={(e) => {
          e.preventDefault();
          scrollToSection(href.slice(1));
        }}
        className={cls}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href || "#"} className={cls}>
      {inner}
    </Link>
  );
}

export function ShopGhostCta({
  children,
  href,
  className = "",
}: {
  children: React.ReactNode;
  href: string;
  className?: string;
}) {
  const cls = `${gilroyMedium.className} relative inline-flex h-[48px] shrink-0 cursor-pointer items-center justify-center border-[0.5px] border-solid border-[rgba(240,240,240,0.25)] bg-[rgba(226,241,202,0.12)] transition-colors duration-200 hover:bg-[rgba(226,241,202,0.2)] ${className}`;

  const inner = (
    <>
      <span className="relative px-[22px] py-[10px] text-[15px] leading-[24px] font-medium whitespace-nowrap text-white uppercase not-italic">
        {children}
      </span>
      <Corners />
    </>
  );

  if (href.startsWith("#")) {
    return (
      <a
        href={href}
        onClick={(e) => {
          e.preventDefault();
          scrollToSection(href.slice(1));
        }}
        className={cls}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function ShopRouteIcon({
  kind,
  className = "size-[40px]",
}: {
  kind: "cart" | "globe";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden
    >
      {kind === "cart" ? (
        <g
          stroke="rgba(255,255,255,0.88)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M5 8H10L13.2 24.4C13.5 25.9 14.8 27 16.3 27H29.4C30.9 27 32.1 26 32.5 24.5L35 13H11.5" />
          <circle cx="16" cy="32" r="2" fill="#53d824" stroke="none" />
          <circle cx="29" cy="32" r="2" fill="#53d824" stroke="none" />
          <path d="M20 13V20M16.5 16.5H23.5" stroke="#53d824" />
        </g>
      ) : (
        <g
          stroke="rgba(255,255,255,0.88)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="19" cy="21" r="13" />
          <path d="M6.5 21H31.5" />
          <path d="M19 8C22.8 12 22.8 30 19 34C15.2 30 15.2 12 19 8Z" />
          <path
            d="M31 16C31 19.5 27.5 23 27.5 23C27.5 23 24 19.5 24 16C24 14 25.6 12.5 27.5 12.5C29.4 12.5 31 14 31 16Z"
            fill="rgba(83,216,36,0.18)"
            stroke="#53d824"
          />
          <circle cx="27.5" cy="16" r="1.4" fill="#53d824" stroke="none" />
        </g>
      )}
    </svg>
  );
}
