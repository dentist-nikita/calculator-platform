import { describe, expect, it } from "vitest";
import { calculateLease, type LeaseInput } from "./lease-calculator";

const BASE: LeaseInput = {
  mode: "payment",
  assetValue: "20000",
  residualValue: "8000",
  leaseTermYears: "3",
  leaseTermMonths: "0",
  interestRate: "6",
  monthlyPayment: "400",
};

describe("calculateLease", () => {
  it("computes monthly lease payment ($20,000 asset, $8,000 residual, 36 mo, 6% APR)", () => {
    const out = calculateLease(BASE);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.monthlyPayment).toBeCloseTo(405.06, 2);
    expect(out.result.totalDepreciation).toBe(12000);
    expect(out.result.totalInterestCharge).toBeCloseTo(2582.28, 2);
    expect(out.result.moneyFactor).toBeCloseTo(0.0025, 4);
  });

  it("solves for implied APR from monthly payment", () => {
    const out = calculateLease({ ...BASE, mode: "rate", monthlyPayment: "405.06" });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.interestRateApr).toBeCloseTo(6, 1);
  });

  it("handles 0% interest rate", () => {
    const out = calculateLease({ ...BASE, interestRate: "0" });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.monthlyPayment).toBeCloseTo(333.33, 2);
    expect(out.result.totalInterestCharge).toBe(0);
  });

  it("rejects residual > asset value or payment below depreciation", () => {
    expect(calculateLease({ ...BASE, residualValue: "25000" }).ok).toBe(false);
    expect(calculateLease({ ...BASE, mode: "rate", monthlyPayment: "200" }).ok).toBe(false);
  });
});
