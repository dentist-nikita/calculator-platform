import { describe, expect, it } from "vitest";
import { calculateCollegeCost, type CollegeCostInput } from "./college-cost-calculator";

const BASE: CollegeCostInput = {
  todayAnnualCost: "30990",
  costIncreaseRate: "5",
  collegeLengthYears: "4",
  startInYears: "3",
  percentFromSavings: "35",
  currentSavings: "0",
  returnRate: "5",
  taxRateOnReturn: "25",
};

describe("calculateCollegeCost", () => {
  it("projects 4-year college cost starting in 3 years with 5% inflation", () => {
    const out = calculateCollegeCost(BASE);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    // Year 3..6: 30990 * (1.05^3 + 1.05^4 + 1.05^5 + 1.05^6) = 154,624.87
    expect(out.result.firstYearCost).toBeCloseTo(30990 * Math.pow(1.05, 3), 2);
    expect(out.result.totalProjectedCost).toBeCloseTo(154624.87, 1);
    expect(out.result.targetSavingsAmount).toBeCloseTo(154624.87 * 0.35, 1);
    expect(out.result.requiredMonthlySavings).toBeGreaterThan(1400);
  });

  it("handles 0 years until college starts (no monthly compounding period)", () => {
    const out = calculateCollegeCost({ ...BASE, startInYears: "0", currentSavings: "10000" });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.requiredMonthlySavings).toBe(0);
    expect(out.result.savingsShortfall).toBeGreaterThan(0);
  });

  it("returns 0 shortfall when current savings already cover target", () => {
    const out = calculateCollegeCost({ ...BASE, currentSavings: "100000" });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.savingsShortfall).toBe(0);
    expect(out.result.requiredMonthlySavings).toBe(0);
  });

  it("rejects zero annual cost and invalid attendance duration", () => {
    expect(calculateCollegeCost({ ...BASE, todayAnnualCost: "0" }).ok).toBe(false);
    expect(calculateCollegeCost({ ...BASE, collegeLengthYears: "0" }).ok).toBe(false);
    expect(calculateCollegeCost({ ...BASE, percentFromSavings: "105" }).ok).toBe(false);
  });
});
