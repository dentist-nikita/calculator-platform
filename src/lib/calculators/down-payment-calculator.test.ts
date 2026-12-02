import { describe, expect, it } from "vitest";
import { calculateDownPayment, type DownPaymentInput } from "./down-payment-calculator";

const BASE_INPUT: DownPaymentInput = {
  mode: "from-cash",
  upfrontCash: "100000",
  homePrice: "500000",
  downPaymentPercent: "20",
  includeClosingCosts: true,
  closingCosts: "3",
  closingCostUnit: "percent",
  interestRate: "7.125",
  loanTermYears: "30",
};

describe("calculateDownPayment", () => {
  it("calculates max home price from upfront cash and closing cost %", () => {
    const res = calculateDownPayment(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 100,000 / (0.20 + 0.03) = 434,782.61
    expect(res.result.homePrice).toBeCloseTo(434782.61, 2);
    expect(res.result.downPaymentAmount).toBeCloseTo(86956.52, 2);
    expect(res.result.closingCostAmount).toBeCloseTo(13043.48, 2);
    expect(res.result.loanAmount).toBeCloseTo(347826.09, 2);
    expect(res.result.pmiLikelyRequired).toBe(false);
  });

  it("calculates upfront cash needed from home price", () => {
    const res = calculateDownPayment({ ...BASE_INPUT, mode: "from-price" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.downPaymentAmount).toBe(100000);
    expect(res.result.closingCostAmount).toBe(15000);
    expect(res.result.upfrontCashNeeded).toBe(115000);
    expect(res.result.loanAmount).toBe(400000);
  });

  it("calculates down payment percentage from home price and upfront cash", () => {
    const res = calculateDownPayment({ ...BASE_INPUT, mode: "from-both" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 100,000 - 15,000 = 85,000 -> 85,000 / 500,000 = 17.0%
    expect(res.result.downPaymentAmount).toBe(85000);
    expect(res.result.downPaymentPercent).toBeCloseTo(17, 4);
    expect(res.result.pmiLikelyRequired).toBe(true);
  });

  it("handles 0% interest and fixed dollar closing costs", () => {
    const res = calculateDownPayment({
      ...BASE_INPUT,
      mode: "from-cash",
      closingCostUnit: "amount",
      closingCosts: "10000",
      interestRate: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // (100,000 - 10,000) / 0.20 = 450,000
    expect(res.result.homePrice).toBeCloseTo(450000, 2);
    expect(res.result.monthlyPI).toBeCloseTo(360000 / 360, 2);
  });

  it("rejects invalid inputs", () => {
    const insufficientCash = calculateDownPayment({
      ...BASE_INPUT,
      mode: "from-both",
      upfrontCash: "10000",
    });
    expect(insufficientCash.ok).toBe(false);
    if (!insufficientCash.ok) expect(insufficientCash.field).toBe("upfrontCash");

    const zeroPct = calculateDownPayment({
      ...BASE_INPUT,
      mode: "from-cash",
      downPaymentPercent: "0",
      includeClosingCosts: false,
    });
    expect(zeroPct.ok).toBe(false);
    if (!zeroPct.ok) expect(zeroPct.field).toBe("downPaymentPercent");
  });
});
