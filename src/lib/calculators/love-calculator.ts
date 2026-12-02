export type LoveField = "nameOne" | "nameTwo";

export interface LoveInput {
  nameOne: string;
  nameTwo: string;
}

export interface LoveResult {
  nameOneClean: string;
  nameTwoClean: string;
  scorePercent: number;
  tierLabel: string;
  playfulNote: string;
  disclaimer: string;
}

export type LoveCalculation =
  | { ok: true; result: LoveResult }
  | { ok: false; field: LoveField; error: string };

function validateName(raw: string, label: string): { ok: true; value: string } | { ok: false; error: string } {
  const trimmed = raw.trim().replace(/\s+/g, " ");
  if (!trimmed) {
    return { ok: false, error: `Enter ${label}.` };
  }
  if (trimmed.length > 32) {
    return { ok: false, error: `${label} must be 32 characters or fewer.` };
  }
  return { ok: true, value: trimmed };
}

function classifyLoveBand(score: number): { tierLabel: string; playfulNote: string } {
  if (score >= 85) {
    return {
      tierLabel: "Classic Match (Just for Fun)",
      playfulNote: "High playful score — remember, real compatibility comes from communication and shared values.",
    };
  }
  if (score >= 65) {
    return {
      tierLabel: "Warm Spark (Just for Fun)",
      playfulNote: "A lively playful score — great excuse for a coffee or conversation!",
    };
  }
  if (score >= 40) {
    return {
      tierLabel: "Steady Curiosity (Just for Fun)",
      playfulNote: "A balanced novelty score — real relationships are built, not hashed from letters.",
    };
  }
  return {
    tierLabel: "Opposites Attract (Just for Fun)",
    playfulNote: "Low novelty score — good thing a deterministic string hash has zero bearing on real life!",
  };
}

/**
 * Deterministic, symmetric, entertainment-only name hash (FNV-1a 32-bit).
 * Strictly non-scientific; runs 100% locally in the browser.
 */
export function calculateLove(input: LoveInput): LoveCalculation {
  const n1 = validateName(input.nameOne, "First Name");
  if (!n1.ok) return { ok: false, field: "nameOne", error: n1.error };

  const n2 = validateName(input.nameTwo, "Second Name");
  if (!n2.ok) return { ok: false, field: "nameTwo", error: n2.error };

  const pair = [n1.value.toLowerCase(), n2.value.toLowerCase()].sort();
  const combined = `${pair[0]}::${pair[1]}`;

  let hash = 0x811c9dc5;
  for (let i = 0; i < combined.length; i++) {
    hash ^= combined.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }

  const scorePercent = hash % 101;
  const { tierLabel, playfulNote } = classifyLoveBand(scorePercent);

  return {
    ok: true,
    result: {
      nameOneClean: n1.value,
      nameTwoClean: n2.value,
      scorePercent,
      tierLabel,
      playfulNote,
      disclaimer:
        "Entertainment-only novelty toy. Results are generated locally from a deterministic name hash and have no scientific or relationship validity.",
    },
  };
}
