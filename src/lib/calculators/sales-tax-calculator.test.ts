import { describe, expect, it } from "vitest";
import { calculateSalesTax } from "./sales-tax-calculator";

describe("calculateSalesTax", () => {
  it("solves for After-Tax Price given before-tax price and tax rate", () => {
    const res = calculateSalesTax({
      mode: "after-tax",
      beforeTaxPrice: "100",
      taxRate: "6.5",
      afterTaxPrice: "",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.beforeTaxPrice).toBe(100);
    expect(res.result.taxRatePercent).toBe(6.5);
    expect(res.result.taxAmount).toBeCloseTo(6.5, 4);
    expect(res.result.afterTaxPrice).toBeCloseTo(106.5, 4);
  });

  it("solves for Before-Tax Price (reverse sales tax)", () => {
    const res = calculateSalesTax({
      mode: "before-tax",
      beforeTaxPrice: "",
      taxRate: "6.5",
      afterTaxPrice: "106.50",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.beforeTaxPrice).toBeCloseTo(100, 4);
    expect(res.result.taxAmount).toBeCloseTo(6.5, 4);
  });

  it("solves for Sales Tax Rate given before-tax and after-tax prices", () => {
    const res = calculateSalesTax({
      mode: "tax-rate",
      beforeTaxPrice: "100",
      taxRate: "",
      afterTaxPrice: "108.25",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.taxAmount).toBeCloseTo(8.25, 4);
    expect(res.result.taxRatePercent).toBeCloseTo(8.25, 4);
  });

  it("handles 0% tax rate and 0 price boundaries", () => {
    const zeroTax = calculateSalesTax({
      mode: "after-tax",
      beforeTaxPrice: "250",
      taxRate: "0",
      afterTaxPrice: "",
    });
    expect(zeroTax.ok).toBe(true);
    if (zeroTax.ok) {
      expect(zeroTax.result.taxAmount).toBe(0);
      expect(zeroTax.result.afterTaxPrice).toBe(250);
    }

    const equalPrices = calculateSalesTax({
      mode: "tax-rate",
      beforeTaxPrice: "50",
      taxRate: "",
      afterTaxPrice: "50",
    });
    expect(equalPrices.ok).toBe(true);
    if (equalPrices.ok) {
      expect(equalPrices.result.taxRatePercent).toBe(0);
    }
  });

  it("rejects zero denominator and invalid combinations with field-level errors", () => {
    const zeroBeforeTax = calculateSalesTax({
      mode: "tax-rate",
      beforeTaxPrice: "0",
      taxRate: "",
      afterTaxPrice: "10",
    });
    expect(zeroBeforeTax).toEqual({
      ok: false,
      field: "beforeTaxPrice",
      error: "Before-tax price must be greater than 0 to solve for tax rate.",
    });

    const afterLessThanBefore = calculateSalesTax({
      mode: "tax-rate",
      beforeTaxPrice: "100",
      taxRate: "",
      afterTaxPrice: "90",
    });
    expect(afterLessThanBefore).toEqual({
      ok: false,
      field: "afterTaxPrice",
      error: "After-tax price must be greater than or equal to before-tax price.",
    });

    const invalidRate = calculateSalesTax({
      mode: "after-tax",
      beforeTaxPrice: "100",
      taxRate: "120",
      afterTaxPrice: "",
    });
    expect(invalidRate).toEqual({
      ok: false,
      field: "taxRate",
      error: "Sales tax rate must be between 0 and 100.",
    });
  });
});
