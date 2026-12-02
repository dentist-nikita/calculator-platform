import { describe, expect, it } from "vitest";
import {
  calculatePregnancyConception,
  type PregnancyConceptionInput,
} from "./pregnancy-conception-calculator";

const BASE_INPUT: PregnancyConceptionInput = {
  method: "due-date",
  dueDate: "2026-12-06",
  lmpDate: "2026-03-01",
  cycleLength: "28",
  ultrasoundDate: "2026-06-01",
  ultrasoundWeeks: "13",
  ultrasoundDays: "1",
};

describe("calculatePregnancyConception", () => {
  it("calculates conception from due date (EDD - 266 days)", () => {
    const res = calculatePregnancyConception(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.estimatedConceptionIso).toBe("2026-03-15");
    expect(res.result.equivalentLmpIso).toBe("2026-03-01");
    expect(res.result.conceptionWindowStartIso).toBe("2026-03-13");
    expect(res.result.conceptionWindowEndIso).toBe("2026-03-17");
    expect(res.result.intercourseWindowStartIso).toBe("2026-03-10");
    expect(res.result.intercourseWindowEndIso).toBe("2026-03-16");
  });

  it("calculates conception from LMP with custom cycle length (32 days)", () => {
    const res = calculatePregnancyConception({
      ...BASE_INPUT,
      method: "lmp",
      lmpDate: "2026-03-01",
      cycleLength: "32",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 32 - 14 = 18 days after Mar 1 -> Mar 19
    expect(res.result.estimatedConceptionIso).toBe("2026-03-19");
    expect(res.result.estimatedDueDateIso).toBe("2026-12-10");
  });

  it("calculates conception from ultrasound date and gestational age", () => {
    const res = calculatePregnancyConception({
      ...BASE_INPUT,
      method: "ultrasound",
      ultrasoundDate: "2026-06-01",
      ultrasoundWeeks: "13",
      ultrasoundDays: "1",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 13w1d = 92 days before 2026-06-01 -> 2026-03-01 LMP -> 2026-03-15 conception
    expect(res.result.equivalentLmpIso).toBe("2026-03-01");
    expect(res.result.estimatedConceptionIso).toBe("2026-03-15");
    expect(res.result.estimatedDueDateIso).toBe("2026-12-06");
  });

  it("handles boundary cycle lengths (22 and 44 days)", () => {
    const short = calculatePregnancyConception({
      ...BASE_INPUT,
      method: "lmp",
      cycleLength: "22",
    });
    expect(short.ok).toBe(true);
    if (short.ok) {
      expect(short.result.estimatedConceptionIso).toBe("2026-03-09");
    }

    const long = calculatePregnancyConception({
      ...BASE_INPUT,
      method: "lmp",
      cycleLength: "44",
    });
    expect(long.ok).toBe(true);
    if (long.ok) {
      expect(long.result.estimatedConceptionIso).toBe("2026-03-31");
    }
  });

  it("rejects invalid dates and out-of-range inputs", () => {
    expect(
      calculatePregnancyConception({ ...BASE_INPUT, method: "due-date", dueDate: "2026-02-30" }),
    ).toMatchObject({ ok: false, field: "dueDate" });

    expect(
      calculatePregnancyConception({ ...BASE_INPUT, method: "lmp", cycleLength: "21" }),
    ).toMatchObject({ ok: false, field: "cycleLength" });

    expect(
      calculatePregnancyConception({
        ...BASE_INPUT,
        method: "ultrasound",
        ultrasoundWeeks: "1",
        ultrasoundDays: "0",
      }),
    ).toMatchObject({ ok: false, field: "ultrasoundWeeks" });

    expect(
      calculatePregnancyConception({
        ...BASE_INPUT,
        method: "ultrasound",
        ultrasoundDays: "7",
      }),
    ).toMatchObject({ ok: false, field: "ultrasoundDays" });
  });
});
