import { describe, expect, it } from "vitest";
import { calculateNumberSequence } from "./number-sequence-calculator";

describe("calculateNumberSequence", () => {
  it("computes arithmetic sequence n-th term and sum", () => {
    const res = calculateNumberSequence({
      mode: "arithmetic",
      firstTerm: "2",
      commonDifference: "5",
      commonRatio: "5",
      termIndex: "20",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // a_20 = 2 + 19*5 = 97; S_20 = 10*(2+97) = 990
    expect(res.result.nthTerm).toBe("97");
    expect(res.result.sumOfTerms).toBe("990");
    expect(res.result.rows).toHaveLength(20);
  });

  it("computes geometric sequence n-th term and sum", () => {
    const res = calculateNumberSequence({
      mode: "geometric",
      firstTerm: "2",
      commonDifference: "5",
      commonRatio: "3",
      termIndex: "5",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    // 2, 6, 18, 54, 162 -> sum = 242
    expect(res.result.nthTerm).toBe("162");
    expect(res.result.sumOfTerms).toBe("242");
  });

  it("handles geometric sequence with r = 1", () => {
    const res = calculateNumberSequence({
      mode: "geometric",
      firstTerm: "7",
      commonDifference: "0",
      commonRatio: "1",
      termIndex: "10",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.nthTerm).toBe("7");
    expect(res.result.sumOfTerms).toBe("70");
  });

  it("computes Fibonacci sequence F_0 = 0, F_10 = 55, sum = 143", () => {
    const res = calculateNumberSequence({
      mode: "fibonacci",
      firstTerm: "2",
      commonDifference: "5",
      commonRatio: "5",
      termIndex: "10",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.nthTerm).toBe("55");
    expect(res.result.sumOfTerms).toBe("143");
  });

  it("handles Fibonacci F_0 = 0 boundary", () => {
    const res = calculateNumberSequence({
      mode: "fibonacci",
      firstTerm: "2",
      commonDifference: "5",
      commonRatio: "5",
      termIndex: "0",
    });
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.nthTerm).toBe("0");
    expect(res.result.sumOfTerms).toBe("0");
  });

  it("rejects non-integer or out-of-range term index", () => {
    const nonInt = calculateNumberSequence({
      mode: "arithmetic",
      firstTerm: "2",
      commonDifference: "5",
      commonRatio: "5",
      termIndex: "3.5",
    });
    expect(nonInt.ok).toBe(false);
    if (!nonInt.ok) expect(nonInt.field).toBe("termIndex");

    const zeroArith = calculateNumberSequence({
      mode: "arithmetic",
      firstTerm: "2",
      commonDifference: "5",
      commonRatio: "5",
      termIndex: "0",
    });
    expect(zeroArith.ok).toBe(false);
  });
});
