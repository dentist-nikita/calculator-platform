export interface GolfRoundInput {
  adjustedGrossScore: string;
  courseRating: string;
  slopeRating: string;
  pcc: string;
}

export interface GolfHandicapResult {
  roundCount: number;
  differentials: number[];
  usedCount: number;
  adjustment: number;
  handicapIndex: number;
  formulaSummary: string;
}

export type GolfHandicapResponse =
  | { ok: true; result: GolfHandicapResult }
  | { ok: false; roundIndex: number; field: keyof GolfRoundInput; error: string };

export interface CourseHandicapInput {
  handicapIndex: string;
  slopeRating: string;
  courseRating: string;
  par: string;
}

export type CourseHandicapField = keyof CourseHandicapInput;

export interface CourseHandicapResult {
  courseHandicap: number;
  unrounded: number;
  formulaSummary: string;
}

export type CourseHandicapResponse =
  | { ok: true; result: CourseHandicapResult }
  | { ok: false; field: CourseHandicapField; error: string };

function parseNum(
  raw: string,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 32 || !/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(trimmed)) {
    return { ok: false, error: `Enter a valid number for ${label}.` };
  }
  const n = Number(trimmed);
  if (!Number.isFinite(n) || n < min || n > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value: n };
}

function getWhsLookup(count: number): { used: number; adjustment: number } {
  if (count <= 3) return { used: 1, adjustment: -2.0 };
  if (count === 4) return { used: 1, adjustment: -1.0 };
  if (count === 5) return { used: 1, adjustment: 0.0 };
  if (count === 6) return { used: 2, adjustment: -1.0 };
  if (count <= 8) return { used: 2, adjustment: 0.0 };
  if (count <= 11) return { used: 3, adjustment: 0.0 };
  if (count <= 14) return { used: 4, adjustment: 0.0 };
  if (count <= 16) return { used: 5, adjustment: 0.0 };
  if (count <= 18) return { used: 6, adjustment: 0.0 };
  if (count === 19) return { used: 7, adjustment: 0.0 };
  return { used: 8, adjustment: 0.0 };
}

export function calculateWhsHandicapIndex(rounds: GolfRoundInput[]): GolfHandicapResponse {
  if (rounds.length < 3 || rounds.length > 20) {
    return {
      ok: false,
      roundIndex: 0,
      field: "adjustedGrossScore",
      error: "WHS Handicap Index requires between 3 and 20 18-hole rounds.",
    };
  }

  const differentials: number[] = [];

  for (let i = 0; i < rounds.length; i += 1) {
    const r = rounds[i];
    const score = parseNum(r.adjustedGrossScore, `Round ${i + 1} score`, 50, 180);
    if (!score.ok) return { ok: false, roundIndex: i, field: "adjustedGrossScore", error: score.error };

    const rating = parseNum(r.courseRating, `Round ${i + 1} course rating`, 55, 85);
    if (!rating.ok) return { ok: false, roundIndex: i, field: "courseRating", error: rating.error };

    const slope = parseNum(r.slopeRating, `Round ${i + 1} slope rating`, 55, 155);
    if (!slope.ok) return { ok: false, roundIndex: i, field: "slopeRating", error: slope.error };

    const pcc = parseNum(r.pcc || "0", `Round ${i + 1} PCC`, -1, 3);
    if (!pcc.ok) return { ok: false, roundIndex: i, field: "pcc", error: pcc.error };

    const rawDiff = (113 / slope.value) * (score.value - rating.value - pcc.value);
    const roundedDiff = Math.round(rawDiff * 10) / 10;
    differentials.push(roundedDiff);
  }

  const sorted = [...differentials].sort((a, b) => a - b);
  const { used, adjustment } = getWhsLookup(rounds.length);
  const avgLowest = sorted.slice(0, used).reduce((acc, d) => acc + d, 0) / used;
  const rawIndex = avgLowest + adjustment;
  const capped = Math.min(54.0, Math.round(rawIndex * 10) / 10);

  return {
    ok: true,
    result: {
      roundCount: rounds.length,
      differentials,
      usedCount: used,
      adjustment,
      handicapIndex: capped,
      formulaSummary: `Lowest ${used} of ${rounds.length} differentials avg (${avgLowest.toFixed(
        1
      )})${adjustment !== 0 ? ` ${adjustment.toFixed(1)}` : ""} = ${capped.toFixed(1)}`,
    },
  };
}

export function calculateCourseHandicap(input: CourseHandicapInput): CourseHandicapResponse {
  const index = parseNum(input.handicapIndex, "Handicap Index", -10, 54);
  if (!index.ok) return { ok: false, field: "handicapIndex", error: index.error };

  const slope = parseNum(input.slopeRating, "Slope Rating", 55, 155);
  if (!slope.ok) return { ok: false, field: "slopeRating", error: slope.error };

  const rating = parseNum(input.courseRating, "Course Rating", 55, 85);
  if (!rating.ok) return { ok: false, field: "courseRating", error: rating.error };

  const par = parseNum(input.par, "Course Par", 54, 78);
  if (!par.ok) return { ok: false, field: "par", error: par.error };

  const unrounded = index.value * (slope.value / 113) + (rating.value - par.value);
  const courseHandicap = Math.round(unrounded);

  return {
    ok: true,
    result: {
      courseHandicap,
      unrounded,
      formulaSummary: `${index.value.toFixed(1)} × (${slope.value} ÷ 113) + (${rating.value} − ${
        par.value
      }) = ${unrounded.toFixed(2)} → ${courseHandicap}`,
    },
  };
}
