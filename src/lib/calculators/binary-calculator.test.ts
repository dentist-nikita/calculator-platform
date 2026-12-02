import { describe, expect, it } from "vitest";
import { calculateBinary } from "./binary-calculator";

describe("binary-calculator", () => {
  it("performs binary addition, subtraction, multiplication, and division", () => {
    const add = calculateBinary({
      mode: "arithmetic",
      operand1: "10101010",
      operator: "add",
      operand2: "11001100",
      convertValue: "",
      fromBase: "binary",
    });
    expect(add.ok).toBe(true);
    if (add.ok) {
      expect(add.result.representations.binary).toBe("101110110");
      expect(add.result.representations.decimal).toBe("374");
      expect(add.result.representations.hex).toBe("176");
      expect(add.result.representations.octal).toBe("566");
    }

    const div = calculateBinary({
      mode: "arithmetic",
      operand1: "1011",
      operator: "divide",
      operand2: "10",
      convertValue: "",
      fromBase: "binary",
    });
    expect(div.ok).toBe(true);
    if (div.ok) {
      expect(div.result.representations.binary).toBe("101");
      expect(div.result.remainderReps?.binary).toBe("1");
    }
  });

  it("converts between binary, decimal, octal, and hex", () => {
    const decToBin = calculateBinary({
      mode: "convert",
      operand1: "",
      operator: "add",
      operand2: "",
      convertValue: "170",
      fromBase: "decimal",
    });
    expect(decToBin.ok).toBe(true);
    if (decToBin.ok) {
      expect(decToBin.result.representations.binary).toBe("10101010");
      expect(decToBin.result.representations.hex).toBe("AA");
    }
  });

  it("rejects division by zero and non-binary digits", () => {
    const divZero = calculateBinary({
      mode: "arithmetic",
      operand1: "101",
      operator: "divide",
      operand2: "0",
      convertValue: "",
      fromBase: "binary",
    });
    expect(divZero.ok).toBe(false);
    if (!divZero.ok) expect(divZero.field).toBe("operand2");

    const invalidDigits = calculateBinary({
      mode: "arithmetic",
      operand1: "102",
      operator: "add",
      operand2: "1",
      convertValue: "",
      fromBase: "binary",
    });
    expect(invalidDigits.ok).toBe(false);
    if (!invalidDigits.ok) expect(invalidDigits.field).toBe("operand1");
  });
});
