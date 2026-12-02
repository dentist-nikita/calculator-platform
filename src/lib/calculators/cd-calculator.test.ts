import { describe, expect, it } from "vitest";
import { calculateCd, type CdInput } from "./cd-calculator";

const BASE: CdInput = {
  initialDeposit: "10000",
  interestRate: "5",
  compounding: "annually",
  years: "3",
  months: "0",
  marginalTaxRate: "0",
};

describe("calculateCd", () => {
  it("computes annual APY compounding accurately", () => {
    const res = calculateCd(BASE);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.endingBalancePreTax).toBeCloseTo(11576.25, 2);
    expect(res.result.totalInterestPreTax).toBeCloseTo(1576.25, 2);
    expect(res.result.apy).toBeCloseTo(5, 4);
    expect(res.result.schedule).toHaveLength(3);
  });

  it("computes monthly compounding and tax impact", () => {
    const res = calculateCd({
      initialDeposit: "25000",
      interestRate: "4.8",
      compounding: "monthly",
      years: "2",
      months: "6",
      marginalTaxRate: "22",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    const expectedBalance = 25000 * Math.pow(1 + 0.048 / 12, 30);
    expect(res.result.endingBalancePreTax).toBeCloseTo(expectedBalance, 2);
    expect(res.result.apy).toBeCloseTo((Math.pow(1 + 0.048 / 12, 12) - 1) * 100, 4);
    expect(res.result.estimatedTax).toBeCloseTo((expectedBalance - 25000) * 0.22, 2);
    expect(res.result.afterTaxEndingBalance).toBeCloseTo(
      25000 + (expectedBalance - 25000) * 0.78,
      2
    );
    expect(res.result.schedule).toHaveLength(3);
  });

  it("computes continuous compounding accurately", () => {
    const res = calculateCd({
      ...BASE,
      compounding: "continuously",
      years: "2",
      months: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.endingBalancePreTax).toBeCloseTo(10000 * Math.exp(0.1), 2);
  });

  it("handles 0% interest rate boundary", () => {
    const res = calculateCd({ ...BASE, interestRate: "0" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.endingBalancePreTax).toBe(10000);
    expect(res.result.totalInterestPreTax).toBe(0);
    expect(res.result.apy).toBe(0);
  });

  it("rejects zero deposit, zero total term, and invalid fields", () => {
    const zeroDeposit = calculateCd({ ...BASE, initialDeposit: "0" });
    expect(zeroDeposit.ok).toBe(false);
    if (!zeroDeposit.ok) expect(zeroDeposit.field).toBe("initialDeposit");

    const zeroTerm = calculateCd({ ...BASE, years: "0", months: "0" });
    expect(zeroTerm.ok).toBe(false);
    if (!zeroTerm.ok) expect(zeroTerm.field).toBe("months");

    const badTax = calculateCd({ ...BASE, marginalTaxRate: "75" });
    expect(badTax.ok).toBe(false);
    if (!badTax.ok) expect(badTax.field).toBe("marginalTaxRate");
  });
});
