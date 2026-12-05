/* eslint-disable @next/next/no-img-element */
"use client";

import { gilroyMedium, interRegular } from "../hero/fonts";
import { getFadeInClass, useFadeIn } from "../shared/useFadeIn";
import { Corners } from "../shared/Corners";
import { CtaPrimary, CtaSecondary } from "./ModelZooCtas";
import { CORNER_LEFT, CORNER_RIGHT, sectionTitleGradient } from "./model-zoo-data";
import { UpcomingProductsModal } from "../hero/UpcomingProductsModal";
import type { PopupConfig } from "@/lib/popup";
import { useState } from "react";

import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";

const TITLE_GRADIENT = sectionTitleGradient(111.766);

/** Figma 5131:10601/10612/10623 — three numbered step cards (400×469, gap 28).
 *  Images are @2x exports of the Figma image frames (fades baked in), placed
 *  at the frames' true card-relative coordinates from the file metadata. */
const STEPS = [
  {
    nodeId: "5131:10601",
    /* image 168 — frame at card-rel (-16.51, 16) */
    img: "/model-zoo/step-1f.webp",
    imgStyle: { left: -0.5, top: 16, width: 383, height: 231.5 },
    number: "01",
    numberLeft: 32,
    numberWidth: 68,
    title: "PICK",
    desc: "Choose a model from the zoo.",
  },
  {
    nodeId: "5131:10612",
    /* image 169 — frame at card-rel (2.82, 5.95) */
    img: "/model-zoo/step-2f.webp",
    imgStyle: { left: 4, top: 2, width: 395, height: 242 },
    number: "02",
    numberLeft: 29,
    numberWidth: 81,
    title: "COMPILE",
    desc: "One-click ModelForge compile quantized and mapped onto A-Cube automatically.",
  },
  {
    nodeId: "5131:10623",
    /* image 170 — frame at card-rel (13, 13) */
    img: "/model-zoo/step-3f.webp",
    imgStyle: { left: 17.5, top: 13, width: 372.5, height: 228.45 },
    number: "03",
    numberLeft: 26,
    numberWidth: 80,
    title: "RUN",
    desc: "The model is flashed to your kit and running live. Measure the power yourself.",
  },
];

/** Figma 5131:10635/10645/10655 — small gradient feature panels (400×150).
 *  Icons are @4x exports of the 36px Figma icon boxes (exact scaling baked in). */
const FEATURE_PANELS = [
  {
    icon: "/model-zoo/icon-panel-1.png",
    text: "Works inside the standard Eclipse-based unified build.",
  },
  {
    icon: "/model-zoo/icon-panel-2.png",
    text: "Pre-integrated RTOS, drivers, and DSP libraries - no boilerplate.",
  },
  {
    icon: "/model-zoo/icon-panel-3.png",
    text: "Up to 90% of existing C code ports over.",
  },
];

const PANEL_BG =
  "linear-gradient(180deg, rgba(83, 216, 36, 0.1) 0%, rgba(0, 0, 0, 0.1) 100%), linear-gradient(90deg, rgba(21, 21, 21, 0.3) 0%, rgba(21, 21, 21, 0.3) 100%)";

/** Step card wrapper — scroll fade-in + hover accent (site convention). */
function StepCard({ step }: { step: (typeof STEPS)[number] }) {
  const { fadeRef, isVisible } = useFadeIn<HTMLDivElement>();
  return (
    <div
      ref={fadeRef}
      className={`group relative flex h-[469px] w-[400px] shrink-0 flex-col items-center gap-[20px] overflow-clip border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(0,0,0,0.2)] px-[32px] pt-[16px] pb-[24px] transition-colors duration-300 hover:border-[#a8ed90] ${getFadeInClass(isVisible)}`}
      data-node-id={step.nodeId}
      data-name="Article"
    >
      {/* step image — frame export at its true card-relative position */}
      <img
        alt=""
        src={step.img}
        aria-hidden
        className="pointer-events-none absolute max-w-none origin-top scale-100"
        style={step.imgStyle}
        loading="lazy"
        decoding="async"
      />
      {/* green tint overlay — covers image and card bg on hover */}
      <div className="pointer-events-none absolute inset-0 bg-[rgba(68,120,7,0.2)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {/* text — at card-rel (32, 333) */}
      <div className="absolute top-[333px] left-[32px] flex w-[calc(100%-64px)] max-w-[333.99px] flex-col items-start gap-[12px]">
        <p className={`${gilroyMedium.className} w-full text-[32px] leading-[38px] text-white not-italic`}>
          {step.title}
        </p>
        <p className={`${interRegular.className} w-full text-[16px] leading-[26px] font-normal tracking-[-0.3125px] text-[#99a1af] not-italic [word-break:break-word]`}>
          {step.desc}
        </p>
      </div>
      {/* big number — 70px white→transparent gradient at the exact Figma slot */}
      <p
        className={`${gilroyMedium.className} absolute top-[257px] bg-gradient-to-b from-white to-[rgba(255,255,255,0)] bg-clip-text text-[70px] leading-[64px] font-medium text-transparent opacity-50 whitespace-nowrap text-center not-italic [text-box-edge:cap_alphabetic] [text-box-trim:trim-both]`}
        style={{ left: step.numberLeft, width: step.numberWidth }}
        aria-hidden
      >
        {step.number}
      </p>
      <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
    </div>
  );
}

