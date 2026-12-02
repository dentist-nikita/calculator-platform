import { describe, expect, it } from "vitest";
import { calculatePregnancy, type PregnancyInput } from "./pregnancy-calculator";

const BASE_INPUT: PregnancyInput = {
  method: "lmp",
  dueDate: "2026-10-08",
  lmpDate: "2026-01-01",
  cycleLength: "28",
  ultrasoundDate: "2026-06-04",
  ultrasoundWeeks: "22",
  ultrasoundDays: "0",
  conceptionDate: "2026-01-15",
  ivfTransferDate: "2026-01-20",
  ivfEmbryoAge: "5",
  referenceDate: "2026-05-21",
};

describe("calculatePregnancy", () => {
  it("computes standard 28-day LMP due date, gestational age, and second trimester", () => {
    const res = calculatePregnancy(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    // 2026-01-01 + 280 days = 2026-10-08
    expect(res.result.estimatedDueDate).toBe("2026-10-08");
    expect(res.result.estimatedConceptionDate).toBe("2026-01-15");
    // 2026-01-01 to 2026-05-21 = 140 days = 20w 0d
    expect(res.result.gestationalDays).toBe(140);
    expect(res.result.gestationalWeeks).toBe(20);
    expect(res.result.gestationalRemainderDays).toBe(0);
    expect(res.result.trimester).toBe(2);
    expect(res.result.milestones).toHaveLength(8);
  });

  it("adjusts LMP due date for a 32-day cycle (+4 days)", () => {
    const res = calculatePregnancy({
      ...BASE_INPUT,
      method: "lmp",
      cycleLength: "32",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.estimatedDueDate).toBe("2026-10-12");
    expect(res.result.gestationalDays).toBe(136);
  });

  it("computes Due Date, Conception, Ultrasound, and IVF Day 3 / Day 5 modes", () => {
    const dueMode = calculatePregnancy({ ...BASE_INPUT, method: "due-date" });
    expect(dueMode.ok).toBe(true);
    if (dueMode.ok) {
      expect(dueMode.result.lmpEquivalentStart).toBe("2026-01-01");
    }

    const concMode = calculatePregnancy({ ...BASE_INPUT, method: "conception" });
    expect(concMode.ok).toBe(true);
    if (concMode.ok) {
      expect(concMode.result.estimatedDueDate).toBe("2026-10-08");
    }

    const usMode = calculatePregnancy({ ...BASE_INPUT, method: "ultrasound" });
    expect(usMode.ok).toBe(true);
    if (usMode.ok) {
      expect(usMode.result.estimatedDueDate).toBe("2026-10-08");
    }

    const ivf5 = calculatePregnancy({
      ...BASE_INPUT,
      method: "ivf",
      ivfTransferDate: "2026-01-20",
      ivfEmbryoAge: "5",
    });
    expect(ivf5.ok).toBe(true);
    if (ivf5.ok) {
      // 2026-01-20 + 261 days = 2026-10-08
      expect(ivf5.result.estimatedDueDate).toBe("2026-10-08");
    }

    const ivf3 = calculatePregnancy({
      ...BASE_INPUT,
      method: "ivf",
      ivfTransferDate: "2026-01-18",
      ivfEmbryoAge: "3",
    });
    expect(ivf3.ok).toBe(true);
    if (ivf3.ok) {
      expect(ivf3.result.estimatedDueDate).toBe("2026-10-08");
    }
  });

  it("handles reference date before pregnancy start and past due date", () => {
    const early = calculatePregnancy({
      ...BASE_INPUT,
      referenceDate: "2025-12-25",
    });
    expect(early.ok).toBe(true);
    if (early.ok) {
      expect(early.result.isBeforePregnancyStart).toBe(true);
      expect(early.result.gestationalWeeks).toBe(0);
      expect(early.result.trimester).toBe(1);
    }

    const late = calculatePregnancy({
      ...BASE_INPUT,
      referenceDate: "2026-10-15",
    });
    expect(late.ok).toBe(true);
    if (late.ok) {
      expect(late.result.isPastDueDate).toBe(true);
      expect(late.result.trimester).toBe(3);
      expect(late.result.daysUntilDue).toBe(-7);
    }
  });

  it("rejects invalid dates, out-of-range cycles, and invalid ultrasound ages", () => {
    const badDate = calculatePregnancy({ ...BASE_INPUT, lmpDate: "2026-02-30" });
    expect(badDate).toEqual({
      ok: false,
      field: "lmpDate",
      error: "Enter a valid last menstrual period date (YYYY-MM-DD).",
    });

    const badCycle = calculatePregnancy({ ...BASE_INPUT, cycleLength: "50" });
    expect(badCycle.ok).toBe(false);
    if (!badCycle.ok) expect(badCycle.field).toBe("cycleLength");

    const zeroUs = calculatePregnancy({
      ...BASE_INPUT,
      method: "ultrasound",
      ultrasoundWeeks: "0",
      ultrasoundDays: "0",
    });
    expect(zeroUs.ok).toBe(false);
    if (!zeroUs.ok) expect(zeroUs.field).toBe("ultrasoundWeeks");
  });
});
