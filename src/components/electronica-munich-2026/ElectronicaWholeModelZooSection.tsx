/* eslint-disable @next/next/no-img-element */
"use client";

import { gilroyMedium, gilroySemiBold, interRegular } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";
import { useIsDesktop } from "../shared/useIsDesktop";
import {
  CORNER_LEFT,
  CORNER_RIGHT,
  sectionTitleGradient,
} from "../model-zoo/model-zoo-data";

const TITLE_GRADIENT = sectionTitleGradient(123.948);

export function ElectronicaWholeModelZooSection() {
  const isDesktop = useIsDesktop();
  return (
    <section
      className="relative flex w-full flex-col items-center overflow-x-clip bg-black pb-[64px] text-white"
      aria-label="The whole Model Zoo — 30+ AI Models"
    >
      {/* DESKTOP & TABLET (>=600px) */}
      {isDesktop === true ? (
      <TabletScaleCanvas className="relative mx-auto flex w-[1440px] shrink-0 flex-col items-center">
        <div className="w-[1185px]" data-node-id="5348:6505">
          <div className="mb-[28px] flex w-full flex-col items-center gap-[24px] pt-[32px] text-center">
            <div className="relative px-[10px]">
              <h2
                className={`${gilroyMedium.className} m-0 bg-clip-text text-center text-[46px] leading-[49px] font-medium text-transparent not-italic`}
                style={{
                  backgroundImage: TITLE_GRADIENT,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                }}
              >
                The whole Model Zoo
              </h2>
              <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
            </div>
            <p
              className={`${interRegular.className} w-full max-w-[800px] text-center text-[16px] leading-[24px] font-normal text-[#f0f0f0] opacity-65 not-italic [word-break:break-word]`}
            >
              Every open-source and Ambient-built model across audio, vision,
              and motion - 30+ and growing.
            </p>
          </div>

          <div className="relative h-[120px]">
            <p
              className={`${gilroySemiBold.className} absolute top-[20.32px] left-0 flex items-baseline bg-clip-text text-[56px] leading-[60px] font-semibold tracking-[-1.12px] whitespace-nowrap text-transparent opacity-90 not-italic`}
              style={{
                backgroundImage:
                  "linear-gradient(106.249deg, rgb(22, 22, 22) 9.025%, rgb(39, 39, 39) 37.884%, rgb(18, 18, 18) 111.41%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
              data-node-id="5348:6506"
            >
              <span
                className="pt-[12px] text-[76px] leading-[60px] tracking-[-1.52px]"
                style={{
                  backgroundImage:
                    "linear-gradient(106.249deg, rgb(42, 42, 42) 9.025%, rgb(64, 64, 64) 37.884%, rgb(36, 36, 36) 111.41%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                }}
              >
                30+
              </span>
              &nbsp;AI Models
            </p>
          </div>

          <div
            className="relative left-[calc(50%-50vw)] w-screen max-w-none overflow-clip"
            data-node-id="5348:6507"
          >
            <div
              className="flex w-max animate-dvk-marquee-left items-start will-change-transform"
              style={{ animationDuration: "180s" }}
            >
              {[...Array(12)].map((_, i) => (
                <img
                  key={i}
                  alt={
                    i === 0
                      ? "AI models: Presence Detection, Wake Word Detection, Face Locator, Fall Detection, Air Gestures"
                      : ""
                  }
                  aria-hidden={i !== 0}
                  src="/model-zoo/strip-loop.webp"
                  className="h-[200px] w-[1185px] max-w-none shrink-0 object-fill"
                  loading="eager"
                  decoding="async"
                />
              ))}
            </div>
          </div>
        </div>
      </TabletScaleCanvas>
      ) : null}

      {/* MOBILE (<600px) */}
      {isDesktop === false ? (
      <div className="relative mx-auto flex w-full flex-col items-center px-[16px]">
        <div className="w-full" data-node-id="5348:6505">
          <div className="mb-[20px] flex w-full flex-col items-center gap-[24px] pt-[24px] text-center">
            <div className="relative px-[10px]">
              <h2
                className={`${gilroyMedium.className} m-0 bg-clip-text text-center text-[36px] leading-[36px] font-medium text-transparent not-italic`}
                style={{
                  backgroundImage: TITLE_GRADIENT,
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                }}
              >
                The whole Model Zoo
              </h2>
              <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
            </div>
            <p
              className={`${interRegular.className} w-full max-w-[800px] text-center text-[14px] leading-[21px] font-normal text-[#f0f0f0] opacity-65 not-italic [word-break:break-word]`}
            >
              Every open-source and Ambient-built model across audio, vision,
              and motion - 30+ and growing.
            </p>
          </div>

          <div className="relative h-[110px]">
            <p
              className={`${gilroySemiBold.className} absolute top-[20.32px] left-0 flex items-baseline bg-clip-text text-[56px] leading-[60px] font-semibold tracking-[-1.12px] whitespace-nowrap text-transparent opacity-90 not-italic`}
              style={{
                backgroundImage:
                  "linear-gradient(106.249deg, rgb(22, 22, 22) 9.025%, rgb(39, 39, 39) 37.884%, rgb(18, 18, 18) 111.41%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
              data-node-id="5348:6506"
            >
              <span
                className="pt-[12px] text-[76px] leading-[60px] tracking-[-1.52px]"
                style={{
                  backgroundImage:
                    "linear-gradient(106.249deg, rgb(42, 42, 42) 9.025%, rgb(64, 64, 64) 37.884%, rgb(36, 36, 36) 111.41%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                }}
              >
                30+
              </span>
              &nbsp;AI Models
            </p>
          </div>

          <div
            className="relative left-[calc(50%-50vw)] w-screen max-w-none overflow-clip"
            data-node-id="5348:6507"
          >
            <div
              className="flex w-max animate-dvk-marquee-left items-start will-change-transform"
              style={{ animationDuration: "180s" }}
            >
              {[...Array(12)].map((_, i) => (
                <img
                  key={i}
                  alt={
                    i === 0
                      ? "AI models: Presence Detection, Wake Word Detection, Face Locator, Fall Detection, Air Gestures"
                      : ""
                  }
                  aria-hidden={i !== 0}
                  src="/model-zoo/strip-loop.webp"
                  className="h-[200px] w-[1185px] max-w-none shrink-0 object-fill"
                  loading="eager"
                  decoding="async"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
      ) : null}
    </section>
  );
}
