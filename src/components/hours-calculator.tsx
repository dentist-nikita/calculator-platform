"use client";

import { useMemo, useState } from "react";
import {
  calculateHours,
  type HoursCalculatorField,
  type HoursCalculatorInput,
  type HoursCalculatorMode,
  type HoursClockPeriod,
} from "@/lib/calculators/hours-calculator";

const INITIAL_INPUT: HoursCalculatorInput = {
  mode: "time",
  startDate: "2026-12-01",
  startTime: "8:30",
  startPeriod: "AM",
  endDate: "2026-12-01",
  endTime: "5:30",
  endPeriod: "PM",
  breakMinutes: "30",
};

export function HoursCalculator() {
  const [form, setForm] = useState<HoursCalculatorInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateHours(form), [form]);

  function updateField<K extends keyof HoursCalculatorInput>(
    key: K,
    value: HoursCalculatorInput[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: HoursCalculatorField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;
  const nf = new Intl.NumberFormat("en-US");
  const decNf = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="hours-calc-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DATE &amp; TIME · ELAPSED WORK &amp; SHIFT HOURS</p>
          <h2 id="hours-calc-heading">Calculate hours between times</h2>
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

      <div className="mode-picker" role="group" aria-label="Hours calculation mode">
        {(
          [
            ["time", "Between Two Times"],
            ["datetime", "Between Two Dates & Times"],
          ] as [HoursCalculatorMode, string][]
        ).map(([modeKey, label]) => (
          <button
            key={modeKey}
            type="button"
            className={`mode-picker__button${form.mode === modeKey ? " is-active" : ""}`}
            aria-pressed={form.mode === modeKey}
            onClick={() => updateField("mode", modeKey)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.mode === "datetime" && (
              <div className="field">
                <label title="Start calendar date (YYYY-MM-DD)." htmlFor="hc-startDate">
                  Start Date
                </label>
                <span className="sr-only" id="hc-startDate-hint">
                  Start calendar date in YYYY-MM-DD format.
                </span>
                <div className={`number-input${fieldError("startDate") ? " has-error" : ""}`}>
                  <input
                    id="hc-startDate"
                    type="date"
                    maxLength={32}
                    value={form.startDate}
                    aria-describedby={`hc-startDate-hint${fieldError("startDate") ? " hc-startDate-error" : ""}`}
                    aria-invalid={fieldError("startDate") ? true : undefined}
                    onChange={(e) => updateField("startDate", e.target.value)}
                  />
                </div>
                {fieldError("startDate") && (
                  <p className="field__error" id="hc-startDate-error" role="alert">
                    {fieldError("startDate")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Enter time as H:MM (e.g. 8:30)." htmlFor="hc-startTime">
                Start Time
              </label>
              <span className="sr-only" id="hc-startTime-hint">
                Start time in H:MM format, such as 8:30.
              </span>
              <div className={`number-input${fieldError("startTime") ? " has-error" : ""}`}>
                <input
                  id="hc-startTime"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.startTime}
                  aria-describedby={`hc-startTime-hint${fieldError("startTime") ? " hc-startTime-error" : ""}`}
                  aria-invalid={fieldError("startTime") ? true : undefined}
                  onChange={(e) => updateField("startTime", e.target.value)}
                />
              </div>
              {fieldError("startTime") && (
                <p className="field__error" id="hc-startTime-error" role="alert">
                  {fieldError("startTime")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="AM, PM, or 24-hour clock." htmlFor="hc-startPeriod">
                Start AM / PM
              </label>
              <span className="sr-only" id="hc-startPeriod-hint">
                Select AM, PM, or 24-hour format for start time.
              </span>
              <div className="number-input">
                <select
                  id="hc-startPeriod"
                  value={form.startPeriod}
                  aria-describedby="hc-startPeriod-hint"
                  onChange={(e) => updateField("startPeriod", e.target.value as HoursClockPeriod)}
                >
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                  <option value="24h">24-hour</option>
                </select>
              </div>
            </div>

            {form.mode === "datetime" && (
              <div className="field">
                <label title="End calendar date (YYYY-MM-DD)." htmlFor="hc-endDate">
                  End Date
                </label>
                <span className="sr-only" id="hc-endDate-hint">
                  End calendar date in YYYY-MM-DD format.
                </span>
                <div className={`number-input${fieldError("endDate") ? " has-error" : ""}`}>
                  <input
                    id="hc-endDate"
                    type="date"
                    maxLength={32}
                    value={form.endDate}
                    aria-describedby={`hc-endDate-hint${fieldError("endDate") ? " hc-endDate-error" : ""}`}
                    aria-invalid={fieldError("endDate") ? true : undefined}
                    onChange={(e) => updateField("endDate", e.target.value)}
                  />
                </div>
                {fieldError("endDate") && (
                  <p className="field__error" id="hc-endDate-error" role="alert">
                    {fieldError("endDate")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Enter time as H:MM (e.g. 5:30)." htmlFor="hc-endTime">
                End Time
              </label>
              <span className="sr-only" id="hc-endTime-hint">
                End time in H:MM format, such as 5:30.
              </span>
              <div className={`number-input${fieldError("endTime") ? " has-error" : ""}`}>
                <input
                  id="hc-endTime"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.endTime}
                  aria-describedby={`hc-endTime-hint${fieldError("endTime") ? " hc-endTime-error" : ""}`}
                  aria-invalid={fieldError("endTime") ? true : undefined}
                  onChange={(e) => updateField("endTime", e.target.value)}
                />
              </div>
              {fieldError("endTime") && (
                <p className="field__error" id="hc-endTime-error" role="alert">
                  {fieldError("endTime")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="AM, PM, or 24-hour clock." htmlFor="hc-endPeriod">
                End AM / PM
              </label>
              <span className="sr-only" id="hc-endPeriod-hint">
                Select AM, PM, or 24-hour format for end time.
              </span>
              <div className="number-input">
                <select
                  id="hc-endPeriod"
                  value={form.endPeriod}
                  aria-describedby="hc-endPeriod-hint"
                  onChange={(e) => updateField("endPeriod", e.target.value as HoursClockPeriod)}
                >
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                  <option value="24h">24-hour</option>
                </select>
              </div>
            </div>
          </div>

          <details className="mortgage-disclosure">
            <summary>Optional break deduction</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label title="Unpaid break minutes to subtract from total." htmlFor="hc-breakMinutes">
                    Break Deduction (minutes)
                  </label>
                  <span className="sr-only" id="hc-breakMinutes-hint">
                    Whole minutes to subtract for lunch or unpaid breaks.
                  </span>
                  <div className={`number-input${fieldError("breakMinutes") ? " has-error" : ""}`}>
                    <input
                      id="hc-breakMinutes"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.breakMinutes}
                      aria-describedby={`hc-breakMinutes-hint${fieldError("breakMinutes") ? " hc-breakMinutes-error" : ""}`}
                      aria-invalid={fieldError("breakMinutes") ? true : undefined}
                      onChange={(e) => updateField("breakMinutes", e.target.value)}
                    />
                    <span className="number-input__suffix">min</span>
                  </div>
                  {fieldError("breakMinutes") && (
                    <p className="field__error" id="hc-breakMinutes-error" role="alert">
                      {fieldError("breakMinutes")}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </details>
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">ELAPSED HOURS</p>
                <p className="answer-panel__value">
                  {res.days > 0 ? (
                    <>
                      {nf.format(res.days)}
                      <span>d</span>{" "}
                    </>
                  ) : null}
                  {res.hours}
                  <span>hr</span> {res.minutes}
                  <span>min</span>
                </p>
                <p className="answer-panel__explanation">
                  Equals <strong>{decNf.format(res.decimalHours)} decimal hours</strong> (
                  {nf.format(res.totalMinutes)} total minutes)
                  {res.crossedMidnight ? " · Overnight shift (+24h)." : "."}
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula</span> Net Hours = (End − Start − Break) ÷ 60
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Decimal Hours</span>
                  <strong className="mortgage-stat__value">
                    {decNf.format(res.decimalHours)}
                  </strong>
                  <span className="mortgage-stat__sub">Payroll-ready hours</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Minutes</span>
                  <strong className="mortgage-stat__value">
                    {nf.format(res.totalMinutes)}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.breakMinutesDeducted > 0
                      ? `After ${res.breakMinutesDeducted} min break`
                      : "No break deducted"}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : ""}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
