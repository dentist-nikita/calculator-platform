import { describe, expect, it } from "vitest";
import {
  calculateMortgagePayoff,
  formatMonthsAsYearsMonths,
  type MortgagePayoffInput,
} from "./mortgage-payoff-calculator";

const BASE_KNOWN: MortgagePayoffInput = {
  inputMode: "known",
  payoffStrategy: "extra",
  originalLoanAmount: "400000",
  originalTermYears: "30",
  interestRate: "6",
  remainingYears: "25",
  remainingMonths: "0",
  unpaidPrincipal: "230000",
  monthlyPayment: "1500",
  extraMonthly: "500",
  extraAnnual: "0",
  extraOneTime: "0",
};

describe("calculateMortgagePayoff", () => {
  it("calculates payoff with extra monthly payment when remaining term is known", () => {
    const res = calculateMortgagePayoff(BASE_KNOWN);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.scheduledMonthlyPayment).toBeCloseTo(2398.20, 2);
    expect(res.result.originalMonthsRemaining).toBe(300);
    expect(res.result.newMonthsRemaining).toBe(207); // 17 years, 3 months
    expect(res.result.monthsSaved).toBe(93);
    expect(res.result.interestSaved).toBeGreaterThan(100000);
  });

  it("calculates payoff when remaining term is unknown", () => {
    const res = calculateMortgagePayoff({
      ...BASE_KNOWN,
      inputMode: "unknown",
      unpaidPrincipal: "230000",
      monthlyPayment: "1500",
      interestRate: "6",
      extraMonthly: "500",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.newMonthsRemaining).toBe(172); // 14 years, 4 months
    expect(formatMonthsAsYearsMonths(res.result.newMonthsRemaining)).toBe("14 years, 4 months");
  });

  it("supports biweekly repayment and lump-sum payoff", () => {
    const biweekly = calculateMortgagePayoff({ ...BASE_KNOWN, payoffStrategy: "biweekly" });
    expect(biweekly.ok).toBe(true);
    if (biweekly.ok) {
      expect(biweekly.result.biweeklyPayment).toBeCloseTo(1199.10, 2);
      expect(biweekly.result.monthsSaved).toBeGreaterThan(30);
    }

    const together = calculateMortgagePayoff({ ...BASE_KNOWN, payoffStrategy: "together" });
    expect(together.ok).toBe(true);
    if (together.ok) {
      expect(together.result.newMonthsRemaining).toBe(0);
      expect(together.result.newTotalInterest).toBe(0);
      expect(together.result.interestSaved).toBeCloseTo(together.result.originalTotalInterest, 2);
    }
  });

  it("handles 0% interest rate boundary", () => {
    const res = calculateMortgagePayoff({
      ...BASE_KNOWN,
      interestRate: "0",
      extraMonthly: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.originalTotalInterest).toBe(0);
    expect(res.result.interestSaved).toBe(0);
  });

  it("rejects invalid inputs and insufficient monthly payment", () => {
    const badPayment = calculateMortgagePayoff({
      ...BASE_KNOWN,
      inputMode: "unknown",
      unpaidPrincipal: "300000",
      monthlyPayment: "1000",
      interestRate: "6",
    });
    expect(badPayment.ok).toBe(false);
    if (!badPayment.ok) expect(badPayment.field).toBe("monthlyPayment");

    const badTerm = calculateMortgagePayoff({
      ...BASE_KNOWN,
      remainingYears: "35",
      originalTermYears: "30",
    });
    expect(badTerm.ok).toBe(false);
    if (!badTerm.ok) expect(badTerm.field).toBe("remainingYears");
  });
});
