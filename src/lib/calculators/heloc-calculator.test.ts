import { describe, expect, it } from "vitest";
import { calculateHeloc, type HelocInput } from "./heloc-calculator";

const BASE_INPUT: HelocInput = {
  loanAmount: "50000",
  interestRate: "8",
  drawPeriodYears: "5",
  repayPeriodYears: "15",
  includeClosingCosts: false,
  closingCosts: "2000",
  closingCostUnit: "amount",
  closingCostMode: "upfront",
  annualFee: "50",
  homeValue: "600000",
  mortgageBalance: "250000",
  maxLtvPercent: "80",
};

describe("calculateHeloc", () => {
  it("computes interest-only draw payment and amortizing repayment payment", () => {
    const res = calculateHeloc(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // $50,000 * 8% / 12 = $333.33
    expect(res.result.monthlyDrawPayment).toBeCloseTo(333.33, 2);
    // $50,000 amortized over 15 yrs at 8% = $477.83
    expect(res.result.monthlyRepayPayment).toBeCloseTo(477.83, 2);
    expect(res.result.totalDrawInterest).toBeCloseTo(20000, 1);
    expect(res.result.effectiveApr).toBeCloseTo(8, 4);
    expect(res.result.maxCreditLine).toBeCloseTo(230000, 2);
    expect(res.result.exceedsMaxLtv).toBe(false);
    expect(res.result.annualSchedule).toHaveLength(20);
    expect(res.result.monthlySchedule[239].endingBalance).toBeCloseTo(0, 6);
  });

  it("includes closing costs and annual fees in APR and total cost", () => {
    const res = calculateHeloc({
      ...BASE_INPUT,
      includeClosingCosts: true,
      closingCosts: "2000",
      closingCostUnit: "amount",
      closingCostMode: "upfront",
      annualFee: "50",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.effectiveApr).toBeGreaterThan(8.4);
    expect(res.result.totalAnnualFees).toBe(1000);
    expect(res.result.totalCost).toBeCloseTo(
      50000 + res.result.totalInterest + 1000 + 2000,
      2
    );
  });

  it("handles 0-year draw period and 0% interest rate", () => {
    const res = calculateHeloc({
      ...BASE_INPUT,
      drawPeriodYears: "0",
      repayPeriodYears: "10",
      interestRate: "0",
      loanAmount: "60000",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.monthlyDrawPayment).toBe(0);
    expect(res.result.monthlyRepayPayment).toBeCloseTo(500, 2);
    expect(res.result.totalInterest).toBe(0);
    expect(res.result.annualSchedule).toHaveLength(10);
  });

  it("rejects invalid inputs", () => {
    const badDraw = calculateHeloc({ ...BASE_INPUT, drawPeriodYears: "25" });
    expect(badDraw.ok).toBe(false);
    if (!badDraw.ok) expect(badDraw.field).toBe("drawPeriodYears");

    const badRepay = calculateHeloc({ ...BASE_INPUT, repayPeriodYears: "0" });
    expect(badRepay.ok).toBe(false);
    if (!badRepay.ok) expect(badRepay.field).toBe("repayPeriodYears");
  });
});
