import { describe, expect, it } from "vitest";
import {
  calculateCarbohydrates,
  type CarbohydrateInput,
} from "./carbohydrate-calculator";

const BASE_INPUT: CarbohydrateInput = {
  unitSystem: "us",
  age: "30",
  sex: "male",
  heightFeet: "5",
  heightInches: "10",
  weightLbs: "170",
  heightCm: "178",
  weightKg: "77",
  activityLevel: "moderate",
  weightGoal: "maintain",
  formula: "mifflin",
  bodyFatPct: "20",
};

describe("calculateCarbohydrates", () => {
  it("computes AMDR 45%–65% carb range, fiber, and sugar limit for US inputs", () => {
    const res = calculateCarbohydrates(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.targetCalories).toBeGreaterThan(2000);
    expect(res.result.amdrMinGrams).toBe(Math.round((res.result.targetCalories * 0.45) / 4));
    expect(res.result.amdrMaxGrams).toBe(Math.round((res.result.targetCalories * 0.65) / 4));
    expect(res.result.rdaMinGrams).toBe(130);
    expect(res.result.tiers).toHaveLength(5);
  });

  it("supports metric units and weight-loss goal (-500 kcal)", () => {
    const res = calculateCarbohydrates({
      ...BASE_INPUT,
      unitSystem: "metric",
      heightCm: "165",
      weightKg: "60",
      sex: "female",
      activityLevel: "light",
      weightGoal: "loss",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.targetCalories).toBe(res.result.tdeeKcal - 500);
    expect(res.result.addedSugarLimitGrams).toBe(
      Math.round((res.result.targetCalories * 0.1) / 4),
    );
  });

  it("flags safety floor when target calories drop below 1200 kcal", () => {
    const res = calculateCarbohydrates({
      ...BASE_INPUT,
      unitSystem: "metric",
      age: "70",
      sex: "female",
      heightCm: "150",
      weightKg: "45",
      activityLevel: "sedentary",
      weightGoal: "loss",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.belowSafetyFloor).toBe(true);
  });

  it("rejects invalid age and weight inputs", () => {
    expect(calculateCarbohydrates({ ...BASE_INPUT, age: "10" })).toMatchObject({
      ok: false,
      field: "age",
    });
    expect(calculateCarbohydrates({ ...BASE_INPUT, weightLbs: "0" })).toMatchObject({
      ok: false,
      field: "weightLbs",
    });
  });
});
