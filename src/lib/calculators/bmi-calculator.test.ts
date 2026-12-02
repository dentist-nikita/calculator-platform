import { describe, expect, it } from "vitest";
import { calculateBmi, classifyBmi, type BmiInput } from "./bmi-calculator";

const US_DEFAULT: BmiInput = {
  unitSystem: "us",
  heightFeet: "5",
  heightInches: "10",
  weightLbs: "160",
  heightCm: "180",
  weightKg: "65",
};

describe("calculateBmi", () => {
  it("computes US BMI, BMI Prime, Ponderal Index, and healthy weight range", () => {
    const res = calculateBmi(US_DEFAULT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.bmi).toBeCloseTo(22.96, 2);
    expect(res.result.bmiPrime).toBeCloseTo(0.918, 2);
    expect(res.result.ponderalIndex).toBeCloseTo(12.91, 2);
    expect(res.result.category.id).toBe("healthy");
    expect(res.result.category.cdcLabel).toBe("Healthy Weight");
    expect(res.result.healthyWeightMinLbs).toBeCloseTo(128.9, 1);
    expect(res.result.healthyWeightMaxLbs).toBeCloseTo(173.5, 1);
  });

  it("computes Metric BMI accurately", () => {
    const res = calculateBmi({
      ...US_DEFAULT,
      unitSystem: "metric",
      heightCm: "180",
      weightKg: "65",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.bmi).toBeCloseTo(20.06, 2);
    expect(res.result.category.id).toBe("healthy");
    expect(res.result.healthyWeightMinKg).toBeCloseTo(59.94, 2);
    expect(res.result.healthyWeightMaxKg).toBeCloseTo(80.68, 2);
  });

  it("handles 0 inches in US height", () => {
    const res = calculateBmi({
      ...US_DEFAULT,
      heightFeet: "6",
      heightInches: "0",
      weightLbs: "180",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.bmi).toBeCloseTo(24.41, 2);
  });

  it("classifies WHO/CDC boundary thresholds accurately", () => {
    expect(classifyBmi(15.9).id).toBe("severe-thinness");
    expect(classifyBmi(16.0).id).toBe("moderate-thinness");
    expect(classifyBmi(17.5).id).toBe("mild-thinness");
    expect(classifyBmi(18.5).id).toBe("healthy");
    expect(classifyBmi(24.9).id).toBe("healthy");
    expect(classifyBmi(25.0).id).toBe("overweight");
    expect(classifyBmi(30.0).id).toBe("obesity-1");
    expect(classifyBmi(35.0).id).toBe("obesity-2");
    expect(classifyBmi(40.0).id).toBe("obesity-3");
  });

  it("rejects invalid, empty, overlong, and out-of-range inputs", () => {
    const empty = calculateBmi({ ...US_DEFAULT, weightLbs: "  " });
    expect(empty).toEqual({
      ok: false,
      field: "weightLbs",
      error: "Enter a value for Weight (lbs).",
    });

    const overlong = calculateBmi({ ...US_DEFAULT, heightFeet: "1".repeat(33) });
    expect(overlong.ok).toBe(false);
    if (!overlong.ok) expect(overlong.field).toBe("heightFeet");

    const badInches = calculateBmi({ ...US_DEFAULT, heightInches: "12" });
    expect(badInches.ok).toBe(false);
    if (!badInches.ok) expect(badInches.field).toBe("heightInches");

    const negativeWeight = calculateBmi({
      ...US_DEFAULT,
      unitSystem: "metric",
      weightKg: "-5",
    });
    expect(negativeWeight.ok).toBe(false);
    if (!negativeWeight.ok) expect(negativeWeight.field).toBe("weightKg");
  });
});
