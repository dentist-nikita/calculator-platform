import { describe, expect, it } from "vitest";
import { calculateBodyFat, type BodyFatInput } from "./body-fat-calculator";

const US_MALE_DEFAULT: BodyFatInput = {
  unitSystem: "us",
  sex: "male",
  age: "25",
  weightLbs: "170",
  heightFeet: "5",
  heightInches: "10",
  neckInches: "15.5",
  waistInches: "34",
  hipInches: "37",
  weightKg: "77",
  heightCm: "178",
  neckCm: "39",
  waistCm: "86",
  hipCm: "94",
};

describe("calculateBodyFat", () => {
  it("computes US Navy and BMI-based body fat for adult male", () => {
    const res = calculateBodyFat(US_MALE_DEFAULT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.navyBodyFatPct).toBeCloseTo(16.46, 1);
    expect(res.result.category.id).toBe("fitness");
    expect(res.result.bmi).toBeCloseTo(24.39, 1);
    expect(res.result.bmiBodyFatPct).toBeCloseTo(18.82, 1);
    expect(res.result.fatMassLbs + res.result.leanMassLbs).toBeCloseTo(170, 5);
  });

  it("computes Metric US Navy body fat for adult female using hip circumference", () => {
    const res = calculateBodyFat({
      ...US_MALE_DEFAULT,
      unitSystem: "metric",
      sex: "female",
      age: "30",
      weightKg: "62",
      heightCm: "165",
      neckCm: "33",
      waistCm: "72",
      hipCm: "96",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.navyBodyFatPct).toBeCloseTo(25.93, 1);
    expect(res.result.category.id).toBe("average");
    expect(res.result.fatMassKg + res.result.leanMassKg).toBeCloseTo(62, 5);
  });

  it("rejects waist <= neck for male and out-of-range hip for female", () => {
    const maleInvalid = calculateBodyFat({
      ...US_MALE_DEFAULT,
      neckInches: "34",
      waistInches: "34",
    });
    expect(maleInvalid).toEqual({
      ok: false,
      field: "waistInches",
      error: "Waist circumference must be greater than neck circumference.",
    });

    const femaleInvalid = calculateBodyFat({
      ...US_MALE_DEFAULT,
      unitSystem: "metric",
      sex: "female",
      neckCm: "35",
      waistCm: "72",
      hipCm: "40",
    });
    expect(femaleInvalid).toEqual({
      ok: false,
      field: "hipCm",
      error: "Hip (cm) must be between 50 and 215.",
    });
  });

  it("rejects invalid age, empty fields, and out-of-range circumferences", () => {
    const young = calculateBodyFat({ ...US_MALE_DEFAULT, age: "12" });
    expect(young.ok).toBe(false);
    if (!young.ok) expect(young.field).toBe("age");

    const emptyHipFemale = calculateBodyFat({
      ...US_MALE_DEFAULT,
      sex: "female",
      hipInches: "",
    });
    expect(emptyHipFemale.ok).toBe(false);
    if (!emptyHipFemale.ok) expect(emptyHipFemale.field).toBe("hipInches");
  });
});
