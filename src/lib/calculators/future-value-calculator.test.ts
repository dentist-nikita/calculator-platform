import { describe, expect, it } from "vitest";
import { calculateFutureValue, type FutureValueInput } from "./future-value-calculator";

const BASE: FutureValueInput = {
  startingAmount: "1000",
  periodicDeposit: "100",
  numberOfPeriods: "10",
  interestRate: "6",
  depositTiming: "beginning",
};

describe("calculateFutureValue", () => {
  it("computes future value with beginning-of-period deposits", () => {
    const res = calculateFutureValue(BASE);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    const expectedPv = 1000 * Math.pow(1.06, 10);
    const expectedPmt = 100 * ((Math.pow(1.06, 10) - 1) / 0.06) * 1.06;
    expect(res.result.futureValue).toBeCloseTo(expectedPv + expectedPmt, 2);
    expect(res.result.totalPrincipal).toBe(2000);
    expect(res.result.schedule).toHaveLength(10);
    expect(res.result.schedule[9].endingBalance).toBeCloseTo(res.result.futureValue, 2);
  });

  it("computes future value with end-of-period deposits", () => {
    const res = calculateFutureValue({ ...BASE, depositTiming: "end" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    const expectedPv = 1000 * Math.pow(1.06, 10);
    const expectedPmt = 100 * ((Math.pow(1.06, 10) - 1) / 0.06);
    expect(res.result.futureValue).toBeCloseTo(expectedPv + expectedPmt, 2);
  });

  it("handles 0% interest rate boundary", () => {
    const res = calculateFutureValue({ ...BASE, interestRate: "0" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.futureValue).toBe(2000);
    expect(res.result.totalInterest).toBe(0);
  });

  it("rejects zero starting amount and zero deposit, out-of-range periods, and bad numbers", () => {
    const bothZero = calculateFutureValue({
      ...BASE,
      startingAmount: "0",
      periodicDeposit: "0",
    });
    expect(bothZero.ok).toBe(false);
    if (!bothZero.ok) expect(bothZero.field).toBe("startingAmount");

    const zeroPeriods = calculateFutureValue({ ...BASE, numberOfPeriods: "0" });
    expect(zeroPeriods.ok).toBe(false);
    if (!zeroPeriods.ok) expect(zeroPeriods.field).toBe("numberOfPeriods");

    const badRate = calculateFutureValue({ ...BASE, interestRate: "-2" });
    expect(badRate.ok).toBe(false);
    if (!badRate.ok) expect(badRate.field).toBe("interestRate");
  });
});
