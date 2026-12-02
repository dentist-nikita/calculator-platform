import { describe, expect, it } from "vitest";
import { calculateBudget, type BudgetInput } from "./budget-calculator";

const BASE: BudgetInput = {
  salary: { amount: "80000", frequency: "year" },
  pension: { amount: "0", frequency: "year" },
  investment: { amount: "1000", frequency: "year" },
  otherIncome: { amount: "2000", frequency: "year" },
  taxRate: "28",
  mortgage: { amount: "0", frequency: "month" },
  propertyTax: { amount: "0", frequency: "year" },
  rental: { amount: "1400", frequency: "month" },
  homeInsurance: { amount: "200", frequency: "year" },
  hoaFee: { amount: "0", frequency: "year" },
  homeMaintenance: { amount: "0", frequency: "month" },
  utilities: { amount: "250", frequency: "month" },
  autoLoan: { amount: "250", frequency: "month" },
  autoInsurance: { amount: "700", frequency: "year" },
  gasoline: { amount: "100", frequency: "month" },
  autoMaintenance: { amount: "600", frequency: "year" },
  parkingTolls: { amount: "20", frequency: "month" },
  otherTransportation: { amount: "0", frequency: "month" },
  creditCard: { amount: "0", frequency: "month" },
  studentLoan: { amount: "250", frequency: "month" },
  otherLoans: { amount: "0", frequency: "month" },
};

describe("calculateBudget", () => {
  it("computes monthly & annual net income, expenses, surplus, and DTI", () => {
    const out = calculateBudget(BASE);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.grossAnnualIncome).toBeCloseTo(83000, 2);
    expect(out.result.netAnnualIncome).toBeCloseTo(83000 * 0.72, 2);
    expect(out.result.monthlySurplus).toBeGreaterThan(2000);
    expect(out.result.dtiRatioPct).toBeCloseTo((500 / (83000 / 12)) * 100, 2);
  });

  it("handles zero income gracefully without NaN", () => {
    const out = calculateBudget({
      ...BASE,
      salary: { amount: "0", frequency: "year" },
      investment: { amount: "0", frequency: "year" },
      otherIncome: { amount: "0", frequency: "year" },
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.savingsRatePct).toBe(0);
    expect(out.result.dtiRatioPct).toBe(0);
    expect(out.result.monthlySurplus).toBeLessThan(0);
  });

  it("rejects tax rate > 100% or negative expense", () => {
    expect(calculateBudget({ ...BASE, taxRate: "110" }).ok).toBe(false);
    expect(
      calculateBudget({ ...BASE, rental: { amount: "-100", frequency: "month" } }).ok
    ).toBe(false);
  });
});
