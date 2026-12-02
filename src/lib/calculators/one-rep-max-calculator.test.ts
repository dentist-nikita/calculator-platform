import { describe, expect, it } from "vitest";
import { calculateOneRepMax } from "./one-rep-max-calculator";

describe("calculateOneRepMax", () => {
  it("computes Epley, Brzycki, and Lombardi for 225 lbs x 5 reps", () => {
    const res = calculateOneRepMax({
      unit: "lbs",
      formula: "epley",
      weight: "225",
      reps: "5",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // Epley: 225 * (1 + 5/30) = 262.5
    // Brzycki: 225 * (36 / 32) = 253.125
    // Lombardi: 225 * 5^0.10 = 264.294...
    expect(res.result.formulas[0].oneRepMax).toBeCloseTo(262.5, 4);
    expect(res.result.formulas[1].oneRepMax).toBeCloseTo(253.125, 4);
    expect(res.result.formulas[2].oneRepMax).toBeCloseTo(225 * Math.pow(5, 0.1), 4);
    expect(res.result.primaryOneRepMax).toBeCloseTo(262.5, 4);
    expect(res.result.highRepWarning).toBe(false);
    expect(res.result.percentages).toHaveLength(11);
  });

  it("returns exact lifted weight when reps = 1", () => {
    const res = calculateOneRepMax({
      unit: "kg",
      formula: "brzycki",
      weight: "140",
      reps: "1",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.primaryOneRepMax).toBe(140);
    expect(res.result.formulas.every((f) => f.oneRepMax === 140)).toBe(true);
  });

  it("flags highRepWarning when reps > 10", () => {
    const res = calculateOneRepMax({
      unit: "lbs",
      formula: "lombardi",
      weight: "135",
      reps: "15",
    });
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.result.highRepWarning).toBe(true);
  });

  it("rejects fractional reps and out-of-range weights", () => {
    const fracReps = calculateOneRepMax({
      unit: "lbs",
      formula: "epley",
      weight: "200",
      reps: "5.5",
    });
    expect(fracReps.ok).toBe(false);
    if (!fracReps.ok) expect(fracReps.field).toBe("reps");

    const zeroWeight = calculateOneRepMax({
      unit: "kg",
      formula: "epley",
      weight: "0",
      reps: "5",
    });
    expect(zeroWeight.ok).toBe(false);
    if (!zeroWeight.ok) expect(zeroWeight.field).toBe("weight");
  });
});
