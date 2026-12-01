import { ShopBottomSection } from "./ShopBottomSection";
import { ShopDistributorDirectory } from "./ShopDistributorDirectory";
import { ShopHero } from "./ShopHero";
import { ShopWaysToBuy } from "./ShopWaysToBuy";

export function ShopPage() {
  return (
    <main className="relative z-10 flex w-full flex-col overflow-x-clip bg-black">
      <ShopHero />
      <ShopWaysToBuy />
      <ShopDistributorDirectory />
      <ShopBottomSection />
    </main>
  );
}
