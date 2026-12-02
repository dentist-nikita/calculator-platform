import { describe, expect, it } from "vitest";
import { calculateDebtRatio, type DebtRatioInput } from "./debt-ratio-calculator";

const baseInput: DebtRatioInput = {
  salary: "60000",
  salaryUnit: "year",
  pension: "0",
  pensionUnit: "year",
  investment: "0",
  investmentUnit: "year",
  otherIncome: "0",
  otherIncomeUnit: "year",
  rent: "1200",
  rentUnit: "month",
  mortgage: "0",
  mortgageUnit: "month",
  propertyTax: "0",
  propertyTaxUnit: "year",
  hoa: "0",
  hoaUnit: "month",
  homeInsurance: "0",
  homeInsuranceUnit: "year",
  creditCards: "200",
  creditCardsUnit: "month",
  studentLoan: "0",
  studentLoanUnit: "month",
  autoLoan: "250",
  autoLoanUnit: "month",
  otherLoans: "0",
  otherLoansUnit: "month",
};

describe("calculateDebtRatio", () => {
  it("calculates front-end and back-end DTI for standard income and debts", () => {
    const out = calculateDebtRatio(baseInput);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.monthlyIncome).toBeCloseTo(5000, 2);
    expect(out.result.monthlyHousingDebt).toBeCloseTo(1200, 2);
    expect(out.result.monthlyOtherDebt).toBeCloseTo(450, 2);
    expect(out.result.totalMonthlyDebt).toBeCloseTo(1650, 2);
    expect(out.result.frontEndDtiPercent).toBeCloseTo(24, 2);
    expect(out.result.backEndDtiPercent).toBeCloseTo(33, 2);
    expect(out.result.status).toBe("Good");
    expect(out.result.remainingMonthlyIncome).toBeCloseTo(3350, 2);
  });

  it("normalizes annual and monthly items and classifies status tiers", () => {
    const out = calculateDebtRatio({
      ...baseInput,
      salary: "5000",
      salaryUnit: "month",
      rent: "0",
      mortgage: "1800",
      propertyTax: "3600",
      propertyTaxUnit: "year",
      homeInsurance: "1200",
      homeInsuranceUnit: "year",
      studentLoan: "400",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    // Housing = 1800 + 300 + 100 = 2200; Other = 200 + 400 + 250 = 850; Total = 3050 (61%)
    expect(out.result.monthlyHousingDebt).toBeCloseTo(2200, 2);
    expect(out.result.backEndDtiPercent).toBeCloseTo(61, 2);
    expect(out.result.status).toBe("Very High");
  });

  it("handles zero debt boundary case", () => {
    const out = calculateDebtRatio({
      ...baseInput,
      rent: "0",
      creditCards: "0",
      autoLoan: "0",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.frontEndDtiPercent).toBe(0);
    expect(out.result.backEndDtiPercent).toBe(0);
    expect(out.result.status).toBe("Good");
  });

  it("rejects zero total income and invalid numeric inputs", () => {
    expect(calculateDebtRatio({ ...baseInput, salary: "0" })).toMatchObject({
      ok: false,
      field: "salary",
    });

    expect(calculateDebtRatio({ ...baseInput, creditCards: "-50" })).toMatchObject({
      ok: false,
      field: "creditCards",
    });

    expect(calculateDebtRatio({ ...baseInput, autoLoan: "abc" })).toMatchObject({
      ok: false,
      field: "autoLoan",
    });
  });
});
