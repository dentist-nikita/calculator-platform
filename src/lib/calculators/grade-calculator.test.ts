import { describe, expect, it } from "vitest";
import {
  calculateGrade,
  MAX_GRADE_ITEMS,
  percentageToLetterGrade,
} from "./grade-calculator";

describe("grade-calculator", () => {
  it("computes weighted course average and remaining weight", () => {
    const outcome = calculateGrade({
      mode: "weighted",
      items: [
        { id: "1", name: "Homework", score: "92", weight: "20" },
        { id: "2", name: "Project", score: "85", weight: "30" },
        { id: "3", name: "Midterm", score: "88", weight: "25" },
      ],
    });

    expect(outcome.ok).toBe(true);
    if (!outcome.ok || outcome.result.mode !== "weighted") return;

    expect(outcome.result.totalWeight).toBe(75);
    expect(outcome.result.remainingWeight).toBe(25);
    expect(outcome.result.earnedWeightedPoints).toBeCloseTo(65.9, 6);
    expect(outcome.result.weightedAverage).toBeCloseTo(87.8666667, 5);
    expect(outcome.result.letterGrade).toBe("B+");
  });

  it("computes required final exam score in final-needed mode", () => {
    const outcome = calculateGrade({
      mode: "final-needed",
      currentGrade: "86",
      targetGrade: "90",
      finalWeight: "30",
    });

    expect(outcome.ok).toBe(true);
    if (!outcome.ok || outcome.result.mode !== "final-needed") return;

    expect(outcome.result.currentWeight).toBe(70);
    expect(outcome.result.requiredFinalScore).toBeCloseTo(29.8 / 0.3, 6);
    expect(outcome.result.feasibility).toBe("achievable");
    expect(outcome.result.requiredLetterGrade).toBe("A+");
  });

  it("classifies already-secured and extra-credit-needed feasibility states", () => {
    const secured = calculateGrade({
      mode: "final-needed",
      currentGrade: "95",
      targetGrade: "70",
      finalWeight: "20",
    });
    expect(secured.ok).toBe(true);
    if (secured.ok && secured.result.mode === "final-needed") {
      expect(secured.result.requiredFinalScore).toBeCloseTo(-30, 6);
      expect(secured.result.feasibility).toBe("already-secured");
    }

    const extraCredit = calculateGrade({
      mode: "final-needed",
      currentGrade: "70",
      targetGrade: "90",
      finalWeight: "25",
    });
    expect(extraCredit.ok).toBe(true);
    if (extraCredit.ok && extraCredit.result.mode === "final-needed") {
      expect(extraCredit.result.requiredFinalScore).toBeCloseTo(150, 6);
      expect(extraCredit.result.feasibility).toBe("extra-credit-needed");
    }
  });

  it("maps percentage boundaries to standard US letter grades", () => {
    expect(percentageToLetterGrade(97)).toBe("A+");
    expect(percentageToLetterGrade(93)).toBe("A");
    expect(percentageToLetterGrade(90)).toBe("A-");
    expect(percentageToLetterGrade(80)).toBe("B-");
    expect(percentageToLetterGrade(60)).toBe("D-");
    expect(percentageToLetterGrade(59.9)).toBe("F");
  });

  it("rejects invalid weighted items and bounds", () => {
    const empty = calculateGrade({ mode: "weighted", items: [] });
    expect(empty.ok).toBe(false);
    if (!empty.ok) expect(empty.field).toBe("items");

    const tooMany = calculateGrade({
      mode: "weighted",
      items: Array.from({ length: MAX_GRADE_ITEMS + 1 }, (_, i) => ({
        id: `${i}`,
        name: `Item ${i}`,
        score: "90",
        weight: "5",
      })),
    });
    expect(tooMany.ok).toBe(false);

    const zeroWeight = calculateGrade({
      mode: "weighted",
      items: [{ id: "1", name: "Quiz", score: "90", weight: "0" }],
    });
    expect(zeroWeight.ok).toBe(false);
    if (!zeroWeight.ok) expect(zeroWeight.field).toBe("item-0-weight");

    const overScore = calculateGrade({
      mode: "weighted",
      items: [{ id: "1", name: "Quiz", score: "201", weight: "10" }],
    });
    expect(overScore.ok).toBe(false);
    if (!overScore.ok) expect(overScore.field).toBe("item-0-score");
  });

  it("rejects invalid final-needed inputs", () => {
    const zeroFinalWeight = calculateGrade({
      mode: "final-needed",
      currentGrade: "85",
      targetGrade: "90",
      finalWeight: "0",
    });
    expect(zeroFinalWeight.ok).toBe(false);
    if (!zeroFinalWeight.ok) expect(zeroFinalWeight.field).toBe("finalWeight");

    const badCurrent = calculateGrade({
      mode: "final-needed",
      currentGrade: "abc",
      targetGrade: "90",
      finalWeight: "20",
    });
    expect(badCurrent.ok).toBe(false);
    if (!badCurrent.ok) expect(badCurrent.field).toBe("currentGrade");
  });
});
