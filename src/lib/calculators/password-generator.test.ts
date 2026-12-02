import { describe, expect, it } from "vitest";
import {
  AMBIGUOUS_CHARS,
  buildCharacterPool,
  classifyEntropy,
  drawUnbiasedIndex,
  generatePassword,
} from "./password-generator";

describe("password-generator", () => {
  it("generates a 16-character password with all character sets and computes entropy", () => {
    let counter = 0;
    const mockRng = () => {
      counter += 1;
      return counter * 17;
    };

    const outcome = generatePassword(
      {
        length: "16",
        includeUppercase: true,
        includeLowercase: true,
        includeNumbers: true,
        includeSymbols: true,
        excludeAmbiguous: false,
      },
      mockRng,
    );

    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;

    expect(outcome.result.password).toHaveLength(16);
    expect(outcome.result.length).toBe(16);
    expect(outcome.result.poolSize).toBe(90);
    expect(outcome.result.entropyBits).toBeCloseTo(16 * Math.log2(90), 6);
    expect(outcome.result.strengthLabel).toBe("Very Strong");
  });

  it("excludes ambiguous characters and computes boundary minimum length entropy", () => {
    const pool = buildCharacterPool({
      includeUppercase: true,
      includeLowercase: true,
      includeNumbers: true,
      includeSymbols: false,
      excludeAmbiguous: true,
    });

    expect(pool).toHaveLength(54);
    for (const ch of pool) {
      expect(AMBIGUOUS_CHARS.has(ch)).toBe(false);
    }

    const outcome = generatePassword(
      {
        length: "6",
        includeUppercase: true,
        includeLowercase: true,
        includeNumbers: true,
        includeSymbols: false,
        excludeAmbiguous: true,
      },
      () => 42,
    );

    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;

    expect(outcome.result.password).toHaveLength(6);
    expect(outcome.result.poolSize).toBe(54);
    expect(outcome.result.entropyBits).toBeCloseTo(6 * Math.log2(54), 6);
    expect(outcome.result.strengthLabel).toBe("Weak");
  });

  it("uses rejection sampling in drawUnbiasedIndex to avoid modulo bias", () => {
    // For maxExclusive = 3, limit = floor(2^32 / 3) * 3 = 4294967295
    // Value 4294967295 (>= limit) must be rejected, and next value 5 accepted -> 5 % 3 = 2.
    const draws = [4294967295, 5];
    let idx = 0;
    const result = drawUnbiasedIndex(3, () => draws[idx++]);
    expect(result).toBe(2);
    expect(idx).toBe(2);
  });

  it("classifies entropy strength tiers accurately", () => {
    expect(classifyEntropy(39.9)).toBe("Weak");
    expect(classifyEntropy(40)).toBe("Fair");
    expect(classifyEntropy(60)).toBe("Strong");
    expect(classifyEntropy(80)).toBe("Very Strong");
  });

  it("rejects out-of-range, non-integer, or empty length and empty character sets", () => {
    const tooShort = generatePassword({
      length: "5",
      includeUppercase: true,
      includeLowercase: true,
      includeNumbers: true,
      includeSymbols: true,
      excludeAmbiguous: false,
    });
    expect(tooShort.ok).toBe(false);
    if (!tooShort.ok) expect(tooShort.field).toBe("length");

    const tooLong = generatePassword({
      length: "65",
      includeUppercase: true,
      includeLowercase: true,
      includeNumbers: true,
      includeSymbols: true,
      excludeAmbiguous: false,
    });
    expect(tooLong.ok).toBe(false);

    const decimal = generatePassword({
      length: "12.5",
      includeUppercase: true,
      includeLowercase: false,
      includeNumbers: false,
      includeSymbols: false,
      excludeAmbiguous: false,
    });
    expect(decimal.ok).toBe(false);

    const noSets = generatePassword({
      length: "16",
      includeUppercase: false,
      includeLowercase: false,
      includeNumbers: false,
      includeSymbols: false,
      excludeAmbiguous: false,
    });
    expect(noSets.ok).toBe(false);
    if (!noSets.ok) expect(noSets.field).toBe("characterSets");
  });
});
