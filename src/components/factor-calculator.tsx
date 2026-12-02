"use client";

import { useMemo, useState } from "react";
import {
  calculateFactors,
  type PrimeFactorTerm,
} from "@/lib/calculators/factor-calculator";

const DEFAULT_NUMBER = "120";
const nf = new Intl.NumberFormat("en-US");

function formatPrimeFactorization(terms: PrimeFactorTerm[], n: number): string {
  if (n === 1) return "1 (unit — no prime factors)";
  return terms
    .map((term) => (term.exponent === 1 ? `${nf.format(term.prime)}` : `${nf.format(term.prime)}^${term.exponent}`))
    .join(" × ");
}

export function FactorCalculator() {
  const [number, setNumber] = useState(DEFAULT_NUMBER);

  function handleReset() {
    setNumber(DEFAULT_NUMBER);
  }

  const calculation = useMemo(() => calculateFactors({ number }), [number]);
  const error = !calculation.ok ? calculation.error : undefined;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="factor-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">BASIC MATH · DIVISORS &amp; PRIME FACTORS</p>
          <h2 id="factor-calculator-heading">Find all factors &amp; prime factorization</h2>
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

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                htmlFor="factor-number"
                title="Enter a positive whole integer between 1 and 10,000,000."
              >
                Positive integer (n)
              </label>
              <span className="sr-only" id="factor-number-hint">
                Enter a positive whole integer between 1 and 10,000,000.
              </span>
              <div className={`number-input${error ? " has-error" : ""}`}>
                <input
                  id="factor-number"
                  type="text"
                  inputMode="numeric"
                  autoComplete="off"
                  maxLength={32}
                  value={number}
                  aria-invalid={error ? true : undefined}
                  aria-describedby={`factor-number-hint${error ? " factor-number-error" : ""}`}
                  onChange={(e) => setNumber(e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  ℕ
                </span>
              </div>
              {error ? (
                <p className="field__error" id="factor-number-error" role="alert">
                  {error}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          {calculation.ok ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">POSITIVE FACTORS ({calculation.result.factorCount})</p>
                <p className="answer-panel__value">
                  {calculation.result.factors.length <= 24
                    ? calculation.result.factors.map((f) => nf.format(f)).join(", ")
                    : `${calculation.result.factorCount} factors`}
                </p>
                <p className="answer-panel__explanation">
                  Prime factorization:{" "}
                  {formatPrimeFactorization(calculation.result.primeFactors, calculation.result.n)}
                </p>
              </div>
              <p className="formula-caption">
                <span>Method</span> Trial division up to √n for factor pairs and prime exponents
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Classification</span>
                  <strong className="mortgage-stat__value">
                    {calculation.result.n === 1
                      ? "Unit"
                      : calculation.result.isPrime
                        ? "Prime"
                        : "Composite"}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {calculation.result.factorPairs.length} factor{" "}
                    {calculation.result.factorPairs.length === 1 ? "pair" : "pairs"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Distinct Primes</span>
                  <strong className="mortgage-stat__value">
                    {calculation.result.primeFactors.length}
                  </strong>
                  <span className="mortgage-stat__sub">Unique prime bases</span>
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

      {calculation.ok ? (
        <details className="mortgage-disclosure">
          <summary>
            View all {calculation.result.factorPairs.length} factor pairs &amp; full divisor list for{" "}
            {nf.format(calculation.result.n)}
          </summary>
          <p className="answer-panel__explanation" style={{ marginTop: "10px" }}>
            <strong>All factors:</strong>{" "}
            {calculation.result.factors.map((f) => nf.format(f)).join(", ")}
          </p>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">Pair #</th>
                  <th scope="col">Factor A</th>
                  <th scope="col">Factor B</th>
                  <th scope="col">Product</th>
                </tr>
              </thead>
              <tbody>
                {calculation.result.factorPairs.map(([a, b], idx) => (
                  <tr key={a}>
                    <td>{idx + 1}</td>
                    <td>{nf.format(a)}</td>
                    <td>{nf.format(b)}</td>
                    <td>{nf.format(a * b)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </details>
      ) : null}
    </section>
  );
}
