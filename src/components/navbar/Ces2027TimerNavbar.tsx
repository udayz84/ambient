"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { dmMono, interMedium } from "../hero/fonts";
import { NavbarCta } from "./NavbarCta";

// CES 2027 opening: January 6, 2027, 9:00 AM PST (Las Vegas)
const CES_2027_START_MS = new Date("2027-01-06T09:00:00-08:00").getTime();

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(): TimeLeft {
  const diff = Math.max(0, CES_2027_START_MS - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

export function Ces2027TimerNavbar() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const update = () => setTimeLeft(getTimeLeft());
    const initId = setTimeout(update, 0);
    const intervalId = setInterval(update, 1000);
    return () => {
      clearTimeout(initId);
      clearInterval(intervalId);
    };
  }, []);

  const units = [
    { label: "Days", value: timeLeft ? pad2(timeLeft.days) : "--" },
    { label: "Hrs", value: timeLeft ? pad2(timeLeft.hours) : "--" },
    { label: "Min", value: timeLeft ? pad2(timeLeft.minutes) : "--" },
    { label: "Sec", value: timeLeft ? pad2(timeLeft.seconds) : "--" },
  ];

  return (
    <header
      id="site-header"
      className={`${interMedium.className} sticky top-0 z-50 h-[68px] w-full border-b border-white/10 bg-black/95 backdrop-blur-md drop-shadow-[0px_6px_12px_rgba(83,216,36,0.12)] min-[600px]:h-[78px]`}
    >
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between gap-[8px] px-[12px] min-[600px]:gap-[12px] min-[600px]:px-[24px] lg:px-[40px] min-[1440px]:px-[110px]">
        {/* Brand mark (stays on page) */}
        <a
          href="#book-demo"
          aria-label="Ambient Scientific — CES 2027"
          className="flex shrink-0 items-center"
        >
          <Image
            src="/navbar/logo.png"
            alt="Ambient Scientific"
            width={250}
            height={52}
            className="h-[30px] w-auto object-contain object-left min-[400px]:h-[34px] min-[600px]:h-[38px] lg:h-[52px]"
            priority
            unoptimized
          />
        </a>

        {/* Countdown Timer */}
        <div
          aria-label="Countdown to CES 2027"
          className="flex shrink-0 items-center gap-[8px] min-[600px]:gap-[16px] lg:gap-[20px]"
        >
          <div className="hidden items-center gap-[8px] xl:flex">
            <span
              aria-hidden="true"
              className="size-[7px] rounded-full bg-[#53d824] shadow-[0_0_8px_#53d824]"
            />
            <span
              className={`${dmMono.className} text-[12px] uppercase tracking-[0.08em] text-[#ecfae5]/85`}
            >
              CES 2027 · Jan 6–9 · Las Vegas
            </span>
          </div>

          <div className="flex items-center gap-[3px] min-[600px]:gap-[5px] lg:gap-[8px]">
            {units.map((u, idx) => (
              <div
                key={u.label}
                className="flex items-center gap-[3px] min-[600px]:gap-[5px] lg:gap-[8px]"
              >
                <div className="flex min-w-[39px] flex-col items-center rounded-[6px] border border-white/15 bg-white/[0.04] px-[5px] py-[4px] min-[600px]:min-w-[46px] min-[600px]:px-[7px] min-[600px]:py-[4px] lg:min-w-[54px] lg:px-[10px] lg:py-[5px]">
                  <span
                    className={`${dmMono.className} text-[14px] font-medium leading-[17px] tabular-nums text-[#53d824] min-[600px]:text-[16px] min-[600px]:leading-[19px] lg:text-[18px] lg:leading-[20px]`}
                  >
                    {u.value}
                  </span>
                  <span className="text-[9px] leading-[11px] uppercase tracking-[0.06em] text-white/60 min-[600px]:text-[9px] min-[600px]:tracking-[0.08em] lg:text-[10px]">
                    {u.label}
                  </span>
                </div>
                {idx < units.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`${dmMono.className} text-[12px] text-white/35 min-[600px]:text-[13px] lg:text-[14px]`}
                  >
                    :
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* In-page Book a Demo anchor (matches global navbar CTA) */}
        <NavbarCta
          id="ces2027_header_cta_book_a_demo"
          data={{ cta_label: "Book a Demo", cta_href: "#book-demo" }}
          className="hidden md:block"
        />
      </div>
    </header>
  );
}
