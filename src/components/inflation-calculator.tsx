"use client";

import { useMemo, useState } from "react";
import {
  calculateInflation,
  CPI_MAX_YEAR,
  CPI_MIN_YEAR,
  CPI_SOURCE_LABEL,
  formatUsd,
  type InflationField,
  type InflationInput,
  type InflationMode,
} from "@/lib/calculators/inflation-calculator";

const YEARS_LIST: number[] = Array.from(
  { length: CPI_MAX_YEAR - CPI_MIN_YEAR + 1 },
  (_, i) => CPI_MAX_YEAR - i
);

const INITIAL_INPUT: InflationInput = {
  mode: "cpi",
  amount: "100",
  startYear: 2015,
  endYear: 2025,
  annualRate: "3",
  years: "10",
};

export function InflationCalculator() {
  const [form, setForm] = useState<InflationInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateInflation(form), [form]);

  function updateField<K extends InflationField>(key: K, value: InflationInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: InflationField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="inflation-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">US INFLATION &amp; PURCHASING POWER · BLS CPI-U (1913–2025)</p>
          <h2 id="inflation-calculator-heading">Calculate historical or projected inflation</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Use historical US CPI-U data (1913-2025) or a flat annual inflation rate." htmlFor="inf-mode">
                Calculation Mode
              </label>
              <span className="sr-only" id="inf-mode-hint">
                Switch between Historical CPI-U data and Forward Flat-Rate projection.
              </span>
              <div className="mode-picker" role="group" aria-label="Calculation Mode">
                {(
                  [
                    { id: "cpi", label: "Historical US CPI-U" },
                    { id: "forward", label: "Forward Flat Rate" },
                  ] as { id: InflationMode; label: string }[]
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`mode-picker__btn${form.mode === m.id ? " is-active" : ""}`}
                    aria-pressed={form.mode === m.id}
                    onClick={() => updateField("mode", m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label title="Dollar amount in the starting year." htmlFor="inf-amount">
                Starting Amount ($)
              </label>
              <span className="sr-only" id="inf-amount-hint">
                Starting dollar amount.
              </span>
              <div className={`number-input${fieldError("amount") ? " has-error" : ""}`}>
                <input
                  id="inf-amount"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.amount}
                  aria-describedby={`inf-amount-hint${fieldError("amount") ? " inf-amount-error" : ""}`}
                  aria-invalid={fieldError("amount") ? true : undefined}
                  onChange={(e) => updateField("amount", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">$</span>
              </div>
              {fieldError("amount") && (
                <p className="field__error" id="inf-amount-error" role="alert">
                  {fieldError("amount")}
                </p>
              )}
            </div>

            {form.mode === "cpi" ? (
              <>
                <div className="field">
                  <label title="Starting year from 1913 to 2025." htmlFor="inf-startYear">
                    Start Year
                  </label>
                  <span className="sr-only" id="inf-startYear-hint">
                    Select starting year between 1913 and 2025.
                  </span>
                  <div className="number-input">
                    <select
                      id="inf-startYear"
                      value={form.startYear}
                      aria-describedby="inf-startYear-hint"
                      onChange={(e) => updateField("startYear", Number(e.target.value))}
                      style={{ width: "100%", background: "transparent", border: 0, font: "inherit", color: "inherit" }}
                    >
                      {YEARS_LIST.map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="field">
                  <label title="Comparison year from 1913 to 2025." htmlFor="inf-endYear">
                    End Year
                  </label>
                  <span className="sr-only" id="inf-endYear-hint">
                    Select comparison year between 1913 and 2025.
                  </span>
                  <div className="number-input">
                    <select
                      id="inf-endYear"
                      value={form.endYear}
                      aria-describedby="inf-endYear-hint"
                      onChange={(e) => updateField("endYear", Number(e.target.value))}
                      style={{ width: "100%", background: "transparent", border: 0, font: "inherit", color: "inherit" }}
                    >
                      {YEARS_LIST.map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label title="Assumed constant annual inflation rate (0% to 50%)." htmlFor="inf-annualRate">
                    Annual Inflation Rate (%)
                  </label>
                  <span className="sr-only" id="inf-annualRate-hint">
                    Annual inflation rate percentage.
                  </span>
                  <div className={`number-input${fieldError("annualRate") ? " has-error" : ""}`}>
                    <input
                      id="inf-annualRate"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.annualRate}
                      aria-describedby={`inf-annualRate-hint${fieldError("annualRate") ? " inf-annualRate-error" : ""}`}
                      aria-invalid={fieldError("annualRate") ? true : undefined}
                      onChange={(e) => updateField("annualRate", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">%</span>
                  </div>
                  {fieldError("annualRate") && (
                    <p className="field__error" id="inf-annualRate-error" role="alert">
                      {fieldError("annualRate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Projection horizon in whole years (1 to 100)." htmlFor="inf-years">
                    Years
                  </label>
                  <span className="sr-only" id="inf-years-hint">
                    Whole number of years from 1 to 100.
                  </span>
                  <div className={`number-input${fieldError("years") ? " has-error" : ""}`}>
                    <input
                      id="inf-years"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.years}
                      aria-describedby={`inf-years-hint${fieldError("years") ? " inf-years-error" : ""}`}
                      aria-invalid={fieldError("years") ? true : undefined}
                      onChange={(e) => updateField("years", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">yr</span>
                  </div>
                  {fieldError("years") && (
                    <p className="field__error" id="inf-years-error" role="alert">
                      {fieldError("years")}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div className="answer-panel answer-panel--success" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">
                  {res.mode === "cpi"
                    ? `EQUIVALENT VALUE IN ${res.endYear}`
                    : `FUTURE EQUIVALENT IN ${res.spanYears} YEARS`}
                </p>
                <p className="answer-panel__value">{formatUsd(res.adjustedAmount)}</p>
                <p className="answer-panel__explanation">
                  {res.mode === "cpi"
                    ? `${formatUsd(res.amount)} in ${res.startYear} has the same purchasing power as ${formatUsd(res.adjustedAmount)} in ${res.endYear}.`
                    : `You would need ${formatUsd(res.adjustedAmount)} in ${res.spanYears} years to match ${formatUsd(res.amount)} today (purchasing power drops to ${formatUsd(res.purchasingPower)}).`}
                </p>
              </div>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Cumulative Inflation</span>
                  <strong>{res.cumulativeChangePercent.toFixed(2)}%</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Avg. Annual Rate</span>
                  <strong>{res.annualizedRatePercent.toFixed(2)}% / yr</strong>
                </div>
                {res.mode === "cpi" ? (
                  <>
                    <div className="mortgage-stat">
                      <span>{res.startYear} CPI-U</span>
                      <strong>{res.startCpi?.toFixed(3)}</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>{res.endYear} CPI-U</span>
                      <strong>{res.endCpi?.toFixed(3)}</strong>
                    </div>
                  </>
                ) : (
                  <div className="mortgage-stat">
                    <span>Future Purchasing Power</span>
                    <strong>{formatUsd(res.purchasingPower)}</strong>
                  </div>
                )}
              </div>

              <p className="formula-caption">
                {res.mode === "cpi"
                  ? `Source: ${CPI_SOURCE_LABEL}.`
                  : `Compounded annually at ${res.annualizedRatePercent.toFixed(2)}% over ${res.spanYears} years.`}
              </p>
              <p className="mortgage-disclosure">
                Historical CPI-U uses annual averages (period M13); individual goods and regional
                costs vary from the national average.
              </p>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter valid inflation inputs."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && res.schedule.length > 0 && (
        <div className="schedule-section">
          <h3>
            {res.mode === "cpi" ? "Historical CPI-U Progression" : "Year-by-Year Inflation Projection"}
          </h3>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">{res.mode === "cpi" ? "Year" : "Year #"}</th>
                  <th scope="col">{res.mode === "cpi" ? "CPI-U Index" : "Rate"}</th>
                  <th scope="col">Equivalent Cost</th>
                  <th scope="col">Purchasing Power</th>
                  <th scope="col">YoY Change</th>
                </tr>
              </thead>
              <tbody>
                {res.schedule.map((row) => (
                  <tr key={row.year}>
                    <td>{row.year}</td>
                    <td>{row.cpiOrRateLabel}</td>
                    <td>{formatUsd(row.equivalentCost)}</td>
                    <td>{formatUsd(row.purchasingPower)}</td>
                    <td>
                      {row.annualChangePercent !== null
                        ? `${row.annualChangePercent.toFixed(2)}%`
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
