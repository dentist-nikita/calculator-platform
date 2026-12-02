"use client";

import { useMemo, useState } from "react";
import {
  calculateOneRepMax,
  type OneRepMaxField,
  type OneRepMaxFormulaId,
  type OneRepMaxInput,
  type WeightUnit,
} from "@/lib/calculators/one-rep-max-calculator";

const INITIAL_INPUT: OneRepMaxInput = {
  unit: "lbs",
  formula: "epley",
  weight: "225",
  reps: "5",
};

export function OneRepMaxCalculator() {
  const [form, setForm] = useState<OneRepMaxInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateOneRepMax(form), [form]);

  function updateField<K extends keyof OneRepMaxInput>(key: K, value: OneRepMaxInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: OneRepMaxField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="orm-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · ONE-REP MAX (1RM)</p>
          <h2 id="orm-calculator-heading">Enter weight lifted and repetitions</h2>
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

      <div className="mode-picker" role="group" aria-label="Weight unit">
        {(
          [
            { id: "lbs", label: "Pounds (lbs)" },
            { id: "kg", label: "Kilograms (kg)" },
          ] as Array<{ id: WeightUnit; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.unit === item.id ? " is-active" : ""}`}
            aria-pressed={form.unit === item.id}
            onClick={() => updateField("unit", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mode-picker" role="group" aria-label="Primary 1RM formula">
        {(
          [
            { id: "epley", label: "Epley (1985)" },
            { id: "brzycki", label: "Brzycki (1993)" },
            { id: "lombardi", label: "Lombardi (1989)" },
          ] as Array<{ id: OneRepMaxFormulaId; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.formula === item.id ? " is-active" : ""}`}
            aria-pressed={form.formula === item.id}
            onClick={() => updateField("formula", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                title={`Weight lifted in ${form.unit} (1–${form.unit === "lbs" ? "2,000" : "1,000"} ${form.unit}).`}
                htmlFor="orm-weight"
              >
                Weight lifted ({form.unit})
              </label>
              <span className="sr-only" id="orm-weight-hint">
                Weight lifted in {form.unit}.
              </span>
              <div className={`number-input${fieldError("weight") ? " has-error" : ""}`}>
                <input
                  id="orm-weight"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.weight}
                  aria-invalid={fieldError("weight") ? true : undefined}
                  aria-describedby={`orm-weight-hint${
                    fieldError("weight") ? " orm-weight-error" : ""
                  }`}
                  onChange={(e) => updateField("weight", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {form.unit}
                </span>
              </div>
              {fieldError("weight") && (
                <p className="field__error" id="orm-weight-error" role="alert">
                  {fieldError("weight")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                title="Whole repetitions completed (1–30 reps; best accuracy at 1–10 reps)."
                htmlFor="orm-reps"
              >
                Repetitions (1–30)
              </label>
              <span className="sr-only" id="orm-reps-hint">
                Whole repetitions completed (1–30 reps).
              </span>
              <div className={`number-input${fieldError("reps") ? " has-error" : ""}`}>
                <input
                  id="orm-reps"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.reps}
                  aria-invalid={fieldError("reps") ? true : undefined}
                  aria-describedby={`orm-reps-hint${
                    fieldError("reps") ? " orm-reps-error" : ""
                  }`}
                  onChange={(e) => updateField("reps", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  reps
                </span>
              </div>
              {fieldError("reps") && (
                <p className="field__error" id="orm-reps-error" role="alert">
                  {fieldError("reps")}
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
                <p className="answer-panel__label">
                  ESTIMATED ONE-REP MAX ({res.selectedFormula.toUpperCase()})
                </p>
                <p className="answer-panel__value">
                  {res.primaryOneRepMax.toFixed(1)} <span>{res.unit}</span>
                </p>
                <p className="answer-panel__explanation">
                  Estimated from {res.weight} {res.unit} × {res.reps}{" "}
                  {res.reps === 1 ? "rep" : "reps"}. Submaximal 1RM estimate for training load
                  planning—warm up thoroughly and use spotters when lifting heavy.
                  {res.highRepWarning &&
                    " Note: Prediction accuracy decreases above 10 repetitions."}
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula comparison:</span>
                Epley {res.formulas[0].oneRepMax.toFixed(1)} · Brzycki{" "}
                {res.formulas[1].oneRepMax.toFixed(1)} · Lombardi{" "}
                {res.formulas[2].oneRepMax.toFixed(1)} {res.unit}
              </p>

              <div className="calculator-workbench__stats">
                {res.formulas.map((f) => (
                  <div className="mortgage-stat" key={f.id}>
                    <span className="mortgage-stat__label">
                      {f.name} ({f.year})
                    </span>
                    <strong className="mortgage-stat__value">
                      {f.oneRepMax.toFixed(1)} {res.unit}
                    </strong>
                    <span className="mortgage-stat__sub">
                      {f.id === res.selectedFormula ? "Selected" : "Comparison"}
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid weight and repetition counts."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Training load percentages (% of 1RM)</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">% of 1RM</th>
                    <th scope="col">Load ({res.unit})</th>
                    <th scope="col">Typical rep range</th>
                  </tr>
                </thead>
                <tbody>
                  {res.percentages.map((row) => (
                    <tr
                      key={row.percentage}
                      style={
                        row.percentage === 100
                          ? { backgroundColor: "#edf7f1", fontWeight: 700 }
                          : undefined
                      }
                    >
                      <td>{row.percentage}%</td>
                      <td>
                        {row.weight.toFixed(1)} {res.unit}
                      </td>
                      <td>{row.estimatedReps}</td>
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
