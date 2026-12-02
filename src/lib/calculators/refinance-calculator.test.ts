import { describe, expect, it } from "vitest";
import { calculateRefinance, type RefinanceInput } from "./refinance-calculator";

const baseRemainingInput: RefinanceInput = {
  mode: "remaining-balance",
  remainingBalance: "250000",
  currentMonthlyPayment: "1800",
  originalLoanAmount: "300000",
  originalTermYears: "30",
  remainingYears: "20",
  remainingMonths: "0",
  currentInterestRate: "7",
  newTermYears: "20",
  newInterestRate: "6",
  points: "2",
  closingCosts: "1500",
  cashOut: "0",
};

describe("calculateRefinance", () => {
  it("calculates refinance savings and break-even in remaining-balance mode", () => {
    const out = calculateRefinance(baseRemainingInput);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.remainingBalance).toBe(250000);
    expect(out.result.currentRemainingMonths).toBeCloseTo(285.69, 1);
    expect(out.result.newMonthlyPayment).toBeCloseTo(1791.08, 2);
    expect(out.result.monthlySavings).toBeCloseTo(8.92, 2);
    expect(out.result.pointsCost).toBeCloseTo(5000, 2);
    expect(out.result.totalUpfrontCosts).toBeCloseTo(6500, 2);
    expect(out.result.breakEvenMonths).toBeCloseTo(728.5, 0);
    expect(out.result.lifetimeSavings).toBeGreaterThan(75000);
    expect(out.result.newAprPercent).toBeGreaterThan(6);
  });

  it("calculates remaining balance and savings in original-loan mode", () => {
    const out = calculateRefinance({
      ...baseRemainingInput,
      mode: "original-loan",
      originalLoanAmount: "300000",
      originalTermYears: "30",
      remainingYears: "20",
      remainingMonths: "0",
      currentInterestRate: "7",
      newTermYears: "20",
      newInterestRate: "5.5",
      points: "0",
      closingCosts: "3000",
      cashOut: "0",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.currentMonthlyPayment).toBeCloseTo(1995.91, 2);
    expect(out.result.remainingBalance).toBeCloseTo(257437.15, 2);
    expect(out.result.monthlySavings).toBeGreaterThan(200);
    expect(out.result.breakEvenMonths).toBeLessThan(15);
  });

  it("handles 0% APR and cash-out refinancing", () => {
    const out = calculateRefinance({
      ...baseRemainingInput,
      remainingBalance: "120000",
      currentMonthlyPayment: "1000",
      currentInterestRate: "0",
      newTermYears: "10",
      newInterestRate: "0",
      points: "0",
      closingCosts: "0",
      cashOut: "0",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.currentRemainingMonths).toBeCloseTo(120, 6);
    expect(out.result.newMonthlyPayment).toBeCloseTo(1000, 6);
    expect(out.result.monthlySavings).toBeCloseTo(0, 6);
    expect(out.result.breakEvenMonths).toBeNull();
    expect(out.result.lifetimeSavings).toBeCloseTo(0, 6);
  });

  it("rejects invalid inputs with field-specific errors", () => {
    expect(
      calculateRefinance({ ...baseRemainingInput, currentMonthlyPayment: "1200" })
    ).toMatchObject({ ok: false, field: "currentMonthlyPayment" });

    expect(
      calculateRefinance({ ...baseRemainingInput, remainingBalance: "0" })
    ).toMatchObject({ ok: false, field: "remainingBalance" });

    expect(
      calculateRefinance({
        ...baseRemainingInput,
        mode: "original-loan",
        remainingYears: "35",
      })
    ).toMatchObject({ ok: false, field: "remainingYears" });

    expect(
      calculateRefinance({ ...baseRemainingInput, closingCosts: "300000" })
    ).toMatchObject({ ok: false, field: "closingCosts" });
  });
});
