import { describe, expect, it } from "vitest";
import { calculatePeriod } from "./period-calculator";

describe("calculatePeriod", () => {
  it("projects the next 6 periods and fertile windows for a 28-day cycle and 5-day period", () => {
    const res = calculatePeriod({
      lastPeriodDate: "2026-03-01",
      periodLength: "5",
      cycleLength: "28",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.upcomingCycles).toHaveLength(6);
    expect(res.result.nextPeriod.periodStartIso).toBe("2026-03-29");
    expect(res.result.nextPeriod.periodEndIso).toBe("2026-04-02");
    expect(res.result.nextPeriod.ovulationIso).toBe("2026-04-12");
    expect(res.result.nextPeriod.fertileWindowStartIso).toBe("2026-04-07");
    expect(res.result.nextPeriod.fertileWindowEndIso).toBe("2026-04-12");
  });

  it("handles 1-day period duration and boundary cycle lengths (21 and 45 days)", () => {
    const oneDay = calculatePeriod({
      lastPeriodDate: "2026-03-01",
      periodLength: "1",
      cycleLength: "21",
    });
    expect(oneDay.ok).toBe(true);
    if (oneDay.ok) {
      expect(oneDay.result.nextPeriod.periodStartIso).toBe("2026-03-22");
      expect(oneDay.result.nextPeriod.periodEndIso).toBe("2026-03-22");
      expect(oneDay.result.nextPeriod.formattedPeriodRange).toBe("Mar 22, 2026");
    }

    const longCycle = calculatePeriod({
      lastPeriodDate: "2026-03-01",
      periodLength: "10",
      cycleLength: "45",
    });
    expect(longCycle.ok).toBe(true);
    if (longCycle.ok) {
      expect(longCycle.result.nextPeriod.periodStartIso).toBe("2026-04-15");
      expect(longCycle.result.nextPeriod.periodEndIso).toBe("2026-04-24");
    }
  });

  it("rejects invalid dates, period durations, and cycle lengths", () => {
    expect(
      calculatePeriod({ lastPeriodDate: "2026-04-31", periodLength: "5", cycleLength: "28" }),
    ).toMatchObject({ ok: false, field: "lastPeriodDate" });

    expect(
      calculatePeriod({ lastPeriodDate: "2026-03-01", periodLength: "0", cycleLength: "28" }),
    ).toMatchObject({ ok: false, field: "periodLength" });

    expect(
      calculatePeriod({ lastPeriodDate: "2026-03-01", periodLength: "11", cycleLength: "28" }),
    ).toMatchObject({ ok: false, field: "periodLength" });

    expect(
      calculatePeriod({ lastPeriodDate: "2026-03-01", periodLength: "5", cycleLength: "20" }),
    ).toMatchObject({ ok: false, field: "cycleLength" });

    expect(
      calculatePeriod({ lastPeriodDate: "2026-03-01", periodLength: "5", cycleLength: "46" }),
    ).toMatchObject({ ok: false, field: "cycleLength" });
  });
});
