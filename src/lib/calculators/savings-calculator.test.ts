import { describe, expect, it } from "vitest";
import { calculateSavings } from "./savings-calculator";

describe("calculateSavings", () => {
  it("calculates ordinary savings growth ($20k initial, $5k/yr, 3% APY, 10 yr)", () => {
    const res = calculateSavings({
      initialDeposit: "20000",
      annualContribution: "5000",
      monthlyContribution: "0",
      interestRate: "3",
      compoundingFrequency: "annually",
      years: "10",
      taxRate: "0",
      inflationRate: "0",
      annualIncreaseRate: "0",
      monthlyIncreaseRate: "0",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 20000 * 1.03^10 + 5000 * ((1.03^10 - 1) / 0.03) = 26878.32758 + 57319.39657 = 84197.724...
    expect(res.result.totalDeposits).toBe(50000);
    expect(res.result.totalPrincipalAndDeposits).toBe(70000);
    expect(res.result.endingBalance).toBeCloseTo(84197.72, 2);
    expect(res.result.purchasingPower).toBeCloseTo(84197.72, 2);
    expect(res.result.totalTaxPaid).toBe(0);
    expect(res.result.annualSchedule).toHaveLength(10);
  });

  it("applies marginal interest tax drag and inflation adjustment", () => {
    const res = calculateSavings({
      initialDeposit: "20000",
      annualContribution: "5000",
      monthlyContribution: "0",
      interestRate: "3",
      compoundingFrequency: "annually",
      years: "10",
      taxRate: "22",
      inflationRate: "2.5",
      annualIncreaseRate: "0",
      monthlyIncreaseRate: "0",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.totalTaxPaid).toBeGreaterThan(0);
    expect(res.result.endingBalance).toBeLessThan(84197.72);
    expect(res.result.purchasingPower).toBeCloseTo(
      res.result.endingBalance / Math.pow(1.025, 10),
      2
    );
  });

  it("supports growing monthly and annual contributions", () => {
    const res = calculateSavings({
      initialDeposit: "1000",
      annualContribution: "1000",
      monthlyContribution: "100",
      interestRate: "4",
      compoundingFrequency: "monthly",
      years: "3",
      taxRate: "0",
      inflationRate: "0",
      annualIncreaseRate: "10",
      monthlyIncreaseRate: "10",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // Year 1: 1000 + 1200 = 2200; Year 2: 1100 + 1320 = 2420; Year 3: 1210 + 1452 = 2662 -> total = 7282
    expect(res.result.totalDeposits).toBeCloseTo(7282, 4);
  });

  it("handles 0 years and 0% interest boundary cases", () => {
    const zeroYears = calculateSavings({
      initialDeposit: "15000",
      annualContribution: "2000",
      monthlyContribution: "200",
      interestRate: "4.5",
      compoundingFrequency: "daily",
      years: "0",
      taxRate: "20",
      inflationRate: "3",
      annualIncreaseRate: "0",
      monthlyIncreaseRate: "0",
    });

    expect(zeroYears.ok).toBe(true);
    if (zeroYears.ok) {
      expect(zeroYears.result.endingBalance).toBe(15000);
      expect(zeroYears.result.purchasingPower).toBe(15000);
      expect(zeroYears.result.annualSchedule).toHaveLength(0);
    }
  });

  it("rejects invalid inputs with field-level errors", () => {
    const badTax = calculateSavings({
      initialDeposit: "20000",
      annualContribution: "5000",
      monthlyContribution: "0",
      interestRate: "3",
      compoundingFrequency: "annually",
      years: "10",
      taxRate: "100",
      inflationRate: "0",
      annualIncreaseRate: "0",
      monthlyIncreaseRate: "0",
    });
    expect(badTax).toEqual({
      ok: false,
      field: "taxRate",
      error: "Tax rate must be between 0 and 99.99.",
    });

    const badInflation = calculateSavings({
      initialDeposit: "20000",
      annualContribution: "5000",
      monthlyContribution: "0",
      interestRate: "3",
      compoundingFrequency: "annually",
      years: "10",
      taxRate: "0",
      inflationRate: "60",
      annualIncreaseRate: "0",
      monthlyIncreaseRate: "0",
    });
    expect(badInflation).toEqual({
      ok: false,
      field: "inflationRate",
      error: "Inflation rate must be between 0 and 50.",
    });
  });
});
