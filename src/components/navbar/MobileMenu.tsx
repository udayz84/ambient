"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { interMedium } from "../hero/fonts";
import {
  mapStrapiNavItems,
  mergeApplicationNavItems,
  type ApplicationPageSummary,
} from "./nav-items";
import { NavbarCta } from "./NavbarCta";

const emptySubscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function MenuIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="text-white"
    >
      <path
        d="M3 8h18"
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M3 16h18"
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="text-white"
    >
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden>
      <path
        d="M1 1l4 4 4-4"
        stroke="rgba(255,255,255,0.5)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MobileMenu({
  data,
  applicationPages,
}: {
  data?: any;
  brandData?: any;
  applicationPages?: ApplicationPageSummary[];
}) {
  const navItems = mergeApplicationNavItems(
    mapStrapiNavItems(data?.nav_items),
    applicationPages
  );
  // Keep the menu header in sync with the high-resolution navbar logo.
  const logoSrc = "/navbar/logo.png";
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot,
  );
  const pathname = usePathname();

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!open) return;
    // Lock <html> as well: iOS Safari ignores body-level overflow:hidden for
    // touch panning, letting the page scroll behind the open menu.
    const root = document.documentElement;
    const prevRoot = root.style.overflow;
    const prev = document.body.style.overflow;
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      root.style.overflow = prevRoot;
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => {
    setOpen(false);
    setExpanded(null);
  };

  return (
    <>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((v) => !v)}
        className="flex h-[36px] w-[36px] shrink-0 items-center justify-center"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      {isClient && isMobile && createPortal(
          <div
            id="mobile-nav"
            className={`${interMedium.className} pointer-events-none fixed inset-x-0 bottom-0 top-0 z-[55] overflow-hidden`}
            aria-hidden={!open}
          >
            <div
              onClick={close}
              className={`absolute inset-0 bg-black/75 transition-opacity duration-300 ${
                open ? "pointer-events-auto opacity-100" : "opacity-0"
              }`}
            />
            
            {/* Header overlay for the menu */}
            <div 
              className={`absolute top-0 inset-x-0 h-[78px] bg-black transition-opacity duration-300 flex items-center ${
                open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <Link
                href="/"
                onClick={close}
                className="absolute top-1/2 -translate-y-1/2 left-[16px] flex h-[46px] w-max items-center"
              >
                {logoSrc ? (
                  <Image
                    src={logoSrc}
                    alt="Ambient Scientific"
                    width={200}
                    height={46}
                    className="h-[46px] w-auto object-contain object-left"
                    unoptimized
                  />
                ) : null}
              </Link>

              <div className="absolute top-[21px] right-[16px] flex h-[36px] w-[36px] items-center justify-center">
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={close}
                  className="flex h-[36px] w-[36px] shrink-0 items-center justify-center"
                >
                  <CloseIcon />
                </button>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 top-[78px] overflow-hidden pointer-events-none">
              <nav
                aria-label="Mobile"
                className={`absolute inset-x-0 top-0 origin-top border-t border-white/10 bg-black transition-transform duration-300 ease-out ${
                  open
                    ? "pointer-events-auto translate-y-0"
                    : "-translate-y-full"
                }`}
              >
              <ul className="px-[24px] pt-[8px]">
                {navItems.map((item) => {
                  const active = item.href !== "#" && pathname === item.href;
                  const isExpanded = expanded === item.label;
                  if (item.children?.length) {
                    return (
                      <li
                        key={item.label}
                        className="border-b border-white/[0.06]"
                      >
                        <div className="flex w-full items-center justify-between py-[16px] text-left">
                          {item.href && item.href !== "#" ? (
                            <Link
                              href={item.href}
                              onClick={close}
                              className={`text-[16px] leading-[normal] tracking-[-0.42px] ${
                                active ? "text-[#6ced3f]" : "text-white"
                              }`}
                            >
                              {item.label}
                            </Link>
                          ) : (
                            <span
                              className={`text-[16px] leading-[normal] tracking-[-0.42px] ${
                                active ? "text-[#6ced3f]" : "text-white"
                              }`}
                            >
                              {item.label}
                            </span>
                          )}
                          <button
                            type="button"
                            aria-label={`Toggle ${item.label} submenu`}
                            aria-expanded={isExpanded}
                            onClick={(e) => {
                              e.stopPropagation();
                              setExpanded(isExpanded ? null : item.label);
                            }}
                            className={`flex h-[24px] w-[24px] items-center justify-center transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          >
                            <ChevronDown />
                          </button>
                        </div>
                        <div
                          className={`overflow-hidden transition-[max-height] duration-300 ease-out ${
                            isExpanded ? "max-h-[600px]" : "max-h-0"
                          }`}
                        >
                          <ul className="pb-[8px] pl-[16px]">
                            {item.children.map((child) => {
                              if (child.comingSoon || child.disabled) {
                                return (
                                  <li key={child.label}>
                                    <div className="flex items-center justify-between py-[10px] pr-[16px] text-[14px] leading-[normal] tracking-[-0.42px] opacity-50 cursor-not-allowed select-none">
                                      <span className="text-white/60">
                                        {child.label}
                                      </span>
                                      <span className="text-[10px] leading-[14px] font-medium tracking-wide text-[#a8ed90] bg-[#a8ed90]/10 border border-[#a8ed90]/25 rounded-[3px] px-[6px] py-[1px] uppercase">
                                        Coming soon
                                      </span>
                                    </div>
                                  </li>
                                );
                              }

                              const childActive =
                                child.href !== "#" && pathname === child.href;
                              return (
                                <li key={child.label}>
                                  <Link
                                    href={child.href}
                                    onClick={close}
                                    className="block py-[10px] text-[14px] leading-[normal] tracking-[-0.42px]"
                                  >
                                    <span
                                      className={
                                        childActive
                                          ? "text-[#6ced3f]"
                                          : "text-white/70"
                                      }
                                    >
                                      {child.label}
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </li>
                    );
                  }
                  return (
                    <li
                      key={item.label}
                      className="border-b border-white/[0.06]"
                    >
                      <Link
                        href={item.href}
                        onClick={close}
                        className="flex items-center justify-between py-[16px] text-[16px] leading-[normal] tracking-[-0.42px]"
                      >
                        <span
                          className={`flex items-center gap-[8px] ${
                            item.highlight || active
                              ? "text-[#6ced3f]"
                              : "text-white"
                          }`}
                        >
                          {item.label?.toLowerCase() === "shop" && (
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                              <circle cx="9" cy="21" r="1"></circle>
                              <circle cx="20" cy="21" r="1"></circle>
                              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                            </svg>
                          )}
                          {item.label}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <div className="px-[24px] pb-[28px] pt-[24px]">
                <NavbarCta data={data} />
              </div>
            </nav>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
