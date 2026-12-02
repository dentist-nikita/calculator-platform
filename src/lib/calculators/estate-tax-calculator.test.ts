import { describe, expect, it } from "vitest";
import {
  calculateEstateTax,
  computeTentativeTax,
  ESTATE_TAX_EXEMPTIONS,
  type EstateTaxInput,
} from "./estate-tax-calculator";

const BASE_INPUT: EstateTaxInput = {
  taxYear: "2026",
  residence: "3500000",
  stocks: "8000000",
  savings: "1500000",
  vehicles: "200000",
  retirement: "2500000",
  lifeInsurance: "2000000",
  otherAssets: "300000",
  debts: "500000",
  funeralAndAdmin: "100000",
  charitable: "400000",
  stateEstateTax: "0",
  lifetimeGifted: "1000000",
};

describe("calculateEstateTax", () => {
  it("computes 2026 federal estate tax with $15M exemption", () => {
    // Gross = 18,000,000; Deductions = 1,000,000; Taxable = 17,000,000
    // Tax base = 17,000,000 + 1,000,000 = 18,000,000
    // Excess over $15,000,000 = 3,000,000 -> 40% = $1,200,000
    const res = calculateEstateTax(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.exemptionAmount).toBe(ESTATE_TAX_EXEMPTIONS["2026"]);
    expect(res.result.grossEstate).toBe(18_000_000);
    expect(res.result.totalDeductions).toBe(1_000_000);
    expect(res.result.taxableEstate).toBe(17_000_000);
    expect(res.result.taxBase).toBe(18_000_000);
    expect(res.result.amountOverExemption).toBe(3_000_000);
    expect(res.result.estimatedFederalEstateTax).toBe(1_200_000);
    expect(res.result.netEstateAfterFederalTax).toBe(15_800_000);
  });

  it("computes 2025 federal estate tax with $13.99M exemption", () => {
    // Tax base = 18,000,000; Excess over $13,990,000 = 4,010,000 -> 40% = $1,604,000
    const res = calculateEstateTax({ ...BASE_INPUT, taxYear: "2025" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.exemptionAmount).toBe(13_990_000);
    expect(res.result.amountOverExemption).toBe(4_010_000);
    expect(res.result.estimatedFederalEstateTax).toBe(1_604_000);
  });

  it("returns $0 tax when tax base is at or below the exemption threshold", () => {
    const res = calculateEstateTax({
      ...BASE_INPUT,
      taxYear: "2026",
      residence: "2000000",
      stocks: "3000000",
      savings: "500000",
      vehicles: "0",
      retirement: "0",
      lifeInsurance: "0",
      otherAssets: "0",
      debts: "500000",
      funeralAndAdmin: "0",
      charitable: "0",
      stateEstateTax: "0",
      lifetimeGifted: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.taxableEstate).toBe(5_000_000);
    expect(res.result.estimatedFederalEstateTax).toBe(0);
    expect(res.result.amountOverExemption).toBe(0);
  });

  it("treats blank fields as $0 and clamps taxableEstate at $0 when deductions exceed gross", () => {
    const res = calculateEstateTax({
      taxYear: "2026",
      residence: "100000",
      stocks: "",
      savings: "",
      vehicles: "",
      retirement: "",
      lifeInsurance: "",
      otherAssets: "",
      debts: "250000",
      funeralAndAdmin: "",
      charitable: "",
      stateEstateTax: "",
      lifetimeGifted: "",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.grossEstate).toBe(100_000);
    expect(res.result.taxableEstate).toBe(0);
    expect(res.result.estimatedFederalEstateTax).toBe(0);
  });

  it("verifies IRC § 2001(c) tentative tax schedule at $1,000,000", () => {
    expect(computeTentativeTax(1_000_000)).toBe(345_800);
    expect(computeTentativeTax(15_000_000)).toBe(345_800 + 14_000_000 * 0.4);
  });

  it("rejects negative or non-numeric inputs with field-specific errors", () => {
    const neg = calculateEstateTax({ ...BASE_INPUT, residence: "-5000" });
    expect(neg.ok).toBe(false);
    if (!neg.ok) {
      expect(neg.field).toBe("residence");
    }

    const bad = calculateEstateTax({ ...BASE_INPUT, lifetimeGifted: "abc" });
    expect(bad.ok).toBe(false);
    if (!bad.ok) {
      expect(bad.field).toBe("lifetimeGifted");
    }
  });
});
