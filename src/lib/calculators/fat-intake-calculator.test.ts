import { describe, expect, it } from "vitest";
import { calculateFatIntake, type FatIntakeInput } from "./fat-intake-calculator";

const BASE_INPUT: FatIntakeInput = {
  unitSystem: "us",
  age: "30",
  sex: "female",
  heightFeet: "5",
  heightInches: "5",
  weightLbs: "140",
  heightCm: "165",
  weightKg: "63.5",
  activityLevel: "light",
  weightGoal: "maintain",
  formula: "mifflin",
  bodyFatPct: "24",
};

describe("calculateFatIntake", () => {
  it("computes IOM AMDR 20%–35% fat range and saturated fat limits (9 kcal/g)", () => {
    const res = calculateFatIntake(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    const kcal = res.result.targetCalories;
    expect(res.result.amdrMinGrams).toBe(Math.round((kcal * 0.2) / 9));
    expect(res.result.amdrMaxGrams).toBe(Math.round((kcal * 0.35) / 9));
    expect(res.result.saturatedLimit10Grams).toBe(Math.round((kcal * 0.1) / 9));
    expect(res.result.saturatedTargetAha6Grams).toBe(Math.round((kcal * 0.06) / 9));
    expect(res.result.tiers).toHaveLength(4);
  });

  it("supports metric units and weight gain (+500 kcal)", () => {
    const res = calculateFatIntake({
      ...BASE_INPUT,
      unitSystem: "metric",
      weightGoal: "gain",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.targetCalories).toBe(res.result.tdeeKcal + 500);
  });

  it("rejects out-of-range height and weight", () => {
    expect(calculateFatIntake({ ...BASE_INPUT, heightFeet: "9" })).toMatchObject({
      ok: false,
      field: "heightFeet",
    });
    expect(
      calculateFatIntake({ ...BASE_INPUT, unitSystem: "metric", weightKg: "10" }),
    ).toMatchObject({ ok: false, field: "weightKg" });
  });
});
