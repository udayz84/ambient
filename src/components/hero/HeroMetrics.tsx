import Image from "next/image";
import { gilroySemiBold } from "./fonts";
import { HeroStat } from "./HeroStat";

const statValueGradient = (deg: number) =>
  `linear-gradient(${deg}deg, rgb(255, 255, 255) 29.352%, rgba(115, 115, 115, 0.5) 98.158%)`;

type HeroMetric = {
  tag?: string;
  value?: string;
  title?: string;
  description?: string;
};

function splitValue(value: string) {
  const match = value.match(/^(\S+)(\s+.+)$/);
  if (!match) return null;
  return { num: match[1], unit: match[2] };
}

export function HeroMetrics({
  metrics = [],
  className = "absolute top-[515px] left-[120px] flex w-max content-stretch items-start justify-start gap-[24px]",
}: {
  metrics?: HeroMetric[];
  className?: string;
}) {
  const m0 = metrics[0] || {};
  const m1 = metrics[1] || {};

  const v0 = m0.value || "";
  const v1 = m1.value || "";

  const v0Split = splitValue(v0);
  const v1Split = splitValue(v1);

  return (
    <div
      className={className}
      data-node-id="2379:742"
      data-name="Mesarable Proof Metrics"
    >
      <HeroStat
        tag={m0.tag || ""}
        tagWidth="max-content"
        labelOffsetX={0}
        centerLabel
        rightBarLeft={221}
        tagNodeId="2379:744"
        statNodeId="2379:743"
        width="max-content"
        contentClassName="w-[195px]"
        descriptionWidth="195.145px"
        value={
          <p
            className={`${gilroySemiBold.className} min-w-full w-[min-content] shrink-0 bg-clip-text text-[40px] leading-[1.2] text-transparent`}
            style={{
              backgroundImage: statValueGradient(152.329),
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
            data-node-id="2379:754"
          >
            {v0Split ? (
              <>
                <span className="text-[40px] leading-[1.2]">{v0Split.num}</span>
                <span className="text-[12px] leading-[1.2]">{v0Split.unit}</span>
              </>
            ) : (
              v0
            )}
          </p>
        }
        title={m0.title || ""}
        description={m0.description || ""}
      />
      <div
        className="relative h-[112px] w-[8px] shrink-0 mt-[38px]"
        data-node-id="2379:758"
        data-name="Grid Line'"
      >
        <Image
          src="/hero/grid-line.svg"
          alt=""
          fill
          className="object-fill"
          aria-hidden
        />
      </div>
      <HeroStat
        tag={m1.tag || ""}
        tagWidth="max-content"
        labelOffsetX={0}
        centerLabel
        rightBarLeft={121.48}
        tagNodeId="2379:763"
        statNodeId="2379:762"
        width="max-content"
        contentClassName="w-[235px]"
        descriptionWidth="235px"
        value={
          <p
            className={`${gilroySemiBold.className} min-w-full w-[min-content] shrink-0 bg-clip-text text-[40px] leading-[1.2] text-transparent`}
            style={{
              backgroundImage: statValueGradient(154.251),
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
            data-node-id="2379:773"
          >
            {v1Split ? (
              <>
                <span className="text-[40px] leading-[1.2]">{v1Split.num}</span>
                <span className="text-[12px] leading-[1.2]">{v1Split.unit}</span>
              </>
            ) : (
              v1
            )}
          </p>
        }
        title={m1.title || ""}
        description={m1.description || ""}
      />
    </div>
  );
}
