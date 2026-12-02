export interface ElementData {
  name: string;
  atomicWeight: number; // IUPAC CIAAW standard atomic weight (g/mol)
}

export const ELEMENTS: Record<string, ElementData> = {
  H: { name: "Hydrogen", atomicWeight: 1.008 },
  He: { name: "Helium", atomicWeight: 4.0026 },
  Li: { name: "Lithium", atomicWeight: 6.94 },
  Be: { name: "Beryllium", atomicWeight: 9.0122 },
  B: { name: "Boron", atomicWeight: 10.81 },
  C: { name: "Carbon", atomicWeight: 12.011 },
  N: { name: "Nitrogen", atomicWeight: 14.007 },
  O: { name: "Oxygen", atomicWeight: 15.999 },
  F: { name: "Fluorine", atomicWeight: 18.998 },
  Ne: { name: "Neon", atomicWeight: 20.18 },
  Na: { name: "Sodium", atomicWeight: 22.99 },
  Mg: { name: "Magnesium", atomicWeight: 24.305 },
  Al: { name: "Aluminum", atomicWeight: 26.982 },
  Si: { name: "Silicon", atomicWeight: 28.085 },
  P: { name: "Phosphorus", atomicWeight: 30.974 },
  S: { name: "Sulfur", atomicWeight: 32.06 },
  Cl: { name: "Chlorine", atomicWeight: 35.45 },
  Ar: { name: "Argon", atomicWeight: 39.948 },
  K: { name: "Potassium", atomicWeight: 39.098 },
  Ca: { name: "Calcium", atomicWeight: 40.078 },
  Sc: { name: "Scandium", atomicWeight: 44.956 },
  Ti: { name: "Titanium", atomicWeight: 47.867 },
  V: { name: "Vanadium", atomicWeight: 50.942 },
  Cr: { name: "Chromium", atomicWeight: 51.996 },
  Mn: { name: "Manganese", atomicWeight: 54.938 },
  Fe: { name: "Iron", atomicWeight: 55.845 },
  Co: { name: "Cobalt", atomicWeight: 58.933 },
  Ni: { name: "Nickel", atomicWeight: 58.693 },
  Cu: { name: "Copper", atomicWeight: 63.546 },
  Zn: { name: "Zinc", atomicWeight: 65.38 },
  Ga: { name: "Gallium", atomicWeight: 69.723 },
  Ge: { name: "Germanium", atomicWeight: 72.63 },
  As: { name: "Arsenic", atomicWeight: 74.922 },
  Se: { name: "Selenium", atomicWeight: 78.971 },
  Br: { name: "Bromine", atomicWeight: 79.904 },
  Kr: { name: "Krypton", atomicWeight: 83.798 },
  Rb: { name: "Rubidium", atomicWeight: 85.468 },
  Sr: { name: "Strontium", atomicWeight: 87.62 },
  Y: { name: "Yttrium", atomicWeight: 88.906 },
  Zr: { name: "Zirconium", atomicWeight: 91.224 },
  Nb: { name: "Niobium", atomicWeight: 92.906 },
  Mo: { name: "Molybdenum", atomicWeight: 95.95 },
  Tc: { name: "Technetium", atomicWeight: 98 },
  Ru: { name: "Ruthenium", atomicWeight: 101.07 },
  Rh: { name: "Rhodium", atomicWeight: 102.91 },
  Pd: { name: "Palladium", atomicWeight: 106.42 },
  Ag: { name: "Silver", atomicWeight: 107.87 },
  Cd: { name: "Cadmium", atomicWeight: 112.41 },
  In: { name: "Indium", atomicWeight: 114.82 },
  Sn: { name: "Tin", atomicWeight: 118.71 },
  Sb: { name: "Antimony", atomicWeight: 121.76 },
  Te: { name: "Tellurium", atomicWeight: 127.6 },
  I: { name: "Iodine", atomicWeight: 126.9 },
  Xe: { name: "Xenon", atomicWeight: 131.29 },
  Cs: { name: "Cesium", atomicWeight: 132.91 },
  Ba: { name: "Barium", atomicWeight: 137.33 },
  La: { name: "Lanthanum", atomicWeight: 138.91 },
  Ce: { name: "Cerium", atomicWeight: 140.12 },
  Pr: { name: "Praseodymium", atomicWeight: 140.91 },
  Nd: { name: "Neodymium", atomicWeight: 144.24 },
  Pm: { name: "Promethium", atomicWeight: 145 },
  Sm: { name: "Samarium", atomicWeight: 150.36 },
  Eu: { name: "Europium", atomicWeight: 151.96 },
  Gd: { name: "Gadolinium", atomicWeight: 157.25 },
  Tb: { name: "Terbium", atomicWeight: 158.93 },
  Dy: { name: "Dysprosium", atomicWeight: 162.5 },
  Ho: { name: "Holmium", atomicWeight: 164.93 },
  Er: { name: "Erbium", atomicWeight: 167.26 },
  Tm: { name: "Thulium", atomicWeight: 168.93 },
  Yb: { name: "Ytterbium", atomicWeight: 173.05 },
  Lu: { name: "Lutetium", atomicWeight: 174.97 },
  Hf: { name: "Hafnium", atomicWeight: 178.49 },
  Ta: { name: "Tantalum", atomicWeight: 180.95 },
  W: { name: "Tungsten", atomicWeight: 183.84 },
  Re: { name: "Rhenium", atomicWeight: 186.21 },
  Os: { name: "Osmium", atomicWeight: 190.23 },
  Ir: { name: "Iridium", atomicWeight: 192.22 },
  Pt: { name: "Platinum", atomicWeight: 195.08 },
  Au: { name: "Gold", atomicWeight: 196.97 },
  Hg: { name: "Mercury", atomicWeight: 200.59 },
  Tl: { name: "Thallium", atomicWeight: 204.38 },
  Pb: { name: "Lead", atomicWeight: 207.2 },
  Bi: { name: "Bismuth", atomicWeight: 208.98 },
  Po: { name: "Polonium", atomicWeight: 209 },
  At: { name: "Astatine", atomicWeight: 210 },
  Rn: { name: "Radon", atomicWeight: 222 },
  Fr: { name: "Francium", atomicWeight: 223 },
  Ra: { name: "Radium", atomicWeight: 226 },
  Ac: { name: "Actinium", atomicWeight: 227 },
  Th: { name: "Thorium", atomicWeight: 232.04 },
  Pa: { name: "Protactinium", atomicWeight: 231.04 },
  U: { name: "Uranium", atomicWeight: 238.03 },
};

