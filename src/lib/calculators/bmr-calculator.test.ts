import { describe, expect, it } from "vitest";
import { calculateBmr, type BmrInput } from "./bmr-calculator";

const BASE_US_INPUT: BmrInput = {
  unitSystem: "us",
  age: "30",
  sex: "male",
  heightFeet: "5",
  heightInches: "10",
  weightLbs: "170",
  heightCm: "178",
  weightKg: "77",
  formula: "mifflin",
  bodyFatPct: "20",
  energyUnit: "kcal",
};

describe("calculateBmr", () => {
  it("computes Mifflin-St Jeor BMR accurately for US male default", () => {
    const res = calculateBmr(BASE_US_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.displayValue).toBe(1737);
    expect(res.result.unitLabel).toBe("kcal/day");
    expect(res.result.activityTable).toHaveLength(5);
    expect(res.result.activityTable[0].id).toBe("sedentary");
    expect(res.result.activityTable[0].displayValue).toBe(2085);
  });

  it("computes Revised Harris-Benedict BMR accurately for metric female", () => {
    const res = calculateBmr({
      ...BASE_US_INPUT,
      unitSystem: "metric",
      age: "28",
      sex: "female",
      heightCm: "165",
      weightKg: "60",
      formula: "harris",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.displayValue).toBe(1392);
    expect(res.result.formulaLabel).toContain("Harris-Benedict");
  });

  it("computes Katch-McArdle BMR from lean body mass and converts to kJ", () => {
    const res = calculateBmr({
      ...BASE_US_INPUT,
      unitSystem: "metric",
      weightKg: "80",
      formula: "katch",
      bodyFatPct: "15",
      energyUnit: "kj",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.leanBodyMassKg).toBeCloseTo(68, 5);
    expect(res.result.bmrKcal).toBeCloseTo(1838.8, 3);
    expect(res.result.displayValue).toBe(Math.round(1838.8 * 4.184));
    expect(res.result.unitLabel).toBe("kJ/day");
  });

  it("handles boundary values (age 15 and 100, inches 0, body fat 3% and 70%)", () => {
    const minBoundary = calculateBmr({
      ...BASE_US_INPUT,
      unitSystem: "us",
      age: "15",
      heightFeet: "3",
      heightInches: "0",
      weightLbs: "55",
    });
    expect(minBoundary.ok).toBe(true);

    const maxBoundary = calculateBmr({
      ...BASE_US_INPUT,
      unitSystem: "metric",
      age: "100",
      heightCm: "250",
      weightKg: "350",
      formula: "katch",
      bodyFatPct: "70",
    });
    expect(maxBoundary.ok).toBe(true);
  });

  it("rejects invalid age, height, weight, and body fat inputs without silent clamping", () => {
    const badAge = calculateBmr({ ...BASE_US_INPUT, age: "14" });
    expect(badAge).toEqual({
      ok: false,
      field: "age",
      error: "Enter an age between 15 and 100 years.",
    });

    const badTextAge = calculateBmr({ ...BASE_US_INPUT, age: "abc" });
    expect(badTextAge.ok).toBe(false);
    if (!badTextAge.ok) expect(badTextAge.field).toBe("age");

    const badInches = calculateBmr({ ...BASE_US_INPUT, heightInches: "12" });
    expect(badInches).toEqual({
      ok: false,
      field: "heightInches",
      error: "Enter inches between 0 and 11.9.",
    });

    const badFeet = calculateBmr({ ...BASE_US_INPUT, heightFeet: "9" });
    expect(badFeet.ok).toBe(false);
    if (!badFeet.ok) expect(badFeet.field).toBe("heightFeet");

    const badLbs = calculateBmr({ ...BASE_US_INPUT, weightLbs: "40" });
    expect(badLbs.ok).toBe(false);
    if (!badLbs.ok) expect(badLbs.field).toBe("weightLbs");

    const badCm = calculateBmr({
      ...BASE_US_INPUT,
      unitSystem: "metric",
      heightCm: "89",
    });
    expect(badCm.ok).toBe(false);
    if (!badCm.ok) expect(badCm.field).toBe("heightCm");

    const badKg = calculateBmr({
      ...BASE_US_INPUT,
      unitSystem: "metric",
      weightKg: "351",
    });
    expect(badKg.ok).toBe(false);
    if (!badKg.ok) expect(badKg.field).toBe("weightKg");

    const badBodyFat = calculateBmr({
      ...BASE_US_INPUT,
      formula: "katch",
      bodyFatPct: "75",
    });
    expect(badBodyFat).toEqual({
      ok: false,
      field: "bodyFatPct",
      error: "Enter body fat between 3% and 70%.",
    });
  });

  it("rejects inputs exceeding 32 characters", () => {
    const overlong = calculateBmr({
      ...BASE_US_INPUT,
      age: "1".repeat(33),
    });
    expect(overlong.ok).toBe(false);
    if (!overlong.ok) expect(overlong.field).toBe("age");
  });
});
