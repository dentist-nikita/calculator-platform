import { describe, expect, it } from "vitest";
import { calculatePersonalLoan, type PersonalLoanInput } from "./personal-loan-calculator";

const BASE: PersonalLoanInput = {
  loanAmount: "20000",
  interestRate: "10",
  loanTermYears: "5",
  loanTermMonths: "0",
  includeFeesAndInsurance: false,
  originationFee: "5",
  originationFeeType: "percent",
  originationFeeHandling: "deduct",
  monthlyInsurance: "0",
};

describe("calculatePersonalLoan", () => {
  it("computes standard $20,000 personal loan at 10% for 5 years", () => {
    const out = calculatePersonalLoan(BASE);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.monthlyPrincipalAndInterest).toBeCloseTo(424.94, 2);
    expect(out.result.totalInterest).toBeCloseTo(5496.45, 1);
    expect(out.result.annualSchedule).toHaveLength(5);
  });

  it("handles deducted vs rolled-in origination fee and monthly insurance", () => {
    const deducted = calculatePersonalLoan({
      ...BASE,
      includeFeesAndInsurance: true,
      monthlyInsurance: "25",
    });
    const added = calculatePersonalLoan({
      ...BASE,
      includeFeesAndInsurance: true,
      originationFeeHandling: "add",
      monthlyInsurance: "25",
    });
    expect(deducted.ok).toBe(true);
    expect(added.ok).toBe(true);
    if (!deducted.ok || !added.ok) return;
    expect(deducted.result.netProceeds).toBe(19000);
    expect(deducted.result.totalMonthlyPayment).toBeCloseTo(449.94, 2);
    expect(added.result.financedPrincipal).toBe(21000);
    expect(added.result.monthlyPrincipalAndInterest).toBeGreaterThan(
      deducted.result.monthlyPrincipalAndInterest
    );
  });

  it("handles 0% APR and rejects zero loan or zero term", () => {
    const zeroRate = calculatePersonalLoan({ ...BASE, interestRate: "0" });
    expect(zeroRate.ok).toBe(true);
    if (zeroRate.ok) expect(zeroRate.result.monthlyPrincipalAndInterest).toBeCloseTo(333.33, 2);

    expect(calculatePersonalLoan({ ...BASE, loanAmount: "0" }).ok).toBe(false);
    expect(calculatePersonalLoan({ ...BASE, loanTermYears: "0", loanTermMonths: "0" }).ok).toBe(false);
  });
});
