import { describe, expect, it } from "vitest";
import { calculateRomanNumeral, type RomanInput } from "./roman-numeral-converter";

const BASE_INPUT: RomanInput = {
  mode: "toRoman",
  integer: "1994",
  roman: "MCMXCIV",
  month: "12",
  day: "1",
  year: "2026",
};

describe("calculateRomanNumeral", () => {
  it("converts integers 1–3999 to canonical Roman numerals", () => {
    const res = calculateRomanNumeral(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.result.primaryText).toBe("MCMXCIV");

    const min = calculateRomanNumeral({ ...BASE_INPUT, integer: "1" });
    expect(min.ok && min.result.primaryText).toBe("I");

    const max = calculateRomanNumeral({ ...BASE_INPUT, integer: "3999" });
    expect(max.ok && max.result.primaryText).toBe("MMMCMXCIX");
  });

  it("converts canonical Roman numerals to integers and rejects non-canonical forms", () => {
    const res = calculateRomanNumeral({ ...BASE_INPUT, mode: "toInteger", roman: "lxiii" });
    expect(res.ok).toBe(true);
    if (res.ok) expect(res.result.integerValue).toBe(63);

    expect(
      calculateRomanNumeral({ ...BASE_INPUT, mode: "toInteger", roman: "IIII" }).ok,
    ).toBe(false);
    expect(
      calculateRomanNumeral({ ...BASE_INPUT, mode: "toInteger", roman: "IC" }).ok,
    ).toBe(false);
  });

  it("converts dates to Roman numerals and rejects out-of-range integers", () => {
    const d = calculateRomanNumeral({ ...BASE_INPUT, mode: "date" });
    expect(d.ok && d.result.primaryText).toBe("XII · I · MMXXVI");

    expect(calculateRomanNumeral({ ...BASE_INPUT, integer: "0" }).ok).toBe(false);
    expect(calculateRomanNumeral({ ...BASE_INPUT, integer: "4000" }).ok).toBe(false);
  });
});
