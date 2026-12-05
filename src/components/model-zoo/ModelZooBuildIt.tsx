/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { gilroyMedium, interRegular } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { getFadeInClass, useFadeIn } from "../shared/useFadeIn";
import { CtaPrimary, CtaSecondary } from "./ModelZooCtas";
import { CORNER_LEFT, CORNER_RIGHT, sectionTitleGradient } from "./model-zoo-data";
import { ProductBriefModal } from "../products-page/ProductBriefModal";
import type { PopupConfig } from "@/lib/popup";

import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";

const TITLE_GRADIENT = sectionTitleGradient(119.522);

/** Icon tile background — radial gradient copied from the Figma node fill. */
const ICON_TILE_BG = `url("data:image/svg+xml;utf8,<svg viewBox='0 0 66.14 65' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(3.7614e-14 2.3564 -4.8562 -3.0791e-15 33.07 -3.9048)'><stop stop-color='rgba(57,74,54,1)' offset='0'/><stop stop-color='rgba(43,54,41,1)' offset='0.5'/><stop stop-color='rgba(29,34,28,1)' offset='1'/></radialGradient></defs></svg>")`;

/** Figma 5203:5855/5866/5879 — three feature cards (400×245, gap 28). */
const CARDS = [
  {
    icon: "/model-zoo/icon-ai-brain.svg",
    iconInset: "8.33% 16.67% 8.33% 8.33%",
    title: "Native model import",
    desc: "Native TFLite import and automatic quantization to A-Cube precision.",
  },
  {
    icon: "/model-zoo/icon-ai-learning.svg",
    iconInset: "12.5% 8.33%",
    title: "Transfer learning",
    desc: "Transfer-learn from any Model Zoo model using your own data.",
  },
  {
    icon: "/model-zoo/icon-ai-smartwatch.svg",
    iconInset: "8.33% 12.5%",
    title: "Architecture flexibility",
    desc: "If you can train it CNN, RNN, LSTM, or GRU you can run it.",
  },
];

/** Feature card wrapper — scroll fade-in + hover accent (site convention). */
function BuildItCard({ card }: { card: (typeof CARDS)[number] }) {
  const { fadeRef, isVisible } = useFadeIn<HTMLDivElement>();
  return (
    <div
      ref={fadeRef}
      className={`relative flex h-[245px] w-[400px] shrink-0 flex-col items-start gap-[36px] border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(0,0,0,0.5)] p-[32px] transition-colors duration-300 hover:border-[#a8ed90] hover:bg-[rgba(68,120,7,0.2)] ${getFadeInClass(isVisible)}`}
      data-name="Content"
    >
      {/* Icon tile — 66.14×65, rounded, radial gradient + glyph */}
      <div
        className="relative h-[65px] w-[66.14px] shrink-0 overflow-clip rounded-[13.684px]"
        style={{ backgroundImage: ICON_TILE_BG }}
        aria-hidden
      >
        <div className="absolute top-1/2 left-[calc(50%+0.43px)] size-[45px] -translate-x-1/2 -translate-y-1/2 overflow-clip">
          <div className="absolute" style={{ inset: card.iconInset }}>
            <img alt="" src={card.icon} className="block size-[110%] max-w-none" />
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col items-start gap-[10px] text-white">
        <p className={`${gilroyMedium.className} w-full text-[22px] leading-[28px] not-italic [word-break:break-word]`}>
          {card.title}
        </p>
        <p className={`${interRegular.className} w-full text-[16px] leading-[24px] font-normal opacity-65 not-italic [word-break:break-word]`}>
          {card.desc}
        </p>
      </div>

      <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
    </div>
  );
}

/**
 * Figma 5131:10720 — "Don't see it? Build it." section
 * (1256-wide content at page x=92; y=6246, h=502).
 */
