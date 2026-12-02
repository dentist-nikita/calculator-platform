import { describe, expect, it } from "vitest";
import { calculatePayment, formatCurrency, formatTermDuration } from "./payment-calculator";

describe("calculatePayment", () => {
  it("solves ordinary fixed-term monthly payment ($200,000, 15 yr, 6%)", () => {
    const res = calculatePayment({
      mode: "fixed-term",
      loanAmount: "200000",
      loanTermYears: "15",
      monthlyPayment: "2000",
      interestRate: "6",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.monthlyPayment).toBeCloseTo(1687.71, 2);
    expect(res.result.totalMonths).toBe(180);
    expect(res.result.totalPayments).toBeCloseTo(303788.46, 1);
    expect(res.result.totalInterest).toBeCloseTo(103788.46, 1);
    expect(res.result.annualSchedule).toHaveLength(15);
    expect(res.result.monthlySchedule).toHaveLength(180);
    expect(res.result.monthlySchedule[179]?.endingBalance).toBeCloseTo(0, 6);
  });

  it("solves ordinary fixed-monthly-payment payoff duration ($200,000, $2,000/mo, 6%)", () => {
    const res = calculatePayment({
      mode: "fixed-payment",
      loanAmount: "200000",
      loanTermYears: "15",
      monthlyPayment: "2000",
      interestRate: "6",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.exactMonths).toBeCloseTo(138.98, 2);
    expect(res.result.totalMonths).toBe(139);
    expect(res.result.monthlySchedule[138]?.endingBalance).toBeCloseTo(0, 6);
    expect(formatTermDuration(res.result.exactMonths)).toBe("11 yr 7 mo");
  });

  it("handles 0% interest rate boundary in both modes", () => {
    const fixedTerm = calculatePayment({
      mode: "fixed-term",
      loanAmount: "12000",
      loanTermYears: "2",
      monthlyPayment: "500",
      interestRate: "0",
    });
    expect(fixedTerm.ok).toBe(true);
    if (fixedTerm.ok) {
      expect(fixedTerm.result.monthlyPayment).toBeCloseTo(500, 6);
      expect(fixedTerm.result.totalInterest).toBe(0);
    }

    const fixedPay = calculatePayment({
      mode: "fixed-payment",
      loanAmount: "12000",
      loanTermYears: "2",
      monthlyPayment: "600",
      interestRate: "0",
    });
    expect(fixedPay.ok).toBe(true);
    if (fixedPay.ok) {
      expect(fixedPay.result.exactMonths).toBeCloseTo(20, 6);
      expect(fixedPay.result.totalMonths).toBe(20);
      expect(fixedPay.result.totalInterest).toBe(0);
    }
  });

  it("rejects monthly payment that does not exceed first-month interest", () => {
    const res = calculatePayment({
      mode: "fixed-payment",
      loanAmount: "200000",
      loanTermYears: "15",
      monthlyPayment: "1000",
      interestRate: "6",
    });

    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("monthlyPayment");
      expect(res.error).toContain("$1,000.00");
    }
  });

  it("rejects invalid, empty, over-length, and out-of-range inputs", () => {
    const badAmount = calculatePayment({
      mode: "fixed-term",
      loanAmount: "0",
      loanTermYears: "15",
      monthlyPayment: "2000",
      interestRate: "6",
    });
    expect(badAmount.ok).toBe(false);
    if (!badAmount.ok) expect(badAmount.field).toBe("loanAmount");

    const badLength = calculatePayment({
      mode: "fixed-term",
      loanAmount: "1".repeat(33),
      loanTermYears: "15",
      monthlyPayment: "2000",
      interestRate: "6",
    });
    expect(badLength.ok).toBe(false);
    if (!badLength.ok) expect(badLength.field).toBe("loanAmount");

    const badRate = calculatePayment({
      mode: "fixed-term",
      loanAmount: "100000",
      loanTermYears: "15",
      monthlyPayment: "2000",
      interestRate: "150",
    });
    expect(badRate.ok).toBe(false);
    if (!badRate.ok) expect(badRate.field).toBe("interestRate");

    const badTerm = calculatePayment({
      mode: "fixed-term",
      loanAmount: "100000",
      loanTermYears: "0.01",
      monthlyPayment: "2000",
      interestRate: "6",
    });
    expect(badTerm.ok).toBe(false);
    if (!badTerm.ok) expect(badTerm.field).toBe("loanTermYears");
  });

  it("formats currency cleanly", () => {
    expect(formatCurrency(1687.713)).toBe("$1,687.71");
  });
});
