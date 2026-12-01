import { describe, expect, it } from "vitest";
import { calculateInterest, type InterestInput } from "./interest-calculator";

const baseInput: InterestInput = {
  initialInvestment: "20000",
  annualContribution: "5000",
  monthlyContribution: "0",
  contributionTiming: "beginning",
  interestRate: "5",
  compoundingFrequency: "annually",
  years: "5",
  months: "0",
  taxRate: "0",
  inflationRate: "3",
};

describe("calculateInterest", () => {
  it("calculates ending balance, total interest, purchasing power, and annual schedule for beginning-of-period timing", () => {
    const out = calculateInterest(baseInput);
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.initialInvestment).toBe(20000);
    expect(out.result.totalContributions).toBe(25000);
    expect(out.result.totalPrincipalAndContributions).toBe(45000);
    expect(out.result.endingBalance).toBeCloseTo(54535.2, 2);
    expect(out.result.totalNetInterest).toBeCloseTo(9535.2, 2);
    expect(out.result.purchasingPower).toBeCloseTo(47042.54, 2);
    expect(out.result.annualSchedule).toHaveLength(5);
    expect(out.result.annualSchedule[0].endingBalance).toBeCloseTo(26250, 2);
  });

  it("calculates lower interest for end-of-period contributions", () => {
    const out = calculateInterest({
      ...baseInput,
      contributionTiming: "end",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.endingBalance).toBeCloseTo(53153.79, 2);
    expect(out.result.totalNetInterest).toBeCloseTo(8153.79, 2);
  });

  it("applies marginal tax rate on interest earned", () => {
    const noTax = calculateInterest(baseInput);
    const withTax = calculateInterest({ ...baseInput, taxRate: "25" });
    expect(noTax.ok && withTax.ok).toBe(true);
    if (!noTax.ok || !withTax.ok) return;
    expect(withTax.result.totalTaxPaid).toBeGreaterThan(0);
    expect(withTax.result.totalNetInterest).toBeLessThan(noTax.result.totalNetInterest);
    expect(withTax.result.endingBalance).toBeLessThan(noTax.result.endingBalance);
  });

  it("handles 0% interest, 0% inflation, and partial year months", () => {
    const out = calculateInterest({
      ...baseInput,
      initialInvestment: "10000",
      annualContribution: "0",
      monthlyContribution: "100",
      interestRate: "0",
      years: "1",
      months: "6",
      inflationRate: "0",
    });
    expect(out.ok).toBe(true);
    if (!out.ok) return;
    expect(out.result.totalMonths).toBe(18);
    expect(out.result.endingBalance).toBe(11800);
    expect(out.result.totalNetInterest).toBe(0);
    expect(out.result.purchasingPower).toBe(11800);
    expect(out.result.annualSchedule).toHaveLength(2);
  });

  it("rejects invalid inputs and zero total duration", () => {
    const zeroLen = calculateInterest({ ...baseInput, years: "0", months: "0" });
    expect(zeroLen.ok).toBe(false);
    if (!zeroLen.ok) expect(zeroLen.field).toBe("years");

    const badTax = calculateInterest({ ...baseInput, taxRate: "100" });
    expect(badTax.ok).toBe(false);
    if (!badTax.ok) expect(badTax.field).toBe("taxRate");

    const badMonths = calculateInterest({ ...baseInput, months: "12" });
    expect(badMonths.ok).toBe(false);
    if (!badMonths.ok) expect(badMonths.field).toBe("months");
  });
});
