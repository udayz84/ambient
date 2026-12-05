"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */

import { useState } from "react";
import { ApplicationsCategoryNav } from "./ApplicationsCategoryNav";
import { ApplicationsCta } from "./ApplicationsCta";
import { ApplicationsFeatureCard } from "./ApplicationsFeatureCard";
import { ApplicationsHeader } from "./ApplicationsHeader";
import { ApplicationsHeroVisual } from "./ApplicationsHeroVisual";
import { ApplicationsMobile } from "./ApplicationsMobile";
import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";

const INITIAL_ACTIVE_INDEX = 0;

function reorderTabsWithHearablesNextToWearables(tabs: any[]): any[] {
  if (!Array.isArray(tabs) || tabs.length < 2) return tabs;

  const hearablesIdx = tabs.findIndex(
    (t) => (t?.label || "").trim().toUpperCase() === "HEARABLES"
  );
  const wearablesIdx = tabs.findIndex(
    (t) => (t?.label || "").trim().toUpperCase() === "WEARABLES"
  );

  if (hearablesIdx !== -1 && wearablesIdx !== -1 && hearablesIdx !== wearablesIdx + 1) {
    const next = [...tabs];
    const [hearables] = next.splice(hearablesIdx, 1);
    const targetIdx = next.findIndex(
      (t) => (t?.label || "").trim().toUpperCase() === "WEARABLES"
    );
    next.splice(targetIdx + 1, 0, hearables);
    return next;
  }

  return tabs;
}

export function Applications({ data }: { data?: any }) {
  const rawBaseTabs: any[] = Array.isArray(data?.tabs) ? data.tabs : [];
  const baseTabs = reorderTabsWithHearablesNextToWearables(rawBaseTabs);
  const buildTabConfig = data?.build_tab;
  const buildTabEnabled = buildTabConfig ? buildTabConfig.enabled !== false : true;

  const tabs = [
    ...baseTabs,
    ...(buildTabEnabled
      ? [
          {
            label: buildTabConfig?.label || "BUILD",
            watermark_text:
              buildTabConfig?.watermark_line_1 && buildTabConfig?.watermark_line_2
                ? `${buildTabConfig.watermark_line_1} ${buildTabConfig.watermark_line_2}`
                : (buildTabConfig?.watermark_line_1 || "BUILD YOUR OWN APPLICATION"),
            isBuild: true,
            buildData: buildTabConfig,
            feature_cards: [],
            hero_image: null,
          },
        ]
      : []),
  ];

  // NOTE: `active_tab` is NOT a field in the Strapi `home.applications` schema,
  // so it is intentionally ignored here. The initial tab falls back to the
  // hardcoded default (AUTOMOTIVE / index 3).
  const fallbackInitial =
    INITIAL_ACTIVE_INDEX < tabs.length ? INITIAL_ACTIVE_INDEX : 0;

  const [activeIndex, setActiveIndex] = useState(fallbackInitial);
  const [direction, setDirection] = useState(1);

  const handleTabClick = (newIndex: number) => {
    setDirection(newIndex > activeIndex ? 1 : -1);
    setActiveIndex(newIndex);
  };

  const handleShift = (dir: -1 | 1) => {
    setDirection(dir);
    setActiveIndex((prev) => {
      const next = prev + dir;
      if (next < 0) return tabs.length - 1;
      if (next > tabs.length - 1) return 0;
      return next;
    });
  };

  const activeTab = tabs[activeIndex]?.label || "";
  const isBuild = activeTab === "BUILD";

  // feature_cards are nested INSIDE each tab in the schema (home.app-tab).
  const activeTabData = tabs[activeIndex];
  const strapiFeatureCards: any[] = Array.isArray(activeTabData?.feature_cards)
    ? activeTabData.feature_cards
    : [];
  const leftCard = strapiFeatureCards[0] || {};
  const rightCard = strapiFeatureCards[1] || {};

  return (
    <section
      id="home-applications"
      className="relative flex w-full justify-center overflow-hidden bg-black scroll-mt-[90px]"
      aria-label="Build the impossible today"
    >
      <TabletScaleCanvas className="relative mx-auto hidden h-[868px] w-[1440px] shrink-0 min-[600px]:block">
        <div
          className="absolute top-0 left-1/2 h-[868px] w-[1321px] -translate-x-1/2"
          data-node-id="2379:844"
          data-name="Build the impoosible"
        >
          <ApplicationsHeader data={data} />
          <ApplicationsCategoryNav
            tabs={tabs}
            activeIndex={activeIndex}
            onTabClick={handleTabClick}
            onShift={handleShift}
          />
          <div className="absolute inset-0 pointer-events-none">
            <ApplicationsHeroVisual
              tabs={tabs}
              activeTab={activeTab}
              direction={direction}
            />
          </div>
          {!isBuild && (
            <>
              <ApplicationsFeatureCard
                wrapperNodeId="2379:925"
                contentNodeId="2379:926"
                title={leftCard?.title ?? ""}
                description={leftCard?.description ?? ""}
                background="rgba(0, 0, 0, 0.1)"
                height={198}
                position="left"
              />
              <ApplicationsFeatureCard
                wrapperNodeId="2379:917"
                contentNodeId="2379:918"
                title={rightCard?.title ?? ""}
                description={rightCard?.description ?? ""}
                background="rgba(21, 21, 21, 0.1)"
                height={174}
                position="right"
              />
              <ApplicationsCta data={data} />
            </>
          )}
        </div>
      </TabletScaleCanvas>

      {/* MOBILE (<600px) */}
      <div className="relative w-full min-[600px]:hidden">
        <ApplicationsMobile
          tabs={tabs}
          featureCards={strapiFeatureCards}
          data={data}
          categoryActiveIndex={activeIndex}
          setCategoryActiveIndex={setActiveIndex}
        />
      </div>
    </section>
  );
}
