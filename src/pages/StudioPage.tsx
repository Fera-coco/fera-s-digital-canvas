import Studio from "@/components/exhibition/Studio";
import PriceList from "@/components/exhibition/PriceList";
import NextRoom from "@/components/exhibition/NextRoom";
import ChristmasSale from "@/components/exhibition/ChristmasSale";
import StudioFaq from "@/components/exhibition/StudioFaq";
import { useSaleOn } from "@/hooks/use-sale";
import { usePageMeta } from "@/hooks/use-exhibition";
import { PAGES } from "@/content/seo";
import { useTickStops } from "@/hooks/use-tick";

const StudioPage = () => {
  usePageMeta(PAGES.studio);
  useTickStops(["service-A", "service-B", "service-C", "service-D", "prices"]);
  const onSale = useSaleOn();
  // During the Christmas sale the page opens on the sale, then the full price list, then the services.
  // After Sunday 20 December it goes back to its usual order by itself.
  return (
    <main id="main" className="flex min-h-[100svh] flex-col">
      {onSale ? (
        <>
          <ChristmasSale />
          <PriceList />
          <Studio afterSale />
          <StudioFaq />
        </>
      ) : (
        <>
          <Studio />
          <PriceList />
          <StudioFaq />
        </>
      )}
      <NextRoom from="studio" />
    </main>
  );
};

export default StudioPage;
