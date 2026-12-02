import { describe, expect, it } from "vitest";
import { calculateRealEstate, type RealEstateInput } from "./real-estate-calculator";

const BASE_INPUT: RealEstateInput = {
  homePrice: "450000",
  downPaymentPercent: "20",
  interestRate: "6.5",
  loanTermYears: "30",
  propertyTaxRate: "1.2",
  homeInsuranceAnnual: "1800",
  hoaMonthly: "0",
  maintenancePercent: "1",
  closingCostPercent: "3",
};

describe("calculateRealEstate", () => {
  it("calculates loan amount, cash needed, and monthly ownership costs", () => {
    const res = calculateRealEstate(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.downPaymentAmount).toBe(90000);
    expect(res.result.loanAmount).toBe(360000);
    expect(res.result.closingCostAmount).toBe(13500);
    expect(res.result.totalCashNeeded).toBe(103500);
    expect(res.result.monthlyPrincipalAndInterest).toBeCloseTo(2275.44, 2);
    expect(res.result.monthlyPropertyTax).toBeCloseTo(450, 2);
    expect(res.result.monthlyInsurance).toBeCloseTo(150, 2);
    expect(res.result.monthlyMaintenance).toBeCloseTo(375, 2);
    expect(res.result.totalMonthlyHousingCost).toBeCloseTo(3250.44, 2);
  });

  it("handles 100% down payment (all-cash) and 0% interest boundaries", () => {
    const allCash = calculateRealEstate({ ...BASE_INPUT, downPaymentPercent: "100" });
    expect(allCash.ok).toBe(true);
    if (allCash.ok) {
      expect(allCash.result.loanAmount).toBe(0);
      expect(allCash.result.monthlyPrincipalAndInterest).toBe(0);
      expect(allCash.result.totalInterest).toBe(0);
    }

    const zeroRate = calculateRealEstate({ ...BASE_INPUT, interestRate: "0" });
    expect(zeroRate.ok).toBe(true);
    if (zeroRate.ok) {
      expect(zeroRate.result.monthlyPrincipalAndInterest).toBeCloseTo(360000 / 360, 2);
      expect(zeroRate.result.totalInterest).toBe(0);
    }
  });

  it("rejects invalid home price and out-of-range term", () => {
    const badPrice = calculateRealEstate({ ...BASE_INPUT, homePrice: "0" });
    expect(badPrice.ok).toBe(false);
    if (!badPrice.ok) expect(badPrice.field).toBe("homePrice");

    const badTerm = calculateRealEstate({ ...BASE_INPUT, loanTermYears: "60" });
    expect(badTerm.ok).toBe(false);
    if (!badTerm.ok) expect(badTerm.field).toBe("loanTermYears");
  });
});
