import { describe, expect, it } from "vitest";
import { calculateInvestment } from "./investment-calculator";

describe("calculateInvestment", () => {
  it("calculates default ordinary investment scenario ($20k, 6% annually, 10 yr, $1k/mo end)", () => {
    const res = calculateInvestment({
      startingAmount: "20000",
      years: "10",
      returnRate: "6",
      compoundingFrequency: "annually",
      additionalContribution: "1000",
      contributionFrequency: "monthly",
      contributionTiming: "end",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.startingAmount).toBe(20000);
    expect(res.result.totalContributions).toBe(120000);
    expect(res.result.totalPrincipalAndContributions).toBe(140000);
    expect(res.result.effectiveAnnualRatePercent).toBeCloseTo(6, 5);
    expect(res.result.endingBalance).toBeCloseTo(198290.39, 1);
    expect(res.result.totalInterest).toBeCloseTo(58290.39, 1);
    expect(res.result.annualSchedule).toHaveLength(10);
    expect(res.result.annualSchedule[9].endingBalance).toBeCloseTo(res.result.endingBalance, 6);
  });

  it("handles annual contributions at beginning of year (annuity due)", () => {
    const res = calculateInvestment({
      startingAmount: "20000",
      years: "10",
      returnRate: "6",
      compoundingFrequency: "annually",
      additionalContribution: "1000",
      contributionFrequency: "annually",
      contributionTiming: "beginning",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 20000 * 1.06^10 + 1000 * ((1.06^10 - 1) / 0.06) * 1.06
    expect(res.result.endingBalance).toBeCloseTo(49788.6, 2);
    expect(res.result.totalContributions).toBe(10000);
  });

  it("supports monthly and continuous compounding", () => {
    const monthly = calculateInvestment({
      startingAmount: "10000",
      years: "5",
      returnRate: "6",
      compoundingFrequency: "monthly",
      additionalContribution: "0",
      contributionFrequency: "monthly",
      contributionTiming: "end",
    });
    expect(monthly.ok).toBe(true);
    if (monthly.ok) {
      expect(monthly.result.endingBalance).toBeCloseTo(13488.5, 2);
      expect(monthly.result.effectiveAnnualRatePercent).toBeCloseTo(6.16778, 4);
    }

    const continuous = calculateInvestment({
      startingAmount: "10000",
      years: "5",
      returnRate: "6",
      compoundingFrequency: "continuously",
      additionalContribution: "0",
      contributionFrequency: "annually",
      contributionTiming: "end",
    });
    expect(continuous.ok).toBe(true);
    if (continuous.ok) {
      expect(continuous.result.endingBalance).toBeCloseTo(10000 * Math.exp(0.3), 2);
    }
  });

  it("handles 0% return rate and 0 years boundary cases", () => {
    const zeroRate = calculateInvestment({
      startingAmount: "5000",
      years: "4",
      returnRate: "0",
      compoundingFrequency: "monthly",
      additionalContribution: "100",
      contributionFrequency: "monthly",
      contributionTiming: "end",
    });
    expect(zeroRate.ok).toBe(true);
    if (zeroRate.ok) {
      expect(zeroRate.result.totalInterest).toBe(0);
      expect(zeroRate.result.endingBalance).toBe(9800);
    }

    const zeroYears = calculateInvestment({
      startingAmount: "5000",
      years: "0",
      returnRate: "7",
      compoundingFrequency: "annually",
      additionalContribution: "500",
      contributionFrequency: "monthly",
      contributionTiming: "end",
    });
    expect(zeroYears.ok).toBe(true);
    if (zeroYears.ok) {
      expect(zeroYears.result.endingBalance).toBe(5000);
      expect(zeroYears.result.annualSchedule).toHaveLength(0);
    }
  });

  it("rejects invalid inputs with field-level errors", () => {
    const emptyStart = calculateInvestment({
      startingAmount: "",
      years: "10",
      returnRate: "6",
      compoundingFrequency: "annually",
      additionalContribution: "1000",
      contributionFrequency: "monthly",
      contributionTiming: "end",
    });
    expect(emptyStart).toEqual({
      ok: false,
      field: "startingAmount",
      error: "Enter starting amount.",
    });

    const badYears = calculateInvestment({
      startingAmount: "10000",
      years: "10.5",
      returnRate: "6",
      compoundingFrequency: "annually",
      additionalContribution: "0",
      contributionFrequency: "monthly",
      contributionTiming: "end",
    });
    expect(badYears).toEqual({
      ok: false,
      field: "years",
      error: "Investment length must be a whole number.",
    });

    const outOfRangeRate = calculateInvestment({
      startingAmount: "10000",
      years: "10",
      returnRate: "150",
      compoundingFrequency: "annually",
      additionalContribution: "0",
      contributionFrequency: "monthly",
      contributionTiming: "end",
    });
    expect(outOfRangeRate).toEqual({
      ok: false,
      field: "returnRate",
      error: "Return rate must be between 0 and 100.",
    });

    const negativeContribution = calculateInvestment({
      startingAmount: "10000",
      years: "10",
      returnRate: "6",
      compoundingFrequency: "annually",
      additionalContribution: "-50",
      contributionFrequency: "monthly",
      contributionTiming: "end",
    });
    expect(negativeContribution).toEqual({
      ok: false,
      field: "additionalContribution",
      error: "Additional contribution must be a non-negative number.",
    });
  });
});
