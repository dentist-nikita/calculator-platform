"use client";

import { useMemo, useState } from "react";
import {
  calculateFinanceTvm,
  formatCurrency,
  formatNumber,
  type FinanceCalculatorInput,
  type FinanceField,
  type PaymentTiming,
  type TvmSolveFor,
} from "@/lib/calculators/finance-calculator";

const INITIAL_FORM: FinanceCalculatorInput = {
  solveFor: "fv",
  n: "10",
  iy: "6",
  pv: "20000",
  pmt: "-2000",
  fv: "-10000",
  py: "1",
  cy: "1",
  timing: "end",
};

const SOLVE_LABELS: Record<TvmSolveFor, { tab: string; title: string; unit: string }> = {
  fv: { tab: "FV", title: "FUTURE VALUE (FV)", unit: "$" },
  pv: { tab: "PV", title: "PRESENT VALUE (PV)", unit: "$" },
  pmt: { tab: "PMT", title: "PERIODIC PAYMENT (PMT)", unit: "$" },
  iy: { tab: "I/Y", title: "INTEREST RATE (I/Y)", unit: "%" },
  n: { tab: "N", title: "NUMBER OF PERIODS (N)", unit: "periods" },
};

export function FinanceCalculator() {
  const [form, setForm] = useState<FinanceCalculatorInput>(INITIAL_FORM);
  const calc = useMemo(() => calculateFinanceTvm(form), [form]);

  function updateField<K extends FinanceField>(key: K, value: FinanceCalculatorInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: FinanceField): string | undefined {
    return !calc.ok && calc.field === key ? calc.error : undefined;
  }

  function handleReset() {
    setForm(INITIAL_FORM);
  }

  const activeSolve = SOLVE_LABELS[form.solveFor];

  function formatSolvedMain(solveFor: TvmSolveFor, val: number): string {
    if (solveFor === "iy") return `${val.toFixed(4)}%`;
    if (solveFor === "n") return `${formatNumber(val, 4)} periods`;
    return formatCurrency(val);
  }

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="finance-tvm-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">TIME VALUE OF MONEY · 5-KEY TVM SOLVER</p>
          <h2 id="finance-tvm-heading">Solve for {activeSolve.tab}</h2>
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

      <div className="mode-picker" role="group" aria-label="Variable to solve for">
        {(Object.keys(SOLVE_LABELS) as TvmSolveFor[]).map((key) => (
          <button
            key={key}
            type="button"
            className={`mode-picker__button${form.solveFor === key ? " is-active" : ""}`}
            aria-pressed={form.solveFor === key}
            onClick={() => updateField("solveFor", key)}
          >
            Solve {SOLVE_LABELS[key].tab}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.solveFor !== "n" && (
              <div className="field">
                <label
                  title="Total number of payment periods (0.0001 to 10,000)."
                  htmlFor="fin-n"
                >
                  N (# of Periods)
                </label>
                <span className="sr-only" id="fin-n-hint">
                  Total number of payment periods (0.0001 to 10,000).
                </span>
                <div className={`number-input${fieldError("n") ? " has-error" : ""}`}>
                  <input
                    id="fin-n"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.n}
                    aria-describedby={`fin-n-hint${fieldError("n") ? " fin-n-error" : ""}`}
                    aria-invalid={fieldError("n") ? true : undefined}
                    onChange={(e) => updateField("n", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">per</span>
                </div>
                {fieldError("n") && (
                  <p className="field__error" id="fin-n-error" role="alert">
                    {fieldError("n")}
                  </p>
                )}
              </div>
            )}

            {form.solveFor !== "iy" && (
              <div className="field">
                <label
                  title="Nominal annual interest rate in percent (-99% to 1,000%)."
                  htmlFor="fin-iy"
                >
                  I/Y (Interest per Year %)
                </label>
                <span className="sr-only" id="fin-iy-hint">
                  Nominal annual interest rate in percent (-99% to 1,000%).
                </span>
                <div className={`number-input${fieldError("iy") ? " has-error" : ""}`}>
                  <input
                    id="fin-iy"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.iy}
                    aria-describedby={`fin-iy-hint${fieldError("iy") ? " fin-iy-error" : ""}`}
                    aria-invalid={fieldError("iy") ? true : undefined}
                    onChange={(e) => updateField("iy", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">%</span>
                </div>
                {fieldError("iy") && (
                  <p className="field__error" id="fin-iy-error" role="alert">
                    {fieldError("iy")}
                  </p>
                )}
              </div>
            )}

            {form.solveFor !== "pv" && (
              <div className="field">
                <label
                  title="Present Value (starting lump sum; use negative for cash outflow)."
                  htmlFor="fin-pv"
                >
                  PV (Present Value)
                </label>
                <span className="sr-only" id="fin-pv-hint">
                  Present Value (starting lump sum; use negative for cash outflow).
                </span>
                <div className={`number-input${fieldError("pv") ? " has-error" : ""}`}>
                  <input
                    id="fin-pv"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.pv}
                    aria-describedby={`fin-pv-hint${fieldError("pv") ? " fin-pv-error" : ""}`}
                    aria-invalid={fieldError("pv") ? true : undefined}
                    onChange={(e) => updateField("pv", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("pv") && (
                  <p className="field__error" id="fin-pv-error" role="alert">
                    {fieldError("pv")}
                  </p>
                )}
              </div>
            )}

            {form.solveFor !== "pmt" && (
              <div className="field">
                <label
                  title="Periodic Payment each period (use negative for cash outflow)."
                  htmlFor="fin-pmt"
                >
                  PMT (Periodic Payment)
                </label>
                <span className="sr-only" id="fin-pmt-hint">
                  Periodic Payment each period (use negative for cash outflow).
                </span>
                <div className={`number-input${fieldError("pmt") ? " has-error" : ""}`}>
                  <input
                    id="fin-pmt"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.pmt}
                    aria-describedby={`fin-pmt-hint${fieldError("pmt") ? " fin-pmt-error" : ""}`}
                    aria-invalid={fieldError("pmt") ? true : undefined}
                    onChange={(e) => updateField("pmt", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("pmt") && (
                  <p className="field__error" id="fin-pmt-error" role="alert">
                    {fieldError("pmt")}
                  </p>
                )}
              </div>
            )}

            {form.solveFor !== "fv" && (
              <div className="field">
                <label
                  title="Future Value at the end of N periods (use negative for cash outflow)."
                  htmlFor="fin-fv"
                >
                  FV (Future Value)
                </label>
                <span className="sr-only" id="fin-fv-hint">
                  Future Value at the end of N periods (use negative for cash outflow).
                </span>
                <div className={`number-input${fieldError("fv") ? " has-error" : ""}`}>
                  <input
                    id="fin-fv"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.fv}
                    aria-describedby={`fin-fv-hint${fieldError("fv") ? " fin-fv-error" : ""}`}
                    aria-invalid={fieldError("fv") ? true : undefined}
                    onChange={(e) => updateField("fv", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">$</span>
                </div>
                {fieldError("fv") && (
                  <p className="field__error" id="fin-fv-error" role="alert">
                    {fieldError("fv")}
                  </p>
                )}
              </div>
            )}
          </div>

          <details className="mortgage-disclosure">
            <summary>P/Y, C/Y &amp; payment timing (optional)</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label
                    title="Number of payment periods per year (1 to 365)."
                    htmlFor="fin-py"
                  >
                    P/Y (Payments / Year)
                  </label>
                  <span className="sr-only" id="fin-py-hint">
                    Number of payment periods per year (1 to 365).
                  </span>
                  <div className={`number-input${fieldError("py") ? " has-error" : ""}`}>
                    <input
                      id="fin-py"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.py}
                      aria-describedby={`fin-py-hint${fieldError("py") ? " fin-py-error" : ""}`}
                      aria-invalid={fieldError("py") ? true : undefined}
                      onChange={(e) => updateField("py", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">/yr</span>
                  </div>
                  {fieldError("py") && (
                    <p className="field__error" id="fin-py-error" role="alert">
                      {fieldError("py")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    title="Number of compounding periods per year (1 to 365)."
                    htmlFor="fin-cy"
                  >
                    C/Y (Compounding / Year)
                  </label>
                  <span className="sr-only" id="fin-cy-hint">
                    Number of compounding periods per year (1 to 365).
                  </span>
                  <div className={`number-input${fieldError("cy") ? " has-error" : ""}`}>
                    <input
                      id="fin-cy"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.cy}
                      aria-describedby={`fin-cy-hint${fieldError("cy") ? " fin-cy-error" : ""}`}
                      aria-invalid={fieldError("cy") ? true : undefined}
                      onChange={(e) => updateField("cy", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">/yr</span>
                  </div>
                  {fieldError("cy") && (
                    <p className="field__error" id="fin-cy-error" role="alert">
                      {fieldError("cy")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    title="Whether PMT occurs at the end (ordinary annuity) or beginning (annuity due) of each period."
                    htmlFor="fin-timing"
                  >
                    PMT Timing
                  </label>
                  <span className="sr-only" id="fin-timing-hint">
                    Whether PMT occurs at the end or beginning of each period.
                  </span>
                  <div className="number-input">
                    <select
                      id="fin-timing"
                      className="select-input"
                      value={form.timing}
                      aria-describedby="fin-timing-hint"
                      onChange={(e) => updateField("timing", e.target.value as PaymentTiming)}
                    >
                      <option value="end">End of period (Ordinary)</option>
                      <option value="beginning">Beginning of period (Due)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          {calc.ok ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">{activeSolve.title}</p>
                <p className="answer-panel__value">
                  {formatSolvedMain(calc.result.solveFor, calc.result.solvedValue)}
                </p>
                <p className="answer-panel__explanation">
                  Effective rate per period: {calc.result.periodicRatePercent.toFixed(4)}% · P/Y ={" "}
                  {calc.result.py}, C/Y = {calc.result.cy} ({calc.result.timing}).
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> PV(1+i)^N + PMT(1+ik)[((1+i)^N − 1) ÷ i] + FV = 0
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Sum of Periodic Payments</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(calc.result.totalPayments)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {formatNumber(calc.result.n, 2)} periods × {formatCurrency(calc.result.pmt)}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Net Interest</span>
                  <strong className="mortgage-stat__value">
                    {formatCurrency(calc.result.totalInterest)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    −(PV + ΣPMT + FV)
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">{calc.error}</p>
            </div>
          )}
        </div>
      </div>

      {calc.ok && calc.result.schedule.length > 0 && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Period-by-period TVM schedule</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Period</th>
                    <th scope="col">Beginning Balance</th>
                    <th scope="col">Payment (PMT)</th>
                    <th scope="col">Interest</th>
                    <th scope="col">Ending Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {calc.result.schedule.map((row) => (
                    <tr key={row.period}>
                      <td>{row.period}</td>
                      <td>{formatCurrency(row.beginningBalance)}</td>
                      <td>{formatCurrency(row.payment)}</td>
                      <td>{formatCurrency(row.interest)}</td>
                      <td>{formatCurrency(row.endingBalance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
