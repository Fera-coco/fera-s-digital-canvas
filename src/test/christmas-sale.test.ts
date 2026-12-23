import { describe, expect, it } from "vitest";
import { formatPrice, isSaleOn, priceGroups, saleFromItems, salePackages } from "@/content/pricing";

const at = (iso: string) => Date.parse(iso);

describe("Christmas sale window (Africa/Lagos, UTC+1)", () => {
  it("is off before Monday 14 December", () => expect(isSaleOn(at("2026-12-13T23:59:59+01:00"))).toBe(false));
  it("starts on Monday 14 December", () => expect(isSaleOn(at("2026-12-14T00:00:00+01:00"))).toBe(true));
  it("is on late on Sunday 20 December", () => expect(isSaleOn(at("2026-12-20T23:59:59+01:00"))).toBe(true));
  it("switches off after Sunday 20 December", () => expect(isSaleOn(at("2026-12-21T00:00:00+01:00"))).toBe(false));
  it("stays off later", () => expect(isSaleOn(at("2027-01-05T12:00:00+01:00"))).toBe(false));
});

describe("website prices after the sale", () => {
  it("lists every kind of website as a starting price, CFA at 400 per ₦1,000", () => {
    const sites = priceGroups[0].items;
    expect(sites.length).toBeGreaterThanOrEqual(9);
    for (const p of sites) {
      expect(p.from).toBe(true);
      expect(p.xof).toBe((p.ngn / 1000) * 400);
    }
  });
  it("has no sale prices left once the sale is over", () => {
    expect(salePackages).toEqual([]);
    expect(saleFromItems).toEqual([]);
    for (const g of priceGroups) for (const i of g.items) expect(i.sale).toBeUndefined();
  });
  it("shows the Full store from ₦650,000", () => {
    const full = priceGroups[0].items.find((i) => i.name === "Full store")!;
    expect(formatPrice(full, "NGN")).toMatchObject({ lead: "From", amount: "₦650,000", was: "" });
    expect(formatPrice(full, "XOF").amount).toBe("CFA 260,000");
  });
});
