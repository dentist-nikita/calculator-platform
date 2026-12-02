import { describe, expect, it } from "vitest";
import { calculateHeight, type HeightInput } from "./height-calculator";

const BASE_INPUT: HeightInput = {
  mode: "converter",
  direction: "usToMetric",
  feet: "5",
  inches: "10",
  centimeters: "177.8",
  childSex: "boy",
  unitSystem: "us",
  motherFeet: "5",
  motherInches: "5",
  fatherFeet: "5",
  fatherInches: "10",
  motherCm: "165",
  fatherCm: "178",
};

describe("calculateHeight", () => {
  it("converts 5 ft 10 in to exact 177.8 cm and 1.778 m", () => {
    const res = calculateHeight(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "converter") return;
    expect(res.result.centimeters).toBeCloseTo(177.8, 6);
    expect(res.result.meters).toBeCloseTo(1.778, 6);
    expect(res.result.totalInches).toBeCloseTo(70, 6);
  });

  it("converts 180 cm to feet and inches", () => {
    const res = calculateHeight({
      ...BASE_INPUT,
      direction: "metricToUs",
      centimeters: "180",
    });
    expect(res.ok).toBe(true);
    if (!res.ok || res.result.mode !== "converter") return;
    expect(res.result.feetPart).toBe(5);
    expect(res.result.inchesPart).toBeCloseTo(10.8661, 3);
  });

  it("predicts mid-parental height for a boy and girl in metric", () => {
    const boy = calculateHeight({
      ...BASE_INPUT,
      mode: "childPredictor",
      unitSystem: "metric",
      childSex: "boy",
      motherCm: "165",
      fatherCm: "178",
    });
    expect(boy.ok).toBe(true);
    if (boy.ok && boy.result.mode === "childPredictor") {
      expect(boy.result.predictedCm).toBeCloseTo((165 + 178 + 13) / 2, 6);
      expect(boy.result.rangeLowCm).toBeCloseTo(178 - 8.5, 6);
      expect(boy.result.rangeHighCm).toBeCloseTo(178 + 8.5, 6);
    }

    const girl = calculateHeight({
      ...BASE_INPUT,
      mode: "childPredictor",
      unitSystem: "metric",
      childSex: "girl",
      motherCm: "165",
      fatherCm: "178",
    });
    expect(girl.ok).toBe(true);
    if (girl.ok && girl.result.mode === "childPredictor") {
      expect(girl.result.predictedCm).toBeCloseTo((165 + 178 - 13) / 2, 6);
    }
  });

  it("rejects zero total height and out-of-range inches or cm", () => {
    const zero = calculateHeight({ ...BASE_INPUT, feet: "0", inches: "0" });
    expect(zero.ok).toBe(false);
    if (!zero.ok) expect(zero.field).toBe("feet");

    const badInches = calculateHeight({ ...BASE_INPUT, inches: "12" });
    expect(badInches.ok).toBe(false);
    if (!badInches.ok) expect(badInches.field).toBe("inches");

    const badCm = calculateHeight({ ...BASE_INPUT, direction: "metricToUs", centimeters: "350" });
    expect(badCm.ok).toBe(false);
    if (!badCm.ok) expect(badCm.field).toBe("centimeters");
  });
});
