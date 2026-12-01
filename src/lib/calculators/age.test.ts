import { describe, expect, it } from "vitest";
import { calculateAge, formatReadableDate, isLeapYear } from "./age";

describe("calculateAge", () => {
  it("computes exact calendar age and totals for an ordinary date pair", () => {
    const res = calculateAge({ birthDate: "1995-06-15", asOfDate: "2026-12-01" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.years).toBe(31);
    expect(res.result.months).toBe(5);
    expect(res.result.days).toBe(16);
    expect(res.result.totalMonths).toBe(377);
    expect(res.result.totalDays).toBe(11492);
    expect(res.result.totalWeeks).toBe(1641);
    expect(res.result.remainingWeekDays).toBe(5);
    expect(res.result.totalHours).toBe(11492 * 24);
    expect(res.result.nextBirthdayDate).toBe("2027-06-15");
    expect(res.result.daysUntilNextBirthday).toBe(196);
    expect(res.result.isBirthdayToday).toBe(false);
    expect(res.result.feb29Adjusted).toBe(false);
  });

  it("handles Feb 29 leap-year birthdates cleanly in both leap and non-leap years", () => {
    const nonLeap = calculateAge({ birthDate: "2000-02-29", asOfDate: "2025-02-28" });
    expect(nonLeap.ok).toBe(true);
    if (nonLeap.ok) {
      expect(nonLeap.result.years).toBe(25);
      expect(nonLeap.result.months).toBe(0);
      expect(nonLeap.result.days).toBe(0);
      expect(nonLeap.result.isBirthdayToday).toBe(true);
      expect(nonLeap.result.daysUntilNextBirthday).toBe(0);
      expect(nonLeap.result.totalDays).toBe(9131);
    }

    const beforeFeb28 = calculateAge({ birthDate: "2000-02-29", asOfDate: "2025-02-27" });
    expect(beforeFeb28.ok).toBe(true);
    if (beforeFeb28.ok) {
      expect(beforeFeb28.result.years).toBe(24);
      expect(beforeFeb28.result.months).toBe(11);
      expect(beforeFeb28.result.days).toBe(29);
      expect(beforeFeb28.result.nextBirthdayDate).toBe("2025-02-28");
      expect(beforeFeb28.result.daysUntilNextBirthday).toBe(1);
      expect(beforeFeb28.result.feb29Adjusted).toBe(true);
    }

    const exactLeap = calculateAge({ birthDate: "2000-02-29", asOfDate: "2024-02-29" });
    expect(exactLeap.ok).toBe(true);
    if (exactLeap.ok) {
      expect(exactLeap.result.years).toBe(24);
      expect(exactLeap.result.months).toBe(0);
      expect(exactLeap.result.days).toBe(0);
      expect(exactLeap.result.feb29Adjusted).toBe(false);
    }
  });

  it("handles month-end clamping (Jan 31 -> Feb 28/29 -> Mar 1) without negative days", () => {
    const janToFebNonLeap = calculateAge({ birthDate: "2023-01-31", asOfDate: "2023-02-28" });
    expect(janToFebNonLeap.ok).toBe(true);
    if (janToFebNonLeap.ok) {
      expect(janToFebNonLeap.result).toMatchObject({ years: 0, months: 1, days: 0, totalDays: 28 });
    }

    const janToMarNonLeap = calculateAge({ birthDate: "2023-01-31", asOfDate: "2023-03-01" });
    expect(janToMarNonLeap.ok).toBe(true);
    if (janToMarNonLeap.ok) {
      expect(janToMarNonLeap.result).toMatchObject({ years: 0, months: 1, days: 1, totalDays: 29 });
    }

    const janToMarLeap = calculateAge({ birthDate: "2024-01-31", asOfDate: "2024-03-01" });
    expect(janToMarLeap.ok).toBe(true);
    if (janToMarLeap.ok) {
      expect(janToMarLeap.result).toMatchObject({ years: 0, months: 1, days: 1, totalDays: 30 });
    }
  });

  it("handles same-day birthDate and asOfDate", () => {
    const res = calculateAge({ birthDate: "2020-05-10", asOfDate: "2020-05-10" });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.years).toBe(0);
    expect(res.result.months).toBe(0);
    expect(res.result.days).toBe(0);
    expect(res.result.totalDays).toBe(0);
    expect(res.result.totalHours).toBe(0);
    expect(res.result.isBirthdayToday).toBe(true);
  });

  it("rejects asOfDate earlier than birthDate, invalid dates, and out-of-range years", () => {
    const reversed = calculateAge({ birthDate: "2026-05-01", asOfDate: "2026-04-01" });
    expect(reversed).toEqual({
      ok: false,
      field: "asOfDate",
      error: "Age-at date must be on or after the date of birth.",
    });

    const invalidLeap = calculateAge({ birthDate: "2025-02-29", asOfDate: "2026-01-01" });
    expect(invalidLeap.ok).toBe(false);
    if (!invalidLeap.ok) expect(invalidLeap.field).toBe("birthDate");

    const badFormat = calculateAge({ birthDate: "06/15/1995", asOfDate: "2026-01-01" });
    expect(badFormat.ok).toBe(false);

    const tooLong = calculateAge({ birthDate: "1".repeat(33), asOfDate: "2026-01-01" });
    expect(tooLong.ok).toBe(false);
  });

  it("correctly identifies Gregorian leap years and formats readable dates", () => {
    expect(isLeapYear(2000)).toBe(true);
    expect(isLeapYear(1900)).toBe(false);
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2025)).toBe(false);
    expect(formatReadableDate("2026-12-01")).toBe("December 1, 2026");
  });
});
