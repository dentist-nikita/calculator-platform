export type TimeZoneField = "date" | "time" | "fromZone" | "toZone";

export interface TimeZoneOption {
  id: string;
  label: string;
  city: string;
  region: string;
}

export interface TimeZoneInput {
  date: string;
  time: string;
  fromZone: string;
  toZone: string;
}

export interface ZoneSnapshot {
  zoneId: string;
  label: string;
  city: string;
  formattedDate: string;
  formattedTime12: string;
  formattedTime24: string;
  weekday: string;
  shortZoneName: string;
  utcOffsetMinutes: number;
  utcOffsetLabel: string;
  isDst: boolean;
  observesDst: boolean;
  dstStatusLabel: string;
}

export interface TimeZoneResult {
  epochMs: number;
  utcIso: string;
  source: ZoneSnapshot;
  target: ZoneSnapshot;
  offsetDifferenceMinutes: number;
  offsetDifferenceLabel: string;
  dayShift: number;
  dayShiftLabel: string;
  dstNotice: string | null;
  worldClocks: ZoneSnapshot[];
}

export type TimeZoneCalculationResult =
  | { ok: true; result: TimeZoneResult }
  | { ok: false; field: TimeZoneField; error: string };

const MAX_INPUT_LENGTH = 32;

export const MAJOR_TIME_ZONES: TimeZoneOption[] = [
  { id: "UTC", label: "UTC — Coordinated Universal Time", city: "UTC", region: "Global" },
  { id: "Pacific/Honolulu", label: "Honolulu (HST) — Hawaii", city: "Honolulu", region: "Americas" },
  { id: "America/Anchorage", label: "Anchorage (AKST/AKDT) — Alaska", city: "Anchorage", region: "Americas" },
  { id: "America/Los_Angeles", label: "Los Angeles (PST/PDT) — US Pacific", city: "Los Angeles", region: "Americas" },
  { id: "America/Denver", label: "Denver (MST/MDT) — US Mountain", city: "Denver", region: "Americas" },
  { id: "America/Phoenix", label: "Phoenix (MST) — Arizona (No DST)", city: "Phoenix", region: "Americas" },
  { id: "America/Chicago", label: "Chicago (CST/CDT) — US Central", city: "Chicago", region: "Americas" },
  { id: "America/New_York", label: "New York (EST/EDT) — US Eastern", city: "New York", region: "Americas" },
  { id: "America/Toronto", label: "Toronto (EST/EDT) — Eastern Canada", city: "Toronto", region: "Americas" },
  { id: "America/Mexico_City", label: "Mexico City (CST) — Central Mexico", city: "Mexico City", region: "Americas" },
  { id: "America/Sao_Paulo", label: "São Paulo (BRT) — Brazil", city: "São Paulo", region: "Americas" },
  { id: "America/Argentina/Buenos_Aires", label: "Buenos Aires (ART) — Argentina", city: "Buenos Aires", region: "Americas" },
  { id: "Europe/London", label: "London (GMT/BST) — United Kingdom", city: "London", region: "Europe" },
  { id: "Europe/Paris", label: "Paris (CET/CEST) — Central Europe", city: "Paris", region: "Europe" },
  { id: "Europe/Berlin", label: "Berlin (CET/CEST) — Germany", city: "Berlin", region: "Europe" },
  { id: "Europe/Athens", label: "Athens (EET/EEST) — Eastern Europe", city: "Athens", region: "Europe" },
  { id: "Africa/Cairo", label: "Cairo (EET/EEST) — Egypt", city: "Cairo", region: "Africa" },
  { id: "Africa/Johannesburg", label: "Johannesburg (SAST) — South Africa", city: "Johannesburg", region: "Africa" },
  { id: "Asia/Dubai", label: "Dubai (GST) — UAE", city: "Dubai", region: "Middle East" },
  { id: "Asia/Riyadh", label: "Riyadh (AST) — Saudi Arabia", city: "Riyadh", region: "Middle East" },
  { id: "Asia/Kolkata", label: "Mumbai / New Delhi (IST) — India", city: "Mumbai", region: "Asia" },
  { id: "Asia/Bangkok", label: "Bangkok (ICT) — Indochina", city: "Bangkok", region: "Asia" },
  { id: "Asia/Singapore", label: "Singapore (SGT) — Singapore", city: "Singapore", region: "Asia" },
  { id: "Asia/Shanghai", label: "Beijing / Shanghai (CST) — China", city: "Shanghai", region: "Asia" },
  { id: "Asia/Tokyo", label: "Tokyo (JST) — Japan", city: "Tokyo", region: "Asia" },
  { id: "Asia/Seoul", label: "Seoul (KST) — South Korea", city: "Seoul", region: "Asia" },
  { id: "Australia/Sydney", label: "Sydney (AEST/AEDT) — Eastern Australia", city: "Sydney", region: "Oceania" },
  { id: "Pacific/Auckland", label: "Auckland (NZST/NZDT) — New Zealand", city: "Auckland", region: "Oceania" },
];

