import { describe, expect, it } from "vitest";
import {
  generateRandomNumbers,
  validateRandomNumberInput,
  type RandomUint32Provider,
} from "./random-number-generator";

function createDeterministicProvider(seed = 123456789): RandomUint32Provider {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state;
  };
}

describe("random-number-generator", () => {
  it("generates integers within inclusive bounds using a deterministic provider", () => {
    const res = generateRandomNumbers(
      {
        mode: "integer",
        min: "1",
        max: "100",
        count: "10",
        allowDuplicates: true,
        precision: "2",
        sortOrder: "none",
      },
      createDeterministicProvider(42),
    );
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.values).toHaveLength(10);
    for (const val of res.result.values) {
      expect(Number.isInteger(val)).toBe(true);
      expect(val).toBeGreaterThanOrEqual(1);
      expect(val).toBeLessThanOrEqual(100);
    }
  });

  it("generates unique integers when allowDuplicates is false and sorts ascending", () => {
    const res = generateRandomNumbers(
      {
        mode: "integer",
        min: "1",
        max: "10",
        count: "10",
        allowDuplicates: false,
        precision: "2",
        sortOrder: "asc",
      },
      createDeterministicProvider(99),
    );
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.values).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it("handles single-value boundary min === max", () => {
    const res = generateRandomNumbers(
      {
        mode: "integer",
        min: "7",
        max: "7",
        count: "1",
        allowDuplicates: false,
        precision: "2",
        sortOrder: "none",
      },
      createDeterministicProvider(1),
    );
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.values).toEqual([7]);
    expect(res.result.sampleMean).toBe(7);
  });

  it("generates decimal numbers with requested precision and descending sort", () => {
    const res = generateRandomNumbers(
      {
        mode: "decimal",
        min: "0.5",
        max: "5.5",
        count: "6",
        allowDuplicates: true,
        precision: "3",
        sortOrder: "desc",
      },
      createDeterministicProvider(777),
    );
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.result.values).toHaveLength(6);
    for (let i = 0; i < res.result.values.length; i++) {
      const val = res.result.values[i];
      expect(val).toBeGreaterThanOrEqual(0.5);
      expect(val).toBeLessThanOrEqual(5.5);
      if (i > 0) expect(res.result.values[i - 1]).toBeGreaterThanOrEqual(val);
    }
  });

  it("rejects min > max, non-integer count, and impossible unique count", () => {
    const r1 = validateRandomNumberInput({
      mode: "integer",
      min: "50",
      max: "10",
      count: "1",
      allowDuplicates: true,
      precision: "2",
      sortOrder: "none",
    });
    expect(r1).toEqual({
      ok: false,
      field: "max",
      error: expect.stringContaining("greater than or equal"),
    });

    const r2 = validateRandomNumberInput({
      mode: "integer",
      min: "1",
      max: "5",
      count: "6",
      allowDuplicates: false,
      precision: "2",
      sortOrder: "none",
    });
    expect(r2.ok).toBe(false);
    if (!r2.ok) expect(r2.field).toBe("count");

    const r3 = validateRandomNumberInput({
      mode: "decimal",
      min: "1",
      max: "10",
      count: "1",
      allowDuplicates: true,
      precision: "15",
      sortOrder: "none",
    });
    expect(r3.ok).toBe(false);
    if (!r3.ok) expect(r3.field).toBe("precision");
  });
});
