import { describe, expect, it } from "vitest";
import { calculateRoofing, type RoofingInput } from "./roofing-calculator";

const BASE_INPUT: RoofingInput = {
  mode: "area",
  houseArea: "2000",
  houseAreaUnit: "sqft",
  pitchMethod: "ratio",
  pitchRise: "6",
  pitchAngle: "26.57",
  eaves: "0",
  eavesUnit: "ft",
  roofArea: "2236",
  roofAreaUnit: "sqft",
  bundlesPerSquare: "3",
  wastePct: "10",
  unitPrice: "",
  priceUnit: "perSquare",
};

describe("calculateRoofing", () => {
  it("calculates roof area, squares, and bundles from 6/12 pitch", () => {
    const res = calculateRoofing(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // pitch factor = sqrt(1 + 0.5^2) = 1.118034
    expect(res.result.pitchFactor).toBeCloseTo(Math.sqrt(1.25), 5);
    expect(res.result.roofAreaSqFt).toBeCloseTo(2000 * Math.sqrt(1.25), 2);
    expect(res.result.roofAreaWithWasteSqFt).toBeCloseTo(2000 * Math.sqrt(1.25) * 1.1, 2);
    expect(res.result.roofingSquares).toBeCloseTo(24.5967, 3);
    expect(res.result.shingleBundles).toBe(74); // ceil(24.5967 * 3)
  });

  it("accounts for eaves overhang and optional cost per square", () => {
    const res = calculateRoofing({
      ...BASE_INPUT,
      houseArea: "1600", // 40 x 40
      eaves: "1", // +2 ft on each side => 42 x 42 = 1764 sq ft
      pitchRise: "0",
      wastePct: "0",
      unitPrice: "150",
      priceUnit: "perSquare",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.roofAreaSqFt).toBeCloseTo(1764, 4);
    expect(res.result.roofingSquares).toBeCloseTo(17.64, 4);
    expect(res.result.estimatedCost).toBeCloseTo(2646, 2);
  });

  it("calculates materials directly from known roof area", () => {
    const res = calculateRoofing({
      ...BASE_INPUT,
      mode: "material",
      roofArea: "2000",
      wastePct: "10",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.roofingSquares).toBeCloseTo(22, 4);
    expect(res.result.shingleBundles).toBe(66);
  });

  it("rejects out-of-range pitch angle and zero house area", () => {
    const badAngle = calculateRoofing({
      ...BASE_INPUT,
      pitchMethod: "angle",
      pitchAngle: "85",
    });
    expect(badAngle.ok).toBe(false);
    if (!badAngle.ok) expect(badAngle.field).toBe("pitchAngle");

    const badArea = calculateRoofing({ ...BASE_INPUT, houseArea: "0" });
    expect(badArea.ok).toBe(false);
    if (!badArea.ok) expect(badArea.field).toBe("houseArea");
  });
});
