import { describe, expect, it } from "vitest";
import { calculateTargetHeartRate } from "./target-heart-rate-calculator";

describe("calculateTargetHeartRate", () => {
  it("computes Karvonen HRR zones for age 30, RHR 70 with Haskell & Fox", () => {
    const res = calculateTargetHeartRate({
      maxHrMethod: "fox",
      intensityMethod: "karvonen",
      age: "30",
      testedMaxHr: "190",
      restingHr: "70",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // MHR = 190, HRR = 120
    // Moderate 50-70%: 70 + 60 = 130 to 70 + 84 = 154
    expect(res.result.maxHrBpm).toBe(190);
    expect(res.result.heartRateReserveBpm).toBe(120);
    expect(res.result.moderateMinBpm).toBeCloseTo(130, 4);
    expect(res.result.moderateMaxBpm).toBeCloseTo(154, 4);
    expect(res.result.vigorousMaxBpm).toBeCloseTo(70 + 120 * 0.85, 4);
    expect(res.result.zones).toHaveLength(5);
  });

  it("computes Tanaka Max HR and %MHR zones", () => {
    const res = calculateTargetHeartRate({
      maxHrMethod: "tanaka",
      intensityMethod: "percent-mhr",
      age: "40",
      testedMaxHr: "180",
      restingHr: "65",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // Tanaka: 208 - 0.7 * 40 = 180
    expect(res.result.maxHrBpm).toBeCloseTo(180, 4);
    expect(res.result.moderateMinBpm).toBeCloseTo(90, 4);
    expect(res.result.moderateMaxBpm).toBeCloseTo(126, 4);
  });

  it("supports custom tested Max HR", () => {
    const res = calculateTargetHeartRate({
      maxHrMethod: "custom",
      intensityMethod: "karvonen",
      age: "30",
      testedMaxHr: "195",
      restingHr: "55",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.maxHrBpm).toBe(195);
      expect(res.result.heartRateReserveBpm).toBe(140);
    }
  });

  it("rejects resting HR >= max HR and out-of-range inputs", () => {
    const badRhr = calculateTargetHeartRate({
      maxHrMethod: "custom",
      intensityMethod: "karvonen",
      age: "30",
      testedMaxHr: "105",
      restingHr: "110",
    });
    expect(badRhr.ok).toBe(false);
    if (!badRhr.ok) expect(badRhr.field).toBe("restingHr");

    const badAge = calculateTargetHeartRate({
      maxHrMethod: "fox",
      intensityMethod: "karvonen",
      age: "5",
      testedMaxHr: "190",
      restingHr: "70",
    });
    expect(badAge.ok).toBe(false);
    if (!badAge.ok) expect(badAge.field).toBe("age");
  });
});
