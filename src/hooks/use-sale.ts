import { useEffect, useState } from "react";
import { christmasSale, isSaleOn } from "@/content/pricing";

/**
  True while the Christmas sale is on. Re-checks every minute, so a page left open
  over Sunday midnight (Lagos time) drops the sale without a reload.
*/
export function useSaleOn() {
  const [on, setOn] = useState(() => isSaleOn());
  useEffect(() => {
    if (Date.now() >= christmasSale.end) return;
    const id = window.setInterval(() => setOn(isSaleOn()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return on;
}
