import { describe, expect, it } from "vitest";
import {
  calculateVaMortgage,
  getVaFundingFeeRatePercent,
  type VaMortgageInput,
} from "./va-mortgage-calculator";

const BASE_INPUT: VaMortgageInput = {
  homePrice: "500000",
  downPayment: "0",
  downPaymentUnit: "percent",
  loanTermYears: "30",
  interestRate: "6.5",
  firstTimeUse: "first",
  fundingFeeExempt: "no",
  fundingFeeOption: "financed",
  propertyTax: "1.2",
  propertyTaxUnit: "percent",
  homeInsurance: "2400",
  hoaMonthly: "0",
  otherCostsAnnual: "0",
};

describe("VA Mortgage Calculator", () => {
  it("computes VA funding fee tiers accurately", () => {
    expect(getVaFundingFeeRatePercent(0, "first", "no")).toBe(2.15);
    expect(getVaFundingFeeRatePercent(0, "subsequent", "no")).toBe(3.3);
    expect(getVaFundingFeeRatePercent(5, "first", "no")).toBe(1.5);
    expect(getVaFundingFeeRatePercent(5, "subsequent", "no")).toBe(1.5);
    expect(getVaFundingFeeRatePercent(10, "first", "no")).toBe(1.25);
    expect(getVaFundingFeeRatePercent(10, "subsequent", "no")).toBe(1.25);
    expect(getVaFundingFeeRatePercent(0, "subsequent", "yes")).toBe(0);
  });

  it("calculates ordinary 0% down first-time VA loan with financed funding fee", () => {
    const res = calculateVaMortgage(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.baseLoanAmount).toBe(500000);
    expect(res.result.fundingFeeRatePercent).toBe(2.15);
    expect(res.result.fundingFeeAmount).toBeCloseTo(10750, 2);
    expect(res.result.totalLoanAmount).toBeCloseTo(510750, 2);
    expect(res.result.monthlyPI).toBeCloseTo(3228.29, 2);
    expect(res.result.monthlyPropertyTax).toBeCloseTo(500, 2);
    expect(res.result.monthlyHomeInsurance).toBeCloseTo(200, 2);
    expect(res.result.totalMonthlyPayment).toBeCloseTo(3928.29, 2);
    expect(res.result.annualSchedule).toHaveLength(30);
    expect(res.result.annualSchedule[29].endingBalance).toBeCloseTo(0, 2);
  });

  it("handles upfront funding fee and dollar down payment", () => {
    const res = calculateVaMortgage({
      ...BASE_INPUT,
      homePrice: "400000",
      downPayment: "40000",
      downPaymentUnit: "amount",
      interestRate: "6",
      firstTimeUse: "subsequent",
      fundingFeeOption: "upfront",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.downPaymentPercent).toBeCloseTo(10, 4);
    expect(res.result.fundingFeeRatePercent).toBe(1.25);
    expect(res.result.fundingFeeAmount).toBeCloseTo(4500, 2);
    expect(res.result.totalLoanAmount).toBeCloseTo(360000, 2);
    expect(res.result.upfrontCashAtClosing).toBeCloseTo(44500, 2);
    expect(res.result.monthlyPI).toBeCloseTo(2158.38, 2);
  });

  it("handles 0% APR and exempt veteran boundary case", () => {
    const res = calculateVaMortgage({
      ...BASE_INPUT,
      interestRate: "0",
      fundingFeeExempt: "yes",
      propertyTax: "0",
      homeInsurance: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.fundingFeeAmount).toBe(0);
    expect(res.result.totalLoanAmount).toBe(500000);
    expect(res.result.monthlyPI).toBeCloseTo(500000 / 360, 2);
    expect(res.result.totalInterest).toBeCloseTo(0, 2);
  });

  it("rejects invalid inputs with field-level errors", () => {
    const badPrice = calculateVaMortgage({ ...BASE_INPUT, homePrice: "0" });
    expect(badPrice.ok).toBe(false);
    if (!badPrice.ok) expect(badPrice.field).toBe("homePrice");

    const badDown = calculateVaMortgage({
      ...BASE_INPUT,
      downPayment: "500000",
      downPaymentUnit: "amount",
    });
    expect(badDown.ok).toBe(false);
    if (!badDown.ok) expect(badDown.field).toBe("downPayment");

    const badTerm = calculateVaMortgage({ ...BASE_INPUT, loanTermYears: "30.5" });
    expect(badTerm.ok).toBe(false);
    if (!badTerm.ok) expect(badTerm.field).toBe("loanTermYears");
  });
});
