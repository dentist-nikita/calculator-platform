"use client";

import { useMemo, useState } from "react";
import {
  calculateTime,
  type ClockPeriod,
  type TimeCalculatorField,
  type TimeCalculatorInput,
  type TimeCalculatorMode,
  type TimeOperation,
} from "@/lib/calculators/time-calculator";

const INITIAL_INPUT: TimeCalculatorInput = {
  mode: "arithmetic",
  operation: "add",
  days1: "1",
  hours1: "14",
  minutes1: "45",
  seconds1: "30",
  days2: "0",
  hours2: "11",
  minutes2: "30",
  seconds2: "45",
  startHour: "8",
  startMinute: "30",
  startSecond: "0",
  startPeriod: "AM",
  deltaDays: "0",
  deltaHours: "5",
  deltaMinutes: "45",
  deltaSeconds: "0",
};

export function TimeCalculator() {
  const [form, setForm] = useState<TimeCalculatorInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateTime(form), [form]);

  function updateField<K extends keyof TimeCalculatorInput>(
    key: K,
    value: TimeCalculatorInput[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: TimeCalculatorField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;
  const nf = new Intl.NumberFormat("en-US");
  const decNf = new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 });

  function renderNumberField(
    id: TimeCalculatorField,
    label: string,
    hint: string,
    value: string,
  ) {
    const err = fieldError(id);
    return (
      <div className="field" key={id}>
        <label title={hint} htmlFor={`tc-${id}`}>
          {label}
        </label>
        <span className="sr-only" id={`tc-${id}-hint`}>
          {hint}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={`tc-${id}`}
            type="text"
            inputMode="numeric"
            maxLength={32}
            value={value}
            aria-describedby={`tc-${id}-hint${err ? ` tc-${id}-error` : ""}`}
            aria-invalid={err ? true : undefined}
            onChange={(e) => updateField(id, e.target.value)}
          />
        </div>
        {err && (
          <p className="field__error" id={`tc-${id}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="time-calc-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DATE &amp; TIME · DURATION &amp; CLOCK ARITHMETIC</p>
          <h2 id="time-calc-heading">Add or subtract time</h2>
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

      <div className="mode-picker" role="group" aria-label="Time calculation mode">
        {(
          [
            ["arithmetic", "Add / Subtract Durations"],
            ["fromTime", "Add / Subtract from Clock Time"],
          ] as [TimeCalculatorMode, string][]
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
          <div className="mode-picker" role="group" aria-label="Operation">
            {(
              [
                ["add", "Add (+)"],
                ["subtract", "Subtract (−)"],
              ] as [TimeOperation, string][]
            ).map(([opKey, label]) => (
              <button
                key={opKey}
                type="button"
                className={`mode-picker__button${form.operation === opKey ? " is-active" : ""}`}
                aria-pressed={form.operation === opKey}
                onClick={() => updateField("operation", opKey)}
              >
                {label}
              </button>
            ))}
          </div>

          {form.mode === "arithmetic" ? (
            <>
              <div className="input-grid">
                {renderNumberField("days1", "First Days", "Non-negative whole days.", form.days1)}
                {renderNumberField("hours1", "First Hours", "Non-negative whole hours.", form.hours1)}
                {renderNumberField("minutes1", "First Minutes", "Non-negative whole minutes.", form.minutes1)}
                {renderNumberField("seconds1", "First Seconds", "Non-negative whole seconds.", form.seconds1)}
              </div>
              <div className="input-grid" style={{ marginTop: "16px" }}>
                {renderNumberField("days2", "Second Days", "Non-negative whole days.", form.days2)}
                {renderNumberField("hours2", "Second Hours", "Non-negative whole hours.", form.hours2)}
                {renderNumberField("minutes2", "Second Minutes", "Non-negative whole minutes.", form.minutes2)}
                {renderNumberField("seconds2", "Second Seconds", "Non-negative whole seconds.", form.seconds2)}
              </div>
            </>
          ) : (
            <>
              <div className="input-grid">
                {renderNumberField(
                  "startHour",
                  "Start Hour",
                  form.startPeriod === "24h" ? "Hour 0 to 23." : "Hour 1 to 12.",
                  form.startHour,
                )}
                {renderNumberField("startMinute", "Start Minute", "Minute 0 to 59.", form.startMinute)}
                {renderNumberField("startSecond", "Start Second", "Second 0 to 59.", form.startSecond)}
                <div className="field">
                  <label title="12-hour AM/PM or 24-hour clock format." htmlFor="tc-startPeriod">
                    Clock Format
                  </label>
                  <span className="sr-only" id="tc-startPeriod-hint">
                    Choose AM, PM, or 24-hour format.
                  </span>
                  <div className="number-input">
                    <select
                      id="tc-startPeriod"
                      value={form.startPeriod}
                      aria-describedby="tc-startPeriod-hint"
                      onChange={(e) => updateField("startPeriod", e.target.value as ClockPeriod)}
                    >
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                      <option value="24h">24-hour</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="input-grid" style={{ marginTop: "16px" }}>
                {renderNumberField("deltaDays", "Days to Add/Subtract", "Whole days.", form.deltaDays)}
                {renderNumberField("deltaHours", "Hours to Add/Subtract", "Whole hours.", form.deltaHours)}
                {renderNumberField("deltaMinutes", "Minutes to Add/Subtract", "Whole minutes.", form.deltaMinutes)}
                {renderNumberField("deltaSeconds", "Seconds to Add/Subtract", "Whole seconds.", form.deltaSeconds)}
              </div>
            </>
          )}
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                {res.mode === "arithmetic" ? (
                  <>
                    <p className="answer-panel__label">
                      {res.operation === "add" ? "SUM OF DURATIONS" : "DIFFERENCE OF DURATIONS"}
                    </p>
                    <p className="answer-panel__value">
                      {res.breakdown.isNegative ? "−" : ""}
                      {nf.format(res.breakdown.days)}
                      <span>d</span> {res.breakdown.hours}
                      <span>h</span> {res.breakdown.minutes}
                      <span>m</span> {res.breakdown.seconds}
                      <span>s</span>
                    </p>
                    <p className="answer-panel__explanation">
                      Total equals {decNf.format(res.breakdown.totalHours)} hours (
                      {nf.format(res.breakdown.totalSeconds)} seconds).
                    </p>
                  </>
                ) : (
                  <>
                    <p className="answer-panel__label">RESULTING CLOCK TIME</p>
                    <p className="answer-panel__value">{res.clockResult?.time12h}</p>
                    <p className="answer-panel__explanation">
                      24-hour: <strong>{res.clockResult?.time24h}</strong> ·{" "}
                      {res.clockResult?.dayOffsetLabel}
                    </p>
                  </>
                )}
              </div>

              <p className="formula-caption">
                <span>Formula</span> Exact base-60 / base-24 modular arithmetic (1 day = 86,400 s).
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Days</span>
                  <strong className="mortgage-stat__value">
                    {decNf.format(res.breakdown.totalDays)}
                  </strong>
                  <span className="mortgage-stat__sub">Decimal days</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Hours</span>
                  <strong className="mortgage-stat__value">
                    {decNf.format(res.breakdown.totalHours)}
                  </strong>
                  <span className="mortgage-stat__sub">Decimal hours</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Minutes</span>
                  <strong className="mortgage-stat__value">
                    {decNf.format(res.breakdown.totalMinutes)}
                  </strong>
                  <span className="mortgage-stat__sub">Decimal minutes</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Seconds</span>
                  <strong className="mortgage-stat__value">
                    {nf.format(res.breakdown.totalSeconds)}
                  </strong>
                  <span className="mortgage-stat__sub">Exact seconds</span>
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
