import { describe, expect, it } from "vitest";
import { calculateTriangle } from "./triangle-calculator";

describe("calculateTriangle", () => {
  it("solves a 3-4-5 SSS right triangle", () => {
    const res = calculateTriangle({
      mode: "sss",
      angleUnit: "degrees",
      a: "3",
      b: "4",
      c: "5",
      angleA: "",
      angleB: "",
      angleC: "",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.area).toBeCloseTo(6, 8);
    expect(res.result.perimeter).toBeCloseTo(12, 8);
    expect(res.result.angleCDeg).toBeCloseTo(90, 6);
    expect(res.result.inradius).toBeCloseTo(1, 8);
    expect(res.result.circumradius).toBeCloseTo(2.5, 8);
    expect(res.result.sideType).toBe("Scalene");
    expect(res.result.angleType).toBe("Right");
  });

  it("solves an SAS equilateral triangle", () => {
    const res = calculateTriangle({
      mode: "sas",
      angleUnit: "degrees",
      a: "6",
      b: "6",
      c: "",
      angleA: "",
      angleB: "",
      angleC: "60",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.c).toBeCloseTo(6, 8);
    expect(res.result.angleADeg).toBeCloseTo(60, 6);
    expect(res.result.angleBDeg).toBeCloseTo(60, 6);
    expect(res.result.area).toBeCloseTo(9 * Math.sqrt(3), 6);
    expect(res.result.sideType).toBe("Equilateral");
    expect(res.result.angleType).toBe("Acute");
  });

  it("solves ASA and AAS triangles in degrees and radians", () => {
    const asa = calculateTriangle({
      mode: "asa",
      angleUnit: "degrees",
      a: "",
      b: "",
      c: "10",
      angleA: "45",
      angleB: "45",
      angleC: "",
    });
    expect(asa.ok).toBe(true);
    if (asa.ok) {
      expect(asa.result.angleCDeg).toBeCloseTo(90, 6);
      expect(asa.result.a).toBeCloseTo(Math.SQRT1_2 * 10, 6);
      expect(asa.result.b).toBeCloseTo(Math.SQRT1_2 * 10, 6);
    }

    const aas = calculateTriangle({
      mode: "aas",
      angleUnit: "radians",
      a: "5",
      b: "",
      c: "",
      angleA: String(Math.PI / 6),
      angleB: String(Math.PI / 3),
      angleC: "",
    });
    expect(aas.ok).toBe(true);
    if (aas.ok) {
      expect(aas.result.angleCDeg).toBeCloseTo(90, 5);
      expect(aas.result.c).toBeCloseTo(10, 5);
    }
  });

  it("rejects triangle inequality violations and invalid angles", () => {
    const badSSS = calculateTriangle({
      mode: "sss",
      angleUnit: "degrees",
      a: "1",
      b: "2",
      c: "10",
      angleA: "",
      angleB: "",
      angleC: "",
    });
    expect(badSSS.ok).toBe(false);

    const badASA = calculateTriangle({
      mode: "asa",
      angleUnit: "degrees",
      a: "",
      b: "",
      c: "10",
      angleA: "100",
      angleB: "90",
      angleC: "",
    });
    expect(badASA.ok).toBe(false);

    const badSAS = calculateTriangle({
      mode: "sas",
      angleUnit: "degrees",
      a: "5",
      b: "5",
      c: "",
      angleA: "",
      angleB: "",
      angleC: "180",
    });
    expect(badSAS.ok).toBe(false);
  });
});
