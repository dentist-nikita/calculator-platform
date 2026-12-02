import { describe, expect, it } from "vitest";
import { calculateVoltageDrop } from "./voltage-drop-calculator";

describe("calculateVoltageDrop", () => {
  it("calculates single-phase 120V 20A 12 AWG copper over 100 ft", () => {
    const res = calculateVoltageDrop({
      phase: "single-phase",
      material: "copper",
      wireSize: "12",
      voltage: "120",
      current: "20",
      distance: "100",
      distanceUnit: "feet",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 2 * 100 * 20 * 1.93 / 1000 = 7.72 V
    expect(res.result.voltageDropV).toBeCloseTo(7.72, 4);
    expect(res.result.voltageDropPct).toBeCloseTo(6.4333, 3);
    expect(res.result.voltageAtLoadV).toBeCloseTo(112.28, 4);
    expect(res.result.necStatus).toBe("exceeds-total");
    expect(res.result.recommendedMinAwg).toBe("8");
    expect(res.result.comparisonRows).toHaveLength(13);
  });

  it("calculates three-phase 480V 50A 6 AWG copper over 200 ft", () => {
    const res = calculateVoltageDrop({
      phase: "three-phase",
      material: "copper",
      wireSize: "6",
      voltage: "480",
      current: "50",
      distance: "200",
      distanceUnit: "feet",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // sqrt(3) * 200 * 50 * 0.491 / 1000 = 8.504369...
    expect(res.result.voltageDropV).toBeCloseTo(8.5044, 3);
    expect(res.result.voltageDropPct).toBeCloseTo(1.7717, 3);
    expect(res.result.necStatus).toBe("pass-branch");
  });

  it("converts meters to feet accurately and handles aluminum DC circuits", () => {
    const res = calculateVoltageDrop({
      phase: "dc",
      material: "aluminum",
      wireSize: "4",
      voltage: "48",
      current: "30",
      distance: "30.48",
      distanceUnit: "meters",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 30.48 m = 100 ft exact; 2 * 100 * 30 * 0.508 / 1000 = 3.048 V (6.35%)
    expect(res.result.distanceFt).toBeCloseTo(100, 6);
    expect(res.result.voltageDropV).toBeCloseTo(3.048, 4);
    expect(res.result.necStatus).toBe("exceeds-total");
  });

  it("identifies 3% to 5% feeder+branch zone", () => {
    // 240V, 20A, 12 AWG Cu, 120 ft => 2 * 120 * 20 * 1.93 / 1000 = 9.264 V => 3.86%
    const res = calculateVoltageDrop({
      phase: "single-phase",
      material: "copper",
      wireSize: "12",
      voltage: "240",
      current: "20",
      distance: "120",
      distanceUnit: "feet",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.voltageDropPct).toBeCloseTo(3.86, 2);
    expect(res.result.necStatus).toBe("pass-total");
  });

  it("rejects zero, negative, and non-numeric inputs", () => {
    const zeroV = calculateVoltageDrop({
      phase: "single-phase",
      material: "copper",
      wireSize: "12",
      voltage: "0",
      current: "20",
      distance: "100",
      distanceUnit: "feet",
    });
    expect(zeroV.ok).toBe(false);
    if (!zeroV.ok) expect(zeroV.field).toBe("voltage");

    const negA = calculateVoltageDrop({
      phase: "single-phase",
      material: "copper",
      wireSize: "12",
      voltage: "120",
      current: "-5",
      distance: "100",
      distanceUnit: "feet",
    });
    expect(negA.ok).toBe(false);
    if (!negA.ok) expect(negA.field).toBe("current");

    const badDist = calculateVoltageDrop({
      phase: "single-phase",
      material: "copper",
      wireSize: "12",
      voltage: "120",
      current: "20",
      distance: "ten",
      distanceUnit: "feet",
    });
    expect(badDist.ok).toBe(false);
    if (!badDist.ok) expect(badDist.field).toBe("distance");
  });
});
