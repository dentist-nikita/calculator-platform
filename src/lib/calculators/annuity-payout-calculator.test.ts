import { describe, expect, it } from "vitest";
import { calculateAnnuityPayout, type AnnuityPayoutInput } from "./annuity-payout-calculator";

const BASE_INPUT: AnnuityPayoutInput = {
  mode: "fixed-years",
  startingPrincipal: "500000",
  interestRate: "6",
  yearsToPayout: "10",
  payoutAmount: "5000",
  payoutFrequency: "monthly",
};

describe("calculateAnnuityPayout", () => {
  it("solves for monthly payout over 10 years", () => {
    const res = calculateAnnuityPayout(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 500000 * 0.005 / (1 - 1.005^-120) = 5551.03
    expect(res.result.payoutPerPeriod).toBeCloseTo(5551.03, 1);
    expect(res.result.schedule).toHaveLength(10);
    expect(res.result.schedule[9].endingBalance).toBeCloseTo(0, 1);
  });

  it("solves for payout duration given fixed payout", () => {
    const res = calculateAnnuityPayout({
      ...BASE_INPUT,
      mode: "fixed-payout",
      payoutAmount: "5551.03",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.lastsIndefinitely).toBe(false);
    expect(res.result.yearsToPayout).toBeCloseTo(10, 1);
  });

  it("detects perpetuity when payout <= periodic interest", () => {
    const res = calculateAnnuityPayout({
      ...BASE_INPUT,
      mode: "fixed-payout",
      payoutAmount: "2000", // 500000 * 0.005 = 2500/mo interest
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.lastsIndefinitely).toBe(true);
    expect(res.result.yearsToPayout).toBeNull();
  });

  it("handles 0% interest rate boundary", () => {
    const res = calculateAnnuityPayout({
      ...BASE_INPUT,
      interestRate: "0",
      startingPrincipal: "120000",
      yearsToPayout: "10",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.payoutPerPeriod).toBeCloseTo(1000, 2);
    expect(res.result.totalInterestEarned).toBeCloseTo(0, 2);
  });

  it("rejects invalid principal or years", () => {
    const badP = calculateAnnuityPayout({ ...BASE_INPUT, startingPrincipal: "0" });
    expect(badP.ok).toBe(false);
    if (!badP.ok) expect(badP.field).toBe("startingPrincipal");

    const badY = calculateAnnuityPayout({ ...BASE_INPUT, yearsToPayout: "0" });
    expect(badY.ok).toBe(false);
    if (!badY.ok) expect(badY.field).toBe("yearsToPayout");
  });
});
