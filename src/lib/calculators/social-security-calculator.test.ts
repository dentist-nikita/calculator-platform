import { describe, expect, it } from "vitest";
import {
  calculateSocialSecurity,
  computeSsaBenefitFactor,
  type SocialSecurityInput,
} from "./social-security-calculator";

const BASE_INPUT: SocialSecurityInput = {
  fraMonthlyBenefit: "2500",
  claimAge1: "62",
  claimAge2: "70",
  lifeExpectancy: "85",
  colaRate: "0",
};

describe("Social Security Calculator", () => {
  it("computes exact SSA early reduction and delayed credit factors for FRA 67", () => {
    expect(computeSsaBenefitFactor(62)).toBeCloseTo(0.7, 6);
    expect(computeSsaBenefitFactor(63)).toBeCloseTo(0.75, 6);
    expect(computeSsaBenefitFactor(64)).toBeCloseTo(0.8, 6);
    expect(computeSsaBenefitFactor(65)).toBeCloseTo(1 - (24 * 5) / 900, 6);
    expect(computeSsaBenefitFactor(66)).toBeCloseTo(1 - (12 * 5) / 900, 6);
    expect(computeSsaBenefitFactor(67)).toBe(1);
    expect(computeSsaBenefitFactor(68)).toBeCloseTo(1.08, 6);
    expect(computeSsaBenefitFactor(69)).toBeCloseTo(1.16, 6);
    expect(computeSsaBenefitFactor(70)).toBeCloseTo(1.24, 6);
  });

  it("compares claiming at 62 vs 70 with 0% COLA and finds break-even age", () => {
    const res = calculateSocialSecurity(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.scenario1.initialMonthlyBenefit).toBeCloseTo(1750, 2);
    expect(res.result.scenario1.cumulativeBenefit).toBeCloseTo(1750 * 12 * 23, 2);
    expect(res.result.scenario2.initialMonthlyBenefit).toBeCloseTo(3100, 2);
    expect(res.result.scenario2.cumulativeBenefit).toBeCloseTo(3100 * 12 * 15, 2);
    expect(res.result.higherLifetimeOption).toBe("age2");
    expect(res.result.breakEvenAge).toBe(81);
    expect(res.result.allAgesTable).toHaveLength(9);
  });

  it("applies annual COLA compounding when colaRate > 0", () => {
    const res = calculateSocialSecurity({ ...BASE_INPUT, colaRate: "2.5" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.scenario1.cumulativeBenefit).toBeGreaterThan(1750 * 12 * 23);
    expect(res.result.scenario2.cumulativeBenefit).toBeGreaterThan(3100 * 12 * 15);
  });

  it("rejects out-of-range claiming ages and invalid life expectancy", () => {
    const badAge1 = calculateSocialSecurity({ ...BASE_INPUT, claimAge1: "61" });
    expect(badAge1.ok).toBe(false);
    if (!badAge1.ok) expect(badAge1.field).toBe("claimAge1");

    const badAge2 = calculateSocialSecurity({ ...BASE_INPUT, claimAge2: "71" });
    expect(badAge2.ok).toBe(false);
    if (!badAge2.ok) expect(badAge2.field).toBe("claimAge2");

    const badLife = calculateSocialSecurity({ ...BASE_INPUT, lifeExpectancy: "70" });
    expect(badLife.ok).toBe(false);
    if (!badLife.ok) expect(badLife.field).toBe("lifeExpectancy");
  });
});