export interface ElementBreakdown {
  symbol: string;
  name: string;
  count: number;
  atomicWeight: number;
  subtotalMass: number;
  massPercent: number;
}

export interface MolecularWeightResult {
  formula: string;
  molarMass: number;
  totalAtoms: number;
  breakdown: ElementBreakdown[];
}

export type MolecularWeightEvaluation =
  | { ok: true; result: MolecularWeightResult }
  | { ok: false; field: "formula"; error: string };

const MAX_FORMULA_LENGTH = 32;
const MAX_NESTING_DEPTH = 8;
const MAX_MULTIPLIER = 10000;

interface ParserState {
  src: string;
  pos: number;
  depth: number;
}

function readInteger(state: ParserState): { ok: true; value: number } | { ok: false; error: string } {
  const start = state.pos;
  while (state.pos < state.src.length && /[0-9]/.test(state.src[state.pos])) {
    state.pos++;
  }
  if (state.pos === start) return { ok: true, value: 1 };
  const n = Number(state.src.slice(start, state.pos));
  if (!Number.isSafeInteger(n) || n < 1 || n > MAX_MULTIPLIER) {
    return {
      ok: false,
      error: `Formula multiplier must be a whole number between 1 and ${MAX_MULTIPLIER}.`,
    };
  }
  return { ok: true, value: n };
}

function mergeCounts(target: Record<string, number>, addition: Record<string, number>, factor: number) {
  for (const [sym, cnt] of Object.entries(addition)) {
    target[sym] = (target[sym] ?? 0) + cnt * factor;
  }
}

