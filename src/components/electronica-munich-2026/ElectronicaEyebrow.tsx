import { dmMono } from "@/components/hero/fonts";
import { Corners } from "@/components/shared/Corners";

type ElectronicaEyebrowProps = {
  label: string;
  variant?: "dark" | "light";
};

/**
 * Global eyebrow chip matching ApplicationsPageWins / DeveloperModelZoo / ElectronicaModelLibrary.
 */
export function ElectronicaEyebrow({
  label,
  variant = "dark",
}: ElectronicaEyebrowProps) {
  const isLight = variant === "light";

  return (
    <div
      className={`relative inline-flex max-w-full min-h-[26px] shrink-0 items-center justify-center overflow-clip px-[16px] py-[4px] min-[600px]:h-[26px] min-[600px]:px-[24px] min-[600px]:py-0 ${
        isLight ? "bg-[rgba(14,26,14,0.06)]" : "bg-[rgba(255,255,255,0.06)]"
      }`}
      data-name="Menu"
    >
      <Corners
        leftSrc={
          isLight
            ? "/news-listing/corner-black.svg"
            : "/developer/pipeline-corner-42.svg"
        }
        rightSrc={
          isLight
            ? "/news-listing/corner-black.svg"
            : "/developer/pipeline-corner-43.svg"
        }
      />
      <span
        className={`${dmMono.className} relative text-center text-[11px] leading-[16px] font-normal tracking-[-0.39px] uppercase not-italic min-[600px]:text-[13px] min-[600px]:leading-[19.5px] min-[600px]:whitespace-nowrap min-[1024px]:text-[16px] min-[1024px]:leading-[24px] ${
          isLight ? "text-[#0e1a0e]" : "text-[#ecfae5]"
        }`}
      >
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`absolute left-[6.48px] top-1/2 h-[12px] w-[2px] -translate-y-1/2 ${
          isLight ? "bg-[#0e1a0e] opacity-40" : "bg-white opacity-60"
        }`}
      />
      <span
        aria-hidden="true"
        className={`absolute right-[6.48px] top-1/2 h-[12px] w-[2px] -translate-y-1/2 ${
          isLight ? "bg-[#0e1a0e] opacity-40" : "bg-white opacity-60"
        }`}
      />
    </div>
  );
}
