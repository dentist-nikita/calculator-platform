import { describe, expect, it } from "vitest";
import { calculateHex } from "./hex-calculator";

describe("hex-calculator", () => {
  it("performs hexadecimal arithmetic and converts to decimal, binary, and octal", () => {
    const add = calculateHex({
      mode: "arithmetic",
      operand1: "8AB",
      operator: "add",
      operand2: "B78",
      convertValue: "",
      fromBase: "hex",
    });
    expect(add.ok).toBe(true);
    if (add.ok) {
      expect(add.result.representations.hex).toBe("1423");
      expect(add.result.representations.decimal).toBe("5155");
    }

    const div = calculateHex({
      mode: "arithmetic",
      operand1: "1F",
      operator: "divide",
      operand2: "4",
      convertValue: "",
      fromBase: "hex",
    });
    expect(div.ok).toBe(true);
    if (div.ok) {
      expect(div.result.representations.hex).toBe("7");
      expect(div.result.remainderReps?.hex).toBe("3");
    }
  });

  it("converts decimal and binary values to hex", () => {
    const res = calculateHex({
      mode: "convert",
      operand1: "",
      operator: "add",
      operand2: "",
      convertValue: "255",
      fromBase: "decimal",
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.result.representations.hex).toBe("FF");
      expect(res.result.representations.binary).toBe("11111111");
    }
  });

  it("rejects division by zero and invalid hex characters", () => {
    const divZero = calculateHex({
      mode: "arithmetic",
      operand1: "A",
      operator: "divide",
      operand2: "0",
      convertValue: "",
      fromBase: "hex",
    });
    expect(divZero.ok).toBe(false);
    if (!divZero.ok) expect(divZero.field).toBe("operand2");

    const badHex = calculateHex({
      mode: "arithmetic",
      operand1: "XYZ",
      operator: "add",
      operand2: "1",
      convertValue: "",
      fromBase: "hex",
    });
    expect(badHex.ok).toBe(false);
    if (!badHex.ok) expect(badHex.field).toBe("operand1");
  });
});
