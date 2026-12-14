"use client";

/* eslint-disable @next/next/no-img-element */
import { gilroyMedium, gilroySemiBold, interRegular } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";
import { useIsDesktop } from "../shared/useIsDesktop";
import { ElectronicaEyebrow } from "./ElectronicaEyebrow";

const IMG_OVERLAY =
  "linear-gradient(to bottom, rgba(0,0,0,0) 88.146%, rgb(0,0,0) 100%)";

type CardData = {
  number: string;
  title: string;
  body: string;
  image: string;
};

const CARDS: CardData[] = [
  {
    number: "01",
    title: "CHOOSE.",
    body: "Pick a ready-to-run AI model from the Ambient Model Zoo.",
    image: "/electronica/lab-workflow-1.jpg",
  },
  {
    number: "02",
    title: "DEPLOY.",
    body: "Send it wirelessly from your smartphone to the NuraSense EVK using NuraSync.",
    image: "/electronica/lab-workflow-3.jpg",
  },
  {
    number: "03",
    title: "EXPERIENCE.",
    body: "See AI process real-world signals and deliver live inference results on real silicon.",
    image: "/electronica/lab-workflow-2.jpg",
  },
];

function LabCard({ data }: { data: CardData }) {
  return (
    <div className="relative flex h-[456px] flex-1 flex-col border border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(0,0,0,0.2)] pt-[16px] pb-[28px] px-[32px]">
      <Corners
        leftSrc="/applications/wearables/vector-42.svg"
        rightSrc="/applications/wearables/vector-43.svg"
      />

      <div className="relative w-full min-h-0 flex-1">
        {/* Image */}
        <div
          className="absolute top-[-3.05px] left-0 h-[231.502px] w-full overflow-hidden"
          aria-hidden="true"
        >
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 overflow-hidden">
              <img
                loading="lazy"
                decoding="async"
                alt=""
                src={data.image}
                className="absolute inset-0 size-full scale-[1.18] object-contain"
              />
            </div>
            <div
              className="absolute inset-0"
              style={{ backgroundImage: IMG_OVERLAY }}
            />
          </div>
        </div>

        {/* Large faded number */}
        <p
          className={`${gilroyMedium.className} absolute left-0 top-[248px] whitespace-nowrap bg-gradient-to-b from-white to-[rgba(255,255,255,0)] bg-clip-text text-[70px] leading-[64px] text-transparent opacity-50 not-italic`}
        >
          {data.number}
        </p>

        {/* Content */}
        <div className="absolute left-0 top-[308px] flex w-full flex-col gap-[10px] items-start not-italic">
          <p
            className={`${gilroyMedium.className} text-[32px] leading-[38px] text-white`}
          >
            {data.title}
          </p>
          <p
            className={`${interRegular.className} text-[16px] leading-[25px] tracking-[-0.3125px] text-[#99a1af] [word-break:break-word]`}
          >
            {data.body}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ElectronicaLabToProductSection() {
  const isDesktop = useIsDesktop();
  return (
    <section
      className="relative flex w-full justify-center overflow-hidden bg-black text-white"
      aria-label="Give us 15 minutes — NuraSense EVK workflow"
    >
      {/* DESKTOP & TABLET (>=600px) */}
      {isDesktop === true ? (
      <TabletScaleCanvas className="relative flex w-[1440px] shrink-0 flex-col items-center mx-auto">
        <div className="flex w-[1240px] flex-col items-center py-[64px]">
          <div className="flex w-full max-w-[820px] flex-col items-center text-center">
            <ElectronicaEyebrow label="YOUR IDEA. YOUR MODEL. YOUR NEXT INNOVATION" />
            <h2
              className={`${gilroySemiBold.className} mt-[20px] m-0 text-[46px] font-semibold leading-[52px] tracking-[-0.01em] text-white not-italic`}
            >
              Give us 15 minutes.
              <br />
              <span className="text-[#53d824]">
                We&apos;ll show you why NuraSense EVK matters.
              </span>
            </h2>
            <p
              className={`${interRegular.className} mt-[16px] max-w-[660px] text-[16px] font-normal leading-[25px] text-[#f0f0f0]/75`}
            >
              NuraSense EVK helps teams evaluate on-device AI faster by moving
              from model to real hardware quickly, using NuraSync and the Model
              Zoo.
            </p>
          </div>

          <div className="mt-[48px] flex w-full flex-row gap-[20px]">
            {CARDS.map((card) => (
              <LabCard key={card.number} data={card} />
            ))}
          </div>
        </div>
      </TabletScaleCanvas>
      ) : null}

      {/* MOBILE (<600px) */}
      {isDesktop === false ? (
      <div className="relative z-20 flex w-full flex-col items-center px-[20px] py-[48px]">
        <ElectronicaEyebrow label="YOUR IDEA. YOUR MODEL. YOUR NEXT INNOVATION" />
        <h2
          className={`${gilroySemiBold.className} mt-[18px] m-0 text-center text-[32px] font-semibold leading-[38px] tracking-[-0.01em] text-white not-italic`}
        >
          Give us 15 minutes.
          <br />
          <span className="text-[#53d824]">
            We&apos;ll show you why NuraSense EVK matters.
          </span>
        </h2>
        <p
          className={`${interRegular.className} mt-[14px] w-full text-center text-[15px] font-normal leading-[23px] text-[#f0f0f0]/75`}
        >
          NuraSense EVK helps teams evaluate on-device AI faster by moving from
          model to real hardware quickly, using NuraSync and the Model Zoo.
        </p>

        <div className="mt-[28px] flex w-[calc(100%+40px)] snap-x snap-mandatory gap-[16px] overflow-x-auto mx-[-20px] px-[20px] pb-[8px]">
          {CARDS.map((card) => (
            <div
              key={card.number}
              className="relative flex w-[300px] shrink-0 snap-center flex-col border border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(0,0,0,0.2)] p-[20px]"
            >
              <Corners
                leftSrc="/applications/wearables/vector-42.svg"
                rightSrc="/applications/wearables/vector-43.svg"
              />
              <div className="relative h-[180px] w-full overflow-hidden">
                <img
                  loading="lazy"
                  decoding="async"
                  alt=""
                  src={card.image}
                  className="size-full scale-[1.15] object-contain"
                />
              </div>
              <p
                className={`${gilroyMedium.className} mt-[12px] bg-gradient-to-b from-white to-[rgba(255,255,255,0)] bg-clip-text text-[54px] leading-[52px] text-transparent opacity-50 not-italic`}
              >
                {card.number}
              </p>
              <p
                className={`${gilroyMedium.className} mt-[4px] text-[26px] leading-[32px] text-white not-italic`}
              >
                {card.title}
              </p>
              <p
                className={`${interRegular.className} mt-[8px] text-[14px] leading-[22px] text-[#99a1af] not-italic`}
              >
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </div>
      ) : null}
    </section>
  );
}
