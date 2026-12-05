"use client";
/* eslint-disable @next/next/no-img-element */

import { gilroyMedium, interRegular } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { GreenCtaCorners } from "../shared/GreenCtaCorners";
import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";

import { UpcomingProductsModal } from "../hero/UpcomingProductsModal";
import { useState } from "react";

const FALLBACK_TITLE = "One core.\nTwo ways to connect.";
const FALLBACK_SUBTITLE = "Both modules share the same GPX10 Pro compute core and software.\nThe difference is the radio short-range Bluetooth LE or wide-area LTE.";

const CARD_BLE = {
  tag: "COMING SOON",
  title: "SOM (BLE)",
  description: "For products that connect over short range to a phone, hub, or gateway.",
  imageUrl: "/som/left.png",
  features: [
    { icon: "/partners/icons_proof/chip.svg", text: "GPX10 Pro" },
    { icon: "/partners/icons_proof/cube.svg", text: "6-axis\nIMU" },
    { icon: "/technology/icon-compute-green.svg", text: "Digital\nmicrophone" },
    { icon: "/partners/icons_become/rss.svg", text: "Bluetooth LE" },
  ],
  footerText: "",
};

const CARD_LTE = {
  tag: "COMING SOON",
  title: "SOM (LTE)",
  description: "For products that need to connect anywhere, with no local gateway remote, mobile, or wide-area deployments.",
  imageUrl: "/som/right.png",
  features: [
    { icon: "/partners/icons_proof/chip.svg", text: "GPX10 Pro" },
    { icon: "/partners/icons_proof/cube.svg", text: "6-axis\nIMU" },
    { icon: "/technology/icon-compute-green.svg", text: "Digital\nmicrophone" },
    { icon: "/partners/icons_proof/global.svg", text: "LTE\ncellular modem" },
  ],
  footerText: "",
};

const FALLBACK_CARDS = [CARD_BLE, CARD_LTE];

function PrimaryButton({ label, onClick }: { label: string; onClick?: () => void }) {
  return (
    <a
      href="#"
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick();
        }
      }}
      className="relative flex h-[48px] w-full min-[600px]:w-auto items-center justify-center px-[24px] shadow-[0px_42px_107px_0px_rgba(83,216,36,0.15),0px_24.721px_32.257px_0px_rgba(83,216,36,0.10),0px_10.268px_13.398px_0px_rgba(83,216,36,0.10),0px_3.714px_4.846px_0px_rgba(83,216,36,0.05)] transition-transform hover:-translate-y-1"
    >
      <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]" />
      <span className={`${gilroyMedium.className} relative flex items-center gap-[8px] text-[15px] leading-[28px] font-medium uppercase text-white whitespace-nowrap not-italic`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>
        {label}
      </span>
      <span aria-hidden className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0px_1px_18px_0px_rgba(217,255,240,0.6)]" />
      <GreenCtaCorners />
    </a>
  );
}

function SecondaryButton({ label, href = "#" }: { label: string; href?: string }) {
  return (
    <a
      href={href}
      className="relative flex h-[48px] w-full min-[600px]:w-auto items-center justify-center overflow-clip border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(226,241,202,0.12)] px-[24px] py-[10px] transition-colors hover:bg-[rgba(226,241,202,0.2)]"
    >
      <span className={`${gilroyMedium.className} relative flex items-center gap-[8px] text-[15px] leading-[28px] font-medium uppercase text-white whitespace-nowrap not-italic`}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
        {label}
      </span>
      <Corners />
    </a>
  );
}

