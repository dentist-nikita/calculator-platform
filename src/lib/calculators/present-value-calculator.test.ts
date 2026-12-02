import { describe, expect, it } from "vitest";
import { calculatePresentValue, type PresentValueInput } from "./present-value-calculator";

const LUMP_SUM_BASE: PresentValueInput = {
  mode: "lump-sum",
  futureValue: "1000",
  periodicDeposit: "100",
  numberOfPeriods: "10",
  interestRate: "6",
  depositTiming: "beginning",
};

describe("calculatePresentValue", () => {
  it("computes present value of a future lump sum", () => {
    const res = calculatePresentValue(LUMP_SUM_BASE);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.presentValue).toBeCloseTo(1000 / Math.pow(1.06, 10), 2);
    expect(res.result.totalDiscount).toBeCloseTo(1000 - res.result.presentValue, 2);
  });

  it("computes present value of an annuity due (beginning) and ordinary annuity (end)", () => {
    const due = calculatePresentValue({ ...LUMP_SUM_BASE, mode: "annuity", depositTiming: "beginning" });
    expect(due.ok).toBe(true);
    if (!due.ok) return;
    const expectedDue = 100 * ((1 - Math.pow(1.06, -10)) / 0.06) * 1.06;
    expect(due.result.presentValue).toBeCloseTo(expectedDue, 2);
    expect(due.result.schedule[9].cumulativePresentValue).toBeCloseTo(expectedDue, 2);

    const ord = calculatePresentValue({ ...LUMP_SUM_BASE, mode: "annuity", depositTiming: "end" });
    expect(ord.ok).toBe(true);
    if (!ord.ok) return;
    const expectedOrd = 100 * ((1 - Math.pow(1.06, -10)) / 0.06);
    expect(ord.result.presentValue).toBeCloseTo(expectedOrd, 2);
  });

  it("handles 0% discount rate boundary", () => {
    const res = calculatePresentValue({
      ...LUMP_SUM_BASE,
      mode: "annuity",
      interestRate: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.presentValue).toBe(1000);
    expect(res.result.totalDiscount).toBe(0);
  });

  it("rejects zero future value, zero deposit, and invalid periods", () => {
    const zeroFv = calculatePresentValue({ ...LUMP_SUM_BASE, futureValue: "0" });
    expect(zeroFv.ok).toBe(false);
    if (!zeroFv.ok) expect(zeroFv.field).toBe("futureValue");

    const zeroPmt = calculatePresentValue({
      ...LUMP_SUM_BASE,
      mode: "annuity",
      periodicDeposit: "0",
    });
    expect(zeroPmt.ok).toBe(false);
    if (!zeroPmt.ok) expect(zeroPmt.field).toBe("periodicDeposit");

    const badPeriods = calculatePresentValue({ ...LUMP_SUM_BASE, numberOfPeriods: "0" });
    expect(badPeriods.ok).toBe(false);
    if (!badPeriods.ok) expect(badPeriods.field).toBe("numberOfPeriods");
  });
});
