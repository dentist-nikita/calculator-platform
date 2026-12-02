import { describe, expect, it } from "vitest";
import { calculateOhmsLaw } from "./ohms-law-calculator";

describe("ohms-law-calculator", () => {
  it("solves R and P from V=110 V and I=0.2 A", () => {
    const res = calculateOhmsLaw({
      voltage: "110",
      voltageUnit: "V",
      current: "0.2",
      currentUnit: "A",
      resistance: "",
      resistanceUnit: "ohm",
      power: "",
      powerUnit: "W",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.resistanceOhm).toBeCloseTo(550, 6);
    expect(res.result.powerW).toBeCloseTo(22, 6);
  });

  it("solves V and I from R=100 ohm and P=25 W", () => {
    const res = calculateOhmsLaw({
      voltage: "",
      voltageUnit: "V",
      current: "",
      currentUnit: "A",
      resistance: "100",
      resistanceUnit: "ohm",
      power: "25",
      powerUnit: "W",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.voltageV).toBeCloseTo(50, 6);
    expect(res.result.currentA).toBeCloseTo(0.5, 6);
  });

  it("handles unit scaling (mA and kΩ)", () => {
    const res = calculateOhmsLaw({
      voltage: "",
      voltageUnit: "V",
      current: "20",
      currentUnit: "mA",
      resistance: "1",
      resistanceUnit: "kohm",
      power: "",
      powerUnit: "mW",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.voltageV).toBeCloseTo(20, 6);
    expect(res.result.powerW).toBeCloseTo(0.4, 6);
    expect(res.result.powerDisplay).toBe("400 mW");
  });

  it("rejects fewer or more than 2 inputs", () => {
    const one = calculateOhmsLaw({
      voltage: "12",
      voltageUnit: "V",
      current: "",
      currentUnit: "A",
      resistance: "",
      resistanceUnit: "ohm",
      power: "",
      powerUnit: "W",
    });
    expect(one.ok).toBe(false);
    if (!one.ok) expect(one.field).toBe("pair");

    const three = calculateOhmsLaw({
      voltage: "12",
      voltageUnit: "V",
      current: "1",
      currentUnit: "A",
      resistance: "12",
      resistanceUnit: "ohm",
      power: "",
      powerUnit: "W",
    });
    expect(three.ok).toBe(false);
    if (!three.ok) expect(three.field).toBe("pair");
  });

  it("rejects zero or negative values", () => {
    const res = calculateOhmsLaw({
      voltage: "0",
      voltageUnit: "V",
      current: "1",
      currentUnit: "A",
      resistance: "",
      resistanceUnit: "ohm",
      power: "",
      powerUnit: "W",
    });
    expect(res.ok).toBe(false);
    if (!res.ok) expect(res.field).toBe("voltage");
  });
});
