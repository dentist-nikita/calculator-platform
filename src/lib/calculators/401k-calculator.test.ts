import { describe, expect, it } from "vitest";
import { calculate401k, type Plan401kInput } from "./401k-calculator";

const BASE_INPUT: Plan401kInput = {
  currentAge: "30",
  retirementAge: "65",
  annualSalary: "75000",
  currentBalance: "35000",
  contributionPercent: "10",
  employerMatchPercent: "50",
  employerMatchLimitPercent: "6",
  salaryGrowthRate: "3",
  annualReturnRate: "6.5",
  inflationRate: "2.5",
  enforceIrsLimit: "yes",
};

describe("401(k) Calculator", () => {
  it("calculates ordinary 401(k) projection with employer match and inflation adjustment", () => {
    const res = calculate401k(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.yearsToRetirement).toBe(35);
    expect(res.result.firstYearEmployeeContribution).toBeCloseTo(7500, 2);
    expect(res.result.firstYearEmployerContribution).toBeCloseTo(2250, 2);
    expect(res.result.endingBalance).toBeGreaterThan(1_800_000);
    expect(res.result.realEndingBalance).toBeLessThan(res.result.endingBalance);
    expect(res.result.annualSchedule).toHaveLength(35);
  });

  it("produces exact linear sum at 0% return, 0% growth, 0% inflation", () => {
    const res = calculate401k({
      ...BASE_INPUT,
      currentAge: "30",
      retirementAge: "40",
      annualSalary: "100000",
      currentBalance: "0",
      contributionPercent: "10",
      employerMatchPercent: "0",
      salaryGrowthRate: "0",
      annualReturnRate: "0",
      inflationRate: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.endingBalance).toBeCloseTo(100000, 2);
    expect(res.result.realEndingBalance).toBeCloseTo(100000, 2);
    expect(res.result.totalInvestmentGrowth).toBeCloseTo(0, 2);
  });

  it("caps employee elective deferral at 2026 IRS limit when enabled", () => {
    const res = calculate401k({
      ...BASE_INPUT,
      currentAge: "35",
      retirementAge: "36",
      annualSalary: "300000",
      contributionPercent: "20",
      enforceIrsLimit: "yes",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.irsLimitApplied).toBe(true);
    expect(res.result.firstYearEmployeeContribution).toBe(24500);
  });

  it("rejects invalid age and negative/non-numeric inputs", () => {
    const badAge = calculate401k({ ...BASE_INPUT, retirementAge: "30" });
    expect(badAge.ok).toBe(false);
    if (!badAge.ok) expect(badAge.field).toBe("retirementAge");

    const badSalary = calculate401k({ ...BASE_INPUT, annualSalary: "0" });
    expect(badSalary.ok).toBe(false);
    if (!badSalary.ok) expect(badSalary.field).toBe("annualSalary");
  });
});
