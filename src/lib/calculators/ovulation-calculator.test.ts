import { describe, expect, it } from "vitest";
import { calculateOvulation } from "./ovulation-calculator";

describe("calculateOvulation", () => {
  it("computes ovulation day, 6-day fertile window, and next 3 cycles for 28-day cycle", () => {
    const res = calculateOvulation({
      lmpDate: "2026-03-01",
      cycleLength: "28",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.ovulationDayInCycle).toBe(15);
    expect(res.result.currentCycle.ovulationDateIso).toBe("2026-03-15");
    expect(res.result.currentCycle.fertileWindowStartIso).toBe("2026-03-10");
    expect(res.result.currentCycle.fertileWindowEndIso).toBe("2026-03-15");
    expect(res.result.currentCycle.nextPeriodIso).toBe("2026-03-29");
    expect(res.result.currentCycle.estimatedDueDateIso).toBe("2026-12-06");

    expect(res.result.nextThreeCycles).toHaveLength(3);
    expect(res.result.nextThreeCycles[0].cycleStartIso).toBe("2026-03-29");
    expect(res.result.nextThreeCycles[0].ovulationDateIso).toBe("2026-04-12");
    expect(res.result.nextThreeCycles[1].cycleStartIso).toBe("2026-04-26");
    expect(res.result.nextThreeCycles[2].cycleStartIso).toBe("2026-05-24");
  });

  it("handles boundary 21-day and 35-day cycle lengths", () => {
    const shortCycle = calculateOvulation({ lmpDate: "2026-03-01", cycleLength: "21" });
    expect(shortCycle.ok).toBe(true);
    if (shortCycle.ok) {
      // 21 - 14 = +7 days -> 2026-03-08
      expect(shortCycle.result.currentCycle.ovulationDateIso).toBe("2026-03-08");
      expect(shortCycle.result.currentCycle.fertileWindowStartIso).toBe("2026-03-03");
    }

    const longCycle = calculateOvulation({ lmpDate: "2026-03-01", cycleLength: "35" });
    expect(longCycle.ok).toBe(true);
    if (longCycle.ok) {
      // 35 - 14 = +21 days -> 2026-03-22
      expect(longCycle.result.currentCycle.ovulationDateIso).toBe("2026-03-22");
    }
  });

  it("rejects out-of-range cycle lengths and invalid dates", () => {
    const tooShort = calculateOvulation({ lmpDate: "2026-03-01", cycleLength: "20" });
    expect(tooShort.ok).toBe(false);
    if (!tooShort.ok) expect(tooShort.field).toBe("cycleLength");

    const tooLong = calculateOvulation({ lmpDate: "2026-03-01", cycleLength: "36" });
    expect(tooLong.ok).toBe(false);
    if (!tooLong.ok) expect(tooLong.field).toBe("cycleLength");

    const badDate = calculateOvulation({ lmpDate: "2026-04-31", cycleLength: "28" });
    expect(badDate.ok).toBe(false);
    if (!badDate.ok) expect(badDate.field).toBe("lmpDate");
  });
});
