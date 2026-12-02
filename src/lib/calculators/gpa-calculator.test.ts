import { describe, expect, it } from "vitest";
import {
  calculateGpa,
  formatGpa,
  MAX_GPA_COURSES,
  type GpaInput,
} from "./gpa-calculator";

describe("gpa-calculator", () => {
  it("computes term GPA for ordinary graded courses", () => {
    const input: GpaInput = {
      courses: [
        { id: "1", name: "Math", credits: "3", grade: "A" },
        { id: "2", name: "English", credits: "3", grade: "B+" },
        { id: "3", name: "History", credits: "2", grade: "A-" },
      ],
      priorGpa: "",
      priorCredits: "",
    };

    const outcome = calculateGpa(input);
    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;

    expect(outcome.result.termGradedCredits).toBe(8);
    expect(outcome.result.termTotalCredits).toBe(8);
    expect(outcome.result.termQualityPoints).toBeCloseTo(29.3, 6);
    expect(outcome.result.termGpa).toBeCloseTo(3.6625, 6);
    expect(formatGpa(outcome.result.termGpa!)).toBe("3.66");
    expect(outcome.result.cumulativeGpa).toBeCloseTo(3.6625, 6);
    expect(outcome.result.hasPrior).toBe(false);
  });

  it("combines term GPA with prior cumulative GPA and credits", () => {
    const input: GpaInput = {
      courses: [
        { id: "1", name: "Math", credits: "3", grade: "A" },
        { id: "2", name: "English", credits: "3", grade: "B+" },
        { id: "3", name: "History", credits: "2", grade: "A-" },
      ],
      priorGpa: "3.50",
      priorCredits: "30",
    };

    const outcome = calculateGpa(input);
    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;

    expect(outcome.result.hasPrior).toBe(true);
    expect(outcome.result.cumulativeCredits).toBe(38);
    expect(outcome.result.cumulativeQualityPoints).toBeCloseTo(134.3, 6);
    expect(outcome.result.cumulativeGpa).toBeCloseTo(134.3 / 38, 6);
    expect(formatGpa(outcome.result.cumulativeGpa)).toBe("3.53");
  });

  it("excludes Pass/No-Pass courses from GPA credits while keeping F at 0.0", () => {
    const input: GpaInput = {
      courses: [
        { id: "1", name: "Seminar", credits: "3", grade: "P" },
        { id: "2", name: "Lab", credits: "2", grade: "NP" },
        { id: "3", name: "Physics", credits: "3", grade: "F" },
      ],
      priorGpa: "",
      priorCredits: "",
    };

    const outcome = calculateGpa(input);
    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;

    expect(outcome.result.termTotalCredits).toBe(8);
    expect(outcome.result.termGradedCredits).toBe(3);
    expect(outcome.result.termQualityPoints).toBe(0);
    expect(outcome.result.termGpa).toBe(0);
    expect(outcome.result.breakdown[0].qualityPoints).toBeNull();
    expect(outcome.result.breakdown[2].qualityPoints).toBe(0);
  });

  it("allows all Pass/No-Pass term when prior graded credits exist", () => {
    const input: GpaInput = {
      courses: [{ id: "1", name: "Internship", credits: "3", grade: "P" }],
      priorGpa: "3.40",
      priorCredits: "15",
    };

    const outcome = calculateGpa(input);
    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;

    expect(outcome.result.termGpa).toBeNull();
    expect(outcome.result.cumulativeGpa).toBeCloseTo(3.4, 6);
  });

  it("rejects empty course list and exceeding max courses", () => {
    const emptyOutcome = calculateGpa({
      courses: [],
      priorGpa: "",
      priorCredits: "",
    });
    expect(emptyOutcome.ok).toBe(false);
    if (!emptyOutcome.ok) expect(emptyOutcome.field).toBe("courses");

    const tooManyCourses = Array.from({ length: MAX_GPA_COURSES + 1 }, (_, i) => ({
      id: `${i}`,
      name: `Course ${i}`,
      credits: "3",
      grade: "A" as const,
    }));
    const maxOutcome = calculateGpa({
      courses: tooManyCourses,
      priorGpa: "",
      priorCredits: "",
    });
    expect(maxOutcome.ok).toBe(false);
    if (!maxOutcome.ok) expect(maxOutcome.field).toBe("courses");
  });

  it("rejects zero, negative, out-of-range, or non-numeric credits", () => {
    const zeroCredits = calculateGpa({
      courses: [{ id: "1", name: "Math", credits: "0", grade: "A" }],
      priorGpa: "",
      priorCredits: "",
    });
    expect(zeroCredits.ok).toBe(false);
    if (!zeroCredits.ok) expect(zeroCredits.field).toBe("course-0-credits");

    const overMaxCredits = calculateGpa({
      courses: [{ id: "1", name: "Math", credits: "31", grade: "A" }],
      priorGpa: "",
      priorCredits: "",
    });
    expect(overMaxCredits.ok).toBe(false);

    const invalidCredits = calculateGpa({
      courses: [{ id: "1", name: "Math", credits: "abc", grade: "A" }],
      priorGpa: "",
      priorCredits: "",
    });
    expect(invalidCredits.ok).toBe(false);
  });

  it("rejects partial prior GPA inputs, out-of-range prior values, and zero total graded credits", () => {
    const missingPriorCredits = calculateGpa({
      courses: [{ id: "1", name: "Math", credits: "3", grade: "A" }],
      priorGpa: "3.5",
      priorCredits: "",
    });
    expect(missingPriorCredits.ok).toBe(false);
    if (!missingPriorCredits.ok) expect(missingPriorCredits.field).toBe("priorCredits");

    const missingPriorGpa = calculateGpa({
      courses: [{ id: "1", name: "Math", credits: "3", grade: "A" }],
      priorGpa: "",
      priorCredits: "30",
    });
    expect(missingPriorGpa.ok).toBe(false);
    if (!missingPriorGpa.ok) expect(missingPriorGpa.field).toBe("priorGpa");

    const highPriorGpa = calculateGpa({
      courses: [{ id: "1", name: "Math", credits: "3", grade: "A" }],
      priorGpa: "4.5",
      priorCredits: "30",
    });
    expect(highPriorGpa.ok).toBe(false);
    if (!highPriorGpa.ok) expect(highPriorGpa.field).toBe("priorGpa");

    const noGradedCredits = calculateGpa({
      courses: [{ id: "1", name: "Seminar", credits: "3", grade: "P" }],
      priorGpa: "",
      priorCredits: "",
    });
    expect(noGradedCredits.ok).toBe(false);
    if (!noGradedCredits.ok) expect(noGradedCredits.field).toBe("courses");
  });
});
