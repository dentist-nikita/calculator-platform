import { describe, expect, it } from "vitest";
import {
  calculateRentalProperty,
  type RentalPropertyInput,
} from "./rental-property-calculator";

const BASE_INPUT: RentalPropertyInput = {
  purchasePrice: "200000",
  useLoan: true,
  downPaymentPercent: "20",
  interestRate: "6",
  loanTermYears: "30",
  closingCost: "6000",
  needRepairs: false,
  repairCost: "20000",
  afterRepairValue: "260000",
  monthlyRent: "2000",
  otherMonthlyIncome: "0",
  vacancyRate: "5",
  managementFeePercent: "0",
  propertyTaxAnnual: "3000",
  insuranceAnnual: "1200",
  hoaAnnual: "0",
  maintenanceAnnual: "2000",
  otherExpensesAnnual: "500",
  incomeGrowthPercent: "3",
  expenseGrowthPercent: "3",
  appreciationPercent: "3",
  holdingYears: "20",
  sellingCostPercent: "8",
};

describe("calculateRentalProperty", () => {
  it("computes NOI, Cap Rate, Cash-on-Cash, Cash Flow, and IRR", () => {
    const res = calculateRentalProperty(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // Initial cash: 40,000 + 6,000 = 46,000
    // Gross = 24,000; 5% vacancy -> EGI = 22,800
    // OpEx = 3000 + 1200 + 2000 + 500 = 6,700
    // NOI = 16,100; Cap Rate = 16,100 / 200,000 = 8.05%
    expect(res.result.totalInitialCash).toBe(46000);
    expect(res.result.effectiveGrossIncomeYear1).toBe(22800);
    expect(res.result.noiYear1).toBe(16100);
    expect(res.result.capRatePurchase).toBeCloseTo(8.05, 2);
    expect(res.result.monthlyMortgagePI).toBeCloseTo(959.28, 2);
    expect(res.result.annualCashFlowYear1).toBeCloseTo(16100 - 959.28 * 12, 0);
    expect(res.result.irrPercent).not.toBeNull();
    expect(res.result.irrPercent!).toBeGreaterThan(10);
    expect(res.result.annualSchedule).toHaveLength(20);
  });

  it("supports all-cash purchase (useLoan = false) and repairs", () => {
    const res = calculateRentalProperty({
      ...BASE_INPUT,
      useLoan: false,
      needRepairs: true,
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.loanAmount).toBe(0);
    expect(res.result.monthlyMortgagePI).toBe(0);
    expect(res.result.totalInitialCash).toBe(226000);
    expect(res.result.capRateArv).toBeCloseTo((16100 / 260000) * 100, 2);
  });

  it("rejects invalid inputs", () => {
    const zeroPrice = calculateRentalProperty({ ...BASE_INPUT, purchasePrice: "0" });
    expect(zeroPrice.ok).toBe(false);
    if (!zeroPrice.ok) expect(zeroPrice.field).toBe("purchasePrice");

    const badHold = calculateRentalProperty({ ...BASE_INPUT, holdingYears: "50" });
    expect(badHold.ok).toBe(false);
    if (!badHold.ok) expect(badHold.field).toBe("holdingYears");
  });
});
