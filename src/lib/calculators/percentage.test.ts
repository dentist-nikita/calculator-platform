import { describe, expect, it } from "vitest";
import { calculatePercentage } from "./percentage";

describe("calculatePercentage", () => {
  it("calculates a part as a percentage of a whole", () => {
    const output = calculatePercentage({ mode: "part-of-whole", first: "25", second: "200" });
    expect(output).toMatchObject({ ok: true, result: { value: 12.5, formatted: "12.5" } });
  });

  it("calculates increase and decrease relative to the old value", () => {
    expect(calculatePercentage({ mode: "percent-change", first: "80", second: "100" })).toMatchObject({ ok: true, result: { value: 25 } });
    expect(calculatePercentage({ mode: "percent-change", first: "100", second: "80" })).toMatchObject({ ok: true, result: { value: -20 } });
  });

  it("rejects a zero starting value for percent change", () => {
    expect(calculatePercentage({ mode: "percent-change", first: "0", second: "5" })).toMatchObject({ ok: false, field: "first" });
  });

  it("rejects a negative old value so increase/decrease wording stays correct", () => {
    expect(calculatePercentage({ mode: "percent-change", first: "-10", second: "-5" })).toMatchObject({ ok: false, field: "first" });
  });

  it("calculates symmetric percent difference using the mean of magnitudes", () => {
    const forward = calculatePercentage({ mode: "percent-difference", first: "40", second: "60" });
    const reverse = calculatePercentage({ mode: "percent-difference", first: "60", second: "40" });
    expect(forward).toMatchObject({ ok: true });
    expect(reverse).toMatchObject({ ok: true });
    if (forward.ok && reverse.ok) {
      expect(forward.result.value).toBeCloseTo(40, 12);
      expect(reverse.result.value).toBeCloseTo(40, 12);
    }
  });

  it("rejects percent difference when both values are zero", () => {
    expect(calculatePercentage({ mode: "percent-difference", first: "0", second: "0" })).toMatchObject({ ok: false, field: "second" });
  });

  it("avoids denominator underflow for the smallest positive finite number", () => {
    expect(calculatePercentage({ mode: "percent-difference", first: "5e-324", second: "0" })).toMatchObject({ ok: true, result: { value: 200 } });
  });

  it("rejects a zero whole, malformed input, non-finite input and out-of-range values", () => {
    expect(calculatePercentage({ mode: "part-of-whole", first: "2", second: "0" })).toMatchObject({ ok: false, field: "second" });
    expect(calculatePercentage({ mode: "part-of-whole", first: "0x10", second: "20" })).toMatchObject({ ok: false, field: "first" });
    expect(calculatePercentage({ mode: "part-of-whole", first: "Infinity", second: "20" })).toMatchObject({ ok: false, field: "first" });
    expect(calculatePercentage({ mode: "part-of-whole", first: "1000000000001", second: "20" })).toMatchObject({ ok: false, field: "first" });
    expect(calculatePercentage({ mode: "part-of-whole", first: "1".repeat(33), second: "20" })).toMatchObject({ ok: false, field: "first" });
    expect(calculatePercentage({ mode: "part-of-whole", first: `${" ".repeat(32)}1`, second: "20" })).toMatchObject({ ok: false, field: "first" });
  });
});
