import { describe, expect, it } from "vitest";
import { calculateWeight, type WeightInput } from "./weight-calculator";

const BASE_INPUT: WeightInput = {
  mode: "weightForce",
  mass: "70",
  massUnit: "kg",
  body: "earth",
  customGravity: "9.80665",
  targetMassUnit: "lb",
};

describe("calculateWeight", () => {
  it("computes W = m * g on Earth in Newtons and pounds-force", () => {
    const res = calculateWeight(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "weightForce") return;
    expect(res.result.weightNewtons).toBeCloseTo(70 * 9.80665, 6);
    expect(res.result.weightKilogramForce).toBeCloseTo(70, 6);
    expect(res.result.moonNewtons).toBeCloseTo(70 * 1.62, 6);
  });

  it("computes weight on Mars and zero-gravity weightlessness", () => {
    const mars = calculateWeight({ ...BASE_INPUT, body: "mars" });
    expect(mars.ok && mars.result.mode === "weightForce" && mars.result.weightNewtons).toBeCloseTo(
      70 * 3.72076,
      5,
    );

    const zeroG = calculateWeight({ ...BASE_INPUT, body: "custom", customGravity: "0" });
    expect(zeroG.ok && zeroG.result.mode === "weightForce" && zeroG.result.weightNewtons).toBe(0);
  });

  it("converts mass units accurately in unitConvert mode", () => {
    const res = calculateWeight({
      ...BASE_INPUT,
      mode: "unitConvert",
      mass: "100",
      massUnit: "lb",
      targetMassUnit: "kg",
    });
    expect(res.ok).toBe(true);
    if (res.ok && res.result.mode === "unitConvert") {
      expect(res.result.convertedMass).toBeCloseTo(45.359237, 6);
    }
  });

  it("rejects negative mass or negative gravity", () => {
    expect(calculateWeight({ ...BASE_INPUT, mass: "-10" }).ok).toBe(false);
    expect(
      calculateWeight({ ...BASE_INPUT, body: "custom", customGravity: "-9.8" }).ok,
    ).toBe(false);
  });
});