/**
 * Figma 5131:10582 — "Pick a model. Push a button. It's running." section
 * (1256-wide content at page x=92; y=5203, h=943).
 */
export function ModelZooSteps({ formConfig }: { formConfig?: PopupConfig }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section
      id="model-zoo-steps"
      className="relative mt-[32px] min-[600px]:mt-[160px] w-full"
      data-node-id="5131:10582"
      aria-label="Pick a model. Push a button. It's running."
    >
      {/* MOBILE (<600px) */}
      <div className="relative mx-auto flex w-full flex-col items-center min-[600px]:hidden px-[16px]">
        {/* Header */}
        <div className="flex w-full flex-col items-center justify-center gap-[24px]" data-node-id="5131:10583" data-name="Section Title">
          <div className="relative px-[24px] pt-[16px] pb-[28px]" data-node-id="5131:10703" data-name="Title">
            <h2
              className={`${gilroyMedium.className} w-full max-w-[605px] bg-clip-text text-center text-[30px] leading-[38px] min-[400px]:text-[34px] min-[400px]:leading-[42px] font-medium text-transparent not-italic`}
              style={{ backgroundImage: TITLE_GRADIENT, WebkitBackgroundClip: "text", backgroundClip: "text" }}
              data-node-id="5131:10704"
            >
              Pick a model. Push a button. It’s running.
            </h2>
            <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
          </div>
          <p className={`${interRegular.className} w-full max-w-[552px] text-center text-[14px] leading-[21px] font-normal text-[#f0f0f0] not-italic [word-break:break-word]`} data-node-id="5131:10598">
            No manual porting, no glue code. ModelForge compiles any zoo model onto GPX and flashes your kit in a single step.
          </p>
        </div>

        {/* Step cards row mobile */}
        <div className="mt-[24px] flex w-[calc(100%+32px)] snap-x snap-mandatory overflow-x-auto pb-[16px] gap-[16px] mx-[-16px] px-[16px] after:content-[''] after:w-[1px] after:shrink-0" data-node-id="5131:10600">
          {STEPS.map((step) => (
            <div
              key={`m-${step.nodeId}`}
              className="group relative snap-center flex h-[360px] w-[280px] shrink-0 flex-col items-center gap-[20px] overflow-clip border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(0,0,0,0.2)] px-[24px] pt-[16px] pb-[24px]"
              data-node-id={step.nodeId}
              data-name="Article"
            >
              <img
                alt=""
                src={step.img}
                aria-hidden
                className="pointer-events-none absolute max-w-none origin-top scale-[0.75]"
                style={step.imgStyle}
                loading="lazy"
                decoding="async"
              />
              <div className="absolute top-[185px] left-[24px] flex w-[calc(100%-48px)] max-w-[333.99px] flex-col items-start gap-[8px]">
                <p className={`${gilroyMedium.className} w-full text-[32px] leading-[38px] text-white not-italic`}>
                  {step.title}
                </p>
                <p className={`${interRegular.className} w-full text-[15px] leading-[24px] font-normal tracking-[-0.3125px] text-[#99a1af] not-italic [word-break:break-word]`}>
                  {step.desc}
                </p>
              </div>
              <p
                className={`${gilroyMedium.className} absolute top-[140px] bg-gradient-to-b from-white to-[rgba(255,255,255,0)] bg-clip-text text-[60px] leading-[64px] font-medium text-transparent opacity-50 whitespace-nowrap text-center not-italic [text-box-edge:cap_alphabetic] [text-box-trim:trim-both]`}
                style={{ left: step.numberLeft, width: step.numberWidth }}
                aria-hidden
              >
                {step.number}
              </p>
              <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
            </div>
          ))}
        </div>

        {/* Feature panels row mobile */}
        <div className="mt-[24px] flex w-full flex-col items-stretch gap-[16px]" data-node-id="5131:10634" data-name="Do the best work of your life">
          {FEATURE_PANELS.map((panel, i) => (
            <div
              key={`m-${i}`}
              className="relative flex min-h-[150px] h-auto min-w-px w-full flex-col items-start p-[20px]"
              style={{ backgroundImage: PANEL_BG }}
              data-node-id={`5131:106${35 + i * 10}`}
              data-name="Content"
            >
              <div className="flex flex-col items-start gap-[20px]">
                <img alt="" src={panel.icon} className="size-[36px] shrink-0" loading="lazy" decoding="async" />
                <p className={`${interRegular.className} w-full text-[18px] leading-[27px] font-normal text-white not-italic [word-break:break-word]`}>
                  {panel.text}
                </p>
              </div>
              <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
            </div>
          ))}
        </div>

        {/* CTAs mobile */}
        <div className="mt-[24px] flex flex-col items-center justify-center gap-[12px] w-full z-50 pointer-events-auto" data-node-id="5131:10665">
          <CtaPrimary href="/developer" label="Explore the Developer Hub" width={280} className="w-[280px]" />
          <CtaSecondary
            label="Request the SDK"
            width={280}
            className="w-[280px]"
            onClick={(e) => {
              e.preventDefault();
              setIsModalOpen(true);
            }}
          />
        </div>
      </div>

      {/* DESKTOP (>=600px) */}
      <TabletScaleCanvas className="relative mx-auto hidden w-[1440px] shrink-0 flex-col items-center min-[600px]:flex">
        <div className="relative mx-auto w-[1256px] shrink-0 px-0">
          {/* Header — 5131:10583 */}
          <div className="flex w-full flex-col items-center justify-center gap-[24px]" data-node-id="5131:10583" data-name="Section Title">
            <div className="relative px-[10px]" data-node-id="5131:10703" data-name="Title">
              <h2
                className={`${gilroyMedium.className} w-full max-w-[605px] bg-clip-text text-center text-[46px] leading-[49px] font-medium text-transparent not-italic`}
                style={{ backgroundImage: TITLE_GRADIENT, WebkitBackgroundClip: "text", backgroundClip: "text" }}
                data-node-id="5131:10704"
              >
                Pick a model. Push a button. It’s running.
              </h2>
              <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
            </div>
            <p className={`${interRegular.className} w-full max-w-[552px] text-center text-[16px] leading-[24px] font-normal text-[#f0f0f0] not-italic [word-break:break-word]`} data-node-id="5131:10598">
              No manual porting, no glue code. ModelForge compiles any zoo model onto GPX and flashes your kit in a single step.
            </p>
          </div>

          {/* Cards — 5131:10599 (gap 42 outer, 28 between rows) */}
          <div className="mt-[42px] flex w-full flex-col items-start gap-[28px]" data-node-id="5131:10599">
            {/* Step cards row — 5131:10600 */}
            <div className="flex w-[1256px] flex-row items-center gap-[28px]" data-node-id="5131:10600">
              {STEPS.map((step) => (
                <StepCard key={step.nodeId} step={step} />
              ))}
            </div>

            {/* Feature panels row — 5131:10634 */}
            <div className="flex w-[1256px] flex-row items-center gap-[28px]" data-node-id="5131:10634" data-name="Do the best work of your life">
              {FEATURE_PANELS.map((panel, i) => (
                <div
                  key={i}
                  className="relative flex h-[150px] min-w-px flex-1 flex-col items-start p-[20px]"
                  style={{ backgroundImage: PANEL_BG }}
                  data-node-id={`5131:106${35 + i * 10}`}
                  data-name="Content"
                >
                  <div className="flex flex-col items-start gap-[20px]">
                    <img alt="" src={panel.icon} className="size-[36px] shrink-0" loading="lazy" decoding="async" />
                    <p className={`${interRegular.className} w-full text-[16px] leading-[24px] font-normal text-white not-italic [word-break:break-word]`}>
                      {panel.text}
                    </p>
                  </div>
                  <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
                </div>
              ))}
            </div>
          </div>

          {/* CTAs — 5131:10665 */}
          <div className="mt-[42px] flex items-start justify-center gap-[24px] z-50 pointer-events-auto" data-node-id="5131:10665">
            <CtaPrimary href="/developer" label="Explore the Developer Hub" width={251} />
            <CtaSecondary
              label="Request the SDK"
              width={174}
              onClick={(e) => {
                e.preventDefault();
                setIsModalOpen(true);
              }}
            />
          </div>
        </div>
      </TabletScaleCanvas>

      <UpcomingProductsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        formContext="sdk"
        config={formConfig}
      />
    </section>
  );
}
