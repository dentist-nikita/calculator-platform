import { describe, expect, it } from "vitest";
import { calculateBtu, type BtuInput } from "./btu-calculator";

const BASE_AC_INPUT: BtuInput = {
  mode: "ac",
  roomArea: "300",
  areaUnit: "sqft",
  ceilingHeight: "8",
  heightUnit: "ft",
  people: "2",
  roomType: "bedroom",
  insulation: "average",
  sunExposure: "average",
  climate: "average",
  roomWidth: "15",
  widthUnit: "ft",
  roomLength: "20",
  lengthUnit: "ft",
  generalHeight: "8",
  generalHeightUnit: "ft",
  generalInsulation: "average",
  tempDelta: "30",
  tempUnit: "F",
};

describe("calculateBtu", () => {
  it("calculates baseline AC BTU at 20 BTU/sq ft for 8 ft ceiling", () => {
    const res = calculateBtu(BASE_AC_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.btuPerHour).toBeCloseTo(6000, 4);
    expect(res.result.coolingTons).toBeCloseTo(0.5, 4);
  });

  it("applies kitchen (+4,000 BTU), extra occupants (+600/person > 2), and sunny (+10%) adjustments", () => {
    const res = calculateBtu({
      ...BASE_AC_INPUT,
      roomType: "kitchen",
      people: "4",
      sunExposure: "sunny",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 6000 * 1.1 + 2*600 + 4000 = 6600 + 1200 + 4000 = 11800
    expect(res.result.btuPerHour).toBeCloseTo(11800, 4);
  });

  it("calculates general heating/cooling BTU from room volume and temperature delta", () => {
    const res = calculateBtu({
      ...BASE_AC_INPUT,
      mode: "general",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 15 * 20 * 8 = 2400 cu ft; 2400 * 30 * 0.133 = 9576 BTU/hr
    expect(res.result.volumeCuFt).toBeCloseTo(2400, 4);
    expect(res.result.btuPerHour).toBeCloseTo(9576, 4);
  });

  it("rejects zero/negative dimensions and non-numeric people counts", () => {
    const badArea = calculateBtu({ ...BASE_AC_INPUT, roomArea: "0" });
    expect(badArea.ok).toBe(false);
    if (!badArea.ok) expect(badArea.field).toBe("roomArea");

    const badPeople = calculateBtu({ ...BASE_AC_INPUT, people: "2.5" });
    expect(badPeople.ok).toBe(false);
    if (!badPeople.ok) expect(badPeople.field).toBe("people");
  });
});
