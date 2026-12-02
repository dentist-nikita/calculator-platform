import { describe, expect, it } from "vitest";
import { calculateMutualFund, type MutualFundInput } from "./mutual-fund-calculator";

const BASE: MutualFundInput = {
  initialInvestment: "20000",
  annualContribution: "0",
  monthlyContribution: "1000",
  annualReturnRate: "5",
  years: "5",
  months: "0",
  frontEndLoad: "2",
  deferredSalesCharge: "0",
  expenseRatio: "0.5",
};

describe("calculateMutualFund", () => {
  it("computes net vs gross balance with front-end load and expense ratio", () => {
    const res = calculateMutualFund(BASE);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.totalContributions).toBe(80000);
    expect(res.result.totalFrontEndLoad).toBeCloseTo(80000 * 0.02, 2);
    expect(res.result.grossEndingBalance).toBeGreaterThan(res.result.netEndingBalance);
    expect(res.result.totalFeeDrag).toBeCloseTo(
      res.result.grossEndingBalance - res.result.netEndingBalance,
      2
    );
    expect(res.result.schedule).toHaveLength(5);
  });

  it("matches zero-fee gross balance when loads and expense ratio are 0", () => {
    const res = calculateMutualFund({
      ...BASE,
      frontEndLoad: "0",
      deferredSalesCharge: "0",
      expenseRatio: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.netEndingBalance).toBeCloseTo(res.result.grossEndingBalance, 2);
    expect(res.result.totalFeeDrag).toBeCloseTo(0, 2);
  });

  it("applies deferred sales charge on redemption", () => {
    const noDefer = calculateMutualFund(BASE);
    const withDefer = calculateMutualFund({ ...BASE, deferredSalesCharge: "3" });
    expect(noDefer.ok && withDefer.ok).toBe(true);
    if (!noDefer.ok || !withDefer.ok) return;
    expect(withDefer.result.deferredSalesFee).toBeCloseTo(
      noDefer.result.netEndingBalance * 0.03,
      2
    );
    expect(withDefer.result.netEndingBalance).toBeCloseTo(
      noDefer.result.netEndingBalance * 0.97,
      2
    );
  });

  it("rejects zero holding length, all-zero contributions, and out-of-range fees", () => {
    const zeroTerm = calculateMutualFund({ ...BASE, years: "0", months: "0" });
    expect(zeroTerm.ok).toBe(false);
    if (!zeroTerm.ok) expect(zeroTerm.field).toBe("months");

    const zeroAll = calculateMutualFund({
      ...BASE,
      initialInvestment: "0",
      annualContribution: "0",
      monthlyContribution: "0",
    });
    expect(zeroAll.ok).toBe(false);
    if (!zeroAll.ok) expect(zeroAll.field).toBe("initialInvestment");

    const badExpense = calculateMutualFund({ ...BASE, expenseRatio: "15" });
    expect(badExpense.ok).toBe(false);
    if (!badExpense.ok) expect(badExpense.field).toBe("expenseRatio");
  });
});
