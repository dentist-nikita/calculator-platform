import { describe, expect, it } from "vitest";
import { calculateDueDate, type DueDateInput } from "./due-date-calculator";

const BASE_INPUT: DueDateInput = {
  method: "lmp",
  lmpDate: "2026-01-01",
  cycleLength: "28",
  conceptionDate: "2026-01-15",
  ultrasoundDate: "2026-03-12",
  ultrasoundWeeks: "10",
  ultrasoundDays: "0",
  ivfTransferDate: "2026-01-20",
  ivfEmbryoAge: "5",
  referenceDate: "2026-04-09",
};

describe("calculateDueDate", () => {
  it("computes LMP due date, early/full term dates, and gestational age", () => {
    const res = calculateDueDate(BASE_INPUT);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.estimatedDueDate).toBe("2026-10-08");
    expect(res.result.estimatedConceptionDate).toBe("2026-01-15");
    // 2026-01-01 + 259 days = 2026-09-17
    expect(res.result.earlyTermDate).toBe("2026-09-17");
    // 2026-01-01 + 273 days = 2026-10-01
    expect(res.result.fullTermDate).toBe("2026-10-01");
    // 2026-01-01 to 2026-04-09 = 98 days = 14w 0d -> 2nd trimester
    expect(res.result.gestationalWeeks).toBe(14);
    expect(res.result.gestationalRemainderDays).toBe(0);
    expect(res.result.trimester).toBe(2);
  });

  it("handles short 21-day cycle adjustment (-7 days)", () => {
    const res = calculateDueDate({ ...BASE_INPUT, cycleLength: "21" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.estimatedDueDate).toBe("2026-10-01");
  });

  it("computes conception, ultrasound, and IVF Day 3/Day 5 modes consistently", () => {
    const conc = calculateDueDate({ ...BASE_INPUT, method: "conception" });
    expect(conc.ok && conc.result.estimatedDueDate).toBe("2026-10-08");

    const us = calculateDueDate({ ...BASE_INPUT, method: "ultrasound" });
    expect(us.ok && us.result.estimatedDueDate).toBe("2026-10-08");

    const ivf = calculateDueDate({ ...BASE_INPUT, method: "ivf" });
    expect(ivf.ok && ivf.result.estimatedDueDate).toBe("2026-10-08");
  });

  it("rejects invalid inputs with field-level errors", () => {
    const badLmp = calculateDueDate({ ...BASE_INPUT, lmpDate: "not-a-date" });
    expect(badLmp.ok).toBe(false);
    if (!badLmp.ok) expect(badLmp.field).toBe("lmpDate");

    const badDays = calculateDueDate({
      ...BASE_INPUT,
      method: "ultrasound",
      ultrasoundDays: "7",
    });
    expect(badDays.ok).toBe(false);
    if (!badDays.ok) expect(badDays.field).toBe("ultrasoundDays");

    const badRef = calculateDueDate({ ...BASE_INPUT, referenceDate: "" });
    expect(badRef.ok).toBe(false);
    if (!badRef.ok) expect(badRef.field).toBe("referenceDate");
  });
});
