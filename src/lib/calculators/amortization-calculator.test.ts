import { describe, expect, it } from "vitest";
import { calculateAmortization, type AmortizationInput } from "./amortization-calculator";

const baseInput: AmortizationInput = {
  loanAmount: "200000",
  loanTermYears: "15",
  loanTermMonths: "0",
  interestRate: "6",
  extraMonthly: "0",
  extraYearly: "0",
  extraOneTime: "0",
};

describe("calculateAmortization", () => {
  it("calculates standard 15-year fixed amortization schedule", () => {
    const out = calculateAmortization(baseInput);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.monthlyPayment).toBeCloseTo(1687.71, 2);
    expect(out.result.totalInterest).toBeCloseTo(103788.46, 1);
    expect(out.result.totalPaid).toBeCloseTo(303788.46, 1);
    expect(out.result.payoffMonths).toBe(180);
    expect(out.result.annualSchedule).toHaveLength(15);
    expect(out.result.annualSchedule[14].endingBalance).toBeCloseTo(0, 6);
  });

  it("computes interest savings and shorter payoff with extra payments", () => {
    const out = calculateAmortization({
      ...baseInput,
      extraMonthly: "200",
      extraYearly: "1000",
      extraOneTime: "5000",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.payoffMonths).toBeLessThan(150);
    expect(out.result.monthsSaved).toBeGreaterThan(30);
    expect(out.result.interestSaved).toBeGreaterThan(20000);
    expect(out.result.monthlySchedule[out.result.payoffMonths - 1].endingBalance).toBeCloseTo(0, 6);
  });

  it("handles 0% APR and month-only loan terms", () => {
    const out = calculateAmortization({
      ...baseInput,
      loanAmount: "24000",
      loanTermYears: "0",
      loanTermMonths: "24",
      interestRate: "0",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.monthlyPayment).toBeCloseTo(1000, 6);
    expect(out.result.totalInterest).toBe(0);
    expect(out.result.payoffMonths).toBe(24);
  });

  it("rejects invalid inputs with field-specific errors", () => {
    expect(calculateAmortization({ ...baseInput, loanAmount: "0" })).toMatchObject({ ok: false, field: "loanAmount" });
    expect(calculateAmortization({ ...baseInput, loanTermYears: "0", loanTermMonths: "0" })).toMatchObject({
      ok: false,
      field: "loanTermMonths",
    });
    expect(calculateAmortization({ ...baseInput, loanTermYears: "51" })).toMatchObject({
      ok: false,
      field: "loanTermYears",
    });
    expect(calculateAmortization({ ...baseInput, interestRate: "abc" })).toMatchObject({
      ok: false,
      field: "interestRate",
    });
  });
});
