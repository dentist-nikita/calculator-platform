import { describe, expect, it } from "vitest";
import {
  calculateResistorColorCode,
  calculateResistorNetwork,
} from "./resistor-calculator";

describe("resistor-calculator", () => {
  it("decodes a standard 4-band 4.7 kΩ ±5% resistor (yellow-violet-red-gold)", () => {
    const res = calculateResistorColorCode({
      bandCount: "4",
      band1: "yellow",
      band2: "violet",
      band3: "black",
      multiplier: "red",
      tolerance: "gold",
      tempCoeff: "brown",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.ohms).toBe(4700);
    expect(res.result.formattedOhms).toBe("4.7 kΩ");
    expect(res.result.tolerancePercent).toBe(5);
    expect(res.result.tempCoeffPpm).toBeNull();
  });

  it("decodes a 5-band 100 kΩ ±1% resistor (brown-black-black-orange-brown)", () => {
    const res = calculateResistorColorCode({
      bandCount: "5",
      band1: "brown",
      band2: "black",
      band3: "black",
      multiplier: "orange",
      tolerance: "brown",
      tempCoeff: "brown",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.ohms).toBe(100_000);
    expect(res.result.formattedOhms).toBe("100 kΩ");
    expect(res.result.tolerancePercent).toBe(1);
  });

  it("decodes a 6-band resistor with temperature coefficient", () => {
    const res = calculateResistorColorCode({
      bandCount: "6",
      band1: "red",
      band2: "red",
      band3: "black",
      multiplier: "gold",
      tolerance: "brown",
      tempCoeff: "blue",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.ohms).toBeCloseTo(22, 6);
    expect(res.result.tempCoeffPpm).toBe(10);
  });

  it("rejects invalid tolerance color (black has no IEC tolerance)", () => {
    const res = calculateResistorColorCode({
      bandCount: "4",
      band1: "brown",
      band2: "black",
      band3: "black",
      multiplier: "red",
      tolerance: "black",
      tempCoeff: "brown",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("tolerance");
    }
  });

  it("calculates series and parallel resistance accurately", () => {
    const res = calculateResistorNetwork({ valuesText: "100, 200, 200" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.seriesOhms).toBe(500);
    expect(res.result.parallelOhms).toBeCloseTo(50, 6);
  });

  it("rejects zero or negative values in resistor network", () => {
    const res = calculateResistorNetwork({ valuesText: "100, 0" });
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.field).toBe("valuesText");
    }
  });
});
