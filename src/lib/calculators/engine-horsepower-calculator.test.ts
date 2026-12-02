import { describe, expect, it } from "vitest";
import { calculateEngineHorsepower } from "./engine-horsepower-calculator";

describe("calculateEngineHorsepower", () => {
  it("computes ET method wheel HP for 3500 lb and 13.5 s", () => {
    const res = calculateEngineHorsepower({
      mode: "et",
      weight: "3500",
      weightUnit: "lb",
      etSeconds: "13.5",
      trapSpeed: "102",
      speedUnit: "mph",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.wheelHp).toBeCloseTo(281.16, 1);
      expect(res.result.estimatedCrankHpManual).toBeCloseTo(330.78, 1);
    }
  });

  it("computes Trap-Speed method wheel HP for 3500 lb and 102 mph", () => {
    const res = calculateEngineHorsepower({
      mode: "trap-speed",
      weight: "3500",
      weightUnit: "lb",
      etSeconds: "13.5",
      trapSpeed: "102",
      speedUnit: "mph",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.wheelHp).toBeCloseTo(289.88, 1);
    }
  });

  it("supports metric weight (kg) and speed (km/h)", () => {
    const res = calculateEngineHorsepower({
      mode: "trap-speed",
      weight: "1587.57",
      weightUnit: "kg",
      etSeconds: "13.5",
      trapSpeed: "164.15",
      speedUnit: "kmh",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.wheelHp).toBeCloseTo(289.9, 0);
    }
  });

  it("rejects out-of-range ET", () => {
    const res = calculateEngineHorsepower({
      mode: "et",
      weight: "3500",
      weightUnit: "lb",
      etSeconds: "1",
      trapSpeed: "102",
      speedUnit: "mph",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("etSeconds");
    }
  });
});
