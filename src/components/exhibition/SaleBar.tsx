import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Star } from "lucide-react";
import { useSaleOn } from "@/hooks/use-sale";
import { t } from "@/lib/i18n";

/*
  A slim Christmas sale strip across the top of every page.
  It lives inside the fixed header; while it shows, html.sale-on makes --header-h
  taller so every page keeps its spacing. It disappears on its own when the sale ends.
*/
const SaleBar = () => {
  const on = useSaleOn();
  useEffect(() => {
    document.documentElement.classList.toggle("sale-on", on);
  }, [on]);
  if (!on) return null;

  return (
    <div className="flex h-[var(--bar-h)] items-center justify-center bg-coral px-4 text-ink">
      <Link
        to="/#christmas-sale"
        className="group flex min-w-0 items-center gap-2 text-[12.5px] font-medium sm:text-sm"
      >
        <Star aria-hidden className="h-3.5 w-3.5 shrink-0 fill-butter text-ink" strokeWidth={1.75} />
        <span className="truncate">
          <span className="sm:hidden">{t("Christmas sale: 25% off websites till Sun 20 Dec")}</span>
          <span className="hidden sm:inline">
            {t("Christmas sale: 25% off every website until Sunday 20 December. Pay 50% to start.")}
          </span>
        </span>
        <span className="hidden shrink-0 underline decoration-ink/40 underline-offset-4 group-hover:decoration-ink md:inline">
          {t("See the sale")}
        </span>
        <span aria-hidden className="shrink-0 transition-transform duration-300 ease-gallery group-hover:translate-x-0.5">
          →
        </span>
      </Link>
    </div>
  );
};

export default SaleBar;
