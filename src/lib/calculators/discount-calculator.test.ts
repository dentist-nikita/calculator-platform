import { describe, expect, it } from "vitest";
import { calculateDiscount, formatCurrency, formatPercent } from "./discount-calculator";

describe("calculateDiscount", () => {
  it("computes percent-off discount accurately", () => {
    const res = calculateDiscount({
      discountType: "percent",
      priceBefore: "59.99",
      discountValue: "15",
      taxRate: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.savedAmount).toBeCloseTo(8.9985, 4);
    expect(res.result.priceAfter).toBeCloseTo(50.9915, 4);
    expect(res.result.effectiveDiscountPercent).toBe(15);
    expect(res.result.finalTotalWithTax).toBeCloseTo(50.9915, 4);
  });

  it("computes fixed-amount-off discount with optional sales tax", () => {
    const res = calculateDiscount({
      discountType: "fixed",
      priceBefore: "120",
      discountValue: "30",
      taxRate: "8",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.savedAmount).toBe(30);
    expect(res.result.priceAfter).toBe(90);
    expect(res.result.effectiveDiscountPercent).toBe(25);
    expect(res.result.taxAmount).toBeCloseTo(7.2, 6);
    expect(res.result.finalTotalWithTax).toBeCloseTo(97.2, 6);
  });

  it("handles 0% and 100% boundary discounts", () => {
    const zero = calculateDiscount({
      discountType: "percent",
      priceBefore: "50",
      discountValue: "0",
      taxRate: "",
    });
    expect(zero.ok).toBe(true);
    if (zero.ok) {
      expect(zero.result.savedAmount).toBe(0);
      expect(zero.result.priceAfter).toBe(50);
    }

    const full = calculateDiscount({
      discountType: "percent",
      priceBefore: "50",
      discountValue: "100",
      taxRate: "10",
    });
    expect(full.ok).toBe(true);
    if (full.ok) {
      expect(full.result.savedAmount).toBe(50);
      expect(full.result.priceAfter).toBe(0);
      expect(full.result.finalTotalWithTax).toBe(0);
    }
  });

  it("handles $0 original price with $0 fixed discount", () => {
    const res = calculateDiscount({
      discountType: "fixed",
      priceBefore: "0",
      discountValue: "0",
      taxRate: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.effectiveDiscountPercent).toBe(0);
  });

  it("rejects fixed discount exceeding original price", () => {
    const res = calculateDiscount({
      discountType: "fixed",
      priceBefore: "40",
      discountValue: "50",
      taxRate: "0",
    });
    expect(res.ok).toBe(false);
    if (res.ok) return;
    expect(res.field).toBe("discountValue");
  });

  it("rejects percent discount > 100 or tax > 50 or invalid strings", () => {
    const overPct = calculateDiscount({
      discountType: "percent",
      priceBefore: "100",
      discountValue: "105",
      taxRate: "0",
    });
    expect(overPct.ok).toBe(false);
    if (!overPct.ok) expect(overPct.field).toBe("discountValue");

    const overTax = calculateDiscount({
      discountType: "percent",
      priceBefore: "100",
      discountValue: "10",
      taxRate: "55",
    });
    expect(overTax.ok).toBe(false);
    if (!overTax.ok) expect(overTax.field).toBe("taxRate");

    const badPrice = calculateDiscount({
      discountType: "percent",
      priceBefore: "-10",
      discountValue: "10",
      taxRate: "0",
    });
    expect(badPrice.ok).toBe(false);
    if (!badPrice.ok) expect(badPrice.field).toBe("priceBefore");
  });

  it("formats currency and percent cleanly", () => {
    expect(formatCurrency(50.9915)).toBe("$50.99");
    expect(formatPercent(25)).toBe("25.00%");
  });
});
