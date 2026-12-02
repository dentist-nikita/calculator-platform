import { describe, expect, it } from "vitest";
import { calculateMass, type MassInput } from "./mass-calculator";

const BASE_INPUT: MassInput = {
  mode: "densityVolume",
  density: "8900",
  densityUnit: "kg/m3",
  volume: "1",
  volumeUnit: "m3",
  force: "980.665",
  forceUnit: "N",
  gravityPreset: "earth",
  customGravity: "9.80665",
};

describe("calculateMass", () => {
  it("computes mass from density × volume", () => {
    const res = calculateMass(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.massKg).toBeCloseTo(8900, 6);
    expect(res.result.massMetricTons).toBeCloseTo(8.9, 6);
  });

  it("computes mass from force ÷ standard Earth gravity", () => {
    const res = calculateMass({ ...BASE_INPUT, mode: "forceGravity" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.massKg).toBeCloseTo(100, 6);
  });

  it("supports custom gravity and rejects zero/negative values", () => {
    const moon = calculateMass({
      ...BASE_INPUT,
      mode: "forceGravity",
      force: "162",
      gravityPreset: "custom",
      customGravity: "1.62",
    });
    expect(moon.ok).toBe(true);
    if (moon.ok) expect(moon.result.massKg).toBeCloseTo(100, 6);

    expect(calculateMass({ ...BASE_INPUT, density: "0" }).ok).toBe(false);
    expect(
      calculateMass({
        ...BASE_INPUT,
        mode: "forceGravity",
        gravityPreset: "custom",
        customGravity: "0",
      }).ok,
    ).toBe(false);
  });
});
