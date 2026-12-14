/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect, useRef } from "react";
import { dmMono, gilroyMedium, interRegular } from "../hero/fonts";
import { Corners } from "../shared/Corners";
import { TagBadge } from "../hero/TagBadge";
import { GreenCtaCorners } from "../shared/GreenCtaCorners";
import {
  CORNER_LEFT,
  CORNER_RIGHT,
  PRIMARY_CTA_INSET,
  PRIMARY_CTA_SHADOW,
  sectionTitleGradient,
} from "../model-zoo/model-zoo-data";
import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";
import { useIsDesktop } from "../shared/useIsDesktop";

const TITLE_GRADIENT = sectionTitleGradient(123.948);

/* ------------------------------ model data ------------------------------ */

type Model = {
  title: string;
  modality: string; // tag 1
  type: string; // tag 2
  img: string; // static poster
  video?: string; // lightweight WebM loop (GIF-sourced)
  desc: string;
  videoId?: string; // YouTube id for the demo popup
  comingSoon?: boolean;
};

/** Figma 5131:9722 — model cards (fetched from the Model Zoo library section). */
const MODELS: Model[] = [
  {
    title: "Fall Detection",
    modality: "motion",
    type: "in-house",
    img: "/model-zoo/fall-detection.webp",
    video: "/electronica/models/fall-detection.webm",
    videoId: "9HM7szuyXOs",
    desc: "Detect falls and sudden posture changes from motion data for always-on safety monitoring and rapid incident detection.",
  },
  {
    title: "Air Gesture Recognition",
    modality: "motion",
    type: "in-house",
    img: "/model-zoo/gesture-glider.webp",
    video: "/electronica/models/gesture-glider.webm",
    videoId: "6XgEqk_KTTk",
    desc: "Control gameplay through natural wrist gestures, demonstrating responsive, real-time motion inference running entirely on-device.",
  },
  {
    title: "Voice Activity Detection and Transcription",
    modality: "audio",
    type: "in-house",
    img: "/model-zoo/voice-activity-detection.webp",
    video: "/electronica/models/voice-activity.webm",
    videoId: "oR9EQIYdbtU",
    desc: "Detect when speech begins and transcribe spoken audio in real time for efficient, responsive voice applications.",
  },
  {
    title: "Glass Break Detection",
    modality: "audio",
    type: "in-house",
    img: "/model-zoo/glass-break-detection.webp",
    video: "/electronica/models/glass-break.webm",
    videoId: "HV1rKxovOug",
    desc: "Detect the distinctive acoustic signature of breaking glass for continuous, low-power home and security monitoring.",
  },
  {
    title: "Daily Activity Recognition",
    modality: "motion",
    type: "in-house",
    img: "/model-zoo/daily-activity-recognition.webp",
    video: "/electronica/models/daily-activity.webm",
    videoId: "oMxmnAl-saI",
    desc: "Classify everyday activities such as walking, sitting, standing, and movement patterns from continuous motion data.",
  },
  {
    title: "Speech Intent Detection",
    modality: "audio",
    type: "in-house",
    img: "/model-zoo/wake-word-detection.webp",
    video: "/electronica/models/speech-intent.webm",
    videoId: "FkZbtHqJyYo",
    desc: "Understand user intent from natural speech in real time, entirely on-device.",
  },
];

/* ------------------------------ subcomponents ------------------------------ */

/** Figma 5131:9728 — tag chip (120/150×26, DM Mono, side bars, corner ticks). */
function Tag({ label, width }: { label: string; width: number }) {
  return (
    <div
      className="relative h-[26px] shrink-0 overflow-clip bg-[rgba(255,255,255,0.06)]"
      style={{ width }}
      data-name="Menu"
    >
      <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
      <p
        className={`${dmMono.className} absolute top-[calc(50%-4.5px)] left-1/2 -translate-x-1/2 text-[13px] leading-[19.5px] font-normal tracking-[-0.39px] whitespace-nowrap text-[#ecfae5] uppercase not-italic [text-box-edge:cap_alphabetic] [text-box-trim:trim-both] min-[1024px]:text-[16px] min-[1024px]:leading-[24px]`}
      >
        {label}
      </p>
      <div className="absolute top-1/2 left-[6.48px] h-[12px] w-[2px] -translate-y-1/2 bg-white opacity-60" />
      <div className="absolute top-1/2 right-[6.48px] h-[12px] w-[2px] -translate-y-1/2 bg-white opacity-60" />
    </div>
  );
}

/** Viewport-lazy model card video: defers downloading .webm until scrolled near
 *  the viewport so initial /CES-2027 load doesn't pull 6+ MB upfront. */
function LazyModelVideo({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setShouldLoad(true);
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: "300px 0px", threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      className="pointer-events-none size-full object-cover"
      src={shouldLoad ? src : undefined}
      poster={poster}
      autoPlay={shouldLoad}
      muted
      loop
      playsInline
      preload={shouldLoad ? "metadata" : "none"}
      aria-label={label}
    />
  );
}

