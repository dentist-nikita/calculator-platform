import { describe, expect, it } from "vitest";
import { calculateAnnuity, type AnnuityInput } from "./annuity-calculator";

const BASE_INPUT: AnnuityInput = {
  startingPrincipal: "20000",
  annualAddition: "10000",
  monthlyAddition: "0",
  additionTiming: "beginning",
  annualGrowthRate: "6",
  years: "10",
};

describe("calculateAnnuity", () => {
  it("computes annuity due accumulation accurately", () => {
    const res = calculateAnnuity(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.endingBalance).toBeCloseTo(175533.38, 1);
    expect(res.result.totalPrincipalAndAdditions).toBe(120000);
    expect(res.result.totalInterestEarned).toBeCloseTo(55533.38, 1);
    expect(res.result.schedule).toHaveLength(10);
  });

  it("computes ordinary annuity (end of period) accurately", () => {
    const res = calculateAnnuity({ ...BASE_INPUT, additionTiming: "end" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 20000 * 1.06^10 + 10000 * ((1.06^10 - 1) / 0.06) = 35816.95 + 131807.95 = 167624.90
    expect(res.result.endingBalance).toBeCloseTo(167624.9, 1);
  });

  it("handles 0% growth rate boundary", () => {
    const res = calculateAnnuity({
      ...BASE_INPUT,
      annualGrowthRate: "0",
      monthlyAddition: "100",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.endingBalance).toBeCloseTo(20000 + 10000 * 10 + 100 * 120, 4);
    expect(res.result.totalInterestEarned).toBeCloseTo(0, 4);
  });

  it("rejects invalid or out-of-range inputs", () => {
    const badRate = calculateAnnuity({ ...BASE_INPUT, annualGrowthRate: "-5" });
    expect(badRate.ok).toBe(false);
    if (!badRate.ok) expect(badRate.field).toBe("annualGrowthRate");

    const badYears = calculateAnnuity({ ...BASE_INPUT, years: "0" });
    expect(badYears.ok).toBe(false);
    if (!badYears.ok) expect(badYears.field).toBe("years");
  });
});
