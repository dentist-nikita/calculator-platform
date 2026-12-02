import { describe, expect, it } from "vitest";
import { calculateRentVsBuy, type RentVsBuyInput } from "./rent-vs-buy-calculator";

const baseInput: RentVsBuyInput = {
  homePrice: "500000",
  downPaymentPercent: "20",
  interestRate: "7.125",
  loanTermYears: "30",
  holdingYears: "10",
  monthlyRent: "3000",
  buyingClosingPercent: "2",
  sellingClosingPercent: "7",
  propertyTaxPercent: "1.5",
  propertyTaxIncreasePercent: "3",
  homeInsuranceAnnual: "2500",
  hoaMonthly: "0",
  maintenancePercent: "1.5",
  homeAppreciationPercent: "3",
  costInflationPercent: "3",
  rentIncreasePercent: "3",
  rentersInsuranceMonthly: "15",
  securityDeposit: "3000",
  upfrontRentCost: "100",
  investmentReturnPercent: "5",
  marginalTaxRatePercent: "25",
  filingStatus: "married_jointly",
};

describe("calculateRentVsBuy", () => {
  it("calculates net wealth comparison, break-even year, and annual schedule", () => {
    const out = calculateRentVsBuy(baseInput);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.downPaymentAmount).toBe(100000);
    expect(out.result.loanAmount).toBe(400000);
    expect(out.result.initialBuyCash).toBe(110000);
    expect(out.result.monthlyPI).toBeCloseTo(2694.88, 1);
    expect(out.result.schedule.length).toBe(30);
    // In Year 1, transaction friction makes renting ahead
    expect(out.result.schedule[0].netAdvantageBuying).toBeLessThan(0);
    expect(out.result.homeValueAtHorizon).toBeCloseTo(500000 * Math.pow(1.03, 10), 2);
  });

  it("handles 0% interest rate and short 1-year holding period", () => {
    const out = calculateRentVsBuy({
      ...baseInput,
      interestRate: "0",
      holdingYears: "1",
      buyingClosingPercent: "0",
      sellingClosingPercent: "0",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.monthlyPI).toBeCloseTo(400000 / 360, 2);
    expect(out.result.holdingYears).toBe(1);
    expect(out.result.loanBalanceAtHorizon).toBeCloseTo(400000 - (400000 / 360) * 12, 1);
  });

  it("rejects invalid inputs with field-specific errors", () => {
    expect(calculateRentVsBuy({ ...baseInput, homePrice: "0" })).toMatchObject({
      ok: false,
      field: "homePrice",
    });

    expect(calculateRentVsBuy({ ...baseInput, downPaymentPercent: "100" })).toMatchObject({
      ok: false,
      field: "downPaymentPercent",
    });

    expect(calculateRentVsBuy({ ...baseInput, monthlyRent: "0" })).toMatchObject({
      ok: false,
      field: "monthlyRent",
    });

    expect(calculateRentVsBuy({ ...baseInput, holdingYears: "0" })).toMatchObject({
      ok: false,
      field: "holdingYears",
    });
  });
});