/** Figma 5131:9722 — model card. */
function ModelCard({ model, onWatch }: { model: Model; onWatch: () => void }) {
  return (
    <article
      className={`relative flex snap-center shrink-0 w-[280px] h-auto flex-col items-center gap-[20px] overflow-clip border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] bg-[rgba(255,255,255,0.04)] px-[12px] pt-[12px] pb-[24px] transition-colors duration-300 hover:border-[#a8ed90] hover:bg-[rgba(68,120,7,0.2)] min-[1024px]:w-full min-[1024px]:shrink`}
      data-name="Article"
    >
      <div className="relative h-[259.161px] w-full shrink-0 overflow-clip">
        {model.video ? (
          <LazyModelVideo
            src={model.video}
            poster={model.img}
            label={`${model.title} demo animation`}
          />
        ) : (
          <img
            alt={model.title}
            src={model.img}
            className="pointer-events-none size-full object-cover"
            loading="lazy"
            decoding="async"
          />
        )}
      </div>

      <div className="flex w-full flex-col items-start gap-[12px]">
        <h3 className={`${gilroyMedium.className} w-[353.684px] max-w-full text-[22px] leading-[28px] text-white not-italic [word-break:break-word]`}>
          {model.title}
        </h3>
        <div className="flex w-full items-start gap-[20px]">
          <Tag label={model.modality} width={120} />
          <Tag label={model.type} width={160} />
        </div>
        <p className={`${interRegular.className} w-[346.611px] max-w-full text-[16px] leading-[24px] font-normal text-[rgba(240,240,240,0.6)] not-italic [word-break:break-word]`}>
          {model.desc}
        </p>
      </div>

      {/* CTA — 5131:9788 */}
      <div className="mt-auto flex w-full flex-row items-center justify-center gap-[8px] min-[1024px]:gap-[12px]">
        {model.comingSoon ? (
          <div
            className={`relative flex h-[48px] items-center justify-center border-[0.5px] border-solid border-[rgba(240,240,240,0.2)] px-[24px] opacity-50`}
            aria-label={`${model.title} demo coming soon`}
          >
            <span className={`${gilroyMedium.className} text-[14px] leading-[28px] font-medium whitespace-nowrap text-white uppercase not-italic min-[1024px]:text-[16px]`}>
              Coming Soon
            </span>
            <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
          </div>
        ) : (
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onWatch();
            }}
            className={`${PRIMARY_CTA_SHADOW} relative flex h-[48px] items-center justify-center px-[24px]`}
            data-name="Cta"
            aria-label={`Watch ${model.title} demo`}
          >
            <span aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#6ced3f] to-[#38a612]" />
            <span className="relative flex items-center gap-[6px] min-[1024px]:gap-[10px] overflow-hidden px-[8px]">
              <span className={`${gilroyMedium.className} truncate text-[14px] min-[1024px]:text-[16px] leading-[28px] font-medium uppercase text-white not-italic`}>
                watch demo
              </span>
              <img alt="" src="/model-zoo/icon-play.svg" className="block h-[13.75px] w-[12.92px] shrink-0" />
            </span>
            <span aria-hidden className={`pointer-events-none absolute inset-0 rounded-[inherit] ${PRIMARY_CTA_INSET}`} />
            <GreenCtaCorners />
          </a>
        )}
      </div>

      <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
    </article>
  );
}

/** Placeholder demo video — swap for per-model demos when they arrive. */
const DEMO_VIDEO_ID = "aqz-KE-bpKQ";

