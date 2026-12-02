import { describe, expect, it } from "vitest";
import { calculateBodyType } from "./body-type-calculator";

describe("calculateBodyType", () => {
  it("classifies classic Hourglass in inches and computes WHR", () => {
    const res = calculateBodyType({
      unit: "inches",
      bust: "36",
      waist: "26",
      highHip: "33",
      hip: "36",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.shapeId).toBe("hourglass");
    expect(res.result.waistToHipRatio).toBe(0.72);
    expect(res.result.bustToWaistDiffIn).toBe(10);
  });

  it("classifies Triangle (Pear), Inverted Triangle, Spoon, and Rectangle", () => {
    const pear = calculateBodyType({
      unit: "inches",
      bust: "34",
      waist: "30",
      highHip: "35",
      hip: "38",
    });
    expect(pear.ok && pear.result.shapeId).toBe("triangle");

    const inverted = calculateBodyType({
      unit: "inches",
      bust: "39",
      waist: "32",
      highHip: "34",
      hip: "35",
    });
    expect(inverted.ok && inverted.result.shapeId).toBe("inverted-triangle");

    const spoon = calculateBodyType({
      unit: "inches",
      bust: "34",
      waist: "28",
      highHip: "35",
      hip: "39",
    });
    expect(spoon.ok && spoon.result.shapeId).toBe("spoon");

    const rect = calculateBodyType({
      unit: "inches",
      bust: "35",
      waist: "31",
      highHip: "34",
      hip: "36",
    });
    expect(rect.ok && rect.result.shapeId).toBe("rectangle");
  });

  it("converts cm inputs accurately (90 / 60 / 80 / 90 cm -> Hourglass)", () => {
    const res = calculateBodyType({
      unit: "cm",
      bust: "90",
      waist: "60",
      highHip: "80",
      hip: "90",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.shapeId).toBe("hourglass");
    expect(res.result.waistToHipRatio).toBe(0.67);
  });

  it("rejects out-of-range or non-numeric measurements", () => {
    expect(
      calculateBodyType({ unit: "inches", bust: "10", waist: "28", highHip: "34", hip: "38" }),
    ).toMatchObject({ ok: false, field: "bust" });

    expect(
      calculateBodyType({ unit: "inches", bust: "36", waist: "abc", highHip: "34", hip: "38" }),
    ).toMatchObject({ ok: false, field: "waist" });

    expect(
      calculateBodyType({ unit: "cm", bust: "90", waist: "60", highHip: "300", hip: "90" }),
    ).toMatchObject({ ok: false, field: "highHip" });

    expect(
      calculateBodyType({ unit: "cm", bust: "90", waist: "60", highHip: "80", hip: "0" }),
    ).toMatchObject({ ok: false, field: "hip" });
  });
});
