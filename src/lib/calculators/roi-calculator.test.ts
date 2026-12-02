import { describe, expect, it } from "vitest";
import { calculateRoi, formatCurrency } from "./roi-calculator";

describe("calculateRoi", () => {
  it("computes simple ROI and annualized ROI in length mode ($1,000 -> $2,000 over 2.5 yr)", () => {
    const res = calculateRoi({
      amountInvested: "1000",
      amountReturned: "2000",
      timeMode: "length",
      investmentLength: "2.5",
      startDate: "2026-12-01",
      endDate: "2030-12-31",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.investmentGain).toBe(1000);
    expect(res.result.simpleRoiPercent).toBeCloseTo(100, 6);
    expect(res.result.annualizedRoiPercent).toBeCloseTo(31.95, 2);
  });

  it("computes simple ROI and annualized ROI in dates mode (2026-12-01 to 2030-12-31)", () => {
    const res = calculateRoi({
      amountInvested: "1000",
      amountReturned: "2000",
      timeMode: "dates",
      investmentLength: "2.5",
      startDate: "2026-12-01",
      endDate: "2030-12-31",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.durationDays).toBe(1491);
    expect(res.result.simpleRoiPercent).toBeCloseTo(100, 6);
    expect(res.result.annualizedRoiPercent).toBeCloseTo(18.49, 2);
  });

  it("handles break-even (0% ROI) and total loss (-100% ROI) boundaries", () => {
    const breakEven = calculateRoi({
      amountInvested: "1000",
      amountReturned: "1000",
      timeMode: "length",
      investmentLength: "3",
      startDate: "2026-01-01",
      endDate: "2027-01-01",
    });
    expect(breakEven.ok).toBe(true);
    if (breakEven.ok) {
      expect(breakEven.result.investmentGain).toBe(0);
      expect(breakEven.result.simpleRoiPercent).toBe(0);
      expect(breakEven.result.annualizedRoiPercent).toBe(0);
    }

    const totalLoss = calculateRoi({
      amountInvested: "1000",
      amountReturned: "0",
      timeMode: "length",
      investmentLength: "2",
      startDate: "2026-01-01",
      endDate: "2027-01-01",
    });
    expect(totalLoss.ok).toBe(true);
    if (totalLoss.ok) {
      expect(totalLoss.result.investmentGain).toBe(-1000);
      expect(totalLoss.result.simpleRoiPercent).toBe(-100);
      expect(totalLoss.result.annualizedRoiPercent).toBe(-100);
    }
  });

  it("rejects zero/negative invested amount, invalid dates, and endDate <= startDate", () => {
    const zeroInvested = calculateRoi({
      amountInvested: "0",
      amountReturned: "2000",
      timeMode: "length",
      investmentLength: "2",
      startDate: "2026-01-01",
      endDate: "2027-01-01",
    });
    expect(zeroInvested.ok).toBe(false);
    if (!zeroInvested.ok) expect(zeroInvested.field).toBe("amountInvested");

    const badOrder = calculateRoi({
      amountInvested: "1000",
      amountReturned: "2000",
      timeMode: "dates",
      investmentLength: "2",
      startDate: "2027-01-01",
      endDate: "2026-01-01",
    });
    expect(badOrder.ok).toBe(false);
    if (!badOrder.ok) expect(badOrder.field).toBe("endDate");

    const rolloverDate = calculateRoi({
      amountInvested: "1000",
      amountReturned: "2000",
      timeMode: "dates",
      investmentLength: "2",
      startDate: "2026-02-30",
      endDate: "2027-01-01",
    });
    expect(rolloverDate.ok).toBe(false);
    if (!rolloverDate.ok) expect(rolloverDate.field).toBe("startDate");
  });

  it("formats currency cleanly", () => {
    expect(formatCurrency(-1000)).toBe("-$1,000.00");
  });
});
