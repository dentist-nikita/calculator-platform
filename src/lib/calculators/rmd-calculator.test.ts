import { describe, expect, it } from "vitest";
import { calculateRmd, getRmdStartAge, getUniformLifetimeFactor, type RmdInput } from "./rmd-calculator";

const BASE_INPUT: RmdInput = {
  birthYear: "1951",
  rmdYear: "2026",
  accountBalance: "300000",
  spouseSoleBeneficiary: "no",
  spouseBirthYear: "1953",
  estimatedReturn: "5",
};

describe("calculateRmd", () => {
  it("computes 2026 RMD for 1951 birth year (age 75, factor 24.6)", () => {
    const res = calculateRmd(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.ageInRmdYear).toBe(75);
    expect(res.result.rmdStartAge).toBe(73);
    expect(res.result.rmdRequiredThisYear).toBe(true);
    expect(res.result.distributionPeriod).toBe(24.6);
    expect(res.result.rmdAmount).toBeCloseTo(300000 / 24.6, 2);
  });

  it("applies SECURE 2.0 age 73 and age 75 thresholds", () => {
    expect(getRmdStartAge(1950)).toBe(72);
    expect(getRmdStartAge(1951)).toBe(73);
    expect(getRmdStartAge(1959)).toBe(73);
    expect(getRmdStartAge(1960)).toBe(75);

    const notYet = calculateRmd({
      ...BASE_INPUT,
      birthYear: "1955",
      rmdYear: "2026", // age 71 < 73
    });
    expect(notYet.ok).toBe(true);
    if (!notYet.ok) return;
    expect(notYet.result.rmdRequiredThisYear).toBe(false);
    expect(notYet.result.rmdAmount).toBe(0);
    expect(notYet.result.firstRmdYear).toBe(2028);
  });

  it("flags Table II applicability when sole beneficiary spouse is > 10 years younger", () => {
    const res = calculateRmd({
      ...BASE_INPUT,
      spouseSoleBeneficiary: "yes",
      spouseBirthYear: "1965", // 14 years younger
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.usesTableII).toBe(true);
  });

  it("caps Uniform Lifetime Table factor at 2.0 for age 120+", () => {
    expect(getUniformLifetimeFactor(120)).toBe(2.0);
    expect(getUniformLifetimeFactor(124)).toBe(2.0);
  });

  it("rejects invalid birth year or balance", () => {
    const badBirth = calculateRmd({ ...BASE_INPUT, birthYear: "1890" });
    expect(badBirth.ok).toBe(false);
    if (!badBirth.ok) expect(badBirth.field).toBe("birthYear");

    const badBal = calculateRmd({ ...BASE_INPUT, accountBalance: "-100" });
    expect(badBal.ok).toBe(false);
    if (!badBal.ok) expect(badBal.field).toBe("accountBalance");
  });
});
