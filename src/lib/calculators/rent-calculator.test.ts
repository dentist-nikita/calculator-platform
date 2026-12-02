import { describe, expect, it } from "vitest";
import { calculateRentAffordability } from "./rent-calculator";

describe("calculateRentAffordability", () => {
  it("calculates 30% HUD rent guideline for annual income with zero debt", () => {
    const res = calculateRentAffordability({
      income: "80000",
      incomeUnit: "year",
      monthlyDebt: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.grossMonthlyIncome).toBeCloseTo(6666.67, 2);
    expect(res.result.recommendedMaxRent).toBeCloseTo(2000, 2);
    expect(res.result.comfortableLowRent).toBeCloseTo(1666.67, 2);
    expect(res.result.debtConstrained).toBe(false);
  });

  it("applies 36% back-end DTI constraint when monthly debt is high", () => {
    const res = calculateRentAffordability({
      income: "6000",
      incomeUnit: "month",
      monthlyDebt: "800",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 30% of 6000 = 1800; 36% of 6000 - 800 = 2160 - 800 = 1360
    expect(res.result.recommendedMaxRent).toBeCloseTo(1360, 2);
    expect(res.result.debtConstrained).toBe(true);
  });

  it("floors recommended rent at $0 when debt exceeds 36% DTI", () => {
    const res = calculateRentAffordability({
      income: "4000",
      incomeUnit: "month",
      monthlyDebt: "2000",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.recommendedMaxRent).toBe(0);
    expect(res.result.dti36MaxRent).toBe(0);
  });

  it("rejects zero or invalid income and negative debt", () => {
    const zeroIncome = calculateRentAffordability({ income: "0", incomeUnit: "year", monthlyDebt: "0" });
    expect(zeroIncome.ok).toBe(false);
    if (!zeroIncome.ok) expect(zeroIncome.field).toBe("income");

    const badDebt = calculateRentAffordability({ income: "80000", incomeUnit: "year", monthlyDebt: "-100" });
    expect(badDebt.ok).toBe(false);
    if (!badDebt.ok) expect(badDebt.field).toBe("monthlyDebt");
  });
});
