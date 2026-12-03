import { ApplicationsPageWins } from "@/components/applications-page/ApplicationsPageWins";
import { TabletScaleInit } from "@/components/shared/TabletScaleInit";
import { ElectronicaHero } from "./ElectronicaHero";
import { ElectronicaModelLibrary } from "./ElectronicaModelLibrary";
import { ElectronicaEnergySection } from "./ElectronicaEnergySection";
import { ElectronicaGpx10Section } from "./ElectronicaGpx10Section";
import { ElectronicaArchitectureSection } from "./ElectronicaArchitectureSection";
import { ElectronicaGetStartedSection } from "./ElectronicaGetStartedSection";
import { ElectronicaClosingCtaSection } from "./ElectronicaClosingCtaSection";
import { ElectronicaFaqSection } from "./ElectronicaFaqSection";

/* eslint-disable @typescript-eslint/no-explicit-any */

export function ElectronicaMunich2026({ winsData }: { winsData?: any }) {
  return (
    <main className="flex min-h-screen w-full flex-col overflow-x-clip bg-black text-white">
      <TabletScaleInit />
      {/* Section 1: Hero — Edge AI Wonder Room (Book a Demo + EVK Giveaway) */}
      <ElectronicaHero />
      {/* Section 2: Model Library — "Six experiences. More reasons to rethink AI." */}
      <ElectronicaModelLibrary />
      {/* Section 3: Micropower — "It's how little energy it takes to do it." */}
      <ElectronicaEnergySection />
      {/* Section 4: GPX10 Pro — "Extraordinary intelligence. Remarkably little silicon." */}
      <ElectronicaGpx10Section />
      {/* Section 5: A-Core Architecture — spec table + pillars */}
      <ElectronicaArchitectureSection />
      {/* Section 6: Case Studies — same section as the homepage */}
      <div id="case-studies" className="scroll-mt-[90px]">
        <div id="casestudies" className="scroll-mt-[90px]" />
        <ApplicationsPageWins data={winsData} disableFade />
      </div>
      {/* Section 7: Get Started (light) — 15 minutes + Model Zoo highlight */}
      <ElectronicaGetStartedSection />
      {/* Section 8: Closing CTA — "You've seen what's possible." + demo form */}
      <ElectronicaClosingCtaSection />
      {/* Section 9: FAQ (light) — Before you visit */}
      <ElectronicaFaqSection />
    </main>
  );
}
