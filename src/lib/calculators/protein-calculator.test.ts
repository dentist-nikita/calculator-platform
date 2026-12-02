import { describe, expect, it } from "vitest";
import { calculateProtein, type ProteinInput } from "./protein-calculator";

const BASE_INPUT: ProteinInput = {
  unitSystem: "metric",
  age: "28",
  sex: "male",
  heightFeet: "5",
  heightInches: "10",
  weightLbs: "170",
  heightCm: "178",
  weightKg: "75",
  activityLevel: "moderate",
  weightGoal: "maintain",
  formula: "mifflin",
  bodyFatPct: "18",
};

describe("calculateProtein", () => {
  it("computes RDA (0.8 g/kg), activity range, and AMDR range for 75 kg", () => {
    const res = calculateProtein(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.weightKg).toBe(75);
    expect(res.result.rdaGrams).toBe(60); // 75 * 0.8 = 60
    expect(res.result.recommendedMinGrams).toBe(90); // 75 * 1.2
    expect(res.result.recommendedMaxGrams).toBe(113); // Math.round(75 * 1.5)
    expect(res.result.references).toHaveLength(4);
  });

  it("raises protein floor during weight loss to preserve lean mass", () => {
    const res = calculateProtein({
      ...BASE_INPUT,
      activityLevel: "sedentary",
      weightGoal: "loss",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 75 * 1.2 = 90 min, 75 * 1.8 = 135 max
    expect(res.result.recommendedMinGrams).toBe(90);
    expect(res.result.recommendedMaxGrams).toBe(135);
  });

  it("supports US units and Katch-McArdle formula", () => {
    const res = calculateProtein({
      ...BASE_INPUT,
      unitSystem: "us",
      formula: "katch",
      bodyFatPct: "20",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.formulaLabel).toContain("Katch-McArdle");
  });

  it("rejects invalid body fat % in Katch-McArdle mode and invalid age", () => {
    expect(
      calculateProtein({ ...BASE_INPUT, formula: "katch", bodyFatPct: "85" }),
    ).toMatchObject({ ok: false, field: "bodyFatPct" });

    expect(calculateProtein({ ...BASE_INPUT, age: "abc" })).toMatchObject({
      ok: false,
      field: "age",
    });
  });
});
