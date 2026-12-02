import { describe, expect, it } from "vitest";
import { calculateIrr, type IrrInput } from "./irr-calculator";

const IRREGULAR_BASE: IrrInput = {
  mode: "irregular",
  initialInvestment: "50000",
  irregularCashFlows: ["-10000", "30000", "50000"],
  discountRate: "8",
  holdingYears: "2",
  holdingMonths: "6",
  endingBalance: "15000",
  recurringType: "withdraw",
  recurringAmount: "100",
  recurringFrequency: "monthly",
  recurringTiming: "end",
};

describe("calculateIrr", () => {
  it("computes IRR for irregular annual cash flows accurately", () => {
    const res = calculateIrr(IRREGULAR_BASE);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // Check NPV at solved IRR is ~0
    const r = res.result.irrPercent / 100;
    const npv = -50000 + -10000 / (1 + r) + 30000 / Math.pow(1 + r, 2) + 50000 / Math.pow(1 + r, 3);
    expect(npv).toBeCloseTo(0, 4);
    expect(res.result.netProfit).toBe(20000);
  });

  it("computes IRR for fixed recurring cash flows", () => {
    const res = calculateIrr({
      ...IRREGULAR_BASE,
      mode: "fixed",
      initialInvestment: "10000",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.irrPercent).toBeGreaterThan(20);
    expect(res.result.totalCashInflows).toBe(15000 + 30 * 100);
  });

  it("computes exact CAGR when recurring amount is 0", () => {
    const res = calculateIrr({
      ...IRREGULAR_BASE,
      mode: "fixed",
      initialInvestment: "10000",
      holdingYears: "2",
      holdingMonths: "0",
      endingBalance: "12100",
      recurringAmount: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.irrPercent).toBeCloseTo(10, 4);
  });

  it("rejects all-negative cash flows, zero investment, and zero holding period", () => {
    const allNeg = calculateIrr({
      ...IRREGULAR_BASE,
      irregularCashFlows: ["-1000", "-2000"],
    });
    expect(allNeg.ok).toBe(false);
    if (!allNeg.ok) expect(allNeg.field).toBe("cf-0");

    const zeroInit = calculateIrr({ ...IRREGULAR_BASE, initialInvestment: "0" });
    expect(zeroInit.ok).toBe(false);
    if (!zeroInit.ok) expect(zeroInit.field).toBe("initialInvestment");

    const zeroHold = calculateIrr({
      ...IRREGULAR_BASE,
      mode: "fixed",
      holdingYears: "0",
      holdingMonths: "0",
    });
    expect(zeroHold.ok).toBe(false);
    if (!zeroHold.ok) expect(zeroHold.field).toBe("holdingMonths");
  });
});
