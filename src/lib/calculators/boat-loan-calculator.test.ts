import { describe, expect, it } from "vitest";
import { calculateBoatLoan, type BoatLoanInput } from "./boat-loan-calculator";

const BASE: BoatLoanInput = {
  mode: "boat-price",
  boatPrice: "35000",
  targetMonthlyPayment: "350",
  loanTerm: "10",
  loanTermUnit: "years",
  interestRate: "7",
  downPayment: "7000",
  downPaymentUnit: "$",
  tradeInValue: "0",
  salesTaxRate: "7",
  titleAndFees: "2000",
  includeFeesInLoan: false,
};

describe("calculateBoatLoan", () => {
  it("computes monthly payment for $35,000 boat with $7,000 down at 7% for 10 years", () => {
    const out = calculateBoatLoan(BASE);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.loanAmount).toBe(28000);
    expect(out.result.monthlyPayment).toBeCloseTo(325.1, 2);
    expect(out.result.salesTaxAmount).toBeCloseTo(2450, 2);
    expect(out.result.upfrontCashDue).toBe(11450);
  });

  it("handles % down payment and rolling taxes/fees into loan", () => {
    const out = calculateBoatLoan({
      ...BASE,
      downPayment: "20",
      downPaymentUnit: "%",
      includeFeesInLoan: true,
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.downPaymentAmount).toBe(7000);
    expect(out.result.loanAmount).toBe(32450);
    expect(out.result.upfrontCashDue).toBe(7000);
  });

  it("solves for affordable boat price from target monthly payment", () => {
    const out = calculateBoatLoan({
      ...BASE,
      mode: "monthly-payment",
      targetMonthlyPayment: "325.10",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.boatPrice).toBeCloseTo(35000, 0);
  });

  it("rejects invalid boat price or term", () => {
    expect(calculateBoatLoan({ ...BASE, boatPrice: "0" }).ok).toBe(false);
    expect(calculateBoatLoan({ ...BASE, loanTerm: "0" }).ok).toBe(false);
  });
});
