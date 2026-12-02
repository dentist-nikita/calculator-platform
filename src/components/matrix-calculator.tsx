"use client";

import { useMemo, useState } from "react";
import {
  calculateMatrix,
  type MatrixField,
  type MatrixOperation,
  type MatrixSize,
} from "@/lib/calculators/matrix-calculator";

const OPERATIONS: { id: MatrixOperation; label: string }[] = [
  { id: "add", label: "A + B" },
  { id: "subtract", label: "A − B" },
  { id: "multiply", label: "A × B" },
  { id: "determinant", label: "det(A)" },
  { id: "transpose", label: "Aᵀ" },
  { id: "inverse", label: "A⁻¹" },
];

const DEFAULT_A_2 = [
  ["1", "2"],
  ["3", "4"],
];
const DEFAULT_B_2 = [
  ["5", "6"],
  ["7", "8"],
];
const DEFAULT_A_3 = [
  ["2", "1", "0"],
  ["1", "3", "1"],
  ["0", "1", "2"],
];
const DEFAULT_B_3 = [
  ["1", "0", "2"],
  ["0", "2", "1"],
  ["2", "1", "0"],
];

const nf = new Intl.NumberFormat("en-US", { maximumFractionDigits: 6 });

function formatCell(value: number): string {
  if (Object.is(value, -0) || Math.abs(value) < 1e-12) return "0";
  return nf.format(value);
}

export function MatrixCalculator() {
  const [size, setSize] = useState<MatrixSize>(2);
  const [operation, setOperation] = useState<MatrixOperation>("multiply");
  const [matrixA, setMatrixA] = useState<string[][]>(DEFAULT_A_2);
  const [matrixB, setMatrixB] = useState<string[][]>(DEFAULT_B_2);

  function switchSize(nextSize: MatrixSize) {
    setSize(nextSize);
    setMatrixA(nextSize === 2 ? DEFAULT_A_2 : DEFAULT_A_3);
    setMatrixB(nextSize === 2 ? DEFAULT_B_2 : DEFAULT_B_3);
  }

  function handleReset() {
    setOperation("multiply");
    switchSize(size);
  }

  function updateCell(which: "A" | "B", r: number, c: number, value: string) {
    const updater = (prev: string[][]) =>
      prev.map((row, ri) => (ri === r ? row.map((cell, ci) => (ci === c ? value : cell)) : row));
    if (which === "A") {
      setMatrixA(updater);
    } else {
      setMatrixB(updater);
    }
  }

  const calculation = useMemo(
    () => calculateMatrix({ size, operation, matrixA, matrixB }),
    [size, operation, matrixA, matrixB],
  );

  function cellError(field: MatrixField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  const isBinary = operation === "add" || operation === "subtract" || operation === "multiply";

  function renderMatrixGrid(which: "A" | "B", grid: string[][]) {
    return (
      <div style={{ marginBottom: "14px" }}>
        <p className="eyebrow" style={{ marginBottom: "8px" }}>
          MATRIX {which} ({size} × {size})
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))`,
            gap: "8px",
          }}
        >
          {grid.map((row, r) =>
            row.map((val, c) => {
              const field: MatrixField = `${which}-${r}-${c}`;
              const id = `matrix-${field}`;
              const err = cellError(field);
              return (
                <div className="field" key={field} style={{ margin: 0 }}>
                  <label
                    className="sr-only"
                    htmlFor={id}
                    title={`Matrix ${which}, row ${r + 1}, column ${c + 1}`}
                  >
                    Matrix {which} row {r + 1} column {c + 1}
                  </label>
                  <span className="sr-only" id={`${id}-hint`}>
                    Enter a finite real number between -1e9 and 1e9.
                  </span>
                  <div className={`number-input${err ? " has-error" : ""}`}>
                    <input
                      id={id}
                      type="text"
                      inputMode="decimal"
                      autoComplete="off"
                      maxLength={32}
                      value={val}
                      aria-invalid={err ? true : undefined}
                      aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
                      onChange={(e) => updateCell(which, r, c, e.target.value)}
                    />
                  </div>
                  {err ? (
                    <p className="field__error" id={`${id}-error`} role="alert">
                      {err}
                    </p>
                  ) : null}
                </div>
              );
            }),
          )}
        </div>
      </div>
    );
  }

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="matrix-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">LINEAR ALGEBRA · 2×2 &amp; 3×3 MATRICES</p>
          <h2 id="matrix-calculator-heading">Matrix operations &amp; inverses</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button type="button" className="reset-btn" onClick={handleReset}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Choose matrix size">
        {([2, 3] as MatrixSize[]).map((s) => (
          <button
            key={s}
            type="button"
            className={`mode-picker__button${size === s ? " is-active" : ""}`}
            aria-pressed={size === s}
            onClick={() => switchSize(s)}
          >
            {s} × {s} matrix
          </button>
        ))}
      </div>

      <div className="mode-picker" role="group" aria-label="Choose matrix operation">
        {OPERATIONS.map((op) => (
          <button
            key={op.id}
            type="button"
            className={`mode-picker__button${operation === op.id ? " is-active" : ""}`}
            aria-pressed={operation === op.id}
            onClick={() => setOperation(op.id)}
          >
            {op.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          {renderMatrixGrid("A", matrixA)}
          {isBinary ? renderMatrixGrid("B", matrixB) : null}
        </div>

        <div className="calculator-workbench__result">
          {calculation.ok ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">
                  {operation === "determinant"
                    ? "DETERMINANT DET(A)"
                    : `RESULT MATRIX (${size} × ${size})`}
                </p>
                {calculation.result.matrix ? (
                  <div className="table-scroll" style={{ marginTop: "8px" }}>
                    <table className="schedule-table">
                      <tbody>
                        {calculation.result.matrix.map((row, r) => (
                          <tr key={r}>
                            {row.map((val, c) => (
                              <td key={c}>{formatCell(val)}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="answer-panel__value">
                    {formatCell(calculation.result.determinantA)}
                  </p>
                )}
                <p className="answer-panel__explanation">
                  {operation === "determinant"
                    ? `det(A) = ${formatCell(calculation.result.determinantA)}`
                    : `Operation ${OPERATIONS.find((o) => o.id === operation)?.label ?? operation} completed on ${size}×${size} matrix.`}
                </p>
              </div>
              <p className="formula-caption">
                <span>Linear Algebra</span> Exact cofactor determinant and adjugate inverse in
                double-precision arithmetic
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">det(A)</span>
                  <strong className="mortgage-stat__value">
                    {formatCell(calculation.result.determinantA)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {Math.abs(calculation.result.determinantA) < 1e-12
                      ? "Singular (non-invertible)"
                      : "Invertible"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Trace tr(A)</span>
                  <strong className="mortgage-stat__value">
                    {formatCell(calculation.result.traceA)}
                  </strong>
                  <span className="mortgage-stat__sub">Sum of main diagonal</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">{calculation.error}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
