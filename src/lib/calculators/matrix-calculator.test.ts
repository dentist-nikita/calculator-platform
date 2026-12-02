import { describe, expect, it } from "vitest";
import { calculateMatrix } from "./matrix-calculator";

describe("calculateMatrix", () => {
  it("multiplies two 2x2 matrices", () => {
    const res = calculateMatrix({
      size: 2,
      operation: "multiply",
      matrixA: [
        ["1", "2"],
        ["3", "4"],
      ],
      matrixB: [
        ["5", "6"],
        ["7", "8"],
      ],
    });
    expect(res).toEqual({
      ok: true,
      result: {
        size: 2,
        operation: "multiply",
        matrix: [
          [19, 22],
          [43, 50],
        ],
        determinantA: -2,
        traceA: 5,
      },
    });
  });

  it("computes 2x2 inverse and 3x3 determinant & transpose", () => {
    const inv = calculateMatrix({
      size: 2,
      operation: "inverse",
      matrixA: [
        ["4", "7"],
        ["2", "6"],
      ],
    });
    expect(inv.ok).toBe(true);
    if (inv.ok && inv.result.matrix) {
      expect(inv.result.determinantA).toBe(10);
      expect(inv.result.matrix[0][0]).toBeCloseTo(0.6, 10);
      expect(inv.result.matrix[0][1]).toBeCloseTo(-0.7, 10);
      expect(inv.result.matrix[1][0]).toBeCloseTo(-0.2, 10);
      expect(inv.result.matrix[1][1]).toBeCloseTo(0.4, 10);
    }

    const trans = calculateMatrix({
      size: 3,
      operation: "transpose",
      matrixA: [
        ["1", "2", "3"],
        ["4", "5", "6"],
        ["7", "8", "9"],
      ],
    });
    expect(trans.ok).toBe(true);
    if (trans.ok) {
      expect(trans.result.determinantA).toBe(0);
      expect(trans.result.matrix).toEqual([
        [1, 4, 7],
        [2, 5, 8],
        [3, 6, 9],
      ]);
    }
  });

  it("computes 3x3 identity inverse and addition/subtraction", () => {
    const id3 = calculateMatrix({
      size: 3,
      operation: "inverse",
      matrixA: [
        ["1", "0", "0"],
        ["0", "1", "0"],
        ["0", "0", "1"],
      ],
    });
    expect(id3.ok).toBe(true);
    if (id3.ok) {
      expect(id3.result.determinantA).toBe(1);
      expect(id3.result.matrix).toEqual([
        [1, 0, 0],
        [0, 1, 0],
        [0, 0, 1],
      ]);
    }

    const sub = calculateMatrix({
      size: 2,
      operation: "subtract",
      matrixA: [
        ["5", "3"],
        ["2", "1"],
      ],
      matrixB: [
        ["1", "3"],
        ["4", "1"],
      ],
    });
    expect(sub.ok && sub.result.matrix).toEqual([
      [4, 0],
      [-2, 0],
    ]);
  });

  it("rejects singular matrix inversion and invalid cell values", () => {
    const singular = calculateMatrix({
      size: 2,
      operation: "inverse",
      matrixA: [
        ["1", "2"],
        ["2", "4"],
      ],
    });
    expect(singular).toMatchObject({ ok: false, field: "operation" });

    const badCell = calculateMatrix({
      size: 2,
      operation: "determinant",
      matrixA: [
        ["1", "abc"],
        ["2", "4"],
      ],
    });
    expect(badCell).toMatchObject({ ok: false, field: "A-0-1" });
  });
});
