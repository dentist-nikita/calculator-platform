import { describe, expect, it } from "vitest";
import { calculateRetirement, type RetirementInput } from "./retirement-calculator";

const BASE_INPUT: RetirementInput = {
  currentAge: "35",
  retirementAge: "67",
  lifeExpectancy: "88",
  currentSavings: "50000",
  monthlyContribution: "800",
  desiredMonthlyIncome: "4500",
  otherMonthlyIncome: "1800",
  preRetirementReturn: "7",
  postRetirementReturn: "5",
  inflationRate: "2.5",
};

describe("Retirement Calculator", () => {
  it("projects accumulation and retirement longevity accurately", () => {
    const res = calculateRetirement(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.yearsToRetirement).toBe(32);
    expect(res.result.yearsInRetirement).toBe(21);
    expect(res.result.nominalBalanceAtRetirement).toBeGreaterThan(1_500_000);
    expect(res.result.realBalanceAtRetirement).toBeLessThan(res.result.nominalBalanceAtRetirement);
    expect(res.result.moneyLastsThroughLifeExpectancy).toBe(true);
    expect(res.result.annualSchedule).toHaveLength(53);
  });

  it("handles 0% return and 0% inflation depletion boundary case", () => {
    const res = calculateRetirement({
      ...BASE_INPUT,
      currentAge: "64",
      retirementAge: "65",
      lifeExpectancy: "80",
      currentSavings: "100000",
      monthlyContribution: "0",
      desiredMonthlyIncome: "1000",
      otherMonthlyIncome: "0",
      preRetirementReturn: "0",
      postRetirementReturn: "0",
      inflationRate: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.nominalBalanceAtRetirement).toBeCloseTo(100000, 2);
    expect(res.result.moneyLastsThroughLifeExpectancy).toBe(false);
    expect(res.result.depletionAge).toBeCloseTo(65 + 100 / 12, 2);
  });

  it("rejects invalid age ordering", () => {
    const badRetire = calculateRetirement({ ...BASE_INPUT, retirementAge: "35" });
    expect(badRetire.ok).toBe(false);
    if (!badRetire.ok) expect(badRetire.field).toBe("retirementAge");

    const badLife = calculateRetirement({ ...BASE_INPUT, lifeExpectancy: "67" });
    expect(badLife.ok).toBe(false);
    if (!badLife.ok) expect(badLife.field).toBe("lifeExpectancy");
  });
});
