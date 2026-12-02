import { describe, expect, it } from "vitest";
import { calculateGravel, type GravelInput } from "./gravel-calculator";

const BASE_INPUT: GravelInput = {
  mode: "rectangle",
  length: "20",
  lengthUnit: "ft",
  width: "10",
  widthUnit: "ft",
  diameter: "12",
  diameterUnit: "ft",
  totalArea: "200",
  totalAreaUnit: "sqft",
  depth: "3",
  depthUnit: "in",
  materialPreset: "gravel",
  density: "100",
  densityUnit: "lb/ft3",
  wastePct: "0",
  bagWeightLbs: "50",
  unitPrice: "",
  priceUnit: "perTon",
};

describe("calculateGravel", () => {
  it("calculates volume, tonnage, and 50-lb bags for a rectangular driveway", () => {
    const res = calculateGravel(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 20 * 10 * (3/12) = 50 cu ft = 1.85185 cu yd; 50 * 100 = 5000 lb = 2.5 tons = 100 bags
    expect(res.result.volumeCuFt).toBeCloseTo(50, 6);
    expect(res.result.volumeCuYd).toBeCloseTo(50 / 27, 6);
    expect(res.result.weightLbs).toBeCloseTo(5000, 4);
    expect(res.result.weightShortTons).toBeCloseTo(2.5, 4);
    expect(res.result.bagsNeeded).toBe(100);
  });

  it("calculates circular area and waste allowance with per-ton pricing", () => {
    const res = calculateGravel({
      ...BASE_INPUT,
      mode: "circle",
      diameter: "10",
      depth: "6",
      wastePct: "10",
      unitPrice: "60",
      priceUnit: "perTon",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    const expectedArea = Math.PI * 25;
    const expectedVol = expectedArea * 0.5 * 1.1;
    const expectedTons = (expectedVol * 100) / 2000;
    expect(res.result.areaSqFt).toBeCloseTo(expectedArea, 4);
    expect(res.result.weightShortTons).toBeCloseTo(expectedTons, 4);
    expect(res.result.estimatedCost).toBeCloseTo(expectedTons * 60, 2);
  });

  it("rejects zero length and invalid custom density", () => {
    const badLength = calculateGravel({ ...BASE_INPUT, length: "0" });
    expect(badLength.ok).toBe(false);
    if (!badLength.ok) expect(badLength.field).toBe("length");

    const badDensity = calculateGravel({
      ...BASE_INPUT,
      materialPreset: "custom",
      density: "-10",
    });
    expect(badDensity.ok).toBe(false);
    if (!badDensity.ok) expect(badDensity.field).toBe("density");
  });
});
