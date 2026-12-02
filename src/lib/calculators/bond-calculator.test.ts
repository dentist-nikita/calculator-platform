import { describe, expect, it } from "vitest";
import { calculateBond, type BondInput } from "./bond-calculator";

const BASE: BondInput = {
  mode: "solve",
  solveFor: "price",
  bondPrice: "97.33",
  faceValue: "100",
  yieldToMaturity: "6",
  yearsToMaturity: "3",
  couponValue: "5",
  couponUnit: "%",
  couponFrequency: "annually",
  settlementDate: "2026-12-01",
  maturityDate: "2029-11-27",
  dayCount: "30/360",
};

describe("calculateBond", () => {
  it("computes bond price accurately from face value, coupon, yield, and maturity", () => {
    const res = calculateBond(BASE);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 5/1.06 + 5/1.06^2 + 105/1.06^3 = 97.326988...
    expect(res.result.price).toBeCloseTo(97.32699, 4);
    expect(res.result.priceStatus).toBe("Discount");
  });

  it("solves yield to maturity and time to maturity as inverse of price", () => {
    const priceRes = calculateBond(BASE);
    expect(priceRes.ok).toBe(true);
    if (!priceRes.ok) return;

    const ytmRes = calculateBond({
      ...BASE,
      solveFor: "yield",
      bondPrice: priceRes.result.price.toFixed(6),
    });
    expect(ytmRes.ok).toBe(true);
    if (!ytmRes.ok) return;
    expect(ytmRes.result.yieldToMaturityPercent).toBeCloseTo(6, 3);

    const yearsRes = calculateBond({
      ...BASE,
      solveFor: "years",
      bondPrice: priceRes.result.price.toFixed(6),
    });
    expect(yearsRes.ok).toBe(true);
    if (!yearsRes.ok) return;
    expect(yearsRes.result.yearsToMaturity).toBeCloseTo(3, 2);
  });

  it("computes par bond when coupon rate equals yield", () => {
    const res = calculateBond({ ...BASE, yieldToMaturity: "5" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.price).toBeCloseTo(100, 4);
    expect(res.result.priceStatus).toBe("Par");
  });

  it("computes clean price, dirty price, and accrued interest between coupon dates", () => {
    const res = calculateBond({
      ...BASE,
      mode: "dirty",
      couponFrequency: "semiannually",
      settlementDate: "2026-12-01",
      maturityDate: "2029-11-27",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.accruedInterest).toBeGreaterThan(0);
    expect(res.result.dirtyPrice).toBeCloseTo(res.result.price + res.result.accruedInterest, 4);
    expect(res.result.remainingCoupons).toBe(6);
  });

  it("rejects zero face value and maturity date on or before settlement date", () => {
    const zeroFace = calculateBond({ ...BASE, faceValue: "0" });
    expect(zeroFace.ok).toBe(false);
    if (!zeroFace.ok) expect(zeroFace.field).toBe("faceValue");

    const badMat = calculateBond({
      ...BASE,
      mode: "dirty",
      maturityDate: "2026-12-01",
    });
    expect(badMat.ok).toBe(false);
    if (!badMat.ok) expect(badMat.field).toBe("maturityDate");
  });
});
