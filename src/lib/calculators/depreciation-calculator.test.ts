import { describe, expect, it } from "vitest";
import { calculateDepreciation, type DepreciationInput } from "./depreciation-calculator";

const BASE: DepreciationInput = {
  method: "straight-line",
  assetCost: "11000",
  salvageValue: "1000",
  usefulLifeYears: "5",
  depreciationFactor: "2",
  firstYearConvention: "full-year",
  roundToDollars: false,
};

describe("calculateDepreciation", () => {
  it("computes straight-line depreciation ($11,000 cost, $1,000 salvage, 5 yr)", () => {
    const out = calculateDepreciation(BASE);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.firstYearDepreciation).toBe(2000);
    expect(out.result.totalDepreciation).toBe(10000);
    expect(out.result.schedule).toHaveLength(5);
    expect(out.result.schedule[4].endingBookValue).toBe(1000);
  });

  it("computes double-declining balance without dropping below salvage value", () => {
    const out = calculateDepreciation({ ...BASE, method: "declining-balance" });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    // Year 1: 11000 * (2/5) = 4400; Year 2: 6600 * 0.4 = 2640; Year 3: 3960 * 0.4 = 1584
    expect(out.result.schedule[0].depreciationExpense).toBeCloseTo(4400, 2);
    expect(out.result.schedule[1].depreciationExpense).toBeCloseTo(2640, 2);
    expect(out.result.schedule[2].depreciationExpense).toBeCloseTo(1584, 2);
    expect(out.result.schedule[4].endingBookValue).toBeGreaterThanOrEqual(1000);
  });

  it("computes Sum of the Years' Digits (SYD)", () => {
    const out = calculateDepreciation({ ...BASE, method: "syd" });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    // SYD = 15. Year 1: 10000 * 5/15 = 3333.33
    expect(out.result.schedule[0].depreciationExpense).toBeCloseTo(3333.33, 2);
    expect(out.result.schedule[4].depreciationExpense).toBeCloseTo(666.67, 2);
    expect(out.result.totalDepreciation).toBeCloseTo(10000, 2);
  });

  it("handles half-year convention by extending schedule by 1 period", () => {
    const out = calculateDepreciation({ ...BASE, firstYearConvention: "half-year" });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.firstYearDepreciation).toBe(1000);
    expect(out.result.schedule).toHaveLength(6);
    expect(out.result.totalDepreciation).toBe(10000);
  });

  it("rejects salvage value > asset cost and invalid years", () => {
    const badSalvage = calculateDepreciation({ ...BASE, salvageValue: "15000" });
    expect(badSalvage.ok).toBe(false);
    const badYears = calculateDepreciation({ ...BASE, usefulLifeYears: "0" });
    expect(badYears.ok).toBe(false);
  });
});
