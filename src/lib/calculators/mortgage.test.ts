import { describe, expect, it } from "vitest";
import { calculateMortgage, type MortgageInput } from "./mortgage";

const baseInput: MortgageInput = {
  homePrice: "400000",
  downPayment: "20",
  downPaymentUnit: "percent",
  loanTermYears: "30",
  interestRate: "6",
  includeCosts: false,
  propertyTax: "1.2",
  propertyTaxUnit: "percent",
  homeInsurance: "1500",
  homeInsuranceUnit: "amount",
  pmi: "0",
  pmiUnit: "amount",
  hoaMonthly: "0",
  otherCostsAnnual: "0",
  extraMonthly: "0",
  extraYearly: "0",
  extraOneTime: "0",
};

describe("calculateMortgage", () => {
  it("calculates standard 30-year fixed-rate P&I and total interest", () => {
    const out = calculateMortgage(baseInput);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.loanAmount).toBe(320_000);
    expect(out.result.monthlyPI).toBeCloseTo(1918.56, 2);
    expect(out.result.totalInterest).toBeCloseTo(370_682.19, 1);
    expect(out.result.payoffMonths).toBe(360);
    expect(out.result.annualSchedule).toHaveLength(30);
    expect(out.result.annualSchedule[29].endingBalance).toBeCloseTo(0, 6);
  });

  it("produces identical results for equivalent dollar vs percent down payment", () => {
    const pct = calculateMortgage(baseInput);
    const amt = calculateMortgage({ ...baseInput, downPayment: "80000", downPaymentUnit: "amount" });
    expect(pct.ok && amt.ok).toBe(true);
    if (!pct.ok || !amt.ok) return;
    expect(amt.result.monthlyPI).toBeCloseTo(pct.result.monthlyPI, 8);
    expect(amt.result.totalInterest).toBeCloseTo(pct.result.totalInterest, 8);
  });

  it("handles 0% interest rate without division by zero", () => {
    const out = calculateMortgage({
      ...baseInput,
      homePrice: "150000",
      downPayment: "30000",
      downPaymentUnit: "amount",
      loanTermYears: "10",
      interestRate: "0",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.monthlyPI).toBeCloseTo(1000, 6);
    expect(out.result.totalInterest).toBe(0);
    expect(out.result.payoffMonths).toBe(120);
  });

  it("separates P&I from optional ownership costs and drops PMI at 80% LTV", () => {
    const out = calculateMortgage({
      ...baseInput,
      downPayment: "10",
      includeCosts: true,
      propertyTax: "1.2",
      propertyTaxUnit: "percent",
      homeInsurance: "1200",
      homeInsuranceUnit: "amount",
      pmi: "2400",
      pmiUnit: "amount",
      hoaMonthly: "100",
      otherCostsAnnual: "600",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.monthlyPropertyTax).toBeCloseTo(400, 2);
    expect(out.result.monthlyHomeInsurance).toBeCloseTo(100, 2);
    expect(out.result.monthlyPMIInitial).toBeCloseTo(200, 2);
    expect(out.result.monthlyHOA).toBe(100);
    expect(out.result.monthlyOtherCosts).toBe(50);
    expect(out.result.monthlySchedule[0].pmi).toBeCloseTo(200, 2);
    expect(out.result.monthlySchedule[359].pmi).toBe(0);
  });

  it("computes extra payment savings and shorter payoff timeline", () => {
    const out = calculateMortgage({ ...baseInput, extraMonthly: "200" });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.payoffMonths).toBeLessThan(360);
    expect(out.result.monthsSaved).toBeGreaterThan(50);
    expect(out.result.interestSaved).toBeGreaterThan(70_000);
  });

  it("rejects invalid inputs with field-specific errors", () => {
    expect(calculateMortgage({ ...baseInput, homePrice: "0" })).toMatchObject({ ok: false, field: "homePrice" });
    expect(calculateMortgage({ ...baseInput, downPayment: "100" })).toMatchObject({ ok: false, field: "downPayment" });
    expect(calculateMortgage({ ...baseInput, downPayment: "400000", downPaymentUnit: "amount" })).toMatchObject({ ok: false, field: "downPayment" });
    expect(calculateMortgage({ ...baseInput, loanTermYears: "30.5" })).toMatchObject({ ok: false, field: "loanTermYears" });
    expect(calculateMortgage({ ...baseInput, interestRate: "55" })).toMatchObject({ ok: false, field: "interestRate" });
    expect(calculateMortgage({ ...baseInput, homePrice: "1".repeat(33) })).toMatchObject({ ok: false, field: "homePrice" });
  });
});
