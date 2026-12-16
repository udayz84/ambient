import { ShopBottomSection } from "./ShopBottomSection";
import { ShopDistributorDirectory } from "./ShopDistributorDirectory";
import { ShopHero } from "./ShopHero";
import { ShopOrderOnline } from "./ShopOrderOnline";
import { ShopWaysToBuy } from "./ShopWaysToBuy";

export function ShopPage() {
  return (
    <main className="relative z-10 flex w-full flex-col overflow-x-clip bg-black">
      <style>{`@media (max-width: 767px) { [data-node-id="2379:1393"] { display: none !important; } }`}</style>
      <ShopHero />
      <ShopOrderOnline />
      <ShopWaysToBuy />
      <ShopDistributorDirectory />
      <ShopBottomSection />
    </main>
  );
}
