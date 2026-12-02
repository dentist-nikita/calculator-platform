import { describe, expect, it } from "vitest";
import { calculateStudentLoan, type StudentLoanInput } from "./student-loan-calculator";

const BASE_SIMPLE: StudentLoanInput = {
  mode: "simple",
  simpleBalance: "30000",
  simpleTermYears: "10",
  simpleRate: "6.8",
  repayBalance: "30000",
  repayMonthlyPayment: "350",
  repayRate: "6.8",
  extraMonthly: "150",
  extraYearly: "0",
  extraOneTime: "0",
  projCurrentBalance: "20000",
  projAnnualNewLoan: "10000",
  projYearsToGraduate: "2",
  projGraceMonths: "6",
  projTermYears: "10",
  projRate: "6.8",
  projPayInterestInSchool: true,
};

describe("calculateStudentLoan", () => {
  it("computes standard fixed-rate simple student loan payment ($30k, 10 yr, 6.8%)", () => {
    const out = calculateStudentLoan(BASE_SIMPLE);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.monthlyPayment).toBeCloseTo(345.24, 2);
    expect(out.result.payoffMonths).toBe(120);
    expect(out.result.totalInterest).toBeCloseTo(11428.94, 1);
  });

  it("handles 0% interest rate in simple mode", () => {
    const out = calculateStudentLoan({ ...BASE_SIMPLE, simpleRate: "0" });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.monthlyPayment).toBeCloseTo(250, 2);
    expect(out.result.totalInterest).toBe(0);
  });

  it("computes repayment mode savings with extra monthly payment", () => {
    const out = calculateStudentLoan({ ...BASE_SIMPLE, mode: "repayment" });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.payoffMonths).toBeLessThan(out.result.baselineMonths ?? 999);
    expect(out.result.monthsSaved).toBeGreaterThan(0);
    expect(out.result.interestSaved).toBeGreaterThan(0);
  });

  it("rejects monthly payment that does not cover first month interest", () => {
    const out = calculateStudentLoan({
      ...BASE_SIMPLE,
      mode: "repayment",
      repayMonthlyPayment: "100",
    });
    expect(out.ok).toBe(false);
    if (out.ok) return;
    expect(out.field).toBe("repayMonthlyPayment");
  });

  it("computes in-school projection with capitalized vs paid interest", () => {
    const paid = calculateStudentLoan({ ...BASE_SIMPLE, mode: "projection", projPayInterestInSchool: true });
    const cap = calculateStudentLoan({ ...BASE_SIMPLE, mode: "projection", projPayInterestInSchool: false });
    expect(paid.ok).toBe(true);
    expect(cap.ok).toBe(true);
    if (!paid.ok || !cap.ok) return;
    expect(cap.result.balanceAtRepayment).toBeGreaterThan(paid.result.balanceAtRepayment ?? 0);
    expect(cap.result.monthlyPayment).toBeGreaterThan(paid.result.monthlyPayment);
  });

  it("rejects invalid balance or overlong string", () => {
    const neg = calculateStudentLoan({ ...BASE_SIMPLE, simpleBalance: "-500" });
    expect(neg.ok).toBe(false);
    const overlong = calculateStudentLoan({ ...BASE_SIMPLE, simpleBalance: "1".repeat(33) });
    expect(overlong.ok).toBe(false);
  });
});
