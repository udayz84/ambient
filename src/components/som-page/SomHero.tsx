/* eslint-disable @next/next/no-img-element */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { gilroyMedium, interRegular } from "../hero/fonts";
import { GradientTitle } from "../contact/contact-shared";
import { mediaUrl } from "@/lib/strapi";
import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";

const TITLE_GRADIENT_DEG = "106.158deg";
const FALLBACK_SUBTITLE =
  "Avoid custom RF and power management. Use our pre-engineered System-on-Modules (SOMs) for your edge AI deployments.";
const FALLBACK_TITLE = "The shortest path to\nvolume production.";
const TITLE_FRAME = "/som/title-frame.svg";

export function SomHero({ data }: { data?: any }) {
  const subtitle = data?.subtitle || FALLBACK_SUBTITLE;
  const backgroundImage = mediaUrl(data?.image) || "/som/hero-bg.webp";
  const rawTitle = data?.title || FALLBACK_TITLE;
  const titleLines = (rawTitle === "The shortest path to volume production." ? "The shortest path to\nvolume production." : rawTitle).split("\n");
  return (
    <section
      className="relative flex w-full justify-center overflow-hidden bg-black"
      data-node-id="3210:1545"
      data-name="Hero Section"
      aria-label="The shortest path to volume production"
    >
      {/* DESKTOP (>=600px) */}
      <TabletScaleCanvas className="relative hidden h-[703px] w-[1440px] shrink-0 min-[600px]:block">
        {/* Background image "DVK 1" */}
        <div
          className="pointer-events-none absolute inset-0 size-full"
          data-node-id="3210:1546"
          data-name="DVK 1"
          aria-hidden
        >
          {backgroundImage && (
            <img
              src={backgroundImage}
              alt=""
              className="absolute inset-y-0 right-0 w-[80%] max-w-none object-contain object-right pr-[5%] py-[2%]"
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(179.893deg, rgba(0, 0, 0, 0) 50%, rgb(0, 0, 0) 103.83%)",
            }}
          />
          {/* Fade left edge into the black background on ultrawide screens */}
          <div
            aria-hidden
            className="absolute inset-y-0 left-0 hidden w-[300px] bg-gradient-to-r from-black to-transparent min-[1443px]:block"
          />
        </div>

        {/* Content */}
        <div
          className="absolute top-[219px] left-[80px] flex flex-col items-start gap-[20px]"
          data-node-id="3210:1547"
          data-name="Content"
        >
          {/* Title */}
          <div
            className="relative h-[118px] w-[382px] shrink-0"
            data-node-id="3210:1548"
            data-name="Title"
          >
            <div
              className="absolute top-[0.81px] left-[0.93px] h-[116px] w-[454.1943px]"
              data-node-id="3210:1549"
              data-name="Frame"
            >
              <img
                src={TITLE_FRAME}
                alt=""
                className="block size-full max-w-none"
                aria-hidden
              />
            </div>
            <div
              className="absolute top-[10px] left-[20.16px] not-italic"
              data-node-id="3210:1554"
            >
              <GradientTitle gradientDeg={TITLE_GRADIENT_DEG}>
                {titleLines.map((line: string, i: number) => (
                  <span
                    key={i}
                    className="block h-[49px] leading-[49px] whitespace-nowrap"
                  >
                    {line}
                  </span>
                ))}
              </GradientTitle>
            </div>
          </div>

          {/* Sub */}
          <div
            className="relative flex shrink-0 flex-col items-start gap-[24px] pl-[22px]"
            data-node-id="3210:1555"
            data-name="Sub"
          >
            <p
              className={`${interRegular.className} w-[554px] shrink-0 text-[16px] leading-[24px] font-normal text-[#f0f0f0] not-italic [word-break:break-word]`}
              data-node-id="3210:1556"
            >
              {subtitle}
            </p>


          </div>
        </div>
      </TabletScaleCanvas>

      {/* MOBILE (<600px) — Banner */}
      <div
        className="relative mx-auto flex w-full flex-col items-center pt-[32px] pb-[40px] bg-black min-[600px]:hidden overflow-hidden"
        data-node-id="4046:7801"
        data-name="Banner"
      >
        {/* Text group — 4046:7802 */}
        <div
          className="relative z-10 flex w-full max-w-[352px] flex-col items-center gap-[15px] px-[16px]"
          data-node-id="4046:7802"
        >
          {/* Title group — 4046:7803 */}
          <div
            className="relative h-[115px] w-[352px]"
            data-node-id="4046:7803"
          >
            <img
              src={TITLE_FRAME}
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-0 size-full max-w-none"
            />
            <div
              className={`${gilroyMedium.className} absolute left-[16px] top-[7px] w-[321px] bg-clip-text text-center text-[36px] leading-[36px] font-medium text-transparent not-italic [word-break:break-word]`}
              style={{
                backgroundImage:
                  "linear-gradient(100.88178274651231deg, rgb(255,255,255) 1.3527%, rgb(212,233,188) 55.161%, rgb(255,255,255) 111.67%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
              }}
            >
              {titleLines.join(" ")}
            </div>
          </div>

          {/* Subtitle — 4046:7809 */}
          <p
            className={`${interRegular.className} w-[336px] max-w-full text-center text-[14px] leading-[21px] font-normal text-[#f0f0f0]/75 not-italic [word-break:break-word]`}
            data-node-id="4046:7809"
          >
            {subtitle}
          </p>
        </div>

        {/* Hero image — boards cluster centered and fully visible */}
        <div
          aria-hidden
          className="pointer-events-none relative mt-[16px] h-[290px] w-full overflow-hidden"
          data-node-id="4046:7810"
          data-name="Gemini_Generated_Image_9x8w339x8w339x8w 1"
        >
          {backgroundImage && (
            <img
              src={backgroundImage}
              alt=""
              className="absolute left-1/2 top-1/2 w-[150%] max-w-none -translate-x-[65%] -translate-y-1/2 object-contain"
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(180deg, rgb(0,0,0) 0%, rgba(0,0,0,0) 15%), linear-gradient(180deg, rgba(0,0,0,0) 75%, rgb(0,0,0) 100%)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
