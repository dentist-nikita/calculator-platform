import { describe, expect, it } from "vitest";
import { calculateTdee, type TdeeInput } from "./tdee-calculator";

const BASE_US_INPUT: TdeeInput = {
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

describe("calculateTdee", () => {
  it("computes US Mifflin-St Jeor TDEE and cutting/bulking targets for ordinary input", () => {
    const res = calculateTdee(BASE_US_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // BMR = 1737.357 kcal/day; Moderate (1.55x) = 2692.90 -> 2693 kcal/day
    expect(res.result.bmrDisplayValue).toBe(1737);
    expect(res.result.displayValue).toBe(2693);
    expect(res.result.activityMultiplier).toBe(1.55);
    expect(res.result.unitLabel).toBe("kcal/day");

    const byId = Object.fromEntries(
      res.result.goalEstimates.map((item) => [item.id, item.displayValue])
    );
    expect(byId.maintain).toBe(2693);
    expect(byId["mild-cut"]).toBe(2443);
    expect(byId.cut).toBe(2193);
    expect(byId["mild-bulk"]).toBe(2943);
    expect(byId.bulk).toBe(3193);
  });

  it("computes Metric Katch-McArdle TDEE in kilojoules", () => {
    const res = calculateTdee({
      ...BASE_US_INPUT,
      unitSystem: "metric",
      age: "28",
      sex: "female",
      heightCm: "165",
      weightKg: "60",
      activityLevel: "sedentary",
      formula: "katch",
      bodyFatPct: "22",
      energyUnit: "kj",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // LBM = 46.8 kg, BMR = 1380.88 kcal, TDEE = 1657.056 kcal * 4.184 = 6933.12 kJ
    expect(res.result.leanBodyMassKg).toBeCloseTo(46.8, 4);
    expect(res.result.displayValue).toBe(6933);
    expect(res.result.unitLabel).toBe("kJ/day");
  });

  it("supports BMR-only (1.0x) boundary activity level", () => {
    const res = calculateTdee({
      ...BASE_US_INPUT,
      activityLevel: "bmr",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.displayValue).toBe(res.result.bmrDisplayValue);
  });

  it("rejects out-of-range age and invalid body fat %", () => {
    const badAge = calculateTdee({ ...BASE_US_INPUT, age: "12" });
    expect(badAge).toEqual({
      ok: false,
      field: "age",
      error: "Enter an age between 15 and 100 years.",
    });

    const badBf = calculateTdee({
      ...BASE_US_INPUT,
      formula: "katch",
      bodyFatPct: "85",
    });
    expect(badBf).toEqual({
      ok: false,
      field: "bodyFatPct",
      error: "Enter body fat between 3% and 70%.",
    });
  });

  it("rejects invalid US height and metric weight", () => {
    const badHeight = calculateTdee({ ...BASE_US_INPUT, heightFeet: "9" });
    expect(badHeight.ok).toBe(false);
    if (!badHeight.ok) expect(badHeight.field).toBe("heightFeet");

    const badWeight = calculateTdee({
      ...BASE_US_INPUT,
      unitSystem: "metric",
      weightKg: "10",
    });
    expect(badWeight.ok).toBe(false);
    if (!badWeight.ok) expect(badWeight.field).toBe("weightKg");
  });
});
