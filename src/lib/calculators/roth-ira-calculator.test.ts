import { describe, expect, it } from "vitest";
import { calculateRothIra, type RothIraInput } from "./roth-ira-calculator";

const BASE_INPUT: RothIraInput = {
  currentBalance: "30000",
  annualContribution: "7000",
  maximizeContribution: "no",
  expectedReturn: "6.5",
  currentAge: "30",
  retirementAge: "65",
  marginalTaxRate: "22",
};

describe("Roth IRA Calculator", () => {
  it("calculates ordinary Roth IRA vs taxable account growth", () => {
    const res = calculateRothIra(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.yearsToRetirement).toBe(35);
    expect(res.result.rothEndingBalance).toBeCloseTo(1140110.48, 2);
    expect(res.result.taxableEndingBalance).toBeCloseTo(810871.81, 2);
    expect(res.result.taxSavingsAdvantage).toBeCloseTo(
      res.result.rothEndingBalance - res.result.taxableEndingBalance,
      2
    );
    expect(res.result.annualSchedule).toHaveLength(35);
  });

  it("handles 0% return boundary case", () => {
    const res = calculateRothIra({
      ...BASE_INPUT,
      currentBalance: "10000",
      annualContribution: "5000",
      expectedReturn: "0",
      currentAge: "30",
      retirementAge: "40",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.rothEndingBalance).toBeCloseTo(60000, 2);
    expect(res.result.taxableEndingBalance).toBeCloseTo(60000, 2);
    expect(res.result.taxSavingsAdvantage).toBeCloseTo(0, 2);
  });

  it("applies 2026 IRS max contribution with age 50+ catch-up when maximize is yes", () => {
    const res = calculateRothIra({
      ...BASE_INPUT,
      currentAge: "49",
      retirementAge: "51",
      maximizeContribution: "yes",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.annualSchedule[0].annualContribution).toBe(7500);
    expect(res.result.annualSchedule[1].annualContribution).toBe(8600);
  });

  it("rejects invalid retirement age", () => {
    const res = calculateRothIra({ ...BASE_INPUT, retirementAge: "30" });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.field).toBe("retirementAge");
  });
});
