import { describe, expect, it } from "vitest";
import { calculateConversion } from "./conversion-calculator";

describe("calculateConversion", () => {
  it("converts length using exact NIST factors (1 mi = 1609.344 m)", () => {
    const res = calculateConversion({
      category: "length",
      fromUnit: "mi",
      toUnit: "km",
      value: "1",
    });
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.result.convertedValue).toBeCloseTo(1.609344, 9);
  });

  it("converts weight/mass using exact pound definition (1 lb = 0.45359237 kg)", () => {
    const res = calculateConversion({
      category: "weight",
      fromUnit: "lb",
      toUnit: "kg",
      value: "100",
    });
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.result.convertedValue).toBeCloseTo(45.359237, 8);
  });

  it("converts temperature accurately and handles absolute zero boundary", () => {
    const f = calculateConversion({
      category: "temperature",
      fromUnit: "C",
      toUnit: "F",
      value: "100",
    });
    expect(f.ok).toBe(true);
    if (f.ok) expect(f.result.convertedValue).toBeCloseTo(212, 9);

    const absZero = calculateConversion({
      category: "temperature",
      fromUnit: "C",
      toUnit: "K",
      value: "-273.15",
    });
    expect(absZero.ok).toBe(true);
    if (absZero.ok) expect(absZero.result.convertedValue).toBeCloseTo(0, 9);

    const belowZero = calculateConversion({
      category: "temperature",
      fromUnit: "C",
      toUnit: "K",
      value: "-274",
    });
    expect(belowZero.ok).toBe(false);
  });

  it("converts area (acres to sq ft) and volume (US gallons to liters)", () => {
    const area = calculateConversion({
      category: "area",
      fromUnit: "acre",
      toUnit: "ft2",
      value: "1",
    });
    expect(area.ok).toBe(true);
    if (area.ok) expect(area.result.convertedValue).toBeCloseTo(43560, 6);

    const vol = calculateConversion({
      category: "volume",
      fromUnit: "gal_us",
      toUnit: "L",
      value: "1",
    });
    expect(vol.ok).toBe(true);
    if (vol.ok) expect(vol.result.convertedValue).toBeCloseTo(3.785411784, 9);
  });

  it("rejects negative non-temperature values and invalid strings", () => {
    expect(
      calculateConversion({ category: "length", fromUnit: "m", toUnit: "ft", value: "-5" }).ok,
    ).toBe(false);
    expect(
      calculateConversion({ category: "length", fromUnit: "m", toUnit: "ft", value: "abc" }).ok,
    ).toBe(false);
  });
});