function FamilyCard({ data, onNotifyClick }: { data: typeof CARD_BLE; onNotifyClick?: () => void }) {
  return (
    <div className="flex flex-col gap-4 w-full min-[600px]:max-w-[580px] flex-1">
      {/* The main card */}
      <div className="relative flex w-full flex-col flex-1 overflow-clip border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(0,0,0,0.4)]">
        <Corners />

        {/* Top section with content and image */}
        <div className="relative p-6 min-[600px]:p-8 flex flex-col min-[600px]:block flex-1 min-[600px]:min-h-[220px]">
          <div className="flex w-full flex-col gap-6 relative z-10 max-w-[280px]">
            <div className="flex flex-col gap-2">
              {data.tag && (
                <span className={`${interRegular.className} text-[12px] uppercase tracking-widest text-[#a8ed90]`}>
                  [ {data.tag} ]
                </span>
              )}
              <h3 className={`${gilroyMedium.className} text-[28px] min-[600px]:text-[32px] text-white`}>{data.title}</h3>
              <p className={`${interRegular.className} text-[14px] min-[600px]:text-[16px] leading-[22px] min-[600px]:leading-[24px] text-[rgba(255,255,255,0.7)]`}>
                {data.description}
              </p>
            </div>
          </div>

          {/* The image is absolutely positioned to the right on desktop, static below on mobile */}
          <div className="relative mt-8 min-[600px]:mt-0 min-[600px]:absolute min-[600px]:right-[16px] min-[600px]:top-[24px] w-full min-[600px]:w-[240px] h-[180px] min-[600px]:h-[190px] flex items-center justify-center pointer-events-none z-10">
            <img
              src={data.imageUrl}
              alt={data.title}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* The "What's inside" table inside the card */}
        <div className="flex flex-col gap-4 px-6 min-[600px]:px-8 pb-6 min-[600px]:pb-8 pt-6 border-t border-[rgba(240,240,240,0.1)] relative z-10 bg-black/20">
          {data.footerText && (
            <p className={`${interRegular.className} text-[12px] text-[rgba(255,255,255,0.6)] leading-[18px] mb-2`}>
              {data.footerText}
            </p>
          )}
          <h4 className={`${gilroyMedium.className} text-[14px] text-white min-[600px]:text-[16px]`}>What&apos;s inside</h4>
          <div className="grid grid-cols-2 min-[600px]:flex min-[600px]:items-start gap-y-4 gap-x-2 min-[600px]:gap-0">
            {data.features.map((feat, i) => (
              <div key={i} className="flex items-center gap-2 min-[600px]:gap-3 min-[600px]:px-4 pl-0 min-[600px]:border-l border-[rgba(240,240,240,0.15)] first:border-0 min-[600px]:h-full">
                <span className="text-[18px] min-[600px]:text-[20px] shrink-0 drop-shadow-[0_0_8px_rgba(83,216,36,0.6)]">
                  {feat.icon.startsWith("http") || feat.icon.startsWith("/") ? (
                    <img src={feat.icon} alt="" className="w-[20px] h-[20px] object-contain" />
                  ) : (
                    feat.icon
                  )}
                </span>
                <span className={`${interRegular.className} text-[11px] min-[600px]:text-[12px] text-[rgba(255,255,255,0.7)] leading-[14px] min-[600px]:leading-[16px] whitespace-pre-line`}>
                  {feat.text}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Buttons outside the card */}
      <div className="flex flex-col min-[600px]:flex-row items-stretch min-[600px]:items-center min-[600px]:justify-center gap-4 mt-2">
        <PrimaryButton label="Notify Me When Available" onClick={onNotifyClick} />
        <SecondaryButton label="Talk to Sales" href="/contact#sales-form" />
      </div>
    </div>
  );
}

export function SomFamily({
  data,
}: {
  data?: {
    title?: string;
    subtitle?: string;
    cards?: Array<{ tag?: string; title?: string; description?: string; footerText?: string }>;
  };
}) {
  const [selectedVariant, setSelectedVariant] = useState<"ble" | "lte" | null>(null);

  const title = data?.title || FALLBACK_TITLE;
  const subtitle = data?.subtitle || FALLBACK_SUBTITLE;

  const dataCards = Array.isArray(data?.cards) ? data.cards : [];
  const cards = FALLBACK_CARDS.map((fb, i) => {
    const c = dataCards[i];

    return {
      tag: c?.tag !== undefined ? c.tag : fb.tag,
      title: c?.title || fb.title,
      description: c?.description || fb.description,
      imageUrl: i === 0 ? "/som/left.png" : "/som/right.png",
      // "What's inside" chips are hardcoded by design (see CARD_BLE/CARD_LTE).
      features: fb.features,
      footerText: c?.footerText !== undefined ? c.footerText : fb.footerText,
      variant: (i === 1 || (c?.title || fb.title).toUpperCase().includes("LTE")) ? ("lte" as const) : ("ble" as const),
    };
  });

  return (
    <section className="relative flex w-full justify-center overflow-hidden bg-black py-[40px] min-[600px]:py-0">
      {/* Desktop & Tablet scaled */}
      <div className="hidden min-[600px]:flex w-full justify-center overflow-x-clip py-[80px]">
        <TabletScaleCanvas className="relative flex w-[1440px] max-w-[1440px] shrink-0 justify-center">
          <div className="flex w-full max-w-[1200px] flex-col gap-[60px] px-0">
            {/* Header Section */}
            <div className="flex flex-col items-center gap-[24px] text-center px-0 mb-[24px]">
              <div className="relative inline-block px-[24px]">
                <h2 className={`${gilroyMedium.className} text-[48px] leading-[1.1] text-[#ecfae5] whitespace-pre-line`}>
                  {title.replace(/\n/g, ' ')}
                </h2>
                <Corners />
              </div>
              <p className={`${interRegular.className} max-w-[700px] text-[16px] leading-[26px] text-[rgba(255,255,255,0.6)] whitespace-pre-line`}>
                {subtitle.replace(/\n/g, ' ')}
              </p>
            </div>

            {/* Cards Row */}
            <div className="flex flex-row gap-[40px] justify-between items-stretch">
              {cards.map((cardData, idx) => (
                <FamilyCard
                  key={idx}
                  data={cardData}
                  onNotifyClick={() => setSelectedVariant(cardData.variant)}
                />
              ))}
            </div>
          </div>
        </TabletScaleCanvas>
      </div>

      {/* Mobile */}
      <div className="flex w-full max-w-[1200px] flex-col gap-[40px] px-[16px] min-[600px]:hidden">
        {/* Header Section */}
        <div className="flex flex-col items-center gap-[24px] text-center px-[10px] mb-[16px]">
          <div className="relative inline-block px-[24px]">
            <h2 className={`${gilroyMedium.className} text-[36px] leading-[1.1] text-[#ecfae5] whitespace-pre-line`}>
              {title.replace(/\n/g, ' ')}
            </h2>
            <Corners />
          </div>
          <p className={`${interRegular.className} max-w-[700px] text-[14px] leading-[22px] text-[rgba(255,255,255,0.6)] whitespace-pre-line`}>
            {subtitle.replace(/\n/g, ' ')}
          </p>
        </div>

        {/* Cards Row */}
        <div className="flex flex-col gap-[24px] justify-between items-stretch">
          {cards.map((cardData, idx) => (
            <FamilyCard
              key={idx}
              data={cardData}
              onNotifyClick={() => setSelectedVariant(cardData.variant)}
            />
          ))}
        </div>
      </div>

      <UpcomingProductsModal
        isOpen={Boolean(selectedVariant)}
        onClose={() => setSelectedVariant(null)}
        formContext={selectedVariant === "lte" ? "som-lte" : "som-ble"}
        productVariant={selectedVariant === "lte" ? "SOM (LTE)" : "SOM (BLE)"}
      />
    </section>
  );
}
