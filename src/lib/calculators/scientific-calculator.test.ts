import { describe, expect, it } from "vitest";
import {
  calculateScientific,
  formatScientificValue,
  updateMemory,
} from "./scientific-calculator";

describe("calculateScientific", () => {
  it("evaluates degree-mode trigonometry and roots", () => {
    const output = calculateScientific({
      expression: "sin(30) + sqrt(16)",
      angleMode: "deg",
    });
    expect(output).toMatchObject({
      ok: true,
      result: { value: 4.5, formatted: "4.5", angleMode: "deg" },
    });
  });

  it("evaluates radian-mode functions and constants", () => {
    const output = calculateScientific({
      expression: "ln(e^3) + cos(pi)",
      angleMode: "rad",
    });
    expect(output.ok).toBe(true);
    if (output.ok) {
      expect(output.result.value).toBeCloseTo(2, 12);
    }
  });

  it("respects right-associative power precedence and factorial boundary", () => {
    const output = calculateScientific({
      expression: "fact(0) + 2^3^2",
      angleMode: "deg",
    });
    expect(output).toMatchObject({
      ok: true,
      result: { value: 513, formatted: "513" },
    });
  });

  it("supports cube root and inverse trig in degree mode", () => {
    const output = calculateScientific({
      expression: "cbrt(27) + asin(0.5)",
      angleMode: "deg",
    });
    expect(output.ok).toBe(true);
    if (output.ok) {
      expect(output.result.value).toBeCloseTo(33, 12);
    }
  });

  it("substitutes previous answer (ans) into expressions", () => {
    const output = calculateScientific({
      expression: "ans * 2 + 5",
      angleMode: "deg",
      ans: 12.5,
    });
    expect(output).toMatchObject({
      ok: true,
      result: { value: 30, formatted: "30" },
    });
  });

  it("rejects empty expressions, division by zero, domain errors, and oversized inputs", () => {
    expect(calculateScientific({ expression: "   ", angleMode: "deg" }).ok).toBe(false);
    expect(calculateScientific({ expression: "10 / (5 - 5)", angleMode: "deg" }).ok).toBe(false);
    expect(calculateScientific({ expression: "sqrt(-4)", angleMode: "deg" }).ok).toBe(false);
    expect(calculateScientific({ expression: "fact(-1)", angleMode: "deg" }).ok).toBe(false);
    expect(calculateScientific({ expression: "fact(171)", angleMode: "deg" }).ok).toBe(false);
    expect(calculateScientific({ expression: "1+".repeat(85), angleMode: "deg" }).ok).toBe(false);
  });
});

describe("updateMemory and formatting", () => {
  it("adds, subtracts, and clears memory cleanly", () => {
    const added = updateMemory(10, 5.5, "add");
    expect(added).toEqual({ ok: true, memory: 15.5 });
    const subtracted = updateMemory(15.5, 20, "subtract");
    expect(subtracted).toEqual({ ok: true, memory: -4.5 });
    expect(updateMemory(-4.5, 0, "clear")).toEqual({ ok: true, memory: 0 });
  });

  it("normalizes negative zero in formatted output", () => {
    expect(formatScientificValue(-0)).toBe("0");
  });
});
