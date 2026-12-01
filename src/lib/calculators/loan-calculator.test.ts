import { describe, expect, it } from "vitest";
import { calculateLoan, type LoanCalculatorInput } from "./loan-calculator";

const baseInput: LoanCalculatorInput = {
  mode: "amortized",
  loanAmount: "100000",
  dueAmount: "100000",
  termYears: "10",
  termMonths: "0",
  interestRate: "6",
  compounding: "monthly",
  payback: "monthly",
};

describe("calculateLoan", () => {
  it("calculates standard 10-year monthly amortized loan", () => {
    const out = calculateLoan(baseInput);
    expect(out.ok).toBe(true);
    if (!out.ok || out.result.mode !== "amortized") return;
    expect(out.result.periodicPayment).toBeCloseTo(1110.21, 2);
    expect(out.result.totalPayments).toBeCloseTo(133224.6, 1);
    expect(out.result.totalInterest).toBeCloseTo(33224.6, 1);
    expect(out.result.totalPaymentsCount).toBe(120);
    expect(out.result.annualSchedule).toHaveLength(10);
    expect(out.result.annualSchedule[9].endingBalance).toBeCloseTo(0, 6);
  });

  it("handles biweekly payments with monthly compounding", () => {
    const out = calculateLoan({ ...baseInput, payback: "biweekly" });
    expect(out.ok).toBe(true);
    if (!out.ok || out.result.mode !== "amortized") return;
    expect(out.result.totalPaymentsCount).toBe(260);
    expect(out.result.periodicPayment).toBeGreaterThan(500);
    expect(out.result.periodicPayment).toBeLessThan(520);
    expect(out.result.annualSchedule[9].endingBalance).toBeCloseTo(0, 5);
  });

  it("calculates deferred payment lump sum loan", () => {
    const out = calculateLoan({
      ...baseInput,
      mode: "deferred",
      compounding: "annually",
    });
    expect(out.ok).toBe(true);
    if (!out.ok || out.result.mode !== "deferred") return;
    expect(out.result.amountDueAtMaturity).toBeCloseTo(179084.77, 2);
    expect(out.result.totalInterest).toBeCloseTo(79084.77, 2);
  });

  it("calculates continuous compounding deferred loan", () => {
    const out = calculateLoan({
      ...baseInput,
      mode: "deferred",
      compounding: "continuously",
    });
    expect(out.ok).toBe(true);
    if (!out.ok || out.result.mode !== "deferred") return;
    expect(out.result.amountDueAtMaturity).toBeCloseTo(100000 * Math.exp(0.6), 2);
  });

  it("calculates bond present value from predetermined amount due", () => {
    const out = calculateLoan({
      ...baseInput,
      mode: "bond",
      compounding: "annually",
    });
    expect(out.ok).toBe(true);
    if (!out.ok || out.result.mode !== "bond") return;
    expect(out.result.presentValue).toBeCloseTo(55839.48, 2);
    expect(out.result.totalInterest).toBeCloseTo(44160.52, 2);
  });

  it("handles 0% interest rate across all modes", () => {
    const amortized = calculateLoan({ ...baseInput, loanAmount: "24000", termYears: "2", interestRate: "0" });
    expect(amortized.ok).toBe(true);
    if (amortized.ok && amortized.result.mode === "amortized") {
      expect(amortized.result.periodicPayment).toBeCloseTo(1000, 6);
      expect(amortized.result.totalInterest).toBe(0);
    }

    const deferred = calculateLoan({ ...baseInput, mode: "deferred", interestRate: "0" });
    expect(deferred.ok).toBe(true);
    if (deferred.ok && deferred.result.mode === "deferred") {
      expect(deferred.result.amountDueAtMaturity).toBe(100000);
      expect(deferred.result.totalInterest).toBe(0);
    }

    const bond = calculateLoan({ ...baseInput, mode: "bond", interestRate: "0" });
    expect(bond.ok).toBe(true);
    if (bond.ok && bond.result.mode === "bond") {
      expect(bond.result.presentValue).toBe(100000);
      expect(bond.result.totalInterest).toBe(0);
    }
  });

  it("rejects invalid inputs with field-specific errors", () => {
    expect(calculateLoan({ ...baseInput, loanAmount: "0" })).toMatchObject({ ok: false, field: "loanAmount" });
    expect(calculateLoan({ ...baseInput, mode: "bond", dueAmount: "0" })).toMatchObject({ ok: false, field: "dueAmount" });
    expect(calculateLoan({ ...baseInput, termYears: "0", termMonths: "0" })).toMatchObject({ ok: false, field: "termMonths" });
    expect(calculateLoan({ ...baseInput, interestRate: "-2" })).toMatchObject({ ok: false, field: "interestRate" });
    expect(calculateLoan({ ...baseInput, termYears: "10.5" })).toMatchObject({ ok: false, field: "termYears" });
  });
});
