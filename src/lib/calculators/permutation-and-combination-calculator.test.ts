import { describe, expect, it } from "vitest";
import { calculatePermutationAndCombination } from "./permutation-and-combination-calculator";

describe("calculatePermutationAndCombination", () => {
  it("computes P(6, 2) = 30 and C(6, 2) = 15 without repetition", () => {
    const res = calculatePermutationAndCombination({
      mode: "withoutRepetition",
      n: "6",
      r: "2",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.permutationsExact).toBe("30");
    expect(res.result.combinationsExact).toBe("15");
  });

  it("handles large BigInt combinatorics (n = 100, r = 50) without overflow", () => {
    const res = calculatePermutationAndCombination({
      mode: "withoutRepetition",
      n: "100",
      r: "50",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // C(100, 50) = 100891344545564193334812497256 (30 digits)
    expect(res.result.combinationsExact.replace(/,/g, "")).toBe("100891344545564193334812497256");
  });

  it("handles boundary r = 0 and n = 0", () => {
    const res = calculatePermutationAndCombination({
      mode: "withoutRepetition",
      n: "0",
      r: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.permutationsExact).toBe("1");
    expect(res.result.combinationsExact).toBe("1");
  });

  it("computes with-repetition permutations and combinations", () => {
    const res = calculatePermutationAndCombination({
      mode: "withRepetition",
      n: "6",
      r: "2",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 6^2 = 36; C(6+2-1, 2) = C(7, 2) = 21
    expect(res.result.permutationsExact).toBe("36");
    expect(res.result.combinationsExact).toBe("21");
  });

  it("rejects r > n without repetition and non-integers", () => {
    const badR = calculatePermutationAndCombination({
      mode: "withoutRepetition",
      n: "5",
      r: "6",
    });
    expect(badR.ok).toBe(false);
    if (!badR.ok) expect(badR.field).toBe("r");

    const badN = calculatePermutationAndCombination({
      mode: "withoutRepetition",
      n: "5.5",
      r: "2",
    });
    expect(badN.ok).toBe(false);
    if (!badN.ok) expect(badN.field).toBe("n");
  });
});
