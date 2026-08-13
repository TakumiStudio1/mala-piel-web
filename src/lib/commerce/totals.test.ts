import { describe, expect, it } from "vitest";
import { calculateTotals, calculateSubtotal, validateRedemptionCode } from "@/lib/commerce/totals";
import { discoverySet } from "@/data/discovery-set";
import type { CartLine, SellableItem } from "@/types/commerce";

function makeItem(overrides: Partial<SellableItem> = {}): SellableItem {
  return {
    slug: "test-product",
    kind: "product",
    name: "Test",
    claim: "Claim",
    price: 100,
    currency: "EUR",
    size: "50 ml",
    image: "/img.png",
    imageAlt: "alt",
    stock: 10,
    ...overrides,
  };
}

describe("calculateSubtotal", () => {
  it("sums price × quantity across lines", () => {
    const lines: CartLine[] = [
      { item: makeItem({ price: 100 }), quantity: 2 },
      { item: makeItem({ slug: "b", price: 30 }), quantity: 1 },
    ];
    expect(calculateSubtotal(lines)).toBe(230);
  });

  it("returns 0 for an empty cart", () => {
    expect(calculateSubtotal([])).toBe(0);
  });
});

describe("calculateTotals", () => {
  it("charges shipping below the free-shipping threshold", () => {
    const lines: CartLine[] = [{ item: makeItem({ price: 50 }), quantity: 1 }];
    const totals = calculateTotals(lines, null);
    expect(totals.subtotal).toBe(50);
    expect(totals.shipping).toBeGreaterThan(0);
    expect(totals.total).toBe(totals.subtotal + totals.shipping);
  });

  it("waives shipping at or above the free-shipping threshold", () => {
    const lines: CartLine[] = [{ item: makeItem({ price: 145 }), quantity: 1 }];
    const totals = calculateTotals(lines, null);
    expect(totals.shipping).toBe(0);
    expect(totals.total).toBe(145);
  });

  it("applies the discovery-set code only when a full bottle is in the cart", () => {
    const withoutBottle: CartLine[] = [
      { item: makeItem({ slug: discoverySet.slug, kind: "discovery-set", price: 32 }), quantity: 1 },
    ];
    const rejected = calculateTotals(withoutBottle, discoverySet.redemptionCode);
    expect(rejected.discount).toBe(0);

    const withBottle: CartLine[] = [
      { item: makeItem({ price: 145 }), quantity: 1 },
      { item: makeItem({ slug: discoverySet.slug, kind: "discovery-set", price: 32 }), quantity: 1 },
    ];
    const accepted = calculateTotals(withBottle, discoverySet.redemptionCode);
    expect(accepted.discount).toBe(discoverySet.redemptionValue);
    expect(accepted.total).toBe(accepted.subtotal - accepted.discount + accepted.shipping);
  });

  it("never discounts more than the subtotal", () => {
    const lines: CartLine[] = [
      { item: makeItem({ price: 10 }), quantity: 1 },
    ];
    const totals = calculateTotals(lines, discoverySet.redemptionCode);
    // no product line other than this one -> code invalid (needs a "product" kind item present)
    // this line IS kind "product" by default, so code should apply but capped at subtotal (10)
    expect(totals.discount).toBeLessThanOrEqual(totals.subtotal);
  });
});

describe("validateRedemptionCode", () => {
  it("rejects unknown codes", () => {
    const result = validateRedemptionCode("NOPE", []);
    expect(result.ok).toBe(false);
  });

  it("is case-insensitive and trims whitespace", () => {
    const lines: CartLine[] = [{ item: makeItem(), quantity: 1 }];
    const result = validateRedemptionCode(`  ${discoverySet.redemptionCode.toLowerCase()}  `, lines);
    expect(result.ok).toBe(true);
  });
});
