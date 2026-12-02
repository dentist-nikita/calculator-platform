import { describe, expect, it } from "vitest";
import { calculatePaybackPeriod, type PaybackInput } from "./payback-period-calculator";

const FIXED_BASE: PaybackInput = {
  mode: "fixed",
  initialInvestment: "100000",
  annualCashFlow: "30000",
  cashFlowChangeDirection: "increase",
  cashFlowChangeRate: "5",
  years: "5",
  discountRate: "10",
  irregularCashFlows: ["5000", "25000", "35000", "40000", "30000", "10000"],
};

describe("calculatePaybackPeriod", () => {
  it("computes simple and discounted payback period for steady/growing cash flows", () => {
    const res = calculatePaybackPeriod({ ...FIXED_BASE, cashFlowChangeRate: "0" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.paybackPeriodYears).toBeCloseTo(100000 / 30000, 4);
    expect(res.result.discountedPaybackPeriodYears).not.toBeNull();
    expect(res.result.discountedPaybackPeriodYears!).toBeGreaterThan(
      res.result.paybackPeriodYears!
    );
  });

  it("computes payback period for irregular cash flows", () => {
    const res = calculatePaybackPeriod({ ...FIXED_BASE, mode: "irregular" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // Cum after yr 3 = -100k + 5k + 25k + 35k = -35k; yr 4 = 40k => 3 + 35/40 = 3.875
    expect(res.result.paybackPeriodYears).toBeCloseTo(3.875, 4);
    expect(res.result.totalCashInflow).toBe(145000);
    expect(res.result.netProfit).toBe(45000);
  });

  it("returns null payback period when cash flows never recover initial investment", () => {
    const res = calculatePaybackPeriod({
      ...FIXED_BASE,
      annualCashFlow: "10000",
      cashFlowChangeRate: "0",
      years: "5",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.paybackPeriodYears).toBeNull();
    expect(res.result.discountedPaybackPeriodYears).toBeNull();
  });

  it("rejects zero initial investment and invalid cash flows", () => {
    const zeroInit = calculatePaybackPeriod({ ...FIXED_BASE, initialInvestment: "0" });
    expect(zeroInit.ok).toBe(false);
    if (!zeroInit.ok) expect(zeroInit.field).toBe("initialInvestment");

    const badCf = calculatePaybackPeriod({
      ...FIXED_BASE,
      mode: "irregular",
      irregularCashFlows: ["5000", "abc"],
    });
    expect(badCf.ok).toBe(false);
    if (!badCf.ok) expect(badCf.field).toBe("cf-1");
  });
});
