import { describe, expect, it } from "vitest";
import {
  calculateFhaLoan,
  type FhaLoanInput,
} from "./fha-loan-calculator";

const BASE: FhaLoanInput = {
  homePrice: "400000",
  downPayment: "3.5",
  downPaymentUnit: "percent",
  loanTermYears: "30",
  interestRate: "6.5",
  upfrontMipPercent: "1.75",
  financeUpfrontMip: true,
  annualMipPercent: "0.55",
  annualMipDuration: "auto",
  propertyTax: "1.2",
  propertyTaxUnit: "percent",
  homeInsurance: "1800",
  hoaMonthly: "0",
  extraMonthly: "0",
};

describe("calculateFhaLoan", () => {
  it("computes FHA loan with 3.5% down, 1.75% financed UFMIP, and 0.55% annual MIP", () => {
    const res = calculateFhaLoan(BASE);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // Down payment = 14,000; Base loan = 386,000; UFMIP = 6,755; Total loan = 392,755
    expect(res.result.downPaymentAmount).toBeCloseTo(14000, 2);
    expect(res.result.baseLoanAmount).toBeCloseTo(386000, 2);
    expect(res.result.upfrontMipAmount).toBeCloseTo(6755, 2);
    expect(res.result.totalLoanAmount).toBeCloseTo(392755, 2);
    expect(res.result.initialLtv).toBeCloseTo(96.5, 2);
    expect(res.result.mipMonths).toBe(360);
    expect(res.result.monthlyMip).toBeCloseTo((386000 * 0.0055) / 12, 2);
    expect(res.result.monthlyPropertyTax).toBeCloseTo(400, 2);
    expect(res.result.monthlyInsurance).toBeCloseTo(150, 2);
    expect(res.result.annualSchedule.length).toBe(30);
    expect(res.result.annualSchedule[29].endingBalance).toBeCloseTo(0, 2);
  });

  it("applies 11-year MIP cap automatically when down payment >= 10% (LTV <= 90%)", () => {
    const res = calculateFhaLoan({
      ...BASE,
      downPayment: "10",
      annualMipPercent: "0.50",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.initialLtv).toBeCloseTo(90, 2);
    expect(res.result.mipMonths).toBe(132);
    expect(res.result.annualSchedule[10].mip).toBeGreaterThan(0);
    expect(res.result.annualSchedule[11].mip).toBe(0);
  });

  it("supports paying UFMIP upfront (unfinanced) and 0% interest rate boundary", () => {
    const res = calculateFhaLoan({
      ...BASE,
      financeUpfrontMip: false,
      interestRate: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.totalLoanAmount).toBeCloseTo(386000, 2);
    expect(res.result.monthlyPI).toBeCloseTo(386000 / 360, 2);
    expect(res.result.totalInterest).toBeCloseTo(0, 2);
  });

  it("rejects down payment below 3.5% FHA minimum and invalid inputs", () => {
    const lowDown = calculateFhaLoan({ ...BASE, downPayment: "3" });
    expect(lowDown.ok).toBe(false);
    if (!lowDown.ok) expect(lowDown.field).toBe("downPayment");

    const badPrice = calculateFhaLoan({ ...BASE, homePrice: "0" });
    expect(badPrice.ok).toBe(false);
    if (!badPrice.ok) expect(badPrice.field).toBe("homePrice");
  });
});
