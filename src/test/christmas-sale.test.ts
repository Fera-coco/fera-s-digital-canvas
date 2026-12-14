import { describe, expect, it } from "vitest";
import { christmasSale, formatPrice, isSaleOn, priceGroups, saleFromItems, salePackages } from "@/content/pricing";

const at = (iso: string) => Date.parse(iso);

describe("Christmas sale window (Africa/Lagos, UTC+1)", () => {
  it("is off before Monday 14 December", () => expect(isSaleOn(at("2026-12-13T23:59:59+01:00"))).toBe(false));
  it("starts on Monday 14 December", () => expect(isSaleOn(at("2026-12-14T00:00:00+01:00"))).toBe(true));
  it("is on late on Sunday 20 December", () => expect(isSaleOn(at("2026-12-20T23:59:59+01:00"))).toBe(true));
  it("switches off after Sunday 20 December", () => expect(isSaleOn(at("2026-12-21T00:00:00+01:00"))).toBe(false));
  it("stays off later", () => expect(isSaleOn(at("2027-01-05T12:00:00+01:00"))).toBe(false));
});

describe("packages", () => {
  it("has the four sale packages at 25% off, CFA at 400 per ₦1,000", () => {
    expect(salePackages.map((p) => p.name)).toEqual(["Landing page", "Business website", "Online store", "Full store"]);
    for (const p of salePackages) {
      expect(p.xof).toBe((p.ngn / 1000) * 400);
      expect(p.sale!.ngn).toBe(p.ngn * (1 - christmasSale.percent / 100));
      expect(p.sale!.xof).toBe((p.sale!.ngn / 1000) * 400);
    }
  });
  it("puts every website on sale, including the quoted ones", () => {
    expect(saleFromItems.map((p) => p.name)).toEqual(["Website redesign", "Custom interactive website"]);
    for (const p of [...salePackages, ...saleFromItems]) {
      expect(p.xof).toBe((p.ngn / 1000) * 400);
      expect(p.sale!.ngn).toBe(p.ngn * 0.75);
      expect(p.sale!.xof).toBe((p.sale!.ngn / 1000) * 400);
    }
    const redesign = saleFromItems[0];
    expect(formatPrice(redesign, "NGN", true)).toMatchObject({ lead: "From", amount: "₦90,000", was: "₦120,000" });
  });
  it("keeps other services at their normal price", () => {
    for (const g of priceGroups.slice(1)) for (const i of g.items) expect(i.sale).toBeUndefined();
    for (const i of priceGroups[0].extras?.items ?? []) expect(i.sale).toBeUndefined();
  });
  it("shows normal prices once the sale is off", () => {
    const full = priceGroups[0].items.find((i) => i.name === "Full store")!;
    expect(formatPrice(full, "NGN", false)).toMatchObject({ amount: "₦650,000", was: "" });
    expect(formatPrice(full, "NGN", true)).toMatchObject({ amount: "₦487,500", was: "₦650,000" });
    expect(formatPrice(full, "XOF", true).amount).toBe("CFA 195,000");
  });
});
