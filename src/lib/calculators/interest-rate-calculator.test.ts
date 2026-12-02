import { describe, expect, it } from "vitest";
import { calculateInterestRate } from "./interest-rate-calculator";

describe("calculateInterestRate", () => {
  it("solves implied APR for $32,000 over 3 years at $960/mo", () => {
    const res = calculateInterestRate({
      loanAmount: "32000",
      termYears: "3",
      termMonths: "0",
      monthlyPayment: "960",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.totalMonths).toBe(36);
    expect(res.result.totalPayments).toBeCloseTo(34560, 2);
    expect(res.result.totalInterest).toBeCloseTo(2560, 2);
    expect(res.result.aprPercent).toBeCloseTo(5.0648, 3);
  });

  it("handles 0% APR boundary when total payments equal loan amount", () => {
    const res = calculateInterestRate({
      loanAmount: "12000",
      termYears: "1",
      termMonths: "0",
      monthlyPayment: "1000",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.aprPercent).toBe(0);
    expect(res.result.apyPercent).toBe(0);
    expect(res.result.totalInterest).toBe(0);
  });

  it("supports mixed years and months", () => {
    const res = calculateInterestRate({
      loanAmount: "20000",
      termYears: "2",
      termMonths: "6",
      monthlyPayment: "719.22",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.totalMonths).toBe(30);
    expect(res.result.aprPercent).toBeCloseTo(6.0, 1);
  });

  it("rejects payments whose sum is less than principal or invalid terms", () => {
    const tooLow = calculateInterestRate({
      loanAmount: "32000",
      termYears: "3",
      termMonths: "0",
      monthlyPayment: "500",
    });
    expect(tooLow.ok).toBe(false);
    if (!tooLow.ok) expect(tooLow.field).toBe("monthlyPayment");

    const zeroTerm = calculateInterestRate({
      loanAmount: "32000",
      termYears: "0",
      termMonths: "0",
      monthlyPayment: "960",
    });
    expect(zeroTerm.ok).toBe(false);
    if (!zeroTerm.ok) expect(zeroTerm.field).toBe("termYears");
  });
});
