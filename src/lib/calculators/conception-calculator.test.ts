import { describe, expect, it } from "vitest";
import { calculateConception } from "./conception-calculator";

describe("calculateConception", () => {
  it("projects 6 cycles for a standard 28-day cycle", () => {
    const res = calculateConception({ lmpDate: "2026-03-01", cycleLength: "28" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.ovulationDayInCycle).toBe(15);
    expect(res.result.cycles).toHaveLength(6);

    const c1 = res.result.cycles[0];
    expect(c1.cycleStartIso).toBe("2026-03-01");
    expect(c1.mostLikelyConceptionIso).toBe("2026-03-15");
    expect(c1.fertileWindowStartIso).toBe("2026-03-10");
    expect(c1.fertileWindowEndIso).toBe("2026-03-15");
    expect(c1.peakWindowStartIso).toBe("2026-03-13");
    expect(c1.estimatedDueDateIso).toBe("2026-12-06");

    const c6 = res.result.cycles[5];
    expect(c6.cycleStartIso).toBe("2026-07-19");
    expect(c6.mostLikelyConceptionIso).toBe("2026-08-02");
  });

  it("handles boundary 22-day and 44-day cycles", () => {
    const short = calculateConception({ lmpDate: "2026-03-01", cycleLength: "22" });
    expect(short.ok).toBe(true);
    if (short.ok) {
      expect(short.result.ovulationDayInCycle).toBe(9);
      expect(short.result.cycles[0].mostLikelyConceptionIso).toBe("2026-03-09");
    }

    const long = calculateConception({ lmpDate: "2026-03-01", cycleLength: "44" });
    expect(long.ok).toBe(true);
    if (long.ok) {
      expect(long.result.ovulationDayInCycle).toBe(31);
      expect(long.result.cycles[0].mostLikelyConceptionIso).toBe("2026-03-31");
    }
  });

  it("rejects invalid dates and out-of-range cycle lengths", () => {
    expect(calculateConception({ lmpDate: "not-a-date", cycleLength: "28" })).toMatchObject({
      ok: false,
      field: "lmpDate",
    });
    expect(calculateConception({ lmpDate: "2026-02-29", cycleLength: "28" })).toMatchObject({
      ok: false,
      field: "lmpDate",
    });
    expect(calculateConception({ lmpDate: "2026-03-01", cycleLength: "21" })).toMatchObject({
      ok: false,
      field: "cycleLength",
    });
    expect(calculateConception({ lmpDate: "2026-03-01", cycleLength: "45" })).toMatchObject({
      ok: false,
      field: "cycleLength",
    });
  });
});
