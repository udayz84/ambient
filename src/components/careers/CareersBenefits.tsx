import { CareersFramedTitle, CareersGradientCard } from "./careers-shared";
import { mediaUrl } from "@/lib/strapi";
import { CAREERS_BENEFITS_CARDS, type CareersValueCard } from "./careers-data";

export function CareersBenefits({
  data,
  offsetY = 0,
}: {
  data?: any;
  offsetY?: number;
}) {
  const heading = data?.heading || "Why Join Ambient?";
  const titleFrame = "/careers/title-frame-benefits.svg";
  const rawCards = Array.isArray(data?.cards) ? data.cards : [];
  const cards: CareersValueCard[] = (
    rawCards.length > 0 ? rawCards : CAREERS_BENEFITS_CARDS.slice(0, 6)
  ).map((c: any, i: number) => {
    const fb = CAREERS_BENEFITS_CARDS[i % CAREERS_BENEFITS_CARDS.length];
    return {
      icon: mediaUrl(c?.icon) || fb.icon,
      title: c?.title || fb.title,
      description: c?.description || fb.description,
      titleSize: "lg" as const,
    };
  });

  return (
    <section
      id="careers-benefits"
      className="absolute top-[4252px] left-1/2 z-10 flex w-[1318px] flex-col items-center gap-[40px] transition-transform duration-300 ease-out"
      style={{ transform: `translate(-50%, ${-offsetY}px)` }}
      data-node-id="2379:8953"
      aria-label="Benefits and Perks"
    >
      <CareersFramedTitle
        nodeId="2379:8954"
        frameSrc={titleFrame}
        frameClassName="top-[1.1px] left-[0.84px] h-[59px] w-[460px]"
        gradientDeg="112.176deg"
        textClassName="text-[48px] leading-[1.1] tracking-[-0.96px] whitespace-nowrap"
        textTop="top-[3.1px]"
        className="h-[61px] w-[462px] shrink-0"
      >
        {heading}
      </CareersFramedTitle>

      <div
        className="grid shrink-0 grid-cols-3 gap-x-[20px] gap-y-[20px]"
        data-node-id="2379:8961"
      >
        {cards.map((card, index) => (
          <CareersGradientCard
            key={`benefit-card-${index}`}
            card={card}
            className="cursor-default"
            nodeId={
              index === 0
                ? "2379:8962"
                : index === 1
                  ? "2379:8989"
                  : index === 2
                    ? "2379:9018"
                    : index === 3
                      ? "2379:8974"
                      : index === 4
                        ? "2379:9005"
                        : "2379:9030"
            }
          />
        ))}
      </div>
    </section>
  );
}
