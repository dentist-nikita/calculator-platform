import { describe, expect, it } from "vitest";
import { calculateCalories, type CalorieInput } from "./calorie-calculator";

const BASE_CALORIE_INPUT: CalorieInput = {
  unitSystem: "us",
  age: "30",
  sex: "male",
  heightFeet: "5",
  heightInches: "10",
  weightLbs: "170",
  heightCm: "178",
  weightKg: "77",
  activityLevel: "moderate",
  formula: "mifflin",
  bodyFatPct: "20",
  energyUnit: "kcal",
};

describe("calculateCalories", () => {
  it("computes maintenance and weight-change calorie targets for US male moderate activity", () => {
    const res = calculateCalories(BASE_CALORIE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.maintenanceDisplay).toBe(2693);
    expect(res.result.activityMultiplier).toBe(1.55);
    expect(res.result.belowMinimumThreshold).toBe(false);

    const byId = Object.fromEntries(res.result.goals.map((g) => [g.id, g.displayValue]));
    expect(byId["maintenance"]).toBe(2693);
    expect(byId["mild-loss"]).toBe(2443);
    expect(byId["moderate-loss"]).toBe(2193);
    expect(byId["mild-gain"]).toBe(2943);
    expect(byId["moderate-gain"]).toBe(3193);
  });

  it("flags low-calorie threshold when moderate weight loss falls below 1,200 kcal/day for female", () => {
    const res = calculateCalories({
      ...BASE_CALORIE_INPUT,
      unitSystem: "metric",
      age: "28",
      sex: "female",
      heightCm: "165",
      weightKg: "60",
      activityLevel: "sedentary",
      formula: "harris",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.maintenanceDisplay).toBe(1671);
    expect(res.result.minimumThresholdKcal).toBe(1200);
    expect(res.result.belowMinimumThreshold).toBe(true);
  });

  it("supports BMR-only (1.0x) activity level and kJ output", () => {
    const res = calculateCalories({
      ...BASE_CALORIE_INPUT,
      unitSystem: "metric",
      weightKg: "80",
      formula: "katch",
      bodyFatPct: "15",
      activityLevel: "bmr",
      energyUnit: "kj",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.activityMultiplier).toBe(1.0);
    expect(res.result.maintenanceDisplay).toBe(Math.round(1838.8 * 4.184));
  });

  it("propagates validation errors from the BMR core", () => {
    const res = calculateCalories({
      ...BASE_CALORIE_INPUT,
      heightInches: "12",
    });
    expect(res).toEqual({
      ok: false,
      field: "heightInches",
      error: "Enter inches between 0 and 11.9.",
    });
  });
});