/** YouTube demo popup — same overlay pattern as the request form. */
function VideoModal({ title, videoId, onClose }: { title: string; videoId?: string; onClose: () => void }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    // Lock <html> as well: iOS Safari ignores body-level overflow:hidden for touch panning.
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [onClose]);

  useEffect(() => {
    // Safari doesn't propagate the modal-opening click into the cross-origin
    // YouTube iframe, so autoplay=1 alone leaves the player paused with a
    // play button. Command the player (muted, so autoplay policy allows it)
    // until it starts. Viewer unmutes via the player controls.
    let tries = 0;
    const timer = setInterval(() => {
      const win = iframeRef.current?.contentWindow;
      if (win) {
        win.postMessage(
          JSON.stringify({ event: "command", func: "playVideo", args: [] }),
          "*"
        );
      }
      if (++tries > 10) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex animate-popup-backdrop-in items-center justify-center overflow-y-auto bg-black/80 p-[16px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} demo video`}
    >
      <div
        className="relative my-auto flex max-h-full w-full max-w-[960px] flex-col gap-[16px] border-[0.5px] border-solid border-[rgba(240,240,240,0.25)] bg-[#141414] p-[16px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-[16px]">
          <h3 className={`${gilroyMedium.className} m-0 text-[22px] leading-[28px] text-white not-italic`}>{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className={`${interRegular.className} relative flex h-[36px] shrink-0 items-center border-[0.5px] border-solid border-[rgba(240,240,240,0.25)] bg-[rgba(226,241,202,0.12)] px-[16px] text-[13px] uppercase text-white hover:bg-[rgba(226,241,202,0.2)]`}
          >
            Close
          </button>
        </div>
        <div className="relative aspect-video w-full overflow-clip">
          <iframe
            ref={iframeRef}
            className="absolute inset-0 size-full"
            src={`https://www.youtube-nocookie.com/embed/${videoId || DEMO_VIDEO_ID}?autoplay=1&mute=1&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}&rel=0`}
            title={`${title} demo`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
      </div>
    </div>
  );
}

/* ------------------------------ section ------------------------------ */

/**
 * "Six Edge AI demos." library section — header + 3×2 card grid with demo
 * video popups.
 */
export function ElectronicaModelLibrary() {
  const [video, setVideo] = useState<Model | null>(null);
  const isDesktop = useIsDesktop();

  return (
    <section
      className="relative mt-[60px] w-full overflow-x-clip bg-black"
      aria-label="Six Edge AI demos. Ready for you to experience."
    >
      {/* DESKTOP & TABLET (>=600px) */}
      {isDesktop === true ? (
      <TabletScaleCanvas className="relative flex w-[1440px] shrink-0 flex-col items-center mx-auto">
        <div className="relative mx-auto w-full max-w-[1244px]">
          {/* Header */}
          <div className="flex w-full flex-col items-center gap-[24px]">
            <TagBadge label="Demo Ready" />
            <div className="relative px-[10px]">
              <h2
                className={`${gilroyMedium.className} bg-clip-text text-center text-[46px] leading-[49px] font-medium text-transparent not-italic`}
                style={{ backgroundImage: TITLE_GRADIENT, WebkitBackgroundClip: "text", backgroundClip: "text" }}
              >
                <span className="whitespace-nowrap">Six Edge AI demos.</span>
                <br />
                <span
                  className="whitespace-nowrap text-[#53d824]"
                  style={{ WebkitTextFillColor: "#53d824" }}
                >
                  Ready for you to experience.
                </span>
              </h2>
              <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
            </div>
            <p className={`${interRegular.className} w-full max-w-[800px] text-center text-[20px] leading-[30px] font-normal text-[#f0f0f0] opacity-65 not-italic [word-break:break-word]`}>
              Explore open-source and Ambient-built models across Audio, Vision, and Motion.
            </p>
          </div>

          {/* Card grid */}
          <div className="mt-[48px] pb-[81px]">
            <div className="w-full grid grid-cols-3 gap-[20px] overflow-visible">
              {MODELS.map((model) => (
                <ModelCard key={model.title} model={model} onWatch={() => setVideo(model)} />
              ))}
            </div>
          </div>
        </div>
      </TabletScaleCanvas>
      ) : null}

      {/* MOBILE (<600px) */}
      {isDesktop === false ? (
      <div className="relative mx-auto flex w-full flex-col items-center px-[16px]">
        {/* Header */}
        <div className="flex w-full flex-col items-center gap-[24px]">
          <TagBadge label="Demo Ready" />
          <div className="relative px-[10px]">
            <h2
              className={`${gilroyMedium.className} bg-clip-text text-center text-[36px] leading-[36px] font-medium text-transparent not-italic`}
              style={{ backgroundImage: TITLE_GRADIENT, WebkitBackgroundClip: "text", backgroundClip: "text" }}
            >
              Six Edge AI demos.
              <br />
              <span
                className="text-[#53d824]"
                style={{ WebkitTextFillColor: "#53d824" }}
              >
                Ready for you to experience.
              </span>
            </h2>
            <Corners leftSrc={CORNER_LEFT} rightSrc={CORNER_RIGHT} />
          </div>
          <p className={`${interRegular.className} w-full max-w-[800px] text-center text-[16px] leading-[24px] font-normal text-[#f0f0f0] opacity-65 not-italic [word-break:break-word]`}>
            Explore open-source and Ambient-built models across Audio, Vision, and Motion.
          </p>
        </div>

        {/* Card grid */}
        <div className="mt-[28px] w-full pb-[40px]">
          <div className="flex w-[calc(100%+32px)] snap-x snap-mandatory overflow-x-auto gap-[16px] mx-[-16px] px-[16px] pb-[16px] after:content-[''] after:w-[1px] after:shrink-0">
            {MODELS.map((model) => (
              <ModelCard key={model.title} model={model} onWatch={() => setVideo(model)} />
            ))}
          </div>
        </div>
      </div>
      ) : null}

      {video ? <VideoModal title={video.title} videoId={video.videoId} onClose={() => setVideo(null)} /> : null}
    </section>
  );
}
