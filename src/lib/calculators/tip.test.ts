import { describe, expect, it } from "vitest";
import { calculateTip, formatCurrency } from "./tip";

describe("calculateTip", () => {
  it("computes tip, total bill, and per-person share for ordinary inputs", () => {
    const res = calculateTip({
      billAmount: "55",
      tipPercent: "15",
      splitCount: "1",
      excludeTaxFromTip: false,
      taxAmount: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.tipAmount).toBeCloseTo(8.25, 6);
    expect(res.result.totalBill).toBeCloseTo(63.25, 6);
    expect(res.result.tipPerPerson).toBeCloseTo(8.25, 6);
    expect(res.result.totalPerPerson).toBeCloseTo(63.25, 6);
  });

  it("computes pre-tax tip and multi-person split accurately", () => {
    const res = calculateTip({
      billAmount: "108",
      tipPercent: "20",
      splitCount: "4",
      excludeTaxFromTip: true,
      taxAmount: "8",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.tipBase).toBeCloseTo(100, 6);
    expect(res.result.tipAmount).toBeCloseTo(20, 6);
    expect(res.result.totalBill).toBeCloseTo(128, 6);
    expect(res.result.tipPerPerson).toBeCloseTo(5, 6);
    expect(res.result.totalPerPerson).toBeCloseTo(32, 6);
    expect(res.result.effectiveTipPercent).toBeCloseTo((20 / 108) * 100, 6);
  });

  it("handles 0% tip and $0 bill boundaries", () => {
    const zeroTip = calculateTip({
      billAmount: "50",
      tipPercent: "0",
      splitCount: "2",
      excludeTaxFromTip: false,
      taxAmount: "0",
    });
    expect(zeroTip.ok).toBe(true);
    if (zeroTip.ok) {
      expect(zeroTip.result.tipAmount).toBe(0);
      expect(zeroTip.result.totalBill).toBe(50);
      expect(zeroTip.result.totalPerPerson).toBe(25);
    }

    const zeroBill = calculateTip({
      billAmount: "0",
      tipPercent: "18",
      splitCount: "3",
      excludeTaxFromTip: false,
      taxAmount: "0",
    });
    expect(zeroBill.ok).toBe(true);
    if (zeroBill.ok) {
      expect(zeroBill.result.totalBill).toBe(0);
      expect(zeroBill.result.effectiveTipPercent).toBe(0);
    }
  });

  it("rejects invalid split counts, negative values, and tax exceeding bill", () => {
    const zeroSplit = calculateTip({
      billAmount: "55",
      tipPercent: "15",
      splitCount: "0",
      excludeTaxFromTip: false,
      taxAmount: "0",
    });
    expect(zeroSplit).toEqual({
      ok: false,
      field: "splitCount",
      error: "Split count must be a whole number between 1 and 100.",
    });

    const overSplit = calculateTip({
      billAmount: "55",
      tipPercent: "15",
      splitCount: "101",
      excludeTaxFromTip: false,
      taxAmount: "0",
    });
    expect(overSplit.ok).toBe(false);

    const taxOverBill = calculateTip({
      billAmount: "50",
      tipPercent: "15",
      splitCount: "1",
      excludeTaxFromTip: true,
      taxAmount: "55",
    });
    expect(taxOverBill).toEqual({
      ok: false,
      field: "taxAmount",
      error: "Included sales tax cannot exceed the total bill amount.",
    });

    const badBill = calculateTip({
      billAmount: "-10",
      tipPercent: "15",
      splitCount: "1",
      excludeTaxFromTip: false,
      taxAmount: "0",
    });
    expect(badBill.ok).toBe(false);
    if (!badBill.ok) expect(badBill.field).toBe("billAmount");
  });

  it("formats USD currency properly", () => {
    expect(formatCurrency(1234.5)).toBe("$1,234.50");
  });
});
