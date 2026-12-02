import { describe, expect, it } from "vitest";
import {
  calculateHomeEquityLoan,
  type HomeEquityLoanInput,
} from "./home-equity-loan-calculator";

const BASE_INPUT: HomeEquityLoanInput = {
  loanAmount: "150000",
  interestRate: "8",
  loanTermYears: "15",
  includeClosingCosts: false,
  closingCosts: "7500",
  closingCostUnit: "amount",
  closingCostMode: "deduct",
  homeValue: "600000",
  mortgageBalance: "250000",
  maxLtvPercent: "80",
};

describe("calculateHomeEquityLoan", () => {
  it("computes standard fixed-rate home equity loan without closing costs", () => {
    const res = calculateHomeEquityLoan(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.monthlyPayment).toBeCloseTo(1433.48, 2);
    expect(res.result.totalInterest).toBeCloseTo(108026.07, 1);
    expect(res.result.effectiveApr).toBeCloseTo(8, 4);
    expect(res.result.maxBorrowableEquity).toBeCloseTo(230000, 2);
    expect(res.result.combinedLtvPercent).toBeCloseTo(66.67, 2);
    expect(res.result.exceedsMaxLtv).toBe(false);
    expect(res.result.annualSchedule).toHaveLength(15);
    expect(res.result.monthlySchedule[179].endingBalance).toBeCloseTo(0, 6);
  });

  it("computes higher effective APR when closing costs are deducted or upfront", () => {
    const res = calculateHomeEquityLoan({
      ...BASE_INPUT,
      includeClosingCosts: true,
      closingCosts: "7500",
      closingCostUnit: "amount",
      closingCostMode: "deduct",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.monthlyPayment).toBeCloseTo(1433.48, 2);
    expect(res.result.netProceeds).toBeCloseTo(142500, 2);
    expect(res.result.effectiveApr).toBeGreaterThan(8.6);
    expect(res.result.effectiveApr).toBeLessThan(8.9);
  });

  it("supports financing closing costs as a percentage", () => {
    const res = calculateHomeEquityLoan({
      ...BASE_INPUT,
      includeClosingCosts: true,
      closingCosts: "3",
      closingCostUnit: "percent",
      closingCostMode: "finance",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.closingCostAmount).toBeCloseTo(4500, 2);
    expect(res.result.financedLoanAmount).toBeCloseTo(154500, 2);
    expect(res.result.netProceeds).toBeCloseTo(150000, 2);
    expect(res.result.monthlyPayment).toBeGreaterThan(1433.48);
  });

  it("handles 0% interest rate cleanly", () => {
    const res = calculateHomeEquityLoan({
      ...BASE_INPUT,
      interestRate: "0",
      loanAmount: "120000",
      loanTermYears: "10",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.monthlyPayment).toBeCloseTo(1000, 2);
    expect(res.result.totalInterest).toBe(0);
    expect(res.result.effectiveApr).toBe(0);
  });

  it("flags when requested loan exceeds max LTV borrowing capacity", () => {
    const res = calculateHomeEquityLoan({
      ...BASE_INPUT,
      loanAmount: "260000",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.exceedsMaxLtv).toBe(true);
  });

  it("rejects invalid inputs", () => {
    const zeroLoan = calculateHomeEquityLoan({ ...BASE_INPUT, loanAmount: "0" });
    expect(zeroLoan.ok).toBe(false);
    if (!zeroLoan.ok) expect(zeroLoan.field).toBe("loanAmount");

    const badTerm = calculateHomeEquityLoan({ ...BASE_INPUT, loanTermYears: "15.5" });
    expect(badTerm.ok).toBe(false);
    if (!badTerm.ok) expect(badTerm.field).toBe("loanTermYears");

    const hugeCosts = calculateHomeEquityLoan({
      ...BASE_INPUT,
      includeClosingCosts: true,
      closingCosts: "150000",
      closingCostMode: "deduct",
    });
    expect(hugeCosts.ok).toBe(false);
    if (!hugeCosts.ok) expect(hugeCosts.field).toBe("closingCosts");
  });
});
