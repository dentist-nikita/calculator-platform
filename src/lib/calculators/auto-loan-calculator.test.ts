import { describe, expect, it } from "vitest";
import { calculateAutoLoan, type AutoLoanInput } from "./auto-loan-calculator";

const baseInput: AutoLoanInput = {
  vehiclePrice: "50000",
  loanTermMonths: "60",
  interestRate: "5",
  cashIncentives: "0",
  downPayment: "10000",
  tradeInValue: "0",
  tradeInOwed: "0",
  salesTaxRate: "7",
  titleAndFees: "2000",
  includeTaxesAndFees: false,
};

describe("calculateAutoLoan", () => {
  it("calculates standard auto loan with taxes and fees paid upfront", () => {
    const out = calculateAutoLoan(baseInput);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.loanAmount).toBe(40000);
    expect(out.result.salesTaxAmount).toBeCloseTo(3500, 2);
    expect(out.result.upfrontPayment).toBeCloseTo(15500, 2);
    expect(out.result.monthlyPayment).toBeCloseTo(754.85, 2);
    expect(out.result.totalInterest).toBeCloseTo(5290.96, 1);
    expect(out.result.annualSchedule).toHaveLength(5);
    expect(out.result.monthlySchedule[59].endingBalance).toBeCloseTo(0, 6);
  });

  it("includes sales tax and title fees in loan when toggled on", () => {
    const out = calculateAutoLoan({
      ...baseInput,
      downPayment: "5000",
      tradeInValue: "10000",
      includeTaxesAndFees: true,
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    // Taxable = 50000 - 10000 = 40000 -> tax = 2800
    // Loan = 50000 - 5000 - 10000 + 2800 + 2000 = 39800
    expect(out.result.salesTaxAmount).toBeCloseTo(2800, 2);
    expect(out.result.loanAmount).toBeCloseTo(39800, 2);
    expect(out.result.upfrontPayment).toBe(5000);
    expect(out.result.monthlyPayment).toBeCloseTo(751.08, 2);
  });

  it("handles negative trade-in equity (upside-down trade-in)", () => {
    const out = calculateAutoLoan({
      ...baseInput,
      tradeInValue: "8000",
      tradeInOwed: "11000",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    // Net trade-in equity = -3000 -> increases loan by 3000
    expect(out.result.netTradeInEquity).toBe(-3000);
    expect(out.result.loanAmount).toBe(43000);
  });

  it("handles 0% APR promotional financing", () => {
    const out = calculateAutoLoan({
      ...baseInput,
      vehiclePrice: "30000",
      downPayment: "6000",
      interestRate: "0",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.monthlyPayment).toBeCloseTo(400, 6);
    expect(out.result.totalInterest).toBe(0);
  });

  it("rejects invalid inputs with field-specific errors", () => {
    expect(calculateAutoLoan({ ...baseInput, vehiclePrice: "0" })).toMatchObject({ ok: false, field: "vehiclePrice" });
    expect(calculateAutoLoan({ ...baseInput, loanTermMonths: "0" })).toMatchObject({ ok: false, field: "loanTermMonths" });
    expect(calculateAutoLoan({ ...baseInput, loanTermMonths: "121" })).toMatchObject({ ok: false, field: "loanTermMonths" });
    expect(calculateAutoLoan({ ...baseInput, downPayment: "60000" })).toMatchObject({ ok: false, field: "downPayment" });
    expect(calculateAutoLoan({ ...baseInput, salesTaxRate: "30" })).toMatchObject({ ok: false, field: "salesTaxRate" });
  });
});
