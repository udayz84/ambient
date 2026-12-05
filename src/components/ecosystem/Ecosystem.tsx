import { EcosystemHeader } from "./EcosystemHeader";
import { EcosystemMobile } from "./EcosystemMobile";
import { EcosystemPartners } from "./EcosystemPartners";
import { TabletScaleCanvas } from "../shared/TabletScaleCanvas";

export function Ecosystem({ data }: { data?: any }) {
  return (
    <section
      id="home-ecosystem"
      className="relative mx-auto mt-[80px] w-full overflow-hidden bg-black max-[599px]:mt-[24px] scroll-mt-[90px]"
      aria-label="Supported by a growing ecosystem"
      data-node-id="2379:1026"
    >
      {/* DESKTOP & TABLET (>=600px) */}
      <div className="relative hidden w-full min-[600px]:flex flex-col items-center">
        <TabletScaleCanvas className="relative w-[1440px] shrink-0 flex-col items-center flex mx-auto">
          <div className="mx-auto w-full max-w-[1204px] flex flex-col gap-[48px]">
            <EcosystemHeader data={data} />
          </div>
        </TabletScaleCanvas>

        {/* Full-width continuous marquee (only renders when partners are populated) */}
        <EcosystemPartners data={data} />
      </div>

      {/* MOBILE (<600px) */}
      <div className="relative w-full min-[600px]:hidden">
        <EcosystemMobile data={data} />
      </div>
    </section>
  );
}
