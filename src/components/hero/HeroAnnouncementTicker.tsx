"use client";

import { interRegular, dmMono } from "./fonts";

export type AnnouncementCta = {
  label: string;
  href: string;
  primary?: boolean;
};

export type AnnouncementItem = {
  tag: string;
  title: string;
  subtitle?: string;
  ctas?: AnnouncementCta[];
  image?: string;
  imageAlt?: string;
};

export function HeroAnnouncementTicker({
  announcements,
  activeIndex,
  onSelectAnnouncement,
  onSelectOverview,
}: {
  announcements: AnnouncementItem[];
  activeIndex?: number;
  onSelectAnnouncement?: (index: number) => void;
  onSelectOverview?: () => void;
}) {
  const items = announcements && announcements.length > 0 ? announcements : [];
  if (items.length === 0) return null;

  // Track original index so repeated items map to the exact slide index
  const indexedItems = items.map((item, originalIndex) => ({
    ...item,
    originalIndex,
  }));

  // Repeat items so the marquee loop spans wide screens seamlessly
  const repeated =
    indexedItems.length === 1
      ? [...indexedItems, ...indexedItems, ...indexedItems, ...indexedItems]
      : indexedItems.length === 2
      ? [...indexedItems, ...indexedItems, ...indexedItems]
      : indexedItems;

  const handleItemClick = (
    e: React.MouseEvent,
    originalIndex: number
  ) => {
    e.preventDefault();
    onSelectAnnouncement?.(originalIndex);
  };

  return (
    <aside
      aria-label="Announcements ticker"
      className="sticky bottom-0 z-30 w-full shrink-0 border-y border-white/10 bg-black/90 backdrop-blur-[16px] select-none"
    >
      <div className="relative mx-auto flex h-[42px] md:h-[44px] w-full max-w-[1440px] items-center overflow-hidden">
        {/* Fixed Left Badge: Pulsing Green Dot + ANNOUNCEMENTS (Clickable to return to Overview) */}
        <button
          type="button"
          onClick={onSelectOverview}
          title="Return to Main Overview"
          className="relative z-20 flex h-full shrink-0 items-center gap-[9px] border-r border-white/10 bg-black/95 pl-[16px] md:pl-[32px] pr-[16px] md:pr-[20px] shadow-[6px_0_16px_rgba(0,0,0,0.85)] cursor-pointer hover:bg-white/[0.04] transition-colors"
        >
          <span className="relative flex size-[7px] shrink-0 items-center justify-center">
            <span className="absolute size-full animate-ping rounded-full bg-[#53d824] opacity-75" />
            <span className="size-[7px] rounded-full bg-[#53d824] shadow-[0_0_8px_#53d824]" />
          </span>
          <span className="text-[10px] md:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#53d824] whitespace-nowrap">
            ANNOUNCEMENTS
          </span>
        </button>

        {/* Marquee Ticker Track with Left & Right Gradient Fade Masks */}
        <div className="group relative flex h-full flex-1 items-center overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_28px,black_calc(100%-28px),transparent)]">
          <div className="flex w-max shrink-0 items-center animate-dvk-marquee-left group-hover:[animation-play-state:paused]">
            {/* Set 1 */}
            <div className="flex shrink-0 items-center">
              {repeated.map((item, idx) => {
                const primaryCta = item.ctas?.[0];
                const isCurrentActive = activeIndex === item.originalIndex;

                return (
                  <button
                    key={`set1-${idx}`}
                    type="button"
                    onClick={(e) => handleItemClick(e, item.originalIndex)}
                    className={`group/item relative flex h-[34px] shrink-0 items-center gap-[10px] px-[16px] md:px-[20px] rounded-[6px] transition-all cursor-pointer ${
                      isCurrentActive
                        ? "bg-white/[0.08] text-white"
                        : "hover:bg-white/[0.04]"
                    }`}
                  >
                    {/* Active Bottom Glow Line Indicator (no harsh box borders) */}
                    {isCurrentActive && (
                      <span
                        className="absolute bottom-0 left-[14px] right-[14px] h-[2px] rounded-full bg-[#53d824] shadow-[0_0_8px_#53d824]"
                        aria-hidden="true"
                      />
                    )}

                    {/* Tag badge — frosted glass matching site TagBadge styling */}
                    <span
                      className={`${dmMono.className} shrink-0 rounded-[3px] border border-white/20 bg-white/[0.06] px-[7px] py-[2px] text-[10px] md:text-[11px] font-normal uppercase tracking-[0.06em] text-[#ecfae5] transition-colors group-hover/item:border-white/35`}
                    >
                      {item.tag}
                    </span>

                    {/* Announcement Title & Action CTA */}
                    <span
                      className={`${interRegular.className} flex items-center gap-[8px] text-[12.5px] md:text-[13.5px] leading-none text-white/85 transition-colors group-hover/item:text-white whitespace-nowrap`}
                    >
                      <span className="group-hover/item:text-white transition-colors">
                        {item.title}
                      </span>

                      {primaryCta && (
                        <span className="inline-flex items-center gap-[3px] text-[11px] md:text-[12px] font-semibold text-[#53d824] opacity-90 transition-all group-hover/item:opacity-100 group-hover/item:underline underline-offset-4">
                          <span>{primaryCta.label}</span>
                          <svg
                            className="size-[11px] transition-transform duration-200 group-hover/item:translate-x-[2px]"
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M6 12L10 8L6 4"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      )}
                    </span>

                    {/* Diamond separator */}
                    <span
                      className="ml-[10px] md:ml-[14px] select-none text-[10px] text-white/20"
                      aria-hidden="true"
                    >
                      ✦
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Set 2 (for seamless loop) */}
            <div className="flex shrink-0 items-center" aria-hidden="true">
              {repeated.map((item, idx) => {
                const primaryCta = item.ctas?.[0];
                const isCurrentActive = activeIndex === item.originalIndex;

                return (
                  <button
                    key={`set2-${idx}`}
                    type="button"
                    tabIndex={-1}
                    onClick={(e) => handleItemClick(e, item.originalIndex)}
                    className={`group/item relative flex h-[34px] shrink-0 items-center gap-[10px] px-[16px] md:px-[20px] rounded-[6px] transition-all cursor-pointer ${
                      isCurrentActive
                        ? "bg-white/[0.08] text-white"
                        : "hover:bg-white/[0.04]"
                    }`}
                  >
                    {isCurrentActive && (
                      <span
                        className="absolute bottom-0 left-[14px] right-[14px] h-[2px] rounded-full bg-[#53d824] shadow-[0_0_8px_#53d824]"
                        aria-hidden="true"
                      />
                    )}

                    <span
                      className={`${dmMono.className} shrink-0 rounded-[3px] border border-white/20 bg-white/[0.06] px-[7px] py-[2px] text-[10px] md:text-[11px] font-normal uppercase tracking-[0.06em] text-[#ecfae5] transition-colors group-hover/item:border-white/35`}
                    >
                      {item.tag}
                    </span>

                    <span
                      className={`${interRegular.className} flex items-center gap-[8px] text-[12.5px] md:text-[13.5px] leading-none text-white/85 transition-colors group-hover/item:text-white whitespace-nowrap`}
                    >
                      <span className="group-hover/item:text-white transition-colors">
                        {item.title}
                      </span>

                      {primaryCta && (
                        <span className="inline-flex items-center gap-[3px] text-[11px] md:text-[12px] font-semibold text-[#53d824] opacity-90 transition-all group-hover/item:opacity-100 group-hover/item:underline underline-offset-4">
                          <span>{primaryCta.label}</span>
                          <svg
                            className="size-[11px] transition-transform duration-200 group-hover/item:translate-x-[2px]"
                            viewBox="0 0 16 16"
                            fill="none"
                            aria-hidden="true"
                          >
                            <path
                              d="M6 12L10 8L6 4"
                              stroke="currentColor"
                              strokeWidth="1.75"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      )}
                    </span>

                    <span
                      className="ml-[10px] md:ml-[14px] select-none text-[10px] text-white/20"
                      aria-hidden="true"
                    >
                      ✦
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
