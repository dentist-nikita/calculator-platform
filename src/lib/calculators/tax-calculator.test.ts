import { describe, expect, it } from "vitest";
import {
  calculateFederalTax,
  type TaxCalculatorInput,
} from "./tax-calculator";

const BASE: TaxCalculatorInput = {
  taxYear: "2026",
  filingStatus: "single",
  grossIncome: "85000",
  preTaxDeductions: "5000",
  deductionMode: "standard",
  itemizedDeductions: "0",
  taxCredits: "0",
  taxWithheld: "9000",
};

describe("calculateFederalTax", () => {
  it("computes 2026 Single progressive tax with pre-tax deductions", () => {
    const res = calculateFederalTax(BASE);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // AGI = 85,000 - 5,000 = 80,000
    // Standard deduction (2026 Single) = 16,100 -> Taxable = 63,900
    // 10% of 12,400 = 1,240
    // 12% of (50,400 - 12,400 = 38,000) = 4,560
    // 22% of (63,900 - 50,400 = 13,500) = 2,970
    // Total = 8,770
    expect(res.result.adjustedGrossIncome).toBe(80000);
    expect(res.result.standardDeduction).toBe(16100);
    expect(res.result.taxableIncome).toBe(63900);
    expect(res.result.estimatedTax).toBeCloseTo(8770, 2);
    expect(res.result.marginalTaxRate).toBe(22);
    expect(res.result.effectiveTaxRate).toBeCloseTo((8770 / 85000) * 100, 4);
    expect(res.result.refundOrOwed).toBeCloseTo(230, 2);
  });

  it("computes 2025 Married Filing Jointly with tax credits", () => {
    const res = calculateFederalTax({
      taxYear: "2025",
      filingStatus: "mfj",
      grossIncome: "150000",
      preTaxDeductions: "10000",
      deductionMode: "standard",
      itemizedDeductions: "0",
      taxCredits: "2000",
      taxWithheld: "10000",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // AGI = 140,000; 2025 MFJ std ded = 30,000 -> Taxable = 110,000
    // 10% of 23,850 = 2,385
    // 12% of (96,950 - 23,850 = 73,100) = 8,772
    // 22% of (110,000 - 96,950 = 13,050) = 2,871
    // Before credits = 14,028; after $2,000 credits = 12,028
    expect(res.result.taxableIncome).toBe(110000);
    expect(res.result.taxBeforeCredits).toBeCloseTo(14028, 2);
    expect(res.result.estimatedTax).toBeCloseTo(12028, 2);
    expect(res.result.refundOrOwed).toBeCloseTo(-2028, 2);
    expect(res.result.marginalTaxRate).toBe(22);
  });

  it("supports itemized deductions and 0 taxable income boundary", () => {
    const res = calculateFederalTax({
      ...BASE,
      grossIncome: "15000",
      preTaxDeductions: "0",
      deductionMode: "itemized",
      itemizedDeductions: "20000",
      taxWithheld: "500",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.taxableIncome).toBe(0);
    expect(res.result.estimatedTax).toBe(0);
    expect(res.result.marginalTaxRate).toBe(0);
    expect(res.result.refundOrOwed).toBe(500);
  });

  it("handles Head of Household high income into 37% bracket", () => {
    const res = calculateFederalTax({
      ...BASE,
      taxYear: "2026",
      filingStatus: "hoh",
      grossIncome: "700000",
      preTaxDeductions: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.marginalTaxRate).toBe(37);
    expect(res.result.estimatedTax).toBeGreaterThan(150000);
  });

  it("rejects pre-tax deductions exceeding gross income and invalid inputs", () => {
    const exceed = calculateFederalTax({ ...BASE, preTaxDeductions: "90000" });
    expect(exceed.ok).toBe(false);
    if (!exceed.ok) expect(exceed.field).toBe("preTaxDeductions");

    const bad = calculateFederalTax({ ...BASE, grossIncome: "-100" });
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.field).toBe("grossIncome");

    const empty = calculateFederalTax({ ...BASE, taxCredits: "" });
    expect(empty.ok).toBe(false);
    if (!empty.ok) expect(empty.field).toBe("taxCredits");
  });
});
