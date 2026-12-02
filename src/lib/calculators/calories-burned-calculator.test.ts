import { describe, expect, it } from "vitest";
import { calculateCaloriesBurned } from "./calories-burned-calculator";

describe("calculateCaloriesBurned", () => {
  it("computes MET-based calories burned in metric units", () => {
    const res = calculateCaloriesBurned({
      unitSystem: "metric",
      activityId: "running-6mph", // MET 9.8
      customMet: "5.0",
      weightLbs: "160",
      weightKg: "70",
      durationMinutes: "30",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // (9.8 * 3.5 * 70) / 200 = 12.005 kcal/min -> 360.15 kcal for 30 min
    expect(res.result.caloriesPerMinute).toBeCloseTo(12.005, 4);
    expect(res.result.caloriesBurned).toBeCloseTo(360.15, 3);
    expect(res.result.breakdown).toHaveLength(5);
  });

  it("supports custom MET values and US weight units", () => {
    const res = calculateCaloriesBurned({
      unitSystem: "us",
      activityId: "custom",
      customMet: "8.0",
      weightLbs: "154.32358", // ~70 kg
      weightKg: "70",
      durationMinutes: "60",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.met).toBe(8.0);
    expect(res.result.caloriesBurned).toBeCloseTo(8.0 * 3.5 * 70 / 200 * 60, 1);
  });

  it("rejects out-of-range duration, weight, and custom MET", () => {
    const zeroDur = calculateCaloriesBurned({
      unitSystem: "us",
      activityId: "walking-brisk",
      customMet: "5.0",
      weightLbs: "160",
      weightKg: "72",
      durationMinutes: "0",
    });
    expect(zeroDur.ok).toBe(false);
    if (!zeroDur.ok) expect(zeroDur.field).toBe("durationMinutes");

    const badMet = calculateCaloriesBurned({
      unitSystem: "us",
      activityId: "custom",
      customMet: "30",
      weightLbs: "160",
      weightKg: "72",
      durationMinutes: "30",
    });
    expect(badMet.ok).toBe(false);
    if (!badMet.ok) expect(badMet.field).toBe("customMet");
  });
});
