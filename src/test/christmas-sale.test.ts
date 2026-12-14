import { describe, expect, it } from "vitest";
import { christmasSale, formatPrice, isSaleOn, priceGroups, salePackages } from "@/content/pricing";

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
  it("shows normal prices once the sale is off", () => {
    const full = priceGroups[0].items.find((i) => i.name === "Full store")!;
    expect(formatPrice(full, "NGN", false)).toMatchObject({ amount: "₦650,000", was: "" });
    expect(formatPrice(full, "NGN", true)).toMatchObject({ amount: "₦487,500", was: "₦650,000" });
    expect(formatPrice(full, "XOF", true).amount).toBe("CFA 195,000");
  });
});
