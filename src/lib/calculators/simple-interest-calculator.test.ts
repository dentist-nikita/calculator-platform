import { describe, expect, it } from "vitest";
import { calculateSimpleInterest } from "./simple-interest-calculator";

describe("calculateSimpleInterest", () => {
  it("calculates end balance and interest for $20,000 at 3%/yr for 10 years", () => {
    const res = calculateSimpleInterest({
      solveFor: "balance",
      balance: "30000",
      principal: "20000",
      rate: "3",
      ratePeriod: "year",
      term: "10",
      termUnit: "years",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.totalInterest).toBeCloseTo(6000, 2);
    expect(res.result.balance).toBeCloseTo(26000, 2);
    expect(res.result.schedule).toHaveLength(10);
  });

  it("solves principal, rate, and term accurately", () => {
    const p = calculateSimpleInterest({
      solveFor: "principal",
      balance: "26000",
      principal: "20000",
      rate: "3",
      ratePeriod: "year",
      term: "10",
      termUnit: "years",
    });
    expect(p.ok && p.result.principal).toBeCloseTo(20000, 2);

    const r = calculateSimpleInterest({
      solveFor: "rate",
      balance: "30000",
      principal: "20000",
      rate: "3",
      ratePeriod: "year",
      term: "10",
      termUnit: "years",
    });
    expect(r.ok && r.result.annualRatePercent).toBeCloseTo(5, 4);

    const t = calculateSimpleInterest({
      solveFor: "term",
      balance: "30000",
      principal: "20000",
      rate: "5",
      ratePeriod: "year",
      term: "10",
      termUnit: "years",
    });
    expect(t.ok && t.result.termYears).toBeCloseTo(10, 4);
  });

  it("handles monthly rate and month term conversions and 0% boundary", () => {
    const res = calculateSimpleInterest({
      solveFor: "balance",
      balance: "0",
      principal: "10000",
      rate: "0.5",
      ratePeriod: "month",
      term: "24",
      termUnit: "months",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 0.5%/mo * 24 mo = 12% = $1,200 interest
    expect(res.result.totalInterest).toBeCloseTo(1200, 2);
    expect(res.result.balance).toBeCloseTo(11200, 2);

    const zeroRate = calculateSimpleInterest({
      solveFor: "balance",
      balance: "0",
      principal: "10000",
      rate: "0",
      ratePeriod: "year",
      term: "5",
      termUnit: "years",
    });
    expect(zeroRate.ok && zeroRate.result.balance).toBe(10000);
  });

  it("rejects balance < principal when solving rate or term", () => {
    const res = calculateSimpleInterest({
      solveFor: "rate",
      balance: "15000",
      principal: "20000",
      rate: "3",
      ratePeriod: "year",
      term: "10",
      termUnit: "years",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.field).toBe("balance");
  });
});
