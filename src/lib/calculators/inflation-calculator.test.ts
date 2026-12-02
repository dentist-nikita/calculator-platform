import { describe, expect, it } from "vitest";
import {
  calculateInflation,
  US_CPI_ANNUAL_AVERAGE,
  type InflationInput,
} from "./inflation-calculator";

const BASE_CPI: InflationInput = {
  mode: "cpi",
  amount: "100",
  startYear: 2015,
  endYear: 2025,
  annualRate: "3",
  years: "10",
};

describe("calculateInflation", () => {
  it("computes historical US CPI-U inflation from 2015 to 2025", () => {
    const res = calculateInflation(BASE_CPI);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    const expected = 100 * (321.943 / 237.017);
    expect(res.result.startCpi).toBe(237.017);
    expect(res.result.endCpi).toBe(321.943);
    expect(res.result.adjustedAmount).toBeCloseTo(expected, 4);
    expect(res.result.spanYears).toBe(10);
    expect(res.result.cumulativeChangePercent).toBeCloseTo(((321.943 / 237.017) - 1) * 100, 4);
  });

  it("handles backward CPI comparison (2025 to 1913) and same-year identity", () => {
    const same = calculateInflation({ ...BASE_CPI, startYear: 2020, endYear: 2020 });
    expect(same.ok).toBe(true);
    if (same.ok) {
      expect(same.result.adjustedAmount).toBe(100);
      expect(same.result.cumulativeChangePercent).toBe(0);
    }

    const back = calculateInflation({ ...BASE_CPI, startYear: 2025, endYear: 1913 });
    expect(back.ok).toBe(true);
    if (back.ok) {
      expect(back.result.adjustedAmount).toBeCloseTo(100 * (9.9 / 321.943), 4);
    }
    expect(Object.keys(US_CPI_ANNUAL_AVERAGE).length).toBe(113);
  });

  it("computes forward flat-rate projection and 0% boundary", () => {
    const fwd = calculateInflation({
      ...BASE_CPI,
      mode: "forward",
      amount: "1000",
      annualRate: "3",
      years: "10",
    });
    expect(fwd.ok).toBe(true);
    if (!fwd.ok) return;

    expect(fwd.result.adjustedAmount).toBeCloseTo(1000 * Math.pow(1.03, 10), 4);
    expect(fwd.result.purchasingPower).toBeCloseTo(1000 / Math.pow(1.03, 10), 4);
    expect(fwd.result.schedule.length).toBe(10);

    const zeroRate = calculateInflation({
      ...BASE_CPI,
      mode: "forward",
      amount: "1000",
      annualRate: "0",
      years: "5",
    });
    expect(zeroRate.ok).toBe(true);
    if (zeroRate.ok) expect(zeroRate.result.adjustedAmount).toBe(1000);
  });

  it("rejects out-of-range years, non-integer years, and invalid amounts", () => {
    const badYear = calculateInflation({ ...BASE_CPI, startYear: 1900 });
    expect(badYear.ok).toBe(false);
    if (!badYear.ok) expect(badYear.field).toBe("startYear");

    const badYearsFwd = calculateInflation({ ...BASE_CPI, mode: "forward", years: "2.5" });
    expect(badYearsFwd.ok).toBe(false);
    if (!badYearsFwd.ok) expect(badYearsFwd.field).toBe("years");

    const badAmount = calculateInflation({ ...BASE_CPI, amount: "-50" });
    expect(badAmount.ok).toBe(false);
    if (!badAmount.ok) expect(badAmount.field).toBe("amount");
  });
});
