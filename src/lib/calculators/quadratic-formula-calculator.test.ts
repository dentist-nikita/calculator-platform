import { describe, expect, it } from "vitest";
import { calculateQuadratic } from "./quadratic-formula-calculator";

describe("quadratic-formula-calculator", () => {
  it("computes two distinct real roots when discriminant > 0", () => {
    const res = calculateQuadratic({ a: "1", b: "-5", c: "6" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.nature).toBe("two-real");
    expect(res.result.discriminant).toBe(1);
    expect(res.result.realRoot1).toBeCloseTo(3, 8);
    expect(res.result.realRoot2).toBeCloseTo(2, 8);
    expect(res.result.vertexX).toBeCloseTo(2.5, 8);
    expect(res.result.vertexY).toBeCloseTo(-0.25, 8);
  });

  it("computes one repeated real root when discriminant === 0", () => {
    const res = calculateQuadratic({ a: "1", b: "1", c: "0.25" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.nature).toBe("one-repeated-real");
    expect(res.result.discriminant).toBe(0);
    expect(res.result.realRoot1).toBeCloseTo(-0.5, 8);
    expect(res.result.realRoot2).toBeCloseTo(-0.5, 8);
  });

  it("computes complex conjugate roots when discriminant < 0", () => {
    const res = calculateQuadratic({ a: "1", b: "2", c: "5" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.nature).toBe("two-complex");
    expect(res.result.discriminant).toBe(-16);
    expect(res.result.complexRealPart).toBeCloseTo(-1, 8);
    expect(res.result.complexImagPart).toBeCloseTo(2, 8);
  });

  it("rejects a = 0 and non-numeric coefficients", () => {
    const zeroA = calculateQuadratic({ a: "0", b: "4", c: "2" });
    expect(zeroA.ok).toBe(false);
    if (!zeroA.ok) expect(zeroA.field).toBe("a");

    const badB = calculateQuadratic({ a: "1", b: "foo", c: "2" });
    expect(badB.ok).toBe(false);
    if (!badB.ok) expect(badB.field).toBe("b");
  });
});
