import { describe, expect, it } from "vitest";
import { calculateMacros, type MacroInput } from "./macro-calculator";

const BASE_MACRO_INPUT: MacroInput = {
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
  macroPreset: "balanced",
  proteinPct: "30",
  carbsPct: "40",
  fatPct: "30",
  formula: "mifflin",
  bodyFatPct: "20",
};

describe("calculateMacros", () => {
  it("computes balanced macro grams and calories for maintenance", () => {
    const res = calculateMacros(BASE_MACRO_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // TDEE ≈ 2692.90 -> 2693 kcal/day
    expect(res.result.targetCalories).toBe(2693);
    expect(res.result.belowMinimumCaution).toBe(false);

    // Balanced: 25% P (673 kcal -> 168g), 45% C (1212 kcal -> 303g), 30% F (808 kcal -> 90g)
    expect(res.result.macros.proteinPct).toBe(25);
    expect(res.result.macros.proteinGrams).toBe(168);
    expect(res.result.macros.carbsGrams).toBe(303);
    expect(res.result.macros.fatGrams).toBe(90);
    expect(res.result.presetComparison).toHaveLength(3);
  });

  it("computes weight loss (-500 kcal) with high-protein preset in metric units", () => {
    const res = calculateMacros({
      ...BASE_MACRO_INPUT,
      unitSystem: "metric",
      age: "28",
      sex: "female",
      heightCm: "165",
      weightKg: "60",
      activityLevel: "light",
      weightGoal: "loss",
      macroPreset: "high-protein",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // BMR = 1330.25, TDEE = 1829.09, Target = 1329 kcal
    expect(res.result.targetCalories).toBe(1329);
    expect(res.result.macros.proteinGrams).toBe(133);
    expect(res.result.macros.carbsGrams).toBe(116);
    expect(res.result.macros.fatGrams).toBe(37);
  });

  it("supports custom macro percentages summing to 100%", () => {
    const res = calculateMacros({
      ...BASE_MACRO_INPUT,
      macroPreset: "custom",
      proteinPct: "35",
      carbsPct: "40",
      fatPct: "25",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.macros.proteinPct).toBe(35);
    expect(res.result.macros.carbsPct).toBe(40);
    expect(res.result.macros.fatPct).toBe(25);
    expect(res.result.presetComparison).toHaveLength(4);
  });

  it("rejects custom macro percentages that do not sum to 100%", () => {
    const res = calculateMacros({
      ...BASE_MACRO_INPUT,
      macroPreset: "custom",
      proteinPct: "40",
      carbsPct: "40",
      fatPct: "30",
    });
    expect(res).toEqual({
      ok: false,
      field: "fatPct",
      error: "Macro percentages must add up to 100% (currently 110%).",
    });
  });

  it("rejects extreme deficit below 600 kcal/day", () => {
    const res = calculateMacros({
      ...BASE_MACRO_INPUT,
      unitSystem: "metric",
      age: "65",
      sex: "female",
      heightCm: "145",
      weightKg: "35",
      activityLevel: "bmr",
      weightGoal: "loss",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("weightGoal");
    }
  });
});