function parseGroup(
  state: ParserState,
  closingChar: string | null,
): { ok: true; counts: Record<string, number> } | { ok: false; error: string } {
  const counts: Record<string, number> = {};

  while (state.pos < state.src.length) {
    const ch = state.src[state.pos];
    if (closingChar && ch === closingChar) {
      state.pos++;
      if (Object.keys(counts).length === 0) {
        return { ok: false, error: "Empty parentheses or brackets are not allowed." };
      }
      return { ok: true, counts };
    }
    if (ch === ")" || ch === "]") {
      return { ok: false, error: `Unexpected closing '${ch}' in formula.` };
    }
    if (ch === "." || ch === "·" || ch === "*") {
      if (closingChar !== null) {
        return { ok: false, error: "Hydrate separator cannot appear inside parentheses." };
      }
      state.pos++;
      if (state.pos >= state.src.length) {
        return { ok: false, error: "Formula cannot end with a hydrate separator." };
      }
      const coeff = readInteger(state);
      if (!coeff.ok) return coeff;
      const rest = parseGroup(state, null);
      if (!rest.ok) return rest;
      mergeCounts(counts, rest.counts, coeff.value);
      return { ok: true, counts };
    }

    if (ch === "(" || ch === "[") {
      if (state.depth >= MAX_NESTING_DEPTH) {
        return {
          ok: false,
          error: `Formula nesting exceeds maximum depth of ${MAX_NESTING_DEPTH}.`,
        };
      }
      const matchClose = ch === "(" ? ")" : "]";
      state.pos++;
      state.depth++;
      const inner = parseGroup(state, matchClose);
      state.depth--;
      if (!inner.ok) return inner;
      const mult = readInteger(state);
      if (!mult.ok) return mult;
      mergeCounts(counts, inner.counts, mult.value);
      continue;
    }

    if (/[A-Z]/.test(ch)) {
      let sym = ch;
      state.pos++;
      if (state.pos < state.src.length && /[a-z]/.test(state.src[state.pos])) {
        sym += state.src[state.pos];
        state.pos++;
      }
      if (!ELEMENTS[sym]) {
        return { ok: false, error: `Unknown element symbol '${sym}'.` };
      }
      const mult = readInteger(state);
      if (!mult.ok) return mult;
      counts[sym] = (counts[sym] ?? 0) + mult.value;
      continue;
    }

    return { ok: false, error: `Unexpected character '${ch}' in chemical formula.` };
  }

  if (closingChar) {
    return { ok: false, error: `Unclosed group; expected '${closingChar}'.` };
  }
  return { ok: true, counts };
}

export function calculateMolecularWeight(rawFormula: string): MolecularWeightEvaluation {
  const formula = rawFormula.replace(/\s+/g, "");
  if (!formula) {
    return { ok: false, field: "formula", error: "Enter a chemical formula (e.g., H2O or Ca(OH)2)." };
  }
  if (formula.length > MAX_FORMULA_LENGTH) {
    return {
      ok: false,
      field: "formula",
      error: `Formula must be at most ${MAX_FORMULA_LENGTH} characters.`,
    };
  }

  const parsed = parseGroup({ src: formula, pos: 0, depth: 0 }, null);
  if (!parsed.ok) {
    return { ok: false, field: "formula", error: parsed.error };
  }

  const entries = Object.entries(parsed.counts);
  if (entries.length === 0) {
    return { ok: false, field: "formula", error: "Enter at least one valid element." };
  }

  let molarMass = 0;
  let totalAtoms = 0;
  for (const [sym, count] of entries) {
    molarMass += ELEMENTS[sym].atomicWeight * count;
    totalAtoms += count;
  }

  const breakdown: ElementBreakdown[] = entries.map(([symbol, count]) => {
    const el = ELEMENTS[symbol];
    const subtotalMass = el.atomicWeight * count;
    return {
      symbol,
      name: el.name,
      count,
      atomicWeight: el.atomicWeight,
      subtotalMass,
      massPercent: (subtotalMass / molarMass) * 100,
    };
  });

  return {
    ok: true,
    result: {
      formula,
      molarMass,
      totalAtoms,
      breakdown,
    },
  };
}
