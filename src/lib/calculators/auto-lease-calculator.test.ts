import { describe, expect, it } from "vitest";
import { calculateAutoLease, type AutoLeaseInput } from "./auto-lease-calculator";

const BASE_INPUT: AutoLeaseInput = {
  mode: "payment",
  autoPrice: "50000",
  targetMonthlyPayment: "600",
  leaseTermMonths: "36",
  rateType: "money-factor",
  rateValue: "0.00208",
  downPayment: "10000",
  tradeInValue: "0",
  salesTaxRate: "7",
  residualValue: "24000",
  residualUnit: "amount",
};

describe("calculateAutoLease", () => {
  it("computes monthly lease payment, depreciation, finance charge, and tax", () => {
    const res = calculateAutoLease(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // Adjusted Cap = 40,000; Residual = 24,000
    // Depreciation = (40,000 - 24,000) / 36 = 444.4444
    // Finance = (40,000 + 24,000) * 0.00208 = 133.12
    // Base = 577.5644; Tax (7%) = 40.4295; Total = 617.99
    expect(res.result.adjustedCapCost).toBe(40000);
    expect(res.result.monthlyDepreciation).toBeCloseTo(444.44, 2);
    expect(res.result.monthlyFinanceCharge).toBeCloseTo(133.12, 2);
    expect(res.result.baseMonthlyPayment).toBeCloseTo(577.56, 2);
    expect(res.result.totalMonthlyPayment).toBeCloseTo(617.99, 2);
    expect(res.result.equivalentApr).toBeCloseTo(4.992, 3);
  });

  it("solves for max auto price from target monthly payment", () => {
    const res = calculateAutoLease({
      ...BASE_INPUT,
      mode: "price",
      targetMonthlyPayment: "617.994",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.autoPrice).toBeCloseTo(50000, 0);
  });

  it("supports APR rate type, percentage residual, and 0% rate", () => {
    const res = calculateAutoLease({
      ...BASE_INPUT,
      rateType: "apr",
      rateValue: "0",
      residualUnit: "percent",
      residualValue: "50",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.moneyFactor).toBe(0);
    expect(res.result.residualValue).toBe(25000);
    expect(res.result.monthlyFinanceCharge).toBe(0);
    expect(res.result.monthlyDepreciation).toBeCloseTo(15000 / 36, 2);
  });

  it("rejects invalid inputs", () => {
    const badResidual = calculateAutoLease({ ...BASE_INPUT, residualValue: "45000" });
    expect(badResidual.ok).toBe(false);
    if (!badResidual.ok) expect(badResidual.field).toBe("residualValue");

    const badTerm = calculateAutoLease({ ...BASE_INPUT, leaseTermMonths: "0" });
    expect(badTerm.ok).toBe(false);
    if (!badTerm.ok) expect(badTerm.field).toBe("leaseTermMonths");
  });
});
