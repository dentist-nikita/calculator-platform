import { describe, expect, it } from "vitest";
import { calculateMargin, formatCurrency, formatPercent } from "./margin-calculator";

describe("calculateMargin", () => {
  it("computes gross profit, gross margin %, and markup % from cost and revenue", () => {
    const res = calculateMargin({
      mode: "cost-revenue",
      cost: "120",
      revenue: "160",
      marginPercent: "25",
      markupPercent: "33.33",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.cost).toBe(120);
    expect(res.result.revenue).toBe(160);
    expect(res.result.grossProfit).toBe(40);
    expect(res.result.grossMarginPercent).toBeCloseTo(25, 6);
    expect(res.result.markupPercent).toBeCloseTo(33.333333, 5);
  });

  it("computes revenue, profit, and markup % from cost and gross margin %", () => {
    const res = calculateMargin({
      mode: "cost-margin",
      cost: "120",
      revenue: "160",
      marginPercent: "25",
      markupPercent: "33.33",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.revenue).toBeCloseTo(160, 6);
    expect(res.result.grossProfit).toBeCloseTo(40, 6);
    expect(res.result.markupPercent).toBeCloseTo(33.333333, 5);
  });

  it("computes revenue, profit, and gross margin % from cost and markup %", () => {
    const res = calculateMargin({
      mode: "cost-markup",
      cost: "120",
      revenue: "160",
      marginPercent: "25",
      markupPercent: "25",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.revenue).toBeCloseTo(150, 6);
    expect(res.result.grossProfit).toBeCloseTo(30, 6);
    expect(res.result.grossMarginPercent).toBeCloseTo(20, 6);
  });

  it("handles zero cost cleanly (100% margin, null markup)", () => {
    const res = calculateMargin({
      mode: "cost-revenue",
      cost: "0",
      revenue: "50",
      marginPercent: "25",
      markupPercent: "25",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.grossProfit).toBe(50);
    expect(res.result.grossMarginPercent).toBe(100);
    expect(res.result.markupPercent).toBeNull();
  });

  it("handles loss scenario when revenue is less than cost", () => {
    const res = calculateMargin({
      mode: "cost-revenue",
      cost: "160",
      revenue: "120",
      marginPercent: "25",
      markupPercent: "25",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.grossProfit).toBe(-40);
    expect(res.result.grossMarginPercent).toBeCloseTo(-33.333333, 5);
    expect(res.result.markupPercent).toBe(-25);
  });

  it("rejects revenue <= 0 in cost-revenue mode", () => {
    const res = calculateMargin({
      mode: "cost-revenue",
      cost: "120",
      revenue: "0",
      marginPercent: "25",
      markupPercent: "25",
    });
    expect(res.ok).toBe(false);
    if (res.ok) return;
    expect(res.field).toBe("revenue");
  });

  it("rejects margin >= 100% in cost-margin mode", () => {
    const res = calculateMargin({
      mode: "cost-margin",
      cost: "120",
      revenue: "160",
      marginPercent: "100",
      markupPercent: "25",
    });
    expect(res.ok).toBe(false);
    if (res.ok) return;
    expect(res.field).toBe("marginPercent");
  });

  it("rejects markup < -100% in cost-markup mode", () => {
    const res = calculateMargin({
      mode: "cost-markup",
      cost: "120",
      revenue: "160",
      marginPercent: "25",
      markupPercent: "-120",
    });
    expect(res.ok).toBe(false);
    if (res.ok) return;
    expect(res.field).toBe("markupPercent");
  });

  it("rejects over-long or non-numeric inputs", () => {
    const res = calculateMargin({
      mode: "cost-revenue",
      cost: "abc",
      revenue: "160",
      marginPercent: "25",
      markupPercent: "25",
    });
    expect(res.ok).toBe(false);
    if (res.ok) return;
    expect(res.field).toBe("cost");

    const longRes = calculateMargin({
      mode: "cost-revenue",
      cost: "1".repeat(33),
      revenue: "160",
      marginPercent: "25",
      markupPercent: "25",
    });
    expect(longRes.ok).toBe(false);
    if (longRes.ok) return;
    expect(longRes.field).toBe("cost");
  });

  it("formats currency and percent cleanly", () => {
    expect(formatCurrency(160)).toBe("$160.00");
    expect(formatPercent(33.3333)).toBe("33.33%");
  });
});
