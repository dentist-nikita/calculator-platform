"use client";

import { useMemo, useState } from "react";
import {
  calculatePeriod,
  type PeriodField,
  type PeriodInput,
} from "@/lib/calculators/period-calculator";

const INITIAL_INPUT: PeriodInput = {
  lastPeriodDate: "2026-03-01",
  periodLength: "5",
  cycleLength: "28",
};

export function PeriodCalculator() {
  const [form, setForm] = useState<PeriodInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculatePeriod(form), [form]);

  function updateField<K extends keyof PeriodInput>(key: K, value: PeriodInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: PeriodField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="period-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · MENSTRUAL CYCLE</p>
          <h2 id="period-calculator-heading">Enter last period, duration, and cycle length</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button
            type="button"
            className="reset-btn"
            onClick={() => setForm(INITIAL_INPUT)}
          >
            Reset defaults
          </button>
        </div>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                title="First day of your most recent menstrual period (YYYY-MM-DD)."
                htmlFor="per-lastPeriodDate"
              >
                First day of last period
              </label>
              <span className="sr-only" id="per-lastPeriodDate-hint">
                Enter the first day of your most recent menstrual period in YYYY-MM-DD format.
              </span>
              <div className={`number-input${fieldError("lastPeriodDate") ? " has-error" : ""}`}>
                <input
                  id="per-lastPeriodDate"
                  type="date"
                  maxLength={32}
                  value={form.lastPeriodDate}
                  aria-invalid={fieldError("lastPeriodDate") ? true : undefined}
                  aria-describedby={`per-lastPeriodDate-hint${
                    fieldError("lastPeriodDate") ? " per-lastPeriodDate-error" : ""
                  }`}
                  onChange={(e) => updateField("lastPeriodDate", e.target.value)}
                />
              </div>
              {fieldError("lastPeriodDate") && (
                <p className="field__error" id="per-lastPeriodDate-error" role="alert">
                  {fieldError("lastPeriodDate")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="How many days your period typically lasts (1 to 10 days)."
                htmlFor="per-periodLength"
              >
                Period duration (1–10 days)
              </label>
              <span className="sr-only" id="per-periodLength-hint">
                Enter how many days your period typically lasts from 1 to 10.
              </span>
              <div className={`number-input${fieldError("periodLength") ? " has-error" : ""}`}>
                <input
                  id="per-periodLength"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.periodLength}
                  aria-invalid={fieldError("periodLength") ? true : undefined}
                  aria-describedby={`per-periodLength-hint${
                    fieldError("periodLength") ? " per-periodLength-error" : ""
                  }`}
                  onChange={(e) => updateField("periodLength", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  days
                </span>
              </div>
              {fieldError("periodLength") && (
                <p className="field__error" id="per-periodLength-error" role="alert">
                  {fieldError("periodLength")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Average days from the first day of one period to the first day of the next (21–45 days)."
                htmlFor="per-cycleLength"
              >
                Average cycle length (21–45 days)
              </label>
              <span className="sr-only" id="per-cycleLength-hint">
                Enter average menstrual cycle length in days from 21 to 45.
              </span>
              <div className={`number-input${fieldError("cycleLength") ? " has-error" : ""}`}>
                <input
                  id="per-cycleLength"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.cycleLength}
                  aria-invalid={fieldError("cycleLength") ? true : undefined}
                  aria-describedby={`per-cycleLength-hint${
                    fieldError("cycleLength") ? " per-cycleLength-error" : ""
                  }`}
                  onChange={(e) => updateField("cycleLength", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  days
                </span>
              </div>
              {fieldError("cycleLength") && (
                <p className="field__error" id="per-cycleLength-error" role="alert">
                  {fieldError("cycleLength")}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {res ? (
              <>
                <p className="answer-panel__eyebrow">NEXT EXPECTED PERIOD</p>
                <div className="answer-panel__value">{res.nextPeriod.formattedPeriodRange}</div>
                <p className="answer-panel__sub">
                  Estimated ovulation: <strong>{res.nextPeriod.formattedOvulation}</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__eyebrow">CHECK YOUR INPUT</p>
                <div className="answer-panel__value">—</div>
                <p className="answer-panel__sub">
                  {!calculation.ok ? calculation.error : "Enter valid cycle values."}
                </p>
              </>
            )}
          </div>

          {res && (
            <>
              <p className="formula-caption">{res.formulaSummary}</p>
              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Next Fertile Window</span>
                  <strong>{res.nextPeriod.formattedFertileWindow}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Cycle Length</span>
                  <strong>{res.cycleLengthDays} days</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Period Duration</span>
                  <strong>{res.periodLengthDays} days</strong>
                </div>
              </div>
            </>
          )}

          <p className="mortgage-disclosure">
            <strong>Clinical note:</strong> Projections assume a consistent cycle length and are
            for personal planning only. Consult a healthcare clinician if your cycles are
            consistently irregular or outside 21–35 days.
          </p>
        </div>
      </div>

      {res && (
        <div className="table-scroll" aria-label="Upcoming 6-cycle period schedule">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Cycle</th>
                <th>Expected Period Dates</th>
                <th>Estimated Ovulation</th>
                <th>Fertile Window</th>
              </tr>
            </thead>
            <tbody>
              {res.upcomingCycles.map((row) => (
                <tr key={row.cycleNumber}>
                  <td>{row.label}</td>
                  <td>
                    <strong>{row.formattedPeriodRange}</strong>
                  </td>
                  <td>{row.formattedOvulation}</td>
                  <td>{row.formattedFertileWindow}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
