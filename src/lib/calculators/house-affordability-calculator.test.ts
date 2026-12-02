import { describe, expect, it } from "vitest";
import {
  calculateHouseAffordability,
  type HouseAffordabilityInput,
} from "./house-affordability-calculator";

const baseIncomeInput: HouseAffordabilityInput = {
  mode: "income",
  annualIncome: "120000",
  monthlyBudget: "3500",
  loanTermYears: "30",
  interestRate: "7.125",
  monthlyDebt: "0",
  downPayment: "20",
  downPaymentUnit: "percent",
  dtiPreset: "conventional",
  customDtiPercent: "30",
  includeTaxesAndFees: true,
  propertyTax: "1.5",
  propertyTaxUnit: "percent",
  hoa: "0",
  hoaUnit: "amount",
  insurance: "0.5",
  insuranceUnit: "percent",
};

describe("calculateHouseAffordability", () => {
  it("calculates affordable home price under conventional 28/36 rule", () => {
    const out = calculateHouseAffordability(baseIncomeInput);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.maxMonthlyHousingBudget).toBeCloseTo(2800, 2);
    expect(out.result.affordableHomePrice).toBeCloseTo(396801.79, 0);
    expect(out.result.loanAmount).toBeCloseTo(317441.43, 0);
    expect(out.result.totalMonthlyPayment).toBeCloseTo(2800, 2);
    expect(out.result.frontEndDtiPercent).toBeCloseTo(28, 2);
    expect(out.result.debtExceedsDtiLimit).toBe(false);
  });

  it("caps budget by back-end DTI when monthly debt is high and supports FHA/VA/custom", () => {
    const out = calculateHouseAffordability({
      ...baseIncomeInput,
      monthlyDebt: "1500",
      dtiPreset: "conventional",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    // 36% of 10,000 = 3,600; 3,600 - 1,500 = 2,100 (< 2,800 front-end)
    expect(out.result.maxMonthlyHousingBudget).toBeCloseTo(2100, 2);

    const fha = calculateHouseAffordability({
      ...baseIncomeInput,
      dtiPreset: "fha",
      monthlyDebt: "1000",
    });
    expect(fha.ok).toBe(true);
    if (!fha.ok) return;
    expect(fha.result.maxMonthlyHousingBudget).toBeCloseTo(3100, 2);
  });

  it("handles budget mode with 0% APR and fixed dollar down payment", () => {
    const out = calculateHouseAffordability({
      ...baseIncomeInput,
      mode: "budget",
      monthlyBudget: "2500",
      loanTermYears: "20",
      interestRate: "0",
      downPayment: "50000",
      downPaymentUnit: "amount",
      includeTaxesAndFees: false,
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.loanAmount).toBeCloseTo(600000, 2);
    expect(out.result.affordableHomePrice).toBeCloseTo(650000, 2);
    expect(out.result.monthlyPropertyTax).toBe(0);
    expect(out.result.frontEndDtiPercent).toBeNull();
  });

  it("rejects invalid inputs with field-specific errors", () => {
    expect(
      calculateHouseAffordability({ ...baseIncomeInput, annualIncome: "0" })
    ).toMatchObject({ ok: false, field: "annualIncome" });

    expect(
      calculateHouseAffordability({
        ...baseIncomeInput,
        downPayment: "100",
        downPaymentUnit: "percent",
      })
    ).toMatchObject({ ok: false, field: "downPayment" });

    expect(
      calculateHouseAffordability({
        ...baseIncomeInput,
        mode: "budget",
        monthlyBudget: "0",
      })
    ).toMatchObject({ ok: false, field: "monthlyBudget" });

    expect(
      calculateHouseAffordability({
        ...baseIncomeInput,
        dtiPreset: "custom",
        customDtiPercent: "0",
      })
    ).toMatchObject({ ok: false, field: "customDtiPercent" });
  });
});
