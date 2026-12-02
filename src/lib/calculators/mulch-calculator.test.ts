import { describe, expect, it } from "vitest";
import { calculateMulch, type MulchInput } from "./mulch-calculator";

const BASE_INPUT: MulchInput = {
  mode: "area",
  totalArea: "324",
  totalAreaUnit: "sqft",
  length: "20",
  lengthUnit: "ft",
  width: "15",
  widthUnit: "ft",
  depth: "3",
  depthUnit: "in",
  bagSizeCuFt: "2",
  unitPrice: "",
  priceUnit: "perCuYd",
};

describe("calculateMulch", () => {
  it("calculates cubic yards, cubic feet, and 2 cu ft bags for 324 sq ft at 3 in depth", () => {
    const res = calculateMulch(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 324 * (3/12) = 81 cu ft = 3.00 cu yd = 41 bags (ceil(81/2))
    expect(res.result.volumeCuFt).toBeCloseTo(81, 6);
    expect(res.result.volumeCuYd).toBeCloseTo(3, 6);
    expect(res.result.bagsNeeded).toBe(41);
  });

  it("calculates from length x width dimensions and computes bulk price", () => {
    const res = calculateMulch({
      ...BASE_INPUT,
      mode: "dimensions",
      length: "30",
      width: "18",
      depth: "2",
      unitPrice: "45",
      priceUnit: "perCuYd",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 540 * (2/12) = 90 cu ft = 3.3333 cu yd => $150
    expect(res.result.volumeCuYd).toBeCloseTo(90 / 27, 6);
    expect(res.result.estimatedCost).toBeCloseTo(150, 2);
  });

  it("rejects zero area and invalid depth", () => {
    const badArea = calculateMulch({ ...BASE_INPUT, totalArea: "0" });
    expect(badArea.ok).toBe(false);
    if (!badArea.ok) expect(badArea.field).toBe("totalArea");

    const badDepth = calculateMulch({ ...BASE_INPUT, depth: "-3" });
    expect(badDepth.ok).toBe(false);
    if (!badDepth.ok) expect(badDepth.field).toBe("depth");
  });
});
