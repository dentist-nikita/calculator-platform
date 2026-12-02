import { describe, expect, it } from "vitest";
import { calculatePension, type PensionInput } from "./pension-calculator";

const BASE_INPUT: PensionInput = {
  mode: "lump-sum",
  investmentReturn: "5",
  colaRate: "3.5",
  lifeExpectancy: "85",
  retirementAge: "65",
  lumpSumAmount: "800000",
  monthlyPension: "5000",
  spouseAgeAtRetirement: "62",
  spouseLifeExpectancy: "82",
  singleLifePension: "5000",
  jointSurvivorPension: "3000",
  survivorBenefitPercent: "100",
  earlyRetirementAge: "60",
  earlyMonthlyPension: "2500",
  laterRetirementAge: "65",
  laterMonthlyPension: "3800",
};

describe("calculatePension", () => {
  it("evaluates lump sum vs monthly pension accurately", () => {
    const res = calculatePension(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "lump-sum") return;
    expect(res.result.recommendedOption).toBe("Monthly Pension");
    expect(res.result.pensionPresentValue).toBeGreaterThan(800000);
    expect(res.result.breakEvenAge).toBeGreaterThan(78);
    expect(res.result.breakEvenAge).toBeLessThan(83);
  });

  it("handles 0% return and 0% COLA in lump-sum mode", () => {
    const res = calculatePension({
      ...BASE_INPUT,
      investmentReturn: "0",
      colaRate: "0",
      lumpSumAmount: "600000",
      monthlyPension: "5000",
      retirementAge: "65",
      lifeExpectancy: "75",
    });
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "lump-sum") return;
    expect(res.result.pensionPresentValue).toBeCloseTo(600000, 2);
    expect(res.result.recommendedOption).toBe("Equivalent");
    expect(res.result.breakEvenAge).toBeCloseTo(75, 2);
  });

  it("evaluates single-life vs joint-and-survivor pension", () => {
    const res = calculatePension({
      ...BASE_INPUT,
      mode: "joint-survivor",
      lifeExpectancy: "77",
      spouseLifeExpectancy: "82",
    });
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "joint-survivor") return;
    expect(res.result.singleLifePV).toBeGreaterThan(res.result.jointSurvivorPV);
    expect(res.result.recommendedOption).toBe("Single-Life");
  });

  it("evaluates work longer vs retire early with break-even age", () => {
    const res = calculatePension({
      ...BASE_INPUT,
      mode: "work-longer",
      laterMonthlyPension: "4500",
    });
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "work-longer") return;
    expect(res.result.breakEvenAgeNominal).not.toBeNull();
    expect(res.result.breakEvenAgePV).not.toBeNull();
    expect(res.result.laterNominal).toBeGreaterThan(res.result.earlyNominal);
  });

  it("rejects life expectancy <= retirement age", () => {
    const res = calculatePension({
      ...BASE_INPUT,
      lifeExpectancy: "65",
    });
    expect(res.ok).toBe(false);
    if (res.ok) return;
    expect(res.field).toBe("lifeExpectancy");
  });

  it("rejects non-numeric and oversized inputs", () => {
    const res = calculatePension({
      ...BASE_INPUT,
      lumpSumAmount: "abc",
    });
    expect(res.ok).toBe(false);
    if (res.ok) return;
    expect(res.field).toBe("lumpSumAmount");

    const longRes = calculatePension({
      ...BASE_INPUT,
      monthlyPension: "1".repeat(33),
    });
    expect(longRes.ok).toBe(false);
  });
});
