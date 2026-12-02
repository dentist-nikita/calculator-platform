import { describe, expect, it } from "vitest";
import { calculateBac, type BacInput } from "./bac-calculator";

const BASE_INPUT: BacInput = {
  sex: "male",
  weightUnit: "lbs",
  bodyWeight: "170",
  alcoholInputMode: "drinks",
  standardDrinks: "3",
  alcoholGrams: "42",
  hoursElapsed: "2",
};

describe("calculateBac", () => {
  it("computes Widmark BAC% and time to 0.00% for male in US lbs", () => {
    const res = calculateBac(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 3 drinks = 42 g; 170 lbs = 77.1107 kg = 77110.7 g; r = 0.68
    // peak = (42 / (77110.7 * 0.68)) * 100 ≈ 0.0801%
    // after 2h: 0.0801 - 0.030 = 0.0501%
    expect(res.result.alcoholGrams).toBe(42);
    expect(res.result.peakBacPercent).toBeCloseTo(0.0801, 3);
    expect(res.result.estimatedBacPercent).toBeCloseTo(0.0501, 3);
    expect(res.result.aboveUsLegalLimit).toBe(false);
    expect(res.result.hoursToZeroFromNow).toBeCloseTo(0.0501 / 0.015, 1);
  });

  it("computes higher BAC% for female using r = 0.55 and metric kg", () => {
    const res = calculateBac({
      ...BASE_INPUT,
      sex: "female",
      weightUnit: "kg",
      bodyWeight: "60",
      alcoholInputMode: "grams",
      alcoholGrams: "42",
      hoursElapsed: "1",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // peak = (42 / (60000 * 0.55)) * 100 = 0.1273%
    // after 1h = 0.1123% (>= 0.08%)
    expect(res.result.peakBacPercent).toBeCloseTo(0.1273, 3);
    expect(res.result.estimatedBacPercent).toBeCloseTo(0.1123, 3);
    expect(res.result.aboveUsLegalLimit).toBe(true);
  });

  it("clamps estimated BAC at 0.00% when enough hours have elapsed", () => {
    const res = calculateBac({
      ...BASE_INPUT,
      standardDrinks: "1",
      hoursElapsed: "5",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.estimatedBacPercent).toBe(0);
    expect(res.result.hoursToZeroFromNow).toBe(0);
  });

  it("rejects out-of-range weight, negative drinks, and invalid hours", () => {
    const badWeight = calculateBac({ ...BASE_INPUT, bodyWeight: "20" });
    expect(badWeight.ok).toBe(false);
    if (!badWeight.ok) expect(badWeight.field).toBe("bodyWeight");

    const badDrinks = calculateBac({ ...BASE_INPUT, standardDrinks: "-1" });
    expect(badDrinks.ok).toBe(false);
    if (!badDrinks.ok) expect(badDrinks.field).toBe("standardDrinks");

    const badHours = calculateBac({ ...BASE_INPUT, hoursElapsed: "60" });
    expect(badHours.ok).toBe(false);
    if (!badHours.ok) expect(badHours.field).toBe("hoursElapsed");
  });
});
