import { describe, expect, it } from "vitest";
import { calculateAverageReturn, type AverageReturnInput } from "./average-return-calculator";

const PERIODIC_BASE: AverageReturnInput = {
  mode: "periodic",
  periodicReturns: ["10", "-5", "15", "8", "12"],
  startingBalance: "5600",
  startDate: "2023-01-01",
  endingBalance: "18000",
  endDate: "2026-12-01",
  cashFlows: [
    { action: "deposit", amount: "5000", date: "2024-01-15" },
    { action: "withdraw", amount: "1500", date: "2024-06-01" },
    { action: "deposit", amount: "3800", date: "2025-01-18" },
  ],
};

describe("calculateAverageReturn", () => {
  it("computes arithmetic mean, geometric mean (CAGR), and cumulative return", () => {
    const res = calculateAverageReturn(PERIODIC_BASE);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // Arithmetic: (10 - 5 + 15 + 8 + 12) / 5 = 8%
    expect(res.result.secondaryRatePercent).toBeCloseTo(8, 4);
    // Geometric: (1.1 * 0.95 * 1.15 * 1.08 * 1.12)^(1/5) - 1
    const factor = 1.1 * 0.95 * 1.15 * 1.08 * 1.12;
    const expectedGeo = (Math.pow(factor, 1 / 5) - 1) * 100;
    expect(res.result.primaryRatePercent).toBeCloseTo(expectedGeo, 4);
    expect(res.result.cumulativeReturnPercent).toBeCloseTo((factor - 1) * 100, 4);
  });

  it("computes money-weighted annualized return (XIRR) for dated cash flows", () => {
    const res = calculateAverageReturn({ ...PERIODIC_BASE, mode: "cashflow" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // Net gain = 18000 - 5600 - (5000 - 1500 + 3800) = 5100
    expect(res.result.stat1Value).toBe("$5,100.00");
    expect(res.result.primaryRatePercent).toBeGreaterThan(10);
  });

  it("handles 0% periodic return boundary", () => {
    const res = calculateAverageReturn({
      ...PERIODIC_BASE,
      periodicReturns: ["0", "0", "0"],
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.primaryRatePercent).toBeCloseTo(0, 4);
    expect(res.result.secondaryRatePercent).toBeCloseTo(0, 4);
  });

  it("rejects <= -100% periodic return, invalid date order, and out-of-range cash flow dates", () => {
    const wipeout = calculateAverageReturn({
      ...PERIODIC_BASE,
      periodicReturns: ["10", "-100"],
    });
    expect(wipeout.ok).toBe(false);
    if (!wipeout.ok) expect(wipeout.field).toBe("pr-1");

    const badEnd = calculateAverageReturn({
      ...PERIODIC_BASE,
      mode: "cashflow",
      endDate: "2022-01-01",
    });
    expect(badEnd.ok).toBe(false);
    if (!badEnd.ok) expect(badEnd.field).toBe("endDate");

    const outOfRangeCf = calculateAverageReturn({
      ...PERIODIC_BASE,
      mode: "cashflow",
      cashFlows: [{ action: "deposit", amount: "1000", date: "2020-01-01" }],
    });
    expect(outOfRangeCf.ok).toBe(false);
    if (!outOfRangeCf.ok) expect(outOfRangeCf.field).toBe("cf-date-0");
  });
});
