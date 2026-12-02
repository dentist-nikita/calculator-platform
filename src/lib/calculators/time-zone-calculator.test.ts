import { describe, expect, it } from "vitest";
import {
  calculateTimeZone,
  formatOffsetDifference,
  formatUtcOffset,
} from "./time-zone-calculator";

describe("calculateTimeZone", () => {
  it("converts summer DST New York time to London time", () => {
    const res = calculateTimeZone({
      date: "2026-06-15",
      time: "09:00",
      fromZone: "America/New_York",
      toZone: "Europe/London",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.source.utcOffsetLabel).toBe("UTC-04:00");
    expect(res.result.source.isDst).toBe(true);
    expect(res.result.target.utcOffsetLabel).toBe("UTC+01:00");
    expect(res.result.target.isDst).toBe(true);
    expect(res.result.target.formattedTime24).toBe("14:00");
    expect(res.result.offsetDifferenceMinutes).toBe(300);
    expect(res.result.offsetDifferenceLabel).toBe("+5 hours");
    expect(res.result.dayShift).toBe(0);
    expect(res.result.dstNotice).toBeNull();
    expect(res.result.worldClocks.length).toBeGreaterThanOrEqual(10);
  });

  it("handles cross-date-line and half-hour offset (Los Angeles to Mumbai)", () => {
    const res = calculateTimeZone({
      date: "2026-01-15",
      time: "22:00",
      fromZone: "America/Los_Angeles",
      toZone: "Asia/Kolkata",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.source.utcOffsetLabel).toBe("UTC-08:00");
    expect(res.result.source.isDst).toBe(false);
    expect(res.result.target.utcOffsetLabel).toBe("UTC+05:30");
    expect(res.result.target.observesDst).toBe(false);
    expect(res.result.target.formattedTime24).toBe("11:30");
    expect(res.result.dayShift).toBe(1);
    expect(res.result.dayShiftLabel).toContain("+1 day");
    expect(res.result.offsetDifferenceLabel).toBe("+13 hr 30 min");
  });

  it("detects Southern Hemisphere DST correctly (Sydney in Jan vs Jul)", () => {
    const jan = calculateTimeZone({
      date: "2026-01-15",
      time: "12:00",
      fromZone: "Australia/Sydney",
      toZone: "UTC",
    });
    const jul = calculateTimeZone({
      date: "2026-07-15",
      time: "12:00",
      fromZone: "Australia/Sydney",
      toZone: "UTC",
    });

    expect(jan.ok).toBe(true);
    expect(jul.ok).toBe(true);
    if (!jan.ok || !jul.ok) return;

    expect(jan.result.source.utcOffsetLabel).toBe("UTC+11:00");
    expect(jan.result.source.isDst).toBe(true);
    expect(jul.result.source.utcOffsetLabel).toBe("UTC+10:00");
    expect(jul.result.source.isDst).toBe(false);
  });

  it("flags DST spring-forward non-existent local time", () => {
    // 2026 US spring forward is Sunday March 8 at 02:00 AM
    const res = calculateTimeZone({
      date: "2026-03-08",
      time: "02:30",
      fromZone: "America/New_York",
      toZone: "UTC",
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.dstNotice).toContain("spring-forward");
  });

  it("rejects invalid calendar dates and leap-day non-leap-years", () => {
    const badFeb = calculateTimeZone({
      date: "2026-02-29",
      time: "12:00",
      fromZone: "UTC",
      toZone: "America/New_York",
    });
    expect(badFeb).toEqual({
      ok: false,
      field: "date",
      error: "Enter a valid calendar date (YYYY-MM-DD between 1900 and 2100).",
    });

    const leapOk = calculateTimeZone({
      date: "2024-02-29",
      time: "12:00",
      fromZone: "UTC",
      toZone: "America/New_York",
    });
    expect(leapOk.ok).toBe(true);
  });

  it("rejects invalid time and invalid IANA zone", () => {
    const badTime = calculateTimeZone({
      date: "2026-06-15",
      time: "25:99",
      fromZone: "UTC",
      toZone: "Europe/London",
    });
    expect(badTime.ok).toBe(false);
    if (!badTime.ok) expect(badTime.field).toBe("time");

    const badFrom = calculateTimeZone({
      date: "2026-06-15",
      time: "12:00",
      fromZone: "Mars/Olympus",
      toZone: "UTC",
    });
    expect(badFrom.ok).toBe(false);
    if (!badFrom.ok) expect(badFrom.field).toBe("fromZone");

    const badTo = calculateTimeZone({
      date: "2026-06-15",
      time: "12:00",
      fromZone: "UTC",
      toZone: "Invalid/Zone",
    });
    expect(badTo.ok).toBe(false);
    if (!badTo.ok) expect(badTo.field).toBe("toZone");
  });

  it("formats UTC offsets and offset differences accurately", () => {
    expect(formatUtcOffset(0)).toBe("UTC+00:00");
    expect(formatUtcOffset(-300)).toBe("UTC-05:00");
    expect(formatUtcOffset(330)).toBe("UTC+05:30");
    expect(formatOffsetDifference(0)).toBe("Same time (0 hours)");
    expect(formatOffsetDifference(60)).toBe("+1 hour");
    expect(formatOffsetDifference(-180)).toBe("-3 hours");
    expect(formatOffsetDifference(45)).toBe("+45 min");
  });
});