export const WORLD_CLOCK_ZONE_IDS: string[] = [
  "America/Los_Angeles",
  "America/Denver",
  "America/Chicago",
  "America/New_York",
  "UTC",
  "Europe/London",
  "Europe/Paris",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Australia/Sydney",
];

const ZONE_MAP = new Map<string, TimeZoneOption>(MAJOR_TIME_ZONES.map((z) => [z.id, z]));

interface DateParts {
  year: number;
  month: number;
  day: number;
}

interface TimeParts {
  hour: number;
  minute: number;
  second: number;
}

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

function daysInMonth(year: number, month: number): number {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  if (month === 4 || month === 6 || month === 9 || month === 11) return 30;
  return 31;
}

function parseDateInput(raw: string): DateParts | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > MAX_INPUT_LENGTH) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(trimmed);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1900 || year > 2100 || month < 1 || month > 12) return null;
  if (day < 1 || day > daysInMonth(year, month)) return null;
  return { year, month, day };
}

function parseTimeInput(raw: string): TimeParts | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > MAX_INPUT_LENGTH) return null;
  const match = /^(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(trimmed);
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  const second = match[3] !== undefined ? Number(match[3]) : 0;
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59 || second < 0 || second > 59) {
    return null;
  }
  return { hour, minute, second };
}

function isValidIanaZone(zoneId: string): boolean {
  if (!zoneId || zoneId.length > 64) return false;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: zoneId });
    return true;
  } catch {
    return false;
  }
}

/**
 * Extracts the wall-clock date/time in `zoneId` for `epochMs` and returns it as UTC milliseconds.
 * Subtracting `epochMs` from the returned value gives the exact UTC offset in milliseconds.
 */
function getWallClockAsUtcMs(epochMs: number, zoneId: string): number {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone: zoneId,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });
  const parts = dtf.formatToParts(new Date(epochMs));
  const lookup: Record<string, number> = {};
  for (const part of parts) {
    if (part.type !== "literal") {
      lookup[part.type] = Number(part.value);
    }
  }
  return Date.UTC(
    lookup.year,
    lookup.month - 1,
    lookup.day,
    lookup.hour === 24 ? 0 : lookup.hour,
    lookup.minute,
    lookup.second,
  );
}

function getOffsetMinutes(epochMs: number, zoneId: string): number {
  return Math.round((getWallClockAsUtcMs(epochMs, zoneId) - epochMs) / 60_000);
}

