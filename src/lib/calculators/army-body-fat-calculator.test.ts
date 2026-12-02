import { describe, expect, it } from "vitest";
import { calculateArmyBodyFat } from "./army-body-fat-calculator";

describe("calculateArmyBodyFat", () => {
  it("computes male AR 600-9 (2023) body fat % and compliance", () => {
    const res = calculateArmyBodyFat({
      unitSystem: "us",
      sex: "male",
      age: "21",
      weightLbs: "165",
      waistInches: "36",
      weightKg: "75",
      waistCm: "91",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // -26.97 - (0.12 * 165) + (1.99 * 36) = -26.97 - 19.8 + 71.64 = 24.87%
    expect(res.result.bodyFatPct).toBeCloseTo(24.87, 4);
    expect(res.result.maxAllowablePct).toBe(22);
    expect(res.result.meetsStandard).toBe(false);
    expect(res.result.ageGroupId).toBe("21-27");
  });

  it("computes female AR 600-9 (2023) body fat % in metric units", () => {
    const res = calculateArmyBodyFat({
      unitSystem: "metric",
      sex: "female",
      age: "28",
      weightLbs: "145",
      waistInches: "30",
      weightKg: "65",
      waistCm: "76.2", // 30 inches
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    const weightLbs = 65 / 0.45359237;
    const expected = -9.15 - 0.015 * weightLbs + 1.27 * 30;
    expect(res.result.bodyFatPct).toBeCloseTo(expected, 4);
    expect(res.result.maxAllowablePct).toBe(34);
    expect(res.result.meetsStandard).toBe(true);
  });

  it("handles age boundaries (17, 20, 27, 40)", () => {
    const age20 = calculateArmyBodyFat({
      unitSystem: "us",
      sex: "male",
      age: "20",
      weightLbs: "180",
      waistInches: "34",
      weightKg: "82",
      waistCm: "86",
    });
    expect(age20.ok).toBe(true);
    if (age20.ok) expect(age20.result.maxAllowablePct).toBe(20);

    const age40 = calculateArmyBodyFat({
      unitSystem: "us",
      sex: "male",
      age: "40",
      weightLbs: "180",
      waistInches: "34",
      weightKg: "82",
      waistCm: "86",
    });
    expect(age40.ok).toBe(true);
    if (age40.ok) expect(age40.result.maxAllowablePct).toBe(26);
  });

  it("rejects non-integer age, out-of-range inputs, and non-physiological combinations", () => {
    const decimalAge = calculateArmyBodyFat({
      unitSystem: "us",
      sex: "male",
      age: "21.5",
      weightLbs: "165",
      waistInches: "34",
      weightKg: "75",
      waistCm: "86",
    });
    expect(decimalAge.ok).toBe(false);
    if (!decimalAge.ok) expect(decimalAge.field).toBe("age");

    const underage = calculateArmyBodyFat({
      unitSystem: "us",
      sex: "male",
      age: "16",
      weightLbs: "165",
      waistInches: "34",
      weightKg: "75",
      waistCm: "86",
    });
    expect(underage.ok).toBe(false);

    const impossibleWaist = calculateArmyBodyFat({
      unitSystem: "us",
      sex: "male",
      age: "25",
      weightLbs: "300",
      waistInches: "20",
      weightKg: "136",
      waistCm: "51",
    });
    expect(impossibleWaist.ok).toBe(false);
  });
});
