import { describe, expect, it } from "vitest";
import {
  calculateCompoundGrowth,
  convertCompoundingRate,
  type CompoundGrowthInput,
  type RateConversionInput,
} from "./compound-interest-calculator";

const baseGrowth: CompoundGrowthInput = {
  principal: "10000",
  interestRate: "6",
  compoundingFrequency: "monthly",
  years: "10",
  monthlyContribution: "0",
};

const baseConversion: RateConversionInput = {
  rate: "6",
  fromFrequency: "monthly",
  toFrequency: "annually",
};

describe("calculateCompoundGrowth", () => {
  it("calculates lump-sum compound growth over 10 years at 6% monthly", () => {
    const out = calculateCompoundGrowth(baseGrowth);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.endingBalance).toBeCloseTo(18193.97, 2);
    expect(out.result.totalContributions).toBe(10000);
    expect(out.result.totalInterest).toBeCloseTo(8193.97, 2);
    expect(out.result.effectiveAnnualRatePercent).toBeCloseTo(6.16778, 5);
    expect(out.result.annualSchedule).toHaveLength(10);
  });

  it("calculates compound growth with optional monthly contributions", () => {
    const out = calculateCompoundGrowth({
      ...baseGrowth,
      monthlyContribution: "200",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.totalContributions).toBe(34000);
    expect(out.result.endingBalance).toBeCloseTo(50969.84, 2);
    expect(out.result.totalInterest).toBeCloseTo(16969.84, 2);
  });

  it("handles continuous compounding", () => {
    const out = calculateCompoundGrowth({
      ...baseGrowth,
      compoundingFrequency: "continuously",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    // 10000 * e^(0.06 * 10) = 18221.188...
    expect(out.result.endingBalance).toBeCloseTo(18221.19, 2);
  });

  it("handles 0% interest rate and 0 years boundary cases", () => {
    const zeroRate = calculateCompoundGrowth({
      ...baseGrowth,
      principal: "5000",
      interestRate: "0",
      years: "5",
      monthlyContribution: "100",
    });
    expect(zeroRate.ok).toBe(true);
    if (zeroRate.ok) {
      expect(zeroRate.result.endingBalance).toBe(11000);
      expect(zeroRate.result.totalInterest).toBe(0);
    }

    const zeroYears = calculateCompoundGrowth({
      ...baseGrowth,
      years: "0",
      monthlyContribution: "200",
    });
    expect(zeroYears.ok).toBe(true);
    if (zeroYears.ok) {
      expect(zeroYears.result.endingBalance).toBe(10000);
      expect(zeroYears.result.annualSchedule).toHaveLength(0);
    }
  });

  it("rejects invalid or out-of-range inputs", () => {
    const neg = calculateCompoundGrowth({ ...baseGrowth, principal: "-500" });
    expect(neg.ok).toBe(false);
    if (!neg.ok) expect(neg.field).toBe("principal");

    const overRate = calculateCompoundGrowth({ ...baseGrowth, interestRate: "105" });
    expect(overRate.ok).toBe(false);
    if (!overRate.ok) expect(overRate.field).toBe("interestRate");

    const nonNum = calculateCompoundGrowth({ ...baseGrowth, years: "abc" });
    expect(nonNum.ok).toBe(false);
    if (!nonNum.ok) expect(nonNum.field).toBe("years");
  });
});

describe("convertCompoundingRate", () => {
  it("converts 6% Monthly (APR) to 6.16778% Annually (APY)", () => {
    const out = convertCompoundingRate(baseConversion);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.convertedRatePercent).toBeCloseTo(6.16778, 5);
    expect(out.result.effectiveAnnualRatePercent).toBeCloseTo(6.16778, 5);
    expect(out.result.doublingTimeYears).toBeCloseTo(11.5813, 3);
  });

  it("converts between discrete and continuous compounding", () => {
    const out = convertCompoundingRate({
      rate: "6",
      fromFrequency: "monthly",
      toFrequency: "continuously",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    // 12 * ln(1 + 0.06/12) = 5.98505%
    expect(out.result.convertedRatePercent).toBeCloseTo(5.98505, 5);
    expect(out.result.periodicRatePercent).toBeNull();
  });

  it("handles 0% rate and identity conversion", () => {
    const zero = convertCompoundingRate({ ...baseConversion, rate: "0" });
    expect(zero.ok).toBe(true);
    if (zero.ok) {
      expect(zero.result.convertedRatePercent).toBe(0);
      expect(zero.result.doublingTimeYears).toBeNull();
      expect(zero.result.ruleOf72Years).toBeNull();
    }

    const same = convertCompoundingRate({
      rate: "5.5",
      fromFrequency: "quarterly",
      toFrequency: "quarterly",
    });
    expect(same.ok).toBe(true);
    if (same.ok) {
      expect(same.result.convertedRatePercent).toBeCloseTo(5.5, 8);
    }
  });

  it("rejects invalid rate inputs", () => {
    const empty = convertCompoundingRate({ ...baseConversion, rate: "" });
    expect(empty.ok).toBe(false);
    if (!empty.ok) expect(empty.field).toBe("rate");

    const negative = convertCompoundingRate({ ...baseConversion, rate: "-2" });
    expect(negative.ok).toBe(false);
    if (!negative.ok) expect(negative.field).toBe("rate");
  });
});
