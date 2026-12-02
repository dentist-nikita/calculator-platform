import { describe, expect, it } from "vitest";
import { calculateApr, formatCurrency } from "./apr-calculator";

const BASE_GENERAL = {
  mode: "general" as const,
  loanAmount: "100000",
  termYears: "10",
  termMonths: "0",
  interestRate: "6",
  compounding: "monthly" as const,
  payback: "monthly" as const,
  loanedFees: "0",
  upfrontFees: "2500",
  houseValue: "350000",
  downPaymentPercent: "20",
  mortgageTermYears: "30",
  mortgageInterestRate: "6.2",
  loanFees: "3500",
  points: "0.5",
  pmiAnnual: "0",
};

describe("calculateApr", () => {
  it("computes General APR with upfront fees ($100,000, 10 yr, 6%, $2,500 upfront)", () => {
    const res = calculateApr(BASE_GENERAL);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.realAprPercent).toBeCloseTo(6.563, 3);
    expect(res.result.netAmountFinanced).toBe(97500);
    expect(res.result.periodicPayment).toBeCloseTo(1110.21, 2);
  });

  it("computes Mortgage APR with fees and discount points ($350k, 20% down, 30 yr, 6.2%)", () => {
    const res = calculateApr({ ...BASE_GENERAL, mode: "mortgage" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.loanAmount).toBe(280000);
    expect(res.result.netAmountFinanced).toBe(275100);
    expect(res.result.realAprPercent).toBeCloseTo(6.3675, 3);
  });

  it("matches nominal rate when fees are zero and compounding equals payback", () => {
    const res = calculateApr({
      ...BASE_GENERAL,
      upfrontFees: "0",
      loanedFees: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.realAprPercent).toBeCloseTo(6.0, 4);
  });

  it("computes positive APR at 0% nominal rate when upfront fees exist", () => {
    const res = calculateApr({
      ...BASE_GENERAL,
      interestRate: "0",
      upfrontFees: "2000",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.realAprPercent).toBeGreaterThan(0.3);
  });

  it("rejects upfront fees >= loan amount and invalid mortgage down payment", () => {
    const badFees = calculateApr({
      ...BASE_GENERAL,
      upfrontFees: "100000",
    });
    expect(badFees.ok).toBe(false);
    if (!badFees.ok) expect(badFees.field).toBe("upfrontFees");

    const badDown = calculateApr({
      ...BASE_GENERAL,
      mode: "mortgage",
      downPaymentPercent: "100",
    });
    expect(badDown.ok).toBe(false);
    if (!badDown.ok) expect(badDown.field).toBe("downPaymentPercent");

    const badTerm = calculateApr({
      ...BASE_GENERAL,
      termYears: "0",
      termMonths: "0",
    });
    expect(badTerm.ok).toBe(false);
    if (!badTerm.ok) expect(badTerm.field).toBe("termMonths");
  });

  it("formats currency cleanly", () => {
    expect(formatCurrency(97500)).toBe("$97,500.00");
  });
});
