"use client";

import { useMemo, useState } from "react";
import {
  calculateSleepCycles,
  type Meridiem,
  type SleepField,
  type SleepInput,
  type SleepMode,
} from "@/lib/calculators/sleep-calculator";

const INITIAL_INPUT: SleepInput = {
  mode: "wake-at",
  hour: "6",
  minute: "30",
  meridiem: "AM",
  latencyMinutes: "15",
};

export function SleepCalculator() {
  const [form, setForm] = useState<SleepInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateSleepCycles(form), [form]);

  function updateField<K extends keyof SleepInput>(key: K, value: SleepInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: SleepField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="sleep-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">EVERYDAY UTILITY · 90-MINUTE SLEEP CYCLES</p>
          <h2 id="sleep-calculator-heading">
            Estimate ideal bedtimes or wake-up times aligned with 90-minute cycles
          </h2>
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

      <div className="mode-picker" role="group" aria-label="Sleep calculation mode">
        {(
          [
            { id: "wake-at", label: "I want to wake up at…" },
            { id: "sleep-at", label: "I plan to go to bed at…" },
          ] as Array<{ id: SleepMode; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.mode === item.id ? " is-active" : ""}`}
            aria-pressed={form.mode === item.id}
            onClick={() => updateField("mode", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Clock hour (1–12)." htmlFor="sleep-hour">
                {form.mode === "wake-at" ? "Wake-up hour" : "Bedtime hour"}
              </label>
              <span className="sr-only" id="sleep-hour-hint">
                Enter clock hour from 1 to 12.
              </span>
              <div className={`number-input${fieldError("hour") ? " has-error" : ""}`}>
                <input
                  id="sleep-hour"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.hour}
                  aria-invalid={fieldError("hour") ? true : undefined}
                  aria-describedby={`sleep-hour-hint${
                    fieldError("hour") ? " sleep-hour-error" : ""
                  }`}
                  onChange={(e) => updateField("hour", e.target.value)}
                />
              </div>
              {fieldError("hour") && (
                <p className="field__error" id="sleep-hour-error" role="alert">
                  {fieldError("hour")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Clock minute (0–59)." htmlFor="sleep-minute">
                Minute
              </label>
              <span className="sr-only" id="sleep-minute-hint">
                Enter clock minute from 0 to 59.
              </span>
              <div className={`number-input${fieldError("minute") ? " has-error" : ""}`}>
                <input
                  id="sleep-minute"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.minute}
                  aria-invalid={fieldError("minute") ? true : undefined}
                  aria-describedby={`sleep-minute-hint${
                    fieldError("minute") ? " sleep-minute-error" : ""
                  }`}
                  onChange={(e) => updateField("minute", e.target.value)}
                />
              </div>
              {fieldError("minute") && (
                <p className="field__error" id="sleep-minute-error" role="alert">
                  {fieldError("minute")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Select AM or PM." htmlFor="sleep-meridiem">
                AM / PM
              </label>
              <span className="sr-only" id="sleep-meridiem-hint">
                Select AM or PM.
              </span>
              <select
                id="sleep-meridiem"
                value={form.meridiem}
                aria-describedby="sleep-meridiem-hint"
                onChange={(e) => updateField("meridiem", e.target.value as Meridiem)}
              >
                <option value="AM">AM</option>
                <option value="PM">PM</option>
              </select>
            </div>

            <div className="field">
              <label
                title="Average minutes it takes you to fall asleep (default 15 minutes)."
                htmlFor="sleep-latency"
              >
                Fall-asleep time
              </label>
              <span className="sr-only" id="sleep-latency-hint">
                Enter minutes to fall asleep from 0 to 60.
              </span>
              <div className={`number-input${fieldError("latencyMinutes") ? " has-error" : ""}`}>
                <input
                  id="sleep-latency"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.latencyMinutes}
                  aria-invalid={fieldError("latencyMinutes") ? true : undefined}
                  aria-describedby={`sleep-latency-hint${
                    fieldError("latencyMinutes") ? " sleep-latency-error" : ""
                  }`}
                  onChange={(e) => updateField("latencyMinutes", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  min
                </span>
              </div>
              {fieldError("latencyMinutes") && (
                <p className="field__error" id="sleep-latency-error" role="alert">
                  {fieldError("latencyMinutes")}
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
                  {form.mode === "wake-at"
                    ? `RECOMMENDED BEDTIME (5 CYCLES · 7.5 HRS)`
                    : `RECOMMENDED WAKE-UP (5 CYCLES · 7.5 HRS)`}
                </p>
                <p className="answer-panel__value">
                  {res.primaryOption.timeFormatted}{" "}
                  <span>
                    · for {res.targetTimeFormatted} {form.mode === "wake-at" ? "wake" : "bedtime"}
                  </span>
                </p>
                <p className="answer-panel__explanation">
                  Includes {res.latencyMinutes} minutes to fall asleep. Adults typically need{" "}
                  <strong>5–6 complete 90-minute cycles</strong> (7.5–9 hours) per night.
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula:</span>
                {res.formulaSummary}
              </p>

              <div className="calculator-workbench__stats">
                {res.options.map((opt) => (
                  <div className="mortgage-stat" key={opt.cycles}>
                    <span className="mortgage-stat__label">
                      {opt.cycles} cycles ({opt.sleepHours}h)
                    </span>
                    <strong className="mortgage-stat__value">{opt.timeFormatted}</strong>
                    <span className="mortgage-stat__sub">
                      {opt.recommended ? "Recommended" : "Shorter rest"}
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
                  : "Enter a valid clock time and fall-asleep latency."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
