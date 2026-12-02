export const MIN_PASSWORD_LENGTH = 6;
export const MAX_PASSWORD_LENGTH = 64;

export const UPPERCASE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
export const LOWERCASE_CHARS = "abcdefghijklmnopqrstuvwxyz";
export const DIGIT_CHARS = "0123456789";
export const SYMBOL_CHARS = "!@#$%^&*()-_=+[]{};:,.<>?/|~";
export const AMBIGUOUS_CHARS = new Set(["i", "I", "l", "1", "L", "o", "0", "O"]);

export interface PasswordOptionsInput {
  length: string;
  includeUppercase: boolean;
  includeLowercase: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
  excludeAmbiguous: boolean;
}

export type PasswordField = "length" | "characterSets";

export type PasswordStrengthLabel = "Weak" | "Fair" | "Strong" | "Very Strong";

export interface PasswordResult {
  password: string;
  length: number;
  poolSize: number;
  entropyBits: number;
  strengthLabel: PasswordStrengthLabel;
}

export type PasswordOutcome =
  | { ok: true; result: PasswordResult }
  | { ok: false; field: PasswordField; error: string };

const INTEGER_PATTERN = /^[+-]?\d+$/;

function defaultGetRandomUint32(): number {
  const cryptoObj = globalThis.crypto;
  if (!cryptoObj || typeof cryptoObj.getRandomValues !== "function") {
    throw new Error("Secure browser CSPRNG (crypto.getRandomValues) is unavailable.");
  }
  const buffer = new Uint32Array(1);
  cryptoObj.getRandomValues(buffer);
  return buffer[0];
}

/**
 * Draws an unbiased integer in [0, maxExclusive) using rejection sampling
 * over 32-bit unsigned CSPRNG values to eliminate modulo bias.
 */
export function drawUnbiasedIndex(
  maxExclusive: number,
  getRandomUint32: () => number = defaultGetRandomUint32,
): number {
  if (!Number.isInteger(maxExclusive) || maxExclusive <= 0 || maxExclusive > 0x100000000) {
    throw new RangeError("maxExclusive must be a positive 32-bit integer.");
  }
  if (maxExclusive === 1) {
    return 0;
  }
  const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
  let value = getRandomUint32();
  while (value >= limit) {
    value = getRandomUint32();
  }
  return value % maxExclusive;
}

export function classifyEntropy(entropyBits: number): PasswordStrengthLabel {
  if (entropyBits < 40) return "Weak";
  if (entropyBits < 60) return "Fair";
  if (entropyBits < 80) return "Strong";
  return "Very Strong";
}

export function buildCharacterPool(options: Omit<PasswordOptionsInput, "length">): string {
  let pool = "";
  if (options.includeUppercase) pool += UPPERCASE_CHARS;
  if (options.includeLowercase) pool += LOWERCASE_CHARS;
  if (options.includeNumbers) pool += DIGIT_CHARS;
  if (options.includeSymbols) pool += SYMBOL_CHARS;

  if (options.excludeAmbiguous) {
    pool = Array.from(pool)
      .filter((ch) => !AMBIGUOUS_CHARS.has(ch))
      .join("");
  }

  return pool;
}

/**
 * Generates a cryptographically random password locally using rejection sampling.
 */
export function generatePassword(
  input: PasswordOptionsInput,
  getRandomUint32: () => number = defaultGetRandomUint32,
): PasswordOutcome {
  const trimmedLength = input.length.trim();
  if (trimmedLength.length === 0) {
    return { ok: false, field: "length", error: "Enter a password length." };
  }
  if (trimmedLength.length > 32) {
    return {
      ok: false,
      field: "length",
      error: "Password length must be 32 characters or fewer.",
    };
  }
  if (!INTEGER_PATTERN.test(trimmedLength)) {
    return {
      ok: false,
      field: "length",
      error: "Password length must be a whole number.",
    };
  }

  const length = Number(trimmedLength);
  if (!Number.isSafeInteger(length) || length < MIN_PASSWORD_LENGTH || length > MAX_PASSWORD_LENGTH) {
    return {
      ok: false,
      field: "length",
      error: `Password length must be between ${MIN_PASSWORD_LENGTH} and ${MAX_PASSWORD_LENGTH}.`,
    };
  }

  if (
    !input.includeUppercase &&
    !input.includeLowercase &&
    !input.includeNumbers &&
    !input.includeSymbols
  ) {
    return {
      ok: false,
      field: "characterSets",
      error: "Select at least one character set.",
    };
  }

  const pool = buildCharacterPool(input);
  if (pool.length === 0) {
    return {
      ok: false,
      field: "characterSets",
      error: "No characters remain after excluding ambiguous characters.",
    };
  }

  let password = "";
  for (let i = 0; i < length; i += 1) {
    const idx = drawUnbiasedIndex(pool.length, getRandomUint32);
    password += pool[idx];
  }

  const entropyBits = length * Math.log2(pool.length);

  return {
    ok: true,
    result: {
      password,
      length,
      poolSize: pool.length,
      entropyBits,
      strengthLabel: classifyEntropy(entropyBits),
    },
  };
}
