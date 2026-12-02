import { describe, expect, it } from "vitest";
import { calculateSquareFootage, type SquareFootageInput } from "./square-footage-calculator";

const BASE_INPUT: SquareFootageInput = {
  mode: "rectangle",
  rectLength: "20",
  rectLengthUnit: "feet",
  rectWidth: "15",
  rectWidthUnit: "feet",
  rectQuantity: "1",
  circleDiameter: "12",
  circleDiameterUnit: "feet",
  circleQuantity: "1",
  triBase: "16",
  triBaseUnit: "feet",
  triHeight: "10",
  triHeightUnit: "feet",
  triQuantity: "1",
  rooms: [
    {
      id: "r1",
      name: "Living Room",
      length: "20",
      lengthUnit: "feet",
      width: "15",
      widthUnit: "feet",
      quantity: "1",
    },
    {
      id: "r2",
      name: "Kitchen",
      length: "14",
      lengthUnit: "feet",
      width: "12",
      widthUnit: "feet",
      quantity: "1",
    },
  ],
  pricePerSqFt: "",
};

describe("calculateSquareFootage", () => {
  it("computes rectangle area in sq ft, sq yd, sq m, and acres with optional price", () => {
    const res = calculateSquareFootage({
      ...BASE_INPUT,
      pricePerSqFt: "4.50",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.areaSqFt).toBeCloseTo(300, 6);
    expect(res.result.areaSqYd).toBeCloseTo(300 / 9, 6);
    expect(res.result.areaSqM).toBeCloseTo(300 * 0.09290304, 6);
    expect(res.result.areaAcres).toBeCloseTo(300 / 43560, 8);
    expect(res.result.totalCost).toBeCloseTo(1350, 6);
  });

  it("computes circle and triangle areas accurately", () => {
    const circleRes = calculateSquareFootage({
      ...BASE_INPUT,
      mode: "circle",
      circleDiameter: "10",
      circleDiameterUnit: "feet",
      circleQuantity: "2",
    });
    expect(circleRes.ok).toBe(true);
    if (circleRes.ok) {
      // pi * 5^2 * 2 = 50 * pi
      expect(circleRes.result.areaSqFt).toBeCloseTo(50 * Math.PI, 6);
    }

    const triRes = calculateSquareFootage({
      ...BASE_INPUT,
      mode: "triangle",
    });
    expect(triRes.ok).toBe(true);
    if (triRes.ok) {
      // 0.5 * 16 * 10 = 80
      expect(triRes.result.areaSqFt).toBeCloseTo(80, 6);
    }
  });

  it("sums multi-room areas with mixed units (ft, in, yd, m)", () => {
    const res = calculateSquareFootage({
      ...BASE_INPUT,
      mode: "multi-room",
      rooms: [
        {
          id: "r1",
          name: "Room A",
          length: "20",
          lengthUnit: "feet",
          width: "15",
          widthUnit: "feet",
          quantity: "1",
        },
        {
          id: "r2",
          name: "Room B",
          length: "144",
          lengthUnit: "inches",
          width: "4",
          widthUnit: "yards",
          quantity: "2",
        },
      ],
      pricePerSqFt: "3",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // Room A = 300; Room B = 12 ft * 12 ft * 2 = 288 -> total = 588
    expect(res.result.areaSqFt).toBeCloseTo(588, 6);
    expect(res.result.totalCost).toBeCloseTo(1764, 6);
    expect(res.result.roomBreakdown).toHaveLength(2);
    expect(res.result.roomBreakdown[1].areaSqFt).toBeCloseTo(288, 6);
  });

  it("supports metric square meters exact conversion (10 m × 10 m = 100 m²)", () => {
    const res = calculateSquareFootage({
      ...BASE_INPUT,
      rectLength: "10",
      rectLengthUnit: "meters",
      rectWidth: "10",
      rectWidthUnit: "meters",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.areaSqM).toBeCloseTo(100, 6);
    expect(res.result.areaSqFt).toBeCloseTo(1076.391042, 4);
  });

  it("rejects invalid dimensions, negative price, and non-integer quantity", () => {
    const badLen = calculateSquareFootage({ ...BASE_INPUT, rectLength: "0" });
    expect(badLen).toEqual({
      ok: false,
      field: "rectLength",
      error: "Length must be greater than 0 and at most 1,000,000.",
    });

    const badPrice = calculateSquareFootage({ ...BASE_INPUT, pricePerSqFt: "-2" });
    expect(badPrice).toEqual({
      ok: false,
      field: "pricePerSqFt",
      error: "Price per sq ft must be between 0 and 100,000.",
    });

    const badRoomQty = calculateSquareFootage({
      ...BASE_INPUT,
      mode: "multi-room",
      rooms: [
        {
          id: "r1",
          name: "Hallway",
          length: "10",
          lengthUnit: "feet",
          width: "4",
          widthUnit: "feet",
          quantity: "1.2",
        },
      ],
    });
    expect(badRoomQty).toEqual({
      ok: false,
      field: "room-0-quantity",
      error: "Hallway quantity must be a whole number.",
    });
  });
});
