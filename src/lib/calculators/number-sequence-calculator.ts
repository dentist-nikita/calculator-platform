import { formatStatNumber, parseBoundedNumber } from "./stats-helpers";

export type SequenceMode = "arithmetic" | "geometric" | "fibonacci";
export type NumberSequenceField =
  | "mode"
  | "firstTerm"
  | "commonDifference"
  | "commonRatio"
  | "termIndex";

export interface NumberSequenceInput {
  mode: SequenceMode;
  firstTerm: string;
  commonDifference: string;
  commonRatio: string;
  termIndex: string;
}

export interface SequenceTermRow {
  index: number;
  value: string;
  cumulativeSum: string;
}

export interface NumberSequenceResult {
  mode: SequenceMode;
  termIndex: number;
  nthTerm: string;
  sumOfTerms: string;
  formulaLabel: string;
  sequencePreview: string;
  rows: SequenceTermRow[];
  truncated: boolean;
}

export type NumberSequenceEvaluation =
  | { ok: true; result: NumberSequenceResult }
  | { ok: false; field: NumberSequenceField; error: string };

const MAX_ARITHMETIC_N = 500;
const MAX_GEOMETRIC_N = 200;
const MAX_FIBONACCI_N = 500;
const MAX_PREVIEW_ROWS = 25;

function formatBigInt(n: bigint): string {
  const s = n.toString();
  if (s.length <= 24) {
    return n.toLocaleString("en-US");
  }
  const sign = n < BigInt(0) ? "-" : "";
  const digits = n < BigInt(0) ? s.slice(1) : s;
  const exp = digits.length - 1;
  const mantissa = `${digits[0]}.${digits.slice(1, 7)}`;
  return `${sign}${mantissa} × 10^${exp}`;
}

