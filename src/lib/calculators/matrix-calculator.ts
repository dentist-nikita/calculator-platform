export type MatrixSize = 2 | 3;
export type MatrixOperation =
  | "add"
  | "subtract"
  | "multiply"
  | "determinant"
  | "transpose"
  | "inverse";

export type MatrixField =
  | "size"
  | "operation"
  | `A-${number}-${number}`
  | `B-${number}-${number}`;

export interface MatrixInput {
  size: MatrixSize;
  operation: MatrixOperation;
  matrixA: string[][];
  matrixB?: string[][];
}

export interface MatrixResult {
  size: MatrixSize;
  operation: MatrixOperation;
  matrix: number[][] | null;
  determinantA: number;
  traceA: number;
}

export type MatrixCalculation =
  | { ok: true; result: MatrixResult }
  | { ok: false; field: MatrixField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_CELL_ABS = 1e9;
const NUMBER_PATTERN = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
const VALID_OPS: ReadonlySet<MatrixOperation> = new Set([
  "add",
  "subtract",
  "multiply",
  "determinant",
  "transpose",
  "inverse",
]);

function normalizeZero(n: number): number {
  return Object.is(n, -0) || Math.abs(n) < 1e-15 ? 0 : n;
}

function parseMatrixGrid(
  grid: string[][] | undefined,
  size: MatrixSize,
  prefix: "A" | "B",
): { ok: true; values: number[][] } | { ok: false; field: MatrixField; error: string } {
  if (!grid || grid.length !== size) {
    return { ok: false, field: `${prefix}-0-0`, error: `Matrix ${prefix} must be ${size}×${size}.` };
  }

  const values: number[][] = [];
  for (let r = 0; r < size; r += 1) {
    const row = grid[r];
    if (!row || row.length !== size) {
      return {
        ok: false,
        field: `${prefix}-${r}-0`,
        error: `Matrix ${prefix} row ${r + 1} must have ${size} entries.`,
      };
    }
    const parsedRow: number[] = [];
    for (let c = 0; c < size; c += 1) {
      const field: MatrixField = `${prefix}-${r}-${c}`;
      const raw = (row[c] ?? "").trim();
      if (raw.length === 0) {
        return {
          ok: false,
          field,
          error: `Enter a number for ${prefix}[${r + 1},${c + 1}].`,
        };
      }
      if (raw.length > MAX_INPUT_LENGTH) {
        return {
          ok: false,
          field,
          error: `${prefix}[${r + 1},${c + 1}] must be 32 characters or fewer.`,
        };
      }
      const normalized = raw.replace(/,/g, "");
      if (!NUMBER_PATTERN.test(normalized)) {
        return {
          ok: false,
          field,
          error: `${prefix}[${r + 1},${c + 1}] must be a valid number.`,
        };
      }
      const num = Number(normalized);
      if (!Number.isFinite(num) || Math.abs(num) > MAX_CELL_ABS) {
        return {
          ok: false,
          field,
          error: `${prefix}[${r + 1},${c + 1}] must be between -1e9 and 1e9.`,
        };
      }
      parsedRow.push(normalizeZero(num));
    }
    values.push(parsedRow);
  }

  return { ok: true, values };
}

function determinant(m: number[][]): number {
  if (m.length === 2) {
    return normalizeZero(m[0][0] * m[1][1] - m[0][1] * m[1][0]);
  }
  const c00 = m[1][1] * m[2][2] - m[1][2] * m[2][1];
  const c01 = m[1][0] * m[2][2] - m[1][2] * m[2][0];
  const c02 = m[1][0] * m[2][1] - m[1][1] * m[2][0];
  return normalizeZero(m[0][0] * c00 - m[0][1] * c01 + m[0][2] * c02);
}

function trace(m: number[][]): number {
  let sum = 0;
  for (let i = 0; i < m.length; i += 1) {
    sum += m[i][i];
  }
  return normalizeZero(sum);
}

function transpose(m: number[][]): number[][] {
  const n = m.length;
  return Array.from({ length: n }, (_, r) =>
    Array.from({ length: n }, (__, c) => normalizeZero(m[c][r])),
  );
}

function inverse(m: number[][], det: number): number[][] {
  if (m.length === 2) {
    return [
      [normalizeZero(m[1][1] / det), normalizeZero(-m[0][1] / det)],
      [normalizeZero(-m[1][0] / det), normalizeZero(m[0][0] / det)],
    ];
  }
  const cofactors = [
    [
      m[1][1] * m[2][2] - m[1][2] * m[2][1],
      -(m[1][0] * m[2][2] - m[1][2] * m[2][0]),
      m[1][0] * m[2][1] - m[1][1] * m[2][0],
    ],
    [
      -(m[0][1] * m[2][2] - m[0][2] * m[2][1]),
      m[0][0] * m[2][2] - m[0][2] * m[2][0],
      -(m[0][0] * m[2][1] - m[0][1] * m[2][0]),
    ],
    [
      m[0][1] * m[1][2] - m[0][2] * m[1][1],
      -(m[0][0] * m[1][2] - m[0][2] * m[1][0]),
      m[0][0] * m[1][1] - m[0][1] * m[1][0],
    ],
  ];
  const adj = transpose(cofactors);
  return adj.map((row) => row.map((v) => normalizeZero(v / det)));
}

export function calculateMatrix(input: MatrixInput): MatrixCalculation {
  if (input.size !== 2 && input.size !== 3) {
    return { ok: false, field: "size", error: "Matrix size must be 2×2 or 3×3." };
  }
  if (!VALID_OPS.has(input.operation)) {
    return { ok: false, field: "operation", error: "Choose a valid matrix operation." };
  }

  const parsedA = parseMatrixGrid(input.matrixA, input.size, "A");
  if (!parsedA.ok) return parsedA;
  const A = parsedA.values;
  const detA = determinant(A);
  const trA = trace(A);

  if (input.operation === "determinant") {
    return {
      ok: true,
      result: { size: input.size, operation: input.operation, matrix: null, determinantA: detA, traceA: trA },
    };
  }

  if (input.operation === "transpose") {
    return {
      ok: true,
      result: {
        size: input.size,
        operation: input.operation,
        matrix: transpose(A),
        determinantA: detA,
        traceA: trA,
      },
    };
  }

  if (input.operation === "inverse") {
    if (Math.abs(detA) < 1e-12) {
      return {
        ok: false,
        field: "operation",
        error: "Matrix A is singular (determinant = 0) and has no inverse.",
      };
    }
    return {
      ok: true,
      result: {
        size: input.size,
        operation: input.operation,
        matrix: inverse(A, detA),
        determinantA: detA,
        traceA: trA,
      },
    };
  }

  const parsedB = parseMatrixGrid(input.matrixB, input.size, "B");
  if (!parsedB.ok) return parsedB;
  const B = parsedB.values;

  if (input.operation === "add" || input.operation === "subtract") {
    const sign = input.operation === "add" ? 1 : -1;
    const resultMatrix = A.map((row, r) =>
      row.map((val, c) => normalizeZero(val + sign * B[r][c])),
    );
    return {
      ok: true,
      result: {
        size: input.size,
        operation: input.operation,
        matrix: resultMatrix,
        determinantA: detA,
        traceA: trA,
      },
    };
  }

  // Matrix multiplication A * B
  const n = input.size;
  const product: number[][] = Array.from({ length: n }, (_, r) =>
    Array.from({ length: n }, (__, c) => {
      let sum = 0;
      for (let k = 0; k < n; k += 1) {
        sum += A[r][k] * B[k][c];
      }
      return normalizeZero(sum);
    }),
  );

  return {
    ok: true,
    result: {
      size: input.size,
      operation: input.operation,
      matrix: product,
      determinantA: detA,
      traceA: trA,
    },
  };
}
