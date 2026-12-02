"use client";

import { useMemo, useState } from "react";
import {
  calculateConception,
  type ConceptionField,
  type ConceptionInput,
} from "@/lib/calculators/conception-calculator";

const INITIAL_INPUT: ConceptionInput = {
  lmpDate: "2026-03-01",
  cycleLength: "28",
};

export function ConceptionCalculator() {
  const [form, setForm] = useState<ConceptionInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateConception(form), [form]);

  function updateField<K extends keyof ConceptionInput>(key: K, value: ConceptionInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: ConceptionField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;
  const firstCycle = res ? res.cycles[0] : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="conception-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · FERTILITY PLANNING</p>
          <h2 id="conception-calculator-heading">Enter last period and cycle length</h2>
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
                htmlFor="con-lmpDate"
              >
                First day of last period (LMP)
              </label>
              <span className="sr-only" id="con-lmpDate-hint">
                Enter the first day of your most recent menstrual period in YYYY-MM-DD format.
              </span>
              <div className={`number-input${fieldError("lmpDate") ? " has-error" : ""}`}>
                <input
                  id="con-lmpDate"
                  type="date"
                  maxLength={32}
                  value={form.lmpDate}
                  aria-invalid={fieldError("lmpDate") ? true : undefined}
                  aria-describedby={`con-lmpDate-hint${
                    fieldError("lmpDate") ? " con-lmpDate-error" : ""
                  }`}
                  onChange={(e) => updateField("lmpDate", e.target.value)}
                />
              </div>
              {fieldError("lmpDate") && (
                <p className="field__error" id="con-lmpDate-error" role="alert">
                  {fieldError("lmpDate")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Average menstrual cycle length between 22 and 44 days."
                htmlFor="con-cycleLength"
              >
                Average cycle length (22–44 days)
              </label>
              <span className="sr-only" id="con-cycleLength-hint">
                Enter average menstrual cycle length in days from 22 to 44.
              </span>
              <div className={`number-input${fieldError("cycleLength") ? " has-error" : ""}`}>
                <input
                  id="con-cycleLength"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.cycleLength}
                  aria-invalid={fieldError("cycleLength") ? true : undefined}
                  aria-describedby={`con-cycleLength-hint${
                    fieldError("cycleLength") ? " con-cycleLength-error" : ""
                  }`}
                  onChange={(e) => updateField("cycleLength", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  days
                </span>
              </div>
              {fieldError("cycleLength") && (
                <p className="field__error" id="con-cycleLength-error" role="alert">
                  {fieldError("cycleLength")}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${firstCycle ? " answer-panel--success" : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {res && firstCycle ? (
              <>
                <p className="answer-panel__eyebrow">MOST LIKELY CONCEPTION DAY</p>
                <div className="answer-panel__value">{firstCycle.formattedMostLikelyConception}</div>
                <p className="answer-panel__sub">
                  6-day fertile window: <strong>{firstCycle.formattedFertileWindow}</strong>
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

          {res && firstCycle && (
            <>
              <p className="formula-caption">{res.formulaSummary}</p>
              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Peak 3-Day Window</span>
                  <strong>{firstCycle.formattedPeakWindow}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Cycle Ovulation Day</span>
                  <strong>Day {res.ovulationDayInCycle}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Est. Due Date (Cycle 1)</span>
                  <strong>{firstCycle.formattedEstimatedDueDate}</strong>
                </div>
              </div>
            </>
          )}

          <p className="mortgage-disclosure">
            <strong>Clinical note:</strong> Calendar estimates assume regular cycles and a 14-day
            luteal phase. They are not intended as contraception or medical advice.
          </p>
        </div>
      </div>

      {res && (
        <div className="table-scroll" aria-label="6-cycle conception projections">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Cycle</th>
                <th>Cycle Start</th>
                <th>6-Day Fertile Window</th>
                <th>Most Likely Conception</th>
                <th>Estimated Due Date</th>
              </tr>
            </thead>
            <tbody>
              {res.cycles.map((row) => (
                <tr key={row.cycleNumber}>
                  <td>{row.label}</td>
                  <td>{row.formattedCycleStart}</td>
                  <td>{row.formattedFertileWindow}</td>
                  <td>
                    <strong>{row.formattedMostLikelyConception}</strong>
                  </td>
                  <td>{row.formattedEstimatedDueDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