export function formatUtcOffset(offsetMinutes: number): string {
  if (offsetMinutes === 0) return "UTC+00:00";
  const sign = offsetMinutes > 0 ? "+" : "-";
  const abs = Math.abs(offsetMinutes);
  const hours = Math.floor(abs / 60);
  const mins = abs % 60;
  return `UTC${sign}${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

export function formatOffsetDifference(diffMinutes: number): string {
  if (diffMinutes === 0) return "Same time (0 hours)";
  const sign = diffMinutes > 0 ? "+" : "-";
  const abs = Math.abs(diffMinutes);
  const hours = Math.floor(abs / 60);
  const mins = abs % 60;
  if (mins === 0) {
    return `${sign}${hours} ${hours === 1 ? "hour" : "hours"}`;
  }
  if (hours === 0) {
    return `${sign}${mins} min`;
  }
  return `${sign}${hours} hr ${mins} min`;
}

function buildZoneSnapshot(epochMs: number, zoneId: string): ZoneSnapshot {
  const date = new Date(epochMs);
  const option = ZONE_MAP.get(zoneId);
  const offsetMinutes = getOffsetMinutes(epochMs, zoneId);

  const ymdParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: zoneId,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const y = Number(ymdParts.find((p) => p.type === "year")?.value ?? 2026);
  const janOffset = getOffsetMinutes(Date.UTC(y, 0, 1, 12, 0, 0), zoneId);
  const julOffset = getOffsetMinutes(Date.UTC(y, 6, 1, 12, 0, 0), zoneId);
  const observesDst = janOffset !== julOffset;
  const standardOffset = Math.min(janOffset, julOffset);
  const isDst = observesDst && offsetMinutes > standardOffset;

  const formattedDate = new Intl.DateTimeFormat("en-US", {
    timeZone: zoneId,
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);

  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: zoneId,
    weekday: "long",
  }).format(date);

  const formattedTime12 = new Intl.DateTimeFormat("en-US", {
    timeZone: zoneId,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);

  const formattedTime24 = new Intl.DateTimeFormat("en-US", {
    timeZone: zoneId,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);

  const tzParts = new Intl.DateTimeFormat("en-US", {
    timeZone: zoneId,
    timeZoneName: "short",
  }).formatToParts(date);
  const shortZoneName = tzParts.find((p) => p.type === "timeZoneName")?.value ?? zoneId;

  const dstStatusLabel = !observesDst
    ? "Standard Time (No DST)"
    : isDst
      ? "Daylight Saving Time (DST)"
      : "Standard Time";

  return {
    zoneId,
    label: option?.label ?? zoneId,
    city: option?.city ?? zoneId.split("/").pop()?.replace(/_/g, " ") ?? zoneId,
    formattedDate,
    formattedTime12,
    formattedTime24,
    weekday,
    shortZoneName,
    utcOffsetMinutes: offsetMinutes,
    utcOffsetLabel: formatUtcOffset(offsetMinutes),
    isDst,
    observesDst,
    dstStatusLabel,
  };
}

function getLocalDaySerial(epochMs: number, zoneId: string): number {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: zoneId,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date(epochMs));
  const y = Number(parts.find((p) => p.type === "year")?.value);
  const m = Number(parts.find((p) => p.type === "month")?.value);
  const d = Number(parts.find((p) => p.type === "day")?.value);
  return Math.floor(Date.UTC(y, m - 1, d) / 86_400_000);
}

/**
 * Converts a wall-clock date/time in `fromZone` to `toZone` and computes a multi-city world clock table.
 */
export function calculateTimeZone(input: TimeZoneInput): TimeZoneCalculationResult {
  const dateParts = parseDateInput(input.date);
  if (!dateParts) {
    return {
      ok: false,
      field: "date",
      error: "Enter a valid calendar date (YYYY-MM-DD between 1900 and 2100).",
    };
  }

  const timeParts = parseTimeInput(input.time);
  if (!timeParts) {
    return {
      ok: false,
      field: "time",
      error: "Enter a valid 24-hour time (HH:MM).",
    };
  }

  if (!isValidIanaZone(input.fromZone)) {
    return {
      ok: false,
      field: "fromZone",
      error: "Select a valid source IANA time zone.",
    };
  }

  if (!isValidIanaZone(input.toZone)) {
    return {
      ok: false,
      field: "toZone",
      error: "Select a valid target IANA time zone.",
    };
  }

  const targetWallAsUtc = Date.UTC(
    dateParts.year,
    dateParts.month - 1,
    dateParts.day,
    timeParts.hour,
    timeParts.minute,
    timeParts.second,
  );

  // Two-pass fixed-point iteration resolves wall-clock time to exact UTC ms
  const offset1 = getWallClockAsUtcMs(targetWallAsUtc, input.fromZone) - targetWallAsUtc;
  const guess1 = targetWallAsUtc - offset1;
  const offset2 = getWallClockAsUtcMs(guess1, input.fromZone) - guess1;
  const epochMs = targetWallAsUtc - offset2;

  const actualWallInSource = getWallClockAsUtcMs(epochMs, input.fromZone);
  let dstNotice: string | null = null;
  if (actualWallInSource !== targetWallAsUtc) {
    dstNotice =
      "This local time falls inside a Daylight Saving Time spring-forward gap; clocks skipped ahead 1 hour.";
  } else {
    const oneHourEarlierWall = getWallClockAsUtcMs(epochMs - 3_600_000, input.fromZone);
    const oneHourLaterWall = getWallClockAsUtcMs(epochMs + 3_600_000, input.fromZone);
    if (oneHourEarlierWall === targetWallAsUtc || oneHourLaterWall === targetWallAsUtc) {
      dstNotice =
        "This local time occurs twice during a Daylight Saving Time fall-back transition; showing the standard/first matching instant.";
    }
  }

  const source = buildZoneSnapshot(epochMs, input.fromZone);
  const target = buildZoneSnapshot(epochMs, input.toZone);

  const offsetDifferenceMinutes = target.utcOffsetMinutes - source.utcOffsetMinutes;
  const dayShift = getLocalDaySerial(epochMs, input.toZone) - getLocalDaySerial(epochMs, input.fromZone);
  const dayShiftLabel =
    dayShift === 0
      ? "Same calendar day"
      : dayShift > 0
        ? `+${dayShift} day (Next day)`
        : `${dayShift} day (Previous day)`;

  const worldClocks = WORLD_CLOCK_ZONE_IDS.map((z) => buildZoneSnapshot(epochMs, z));

  return {
    ok: true,
    result: {
      epochMs,
      utcIso: new Date(epochMs).toISOString(),
      source,
      target,
      offsetDifferenceMinutes,
      offsetDifferenceLabel: formatOffsetDifference(offsetDifferenceMinutes),
      dayShift,
      dayShiftLabel,
      dstNotice,
      worldClocks,
    },
  };
}
