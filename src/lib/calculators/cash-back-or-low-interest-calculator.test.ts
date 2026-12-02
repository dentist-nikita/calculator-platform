import { describe, expect, it } from "vitest";
import {
  calculateCashBackOrLowInterest,
  type CashBackOrLowInterestInput,
} from "./cash-back-or-low-interest-calculator";

const BASE_INPUT: CashBackOrLowInterestInput = {
  cashBackAmount: "1000",
  highInterestRate: "5",
  lowInterestRate: "2",
  vehiclePrice: "50000",
  loanTermMonths: "60",
  downPayment: "10000",
  tradeInValue: "0",
  salesTaxRate: "7",
  titleAndFees: "2000",
  includeFeesInLoan: true,
};

describe("calculateCashBackOrLowInterest", () => {
  it("identifies low-interest financing as better on a large loan with modest cash back", () => {
    const res = calculateCashBackOrLowInterest(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.betterOption).toBe("low-interest");
    expect(res.result.lowInterestOffer.monthlyPayment).toBeLessThan(
      res.result.cashBackOffer.monthlyPayment
    );
    expect(res.result.netSavings).toBeGreaterThan(2000);
  });

  it("identifies cash back as better when rebate is large relative to rate spread", () => {
    const res = calculateCashBackOrLowInterest({
      ...BASE_INPUT,
      cashBackAmount: "5000",
      highInterestRate: "4.5",
      lowInterestRate: "3.9",
      loanTermMonths: "36",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.betterOption).toBe("cash-back");
    expect(res.result.netSavings).toBeGreaterThan(3000);
  });

  it("supports 0% low-interest financing and fees paid upfront", () => {
    const res = calculateCashBackOrLowInterest({
      ...BASE_INPUT,
      lowInterestRate: "0",
      includeFeesInLoan: false,
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.lowInterestOffer.totalInterest).toBe(0);
    expect(res.result.lowInterestOffer.loanAmount).toBe(40000);
    expect(res.result.lowInterestOffer.monthlyPayment).toBeCloseTo(40000 / 60, 2);
  });

  it("rejects invalid inputs", () => {
    const zeroPrice = calculateCashBackOrLowInterest({ ...BASE_INPUT, vehiclePrice: "0" });
    expect(zeroPrice.ok).toBe(false);
    if (!zeroPrice.ok) expect(zeroPrice.field).toBe("vehiclePrice");

    const badTerm = calculateCashBackOrLowInterest({ ...BASE_INPUT, loanTermMonths: "200" });
    expect(badTerm.ok).toBe(false);
    if (!badTerm.ok) expect(badTerm.field).toBe("loanTermMonths");

    const overDown = calculateCashBackOrLowInterest({ ...BASE_INPUT, downPayment: "50000" });
    expect(overDown.ok).toBe(false);
    if (!overDown.ok) expect(overDown.field).toBe("downPayment");
  });
});
