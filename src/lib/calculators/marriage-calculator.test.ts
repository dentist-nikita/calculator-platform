import { describe, expect, it } from "vitest";
import { calculateMarriageTax, type MarriageTaxInput } from "./marriage-calculator";

const BASE_INPUT: MarriageTaxInput = {
  taxYear: "2026",
  stateTaxRate: "5",
  spouse1: {
    salaryIncome: "65000",
    interestDividends: "0",
    qualifiedDividends: "0",
    preTaxSavings: "10000",
    filingStatus: "single",
    deductionMode: "standard",
    itemizedDeduction: "0",
    dependents: "0",
  },
  spouse2: {
    salaryIncome: "45000",
    interestDividends: "0",
    qualifiedDividends: "0",
    preTaxSavings: "6000",
    filingStatus: "single",
    deductionMode: "standard",
    itemizedDeduction: "0",
    dependents: "0",
  },
};

describe("calculateMarriageTax", () => {
  it("computes neutral/small bonus for two moderate single incomes in 2026", () => {
    const res = calculateMarriageTax(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.combinedSeparate.taxableIncome).toBe(61800);
    expect(res.result.marriedJoint.taxableIncome).toBe(61800);
    expect(res.result.taxDifference).toBeCloseTo(0, 2);
  });

  it("shows a marriage bonus for disparate incomes (single earner + 0 earner)", () => {
    const res = calculateMarriageTax({
      ...BASE_INPUT,
      spouse1: { ...BASE_INPUT.spouse1, salaryIncome: "150000", preTaxSavings: "0" },
      spouse2: { ...BASE_INPUT.spouse2, salaryIncome: "0", preTaxSavings: "0" },
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.outcome).toBe("bonus");
    expect(res.result.taxDifference).toBeLessThan(-5000);
  });

  it("shows a marriage penalty for high dual earners hitting 35%/37% & NIIT", () => {
    const res = calculateMarriageTax({
      ...BASE_INPUT,
      spouse1: { ...BASE_INPUT.spouse1, salaryIncome: "450000", preTaxSavings: "0" },
      spouse2: { ...BASE_INPUT.spouse2, salaryIncome: "450000", preTaxSavings: "0" },
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.outcome).toBe("penalty");
    expect(res.result.taxDifference).toBeGreaterThan(0);
  });

  it("supports 2025 tax year brackets and standard deduction", () => {
    const res = calculateMarriageTax({ ...BASE_INPUT, taxYear: "2025" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.marriedJoint.deductionUsed).toBe(31500);
  });

  it("rejects invalid state tax rate or non-numeric salary", () => {
    const badRate = calculateMarriageTax({ ...BASE_INPUT, stateTaxRate: "25" });
    expect(badRate.ok).toBe(false);
    if (!badRate.ok) expect(badRate.field).toBe("stateTaxRate");

    const badSal = calculateMarriageTax({
      ...BASE_INPUT,
      spouse1: { ...BASE_INPUT.spouse1, salaryIncome: "abc" },
    });
    expect(badSal.ok).toBe(false);
    if (!badSal.ok) expect(badSal.field).toBe("spouse1.salaryIncome");
  });
});
