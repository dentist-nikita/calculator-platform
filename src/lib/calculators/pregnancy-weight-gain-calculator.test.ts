import { describe, expect, it } from "vitest";
import {
  calculatePregnancyWeightGain,
  type PregnancyWeightGainInput,
} from "./pregnancy-weight-gain-calculator";

const BASE_US: PregnancyWeightGainInput = {
  unitSystem: "us",
  pregnancyType: "singleton",
  currentWeek: "20",
  heightFeet: "5",
  heightInches: "5",
  preWeightLbs: "135",
  currentWeightLbs: "145",
  heightCm: "165",
  preWeightKg: "61",
  currentWeightKg: "66",
};

describe("calculatePregnancyWeightGain", () => {
  it("computes normal-weight singleton IOM 2009 target and Week 20 interpolated range", () => {
    const res = calculatePregnancyWeightGain(BASE_US);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 5'5" = 65 in = 1.651 m; 135 lbs = 61.235 kg; BMI ≈ 22.46 (Normal)
    expect(res.result.prePregnancyBmi).toBeCloseTo(22.46, 1);
    expect(res.result.bmiCategoryId).toBe("normal");
    expect(res.result.totalRecommendedMinLbs).toBe(25);
    expect(res.result.totalRecommendedMaxLbs).toBe(35);
    expect(res.result.actualGainLbs).toBe(10);
    // Week 20: 1.1 + (25-1.1)*(7/27) ≈ 7.30 to 4.4 + (35-4.4)*(7/27) ≈ 12.33
    expect(res.result.currentWeekMinLbs).toBeCloseTo(7.3, 1);
    expect(res.result.currentWeekMaxLbs).toBeCloseTo(12.33, 1);
    expect(res.result.statusLabel).toBe("Within recommended range");
  });

  it("computes metric twin pregnancy targets for overweight BMI", () => {
    const res = calculatePregnancyWeightGain({
      ...BASE_US,
      unitSystem: "metric",
      pregnancyType: "twins",
      currentWeek: "40",
      heightCm: "165",
      preWeightKg: "75",
      currentWeightKg: "92",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // BMI = 75 / 1.65^2 = 27.55 (Overweight)
    expect(res.result.bmiCategoryId).toBe("overweight");
    expect(res.result.totalRecommendedMinLbs).toBe(31);
    expect(res.result.totalRecommendedMaxLbs).toBe(50);
    expect(res.result.totalRecommendedMinKg).toBe(14.1);
    expect(res.result.totalRecommendedMaxKg).toBe(22.7);
    expect(res.result.actualGainKg).toBe(17);
  });

  it("handles underweight twin pregnancy without inventing an IOM guideline", () => {
    const res = calculatePregnancyWeightGain({
      ...BASE_US,
      pregnancyType: "twins",
      heightFeet: "5",
      heightInches: "6",
      preWeightLbs: "105",
      currentWeightLbs: "115",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.bmiCategoryId).toBe("underweight");
    expect(res.result.hasOfficialGuideline).toBe(false);
    expect(res.result.statusLabel).toBe("Individualized clinical guidance");
  });

  it("rejects out-of-range weeks and invalid weights", () => {
    const badWeek = calculatePregnancyWeightGain({ ...BASE_US, currentWeek: "41" });
    expect(badWeek.ok).toBe(false);
    if (!badWeek.ok) expect(badWeek.field).toBe("currentWeek");

    const badWeight = calculatePregnancyWeightGain({ ...BASE_US, preWeightLbs: "abc" });
    expect(badWeight.ok).toBe(false);
    if (!badWeight.ok) expect(badWeight.field).toBe("preWeightLbs");
  });
});