export function ModelZooBuildIt({ formConfig }: { formConfig?: PopupConfig }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section
      id="model-zoo-build-it"
      className="relative z-20 mt-[48px] min-[600px]:mt-[100px] w-full bg-transparent max-[599px]:overflow-x-clip min-[600px]:overflow-visible"
      data-node-id="5131:10720"
      aria-label="Don't see it? Build it."
    >
      {/* MOBILE (<600px) */}
      <div className="relative mx-auto flex w-full flex-col items-center min-[600px]:hidden px-[16px]">
        <div className="flex w-full flex-col items-center justify-center gap-[40px]">
          {/* Title */}
          <div className="flex w-full flex-col items-center gap-[10px]" data-node-id="5131:10841" data-name="Title Section">
            <div className="flex flex-col items-center justify-center gap-[24px]" data-node-id="5131:10842" data-name="Section Title">
              <div className="relative px-[20px] py-[12px]" data-node-id="5131:10843" data-name="Title">
                <h2
                  className={`${gilroyMedium.className} bg-clip-text text-center text-[34px] leading-[40px] min-[400px]:text-[36px] min-[400px]:leading-[42px] font-medium text-transparent not-italic`}
                  style={{ backgroundImage: TITLE_GRADIENT, WebkitBackgroundClip: "text", backgroundClip: "text" }}
                  data-node-id="5131:10844"
                >
                  Don’t see it? Build it.
                </h2>
                <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
              </div>
            </div>
            <p className={`${interRegular.className} w-full max-w-[583px] text-center text-[14px] leading-[21px] font-normal text-[#f0f0f0] not-italic [word-break:break-word]`} data-node-id="5131:10849">
              The zoo is a starting point, not a ceiling. Bring your own TensorFlow, Keras, or ONNX model and compile it to GPX with ModelForge.
            </p>
          </div>

          {/* Cards mobile carousel */}
          <div
            className="flex w-[calc(100%+32px)] snap-x snap-mandatory overflow-x-auto pb-[16px] gap-[16px] mx-[-16px] px-[16px] after:content-[''] after:w-[1px] after:shrink-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            data-node-id="5203:5853"
            data-name="Do the best work of your life"
          >
            {CARDS.map((card) => (
              <div
                key={`m-${card.title}`}
                className="relative snap-center shrink-0 flex h-auto w-[280px] min-[390px]:w-[300px] flex-col items-start gap-[36px] border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(0,0,0,0.5)] p-[32px]"
                data-name="Content"
              >
                <div
                  className="relative h-[65px] w-[66.14px] shrink-0 overflow-clip rounded-[13.684px]"
                  style={{ backgroundImage: ICON_TILE_BG }}
                  aria-hidden
                >
                  <div className="absolute top-1/2 left-[calc(50%+0.43px)] size-[45px] -translate-x-1/2 -translate-y-1/2 overflow-clip">
                    <div className="absolute" style={{ inset: card.iconInset }}>
                      <img alt="" src={card.icon} className="block size-[110%] max-w-none" />
                    </div>
                  </div>
                </div>

                <div className="flex w-full flex-col items-start gap-[10px] text-white">
                  <p className={`${gilroyMedium.className} w-full text-[22px] leading-[28px] not-italic [word-break:break-word]`}>
                    {card.title}
                  </p>
                  <p className={`${interRegular.className} w-full text-[14px] leading-[21px] font-normal opacity-65 not-italic [word-break:break-word]`}>
                    {card.desc}
                  </p>
                </div>

                <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
              </div>
            ))}
          </div>

          {/* CTAs mobile */}
          <div className="flex flex-col items-center justify-center gap-[12px] w-full" data-node-id="5131:10820">
            <CtaPrimary href="/developer" label="Explore the Developer Hub" width={280} className="w-[280px]" />
            <CtaSecondary
              label="Read the Docs"
              width={280}
              className="w-[280px]"
              onClick={(e) => {
                e.preventDefault();
                setIsModalOpen(true);
              }}
            />
          </div>
        </div>
      </div>

      {/* DESKTOP (>=600px) */}
      <TabletScaleCanvas className="relative mx-auto hidden w-[1440px] shrink-0 flex-col items-center min-[600px]:flex">
        <div className="relative mx-auto w-[1256px] shrink-0 px-0">
          <div className="flex w-full flex-col items-center justify-center gap-[48px]">
            {/* Title — 5131:10841 */}
            <div className="flex w-full flex-col items-center gap-[10px]" data-node-id="5131:10841" data-name="Title Section">
              <div className="flex flex-col items-center justify-center gap-[24px]" data-node-id="5131:10842" data-name="Section Title">
                <div className="relative px-[10px]" data-node-id="5131:10843" data-name="Title">
                  <h2
                    className={`${gilroyMedium.className} bg-clip-text text-center text-[46px] leading-[49px] font-medium text-transparent not-italic whitespace-nowrap`}
                    style={{ backgroundImage: TITLE_GRADIENT, WebkitBackgroundClip: "text", backgroundClip: "text" }}
                    data-node-id="5131:10844"
                  >
                    Don’t see it? Build it.
                  </h2>
                  <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
                </div>
              </div>
              <p className={`${interRegular.className} w-full max-w-[583px] text-center text-[16px] leading-[24px] font-normal text-[#f0f0f0] not-italic [word-break:break-word]`} data-node-id="5131:10849">
                The zoo is a starting point, not a ceiling. Bring your own TensorFlow, Keras, or ONNX model and compile it to GPX with ModelForge.
              </p>
            </div>

            {/* Cards — 5203:5853 */}
            <div className="flex w-[1256px] flex-row items-center gap-[28px]" data-node-id="5203:5853" data-name="Do the best work of your life">
              {CARDS.map((card) => (
                <BuildItCard key={card.title} card={card} />
              ))}
            </div>

            {/* CTAs — 5131:10820 */}
            <div className="flex flex-wrap items-start justify-center gap-[24px]" data-node-id="5131:10820">
              <CtaPrimary href="/developer" label="Explore the Developer Hub" width={251} />
              <CtaSecondary
                label="Read the Docs"
                width={162}
                onClick={(e) => {
                  e.preventDefault();
                  setIsModalOpen(true);
                }}
              />
            </div>
          </div>
        </div>
      </TabletScaleCanvas>

      <ProductBriefModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Technical Documentation"
        pdfUrl="/Technical-Documents-Ambient-Scientific.zip"
        pdfName="technical_document Ambient Scientific.zip"
        config={formConfig}
      />
    </section>
  );
}
