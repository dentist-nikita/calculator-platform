"use client";

import { useMemo, useState } from "react";
import {
  calculateOvulation,
  type OvulationField,
  type OvulationInput,
} from "@/lib/calculators/ovulation-calculator";

const INITIAL_INPUT: OvulationInput = {
  lmpDate: "2026-03-01",
  cycleLength: "28",
};

export function OvulationCalculator() {
  const [form, setForm] = useState<OvulationInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateOvulation(form), [form]);

  function updateField<K extends keyof OvulationInput>(key: K, value: OvulationInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: OvulationField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="ovulation-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · FERTILE WINDOW</p>
          <h2 id="ovulation-calculator-heading">Enter last period and cycle length</h2>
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
                htmlFor="ovu-lmpDate"
              >
                First day of last period (LMP)
              </label>
              <span className="sr-only" id="ovu-lmpDate-hint">
                First day of your most recent menstrual period in YYYY-MM-DD format.
              </span>
              <div className={`number-input${fieldError("lmpDate") ? " has-error" : ""}`}>
                <input
                  id="ovu-lmpDate"
                  type="date"
                  maxLength={32}
                  value={form.lmpDate}
                  aria-invalid={fieldError("lmpDate") ? true : undefined}
                  aria-describedby={`ovu-lmpDate-hint${
                    fieldError("lmpDate") ? " ovu-lmpDate-error" : ""
                  }`}
                  onChange={(e) => updateField("lmpDate", e.target.value)}
                />
              </div>
              {fieldError("lmpDate") && (
                <p className="field__error" id="ovu-lmpDate-error" role="alert">
                  {fieldError("lmpDate")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Average menstrual cycle length between 21 and 35 days."
                htmlFor="ovu-cycleLength"
              >
                Average cycle length (21–35 days)
              </label>
              <span className="sr-only" id="ovu-cycleLength-hint">
                Average menstrual cycle length in days from 21 to 35.
              </span>
              <div className={`number-input${fieldError("cycleLength") ? " has-error" : ""}`}>
                <input
                  id="ovu-cycleLength"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.cycleLength}
                  aria-invalid={fieldError("cycleLength") ? true : undefined}
                  aria-describedby={`ovu-cycleLength-hint${
                    fieldError("cycleLength") ? " ovu-cycleLength-error" : ""
                  }`}
                  onChange={(e) => updateField("cycleLength", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  days
                </span>
              </div>
              {fieldError("cycleLength") && (
                <p className="field__error" id="ovu-cycleLength-error" role="alert">
                  {fieldError("cycleLength")}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">ESTIMATED OVULATION &amp; FERTILE WINDOW</p>
                <p className="answer-panel__value">
                  {res.currentCycle.formattedOvulationDate}{" "}
                  <span>· Day {res.ovulationDayInCycle}</span>
                </p>
                <p className="answer-panel__explanation">
                  6-day fertile window:{" "}
                  <strong>{res.currentCycle.formattedFertileWindow}</strong>.{" "}
                  <strong>Clinical disclaimer:</strong> Calendar estimates assume regular cycles
                  and a 14-day luteal phase; not for contraception or medical diagnosis.
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula:</span>
                {res.formulaSummary}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">6-day fertile window</span>
                  <strong className="mortgage-stat__value">
                    {res.currentCycle.formattedFertileWindow}
                  </strong>
                  <span className="mortgage-stat__sub">5 days prior + ovulation</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Next expected period</span>
                  <strong className="mortgage-stat__value">
                    {res.currentCycle.formattedNextPeriod}
                  </strong>
                  <span className="mortgage-stat__sub">{res.cycleLengthDays}-day cycle</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Est. due date if conceived</span>
                  <strong className="mortgage-stat__value">
                    {res.currentCycle.formattedEstimatedDueDate}
                  </strong>
                  <span className="mortgage-stat__sub">Ovulation + 266 days</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter your last period date and cycle length to estimate ovulation."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Current &amp; next 3 cycle projections</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Cycle</th>
                    <th scope="col">Period start</th>
                    <th scope="col">6-day fertile window</th>
                    <th scope="col">Est. ovulation</th>
                    <th scope="col">Est. due date</th>
                  </tr>
                </thead>
                <tbody>
                  {[res.currentCycle, ...res.nextThreeCycles].map((row) => (
                    <tr key={row.cycleNumber}>
                      <td>{row.label}</td>
                      <td>{row.formattedCycleStart}</td>
                      <td>{row.formattedFertileWindow}</td>
                      <td>{row.formattedOvulationDate}</td>
                      <td>{row.formattedEstimatedDueDate}</td>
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