export function calculateNumberSequence(input: NumberSequenceInput): NumberSequenceEvaluation {
  if (input.mode === "arithmetic") {
    const firstParsed = parseBoundedNumber(input.firstTerm, "first term (a₁)", {
      min: -1e12,
      max: 1e12,
    });
    if (!firstParsed.ok) return { ok: false, field: "firstTerm", error: firstParsed.error };

    const diffParsed = parseBoundedNumber(input.commonDifference, "common difference (d)", {
      min: -1e12,
      max: 1e12,
    });
    if (!diffParsed.ok) {
      return { ok: false, field: "commonDifference", error: diffParsed.error };
    }

    const nParsed = parseBoundedNumber(input.termIndex, "term index (n)", {
      min: 1,
      max: MAX_ARITHMETIC_N,
      integer: true,
    });
    if (!nParsed.ok) return { ok: false, field: "termIndex", error: nParsed.error };

    const a1 = firstParsed.value;
    const d = diffParsed.value;
    const n = nParsed.value;

    const nth = a1 + (n - 1) * d;
    const sum = (n / 2) * (2 * a1 + (n - 1) * d);

    if (!Number.isFinite(nth) || !Number.isFinite(sum)) {
      return {
        ok: false,
        field: "termIndex",
        error: "Result exceeds finite floating-point limits. Reduce n or term values.",
      };
    }

    const rowCount = Math.min(n, MAX_PREVIEW_ROWS);
    const rows: SequenceTermRow[] = [];
    let runningSum = 0;
    for (let i = 1; i <= rowCount; i++) {
      const term = a1 + (i - 1) * d;
      runningSum += term;
      rows.push({
        index: i,
        value: formatStatNumber(term),
        cumulativeSum: formatStatNumber(runningSum),
      });
    }

    const previewTerms = rows.slice(0, 6).map((r) => r.value);
    const sequencePreview =
      n > 6 ? `${previewTerms.join(", ")}, …, ${formatStatNumber(nth)}` : previewTerms.join(", ");

    return {
      ok: true,
      result: {
        mode: "arithmetic",
        termIndex: n,
        nthTerm: formatStatNumber(nth),
        sumOfTerms: formatStatNumber(sum),
        formulaLabel: `aₙ = ${formatStatNumber(a1)} + (n − 1) × ${formatStatNumber(d)}`,
        sequencePreview,
        rows,
        truncated: n > MAX_PREVIEW_ROWS,
      },
    };
  }

  if (input.mode === "geometric") {
    const firstParsed = parseBoundedNumber(input.firstTerm, "first term (a₁)", {
      min: -1e12,
      max: 1e12,
    });
    if (!firstParsed.ok) return { ok: false, field: "firstTerm", error: firstParsed.error };

    const ratioParsed = parseBoundedNumber(input.commonRatio, "common ratio (r)", {
      min: -1e6,
      max: 1e6,
    });
    if (!ratioParsed.ok) return { ok: false, field: "commonRatio", error: ratioParsed.error };

    const nParsed = parseBoundedNumber(input.termIndex, "term index (n)", {
      min: 1,
      max: MAX_GEOMETRIC_N,
      integer: true,
    });
    if (!nParsed.ok) return { ok: false, field: "termIndex", error: nParsed.error };

    const a1 = firstParsed.value;
    const r = ratioParsed.value;
    const n = nParsed.value;

    const nth = a1 * Math.pow(r, n - 1);
    const sum = r === 1 ? n * a1 : (a1 * (1 - Math.pow(r, n))) / (1 - r);

    if (!Number.isFinite(nth) || !Number.isFinite(sum)) {
      return {
        ok: false,
        field: "termIndex",
        error: "Geometric sequence value exceeds finite floating-point limits. Reduce r or n.",
      };
    }

    const rowCount = Math.min(n, MAX_PREVIEW_ROWS);
    const rows: SequenceTermRow[] = [];
    let runningSum = 0;
    for (let i = 1; i <= rowCount; i++) {
      const term = a1 * Math.pow(r, i - 1);
      runningSum += term;
      rows.push({
        index: i,
        value: formatStatNumber(term),
        cumulativeSum: formatStatNumber(runningSum),
      });
    }

    const previewTerms = rows.slice(0, 6).map((row) => row.value);
    const sequencePreview =
      n > 6 ? `${previewTerms.join(", ")}, …, ${formatStatNumber(nth)}` : previewTerms.join(", ");

    return {
      ok: true,
      result: {
        mode: "geometric",
        termIndex: n,
        nthTerm: formatStatNumber(nth),
        sumOfTerms: formatStatNumber(sum),
        formulaLabel: `aₙ = ${formatStatNumber(a1)} × ${formatStatNumber(r)}^(n − 1)`,
        sequencePreview,
        rows,
        truncated: n > MAX_PREVIEW_ROWS,
      },
    };
  }

  // Fibonacci mode (0-indexed: F₀ = 0, F₁ = 1, Fₙ = Fₙ₋₁ + Fₙ₋₂)
  const nParsed = parseBoundedNumber(input.termIndex, "term index (n)", {
    min: 0,
    max: MAX_FIBONACCI_N,
    integer: true,
  });
  if (!nParsed.ok) return { ok: false, field: "termIndex", error: nParsed.error };

  const n = nParsed.value;
  let prev = BigInt(0);
  let curr = BigInt(1);
  let totalSum = BigInt(0);

  const rows: SequenceTermRow[] = [];
  for (let i = 0; i <= n; i++) {
    const val = i === 0 ? BigInt(0) : i === 1 ? BigInt(1) : prev + curr;
    if (i >= 2) {
      prev = curr;
      curr = val;
    }
    totalSum += val;
    if (i <= MAX_PREVIEW_ROWS) {
      rows.push({
        index: i,
        value: formatBigInt(val),
        cumulativeSum: formatBigInt(totalSum),
      });
    }
  }

  const nthVal = n === 0 ? BigInt(0) : n === 1 ? BigInt(1) : curr;
  const previewTerms = rows.slice(0, 7).map((r) => r.value);
  const sequencePreview =
    n > 6 ? `${previewTerms.join(", ")}, …, ${formatBigInt(nthVal)}` : previewTerms.join(", ");

  return {
    ok: true,
    result: {
      mode: "fibonacci",
      termIndex: n,
      nthTerm: formatBigInt(nthVal),
      sumOfTerms: formatBigInt(totalSum),
      formulaLabel: "F₀ = 0, F₁ = 1, Fₙ = Fₙ₋₁ + Fₙ₋₂",
      sequencePreview,
      rows,
      truncated: n > MAX_PREVIEW_ROWS,
    },
  };
}
