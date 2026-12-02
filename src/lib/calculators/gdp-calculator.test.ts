import { describe, expect, it } from "vitest";
import { calculateGdp, type GdpInput } from "./gdp-calculator";

const BASE_INPUT: GdpInput = {
  mode: "expenditure",
  personalConsumption: "18500",
  grossInvestment: "4800",
  governmentSpending: "4700",
  exports: "3000",
  imports: "3800",
  employeeCompensation: "14200",
  proprietorsIncome: "1900",
  rentalIncome: "980",
  corporateProfits: "3200",
  interestIncome: "620",
  indirectBusinessTaxes: "1950",
  depreciation: "4400",
  netForeignIncome: "-150",
};

describe("calculateGdp", () => {
  it("computes expenditure GDP = C + I + G + (X - M) with trade deficit", () => {
    const res = calculateGdp(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "expenditure") return;
    expect(res.result.netExports).toBe(-800);
    expect(res.result.gdp).toBe(27200);
    expect(res.result.consumptionSharePct).toBeCloseTo((18500 / 27200) * 100, 6);
  });

  it("computes income approach GDP, National Income, and GNP", () => {
    const res = calculateGdp({ ...BASE_INPUT, mode: "income" });
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "income") return;
    expect(res.result.nationalIncome).toBe(20900);
    expect(res.result.gdp).toBe(27100);
    expect(res.result.gnp).toBe(27250);
  });

  it("handles zero inputs cleanly", () => {
    const res = calculateGdp({
      ...BASE_INPUT,
      personalConsumption: "0",
      grossInvestment: "0",
      governmentSpending: "0",
      exports: "0",
      imports: "0",
    });
    expect(res.ok).toBe(true);
    if (res.ok && res.result.mode === "expenditure") {
      expect(res.result.gdp).toBe(0);
      expect(res.result.consumptionSharePct).toBe(0);
    }
  });

  it("rejects negative consumption or invalid text", () => {
    const neg = calculateGdp({ ...BASE_INPUT, personalConsumption: "-10" });
    expect(neg.ok).toBe(false);
    if (!neg.ok) expect(neg.field).toBe("personalConsumption");

    const bad = calculateGdp({ ...BASE_INPUT, mode: "income", depreciation: "abc" });
    expect(bad.ok).toBe(false);
    if (!bad.ok) expect(bad.field).toBe("depreciation");
  });
});
