import { describe, expect, it } from "vitest";
import { calculateConcrete, type ConcreteInput } from "./concrete-calculator";

const BASE_INPUT: ConcreteInput = {
  mode: "slab",
  slabLength: "10",
  slabLengthUnit: "feet",
  slabWidth: "10",
  slabWidthUnit: "feet",
  slabThickness: "4",
  slabThicknessUnit: "inches",
  slabQuantity: "1",
  columnDiameter: "12",
  columnDiameterUnit: "inches",
  columnDepth: "4",
  columnDepthUnit: "feet",
  columnQuantity: "4",
  curbDepth: "6",
  curbDepthUnit: "inches",
  gutterWidth: "12",
  gutterWidthUnit: "inches",
  curbHeight: "6",
  curbHeightUnit: "inches",
  flagThickness: "6",
  flagThicknessUnit: "inches",
  curbLength: "20",
  curbLengthUnit: "feet",
  curbQuantity: "1",
  stairRun: "11",
  stairRunUnit: "inches",
  stairRise: "7",
  stairRiseUnit: "inches",
  stairWidth: "36",
  stairWidthUnit: "inches",
  stairPlatformDepth: "0",
  stairPlatformDepthUnit: "inches",
  stairSteps: "5",
  stairQuantity: "1",
  wastePct: "10",
};

describe("calculateConcrete", () => {
  it("computes a 10 ft × 10 ft × 4 in slab with 10% waste accurately", () => {
    const res = calculateConcrete(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 10 * 10 * (4/12) = 33.3333 ft3; +10% = 36.6667 ft3 = 1.35802 yd3
    expect(res.result.baseVolumeFt3).toBeCloseTo(33.333333, 5);
    expect(res.result.totalVolumeFt3).toBeCloseTo(36.666667, 5);
    expect(res.result.totalVolumeYd3).toBeCloseTo(1.358025, 5);
    expect(res.result.totalVolumeM3).toBeCloseTo(1.038284, 5);

    const bag80 = res.result.bags.find((b) => b.weightLbs === 80);
    const bag60 = res.result.bags.find((b) => b.weightLbs === 60);
    const bag40 = res.result.bags.find((b) => b.weightLbs === 40);
    expect(bag80?.bagsNeeded).toBe(62); // ceil(36.6667 / 0.60) = 62
    expect(bag60?.bagsNeeded).toBe(82); // ceil(36.6667 / 0.45) = 82
    expect(bag40?.bagsNeeded).toBe(123); // ceil(36.6667 / 0.30) = 123
  });

  it("computes 4 round columns (12 in diameter × 4 ft deep) with 0% waste", () => {
    const res = calculateConcrete({
      ...BASE_INPUT,
      mode: "column",
      wastePct: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // pi * 0.5^2 * 4 * 4 = 4 * pi ≈ 12.56637 ft3
    expect(res.result.totalVolumeFt3).toBeCloseTo(4 * Math.PI, 6);
    expect(res.result.totalVolumeYd3).toBeCloseTo((4 * Math.PI) / 27, 6);
    const bag80 = res.result.bags.find((b) => b.weightLbs === 80);
    expect(bag80?.bagsNeeded).toBe(21); // ceil(12.56637 / 0.6) = 21
  });

  it("supports metric units (1 m × 1 m × 100 cm = 1 m³)", () => {
    const res = calculateConcrete({
      ...BASE_INPUT,
      mode: "slab",
      slabLength: "1",
      slabLengthUnit: "meters",
      slabWidth: "1",
      slabWidthUnit: "meters",
      slabThickness: "100",
      slabThicknessUnit: "centimeters",
      slabQuantity: "1",
      wastePct: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.totalVolumeM3).toBeCloseTo(1, 6);
    expect(res.result.totalVolumeFt3).toBeCloseTo(35.314667, 4);
  });

  it("computes curb & gutter volume accurately", () => {
    const res = calculateConcrete({
      ...BASE_INPUT,
      mode: "curb",
      wastePct: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // curbDepth=0.5ft, curbHeight=0.5ft, flagThickness=0.5ft, gutterWidth=1ft, length=20ft
    // cross section = 0.5 * (0.5 + 0.5) + 1 * 0.5 = 1.0 ft2 -> * 20 = 20 ft3
    expect(res.result.totalVolumeFt3).toBeCloseTo(20, 6);
  });

  it("computes stairs volume with and without top platform", () => {
    const resNoPlat = calculateConcrete({
      ...BASE_INPUT,
      mode: "stairs",
      stairRun: "1",
      stairRunUnit: "feet",
      stairRise: "1",
      stairRiseUnit: "feet",
      stairWidth: "3",
      stairWidthUnit: "feet",
      stairPlatformDepth: "0",
      stairSteps: "3",
      wastePct: "0",
    });
    expect(resNoPlat.ok).toBe(true);
    if (!resNoPlat.ok) return;
    // 3 * (1 * 1 * (3*4/2)) = 3 * 6 = 18 ft3
    expect(resNoPlat.result.totalVolumeFt3).toBeCloseTo(18, 6);

    const resWithPlat = calculateConcrete({
      ...BASE_INPUT,
      mode: "stairs",
      stairRun: "1",
      stairRunUnit: "feet",
      stairRise: "1",
      stairRiseUnit: "feet",
      stairWidth: "3",
      stairWidthUnit: "feet",
      stairPlatformDepth: "2",
      stairPlatformDepthUnit: "feet",
      stairSteps: "3",
      wastePct: "0",
    });
    expect(resWithPlat.ok).toBe(true);
    if (!resWithPlat.ok) return;
    // 18 + 3 * (2 * 3 * 1) = 36 ft3
    expect(resWithPlat.result.totalVolumeFt3).toBeCloseTo(36, 6);
  });

  it("rejects invalid, zero, negative, and non-integer quantity inputs", () => {
    const zeroLen = calculateConcrete({ ...BASE_INPUT, slabLength: "0" });
    expect(zeroLen).toEqual({
      ok: false,
      field: "slabLength",
      error: "Length must be greater than 0 and at most 100,000.",
    });

    const badQty = calculateConcrete({ ...BASE_INPUT, slabQuantity: "1.5" });
    expect(badQty).toEqual({
      ok: false,
      field: "slabQuantity",
      error: "Quantity must be a whole number.",
    });

    const badWaste = calculateConcrete({ ...BASE_INPUT, wastePct: "60" });
    expect(badWaste).toEqual({
      ok: false,
      field: "wastePct",
      error: "Waste factor must be between 0 and 50.",
    });

    const emptyDiam = calculateConcrete({ ...BASE_INPUT, mode: "column", columnDiameter: "   " });
    expect(emptyDiam).toEqual({
      ok: false,
      field: "columnDiameter",
      error: "Enter a value for Diameter.",
    });
  });
});
