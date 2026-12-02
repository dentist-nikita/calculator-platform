"use client";

import { useMemo, useState } from "react";
import {
  calculateTimeDuration,
  type DurationClockPeriod,
  type TimeDurationField,
  type TimeDurationInput,
  type TimeDurationMode,
} from "@/lib/calculators/time-duration-calculator";

const INITIAL_INPUT: TimeDurationInput = {
  mode: "time",
  startDate: "2026-12-01",
  startHour: "8",
  startMinute: "30",
  startSecond: "0",
  startPeriod: "AM",
  endDate: "2026-12-01",
  endHour: "5",
  endMinute: "45",
  endSecond: "30",
  endPeriod: "PM",
};

export function TimeDurationCalculator() {
  const [form, setForm] = useState<TimeDurationInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateTimeDuration(form), [form]);

  function updateField<K extends keyof TimeDurationInput>(
    key: K,
    value: TimeDurationInput[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: TimeDurationField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;
  const nf = new Intl.NumberFormat("en-US");
  const decNf = new Intl.NumberFormat("en-US", { maximumFractionDigits: 4 });

  function renderIntField(id: TimeDurationField, label: string, hint: string, value: string) {
    const err = fieldError(id);
    return (
      <div className="field" key={id}>
        <label title={hint} htmlFor={`tdc-${id}`}>
          {label}
        </label>
        <span className="sr-only" id={`tdc-${id}-hint`}>
          {hint}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={`tdc-${id}`}
            type="text"
            inputMode="numeric"
            maxLength={32}
            value={value}
            aria-describedby={`tdc-${id}-hint${err ? ` tdc-${id}-error` : ""}`}
            aria-invalid={err ? true : undefined}
            onChange={(e) => updateField(id, e.target.value)}
          />
        </div>
        {err && (
          <p className="field__error" id={`tdc-${id}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="time-duration-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DATE &amp; TIME · EXACT ELAPSED DURATION</p>
          <h2 id="time-duration-heading">Calculate exact duration</h2>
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

      <div className="mode-picker" role="group" aria-label="Duration mode">
        {(
          [
            ["time", "Between Two Times"],
            ["datetime", "Between Two Dates & Times"],
          ] as [TimeDurationMode, string][]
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
          {form.mode === "datetime" && (
            <div className="input-grid" style={{ marginBottom: "16px" }}>
              <div className="field">
                <label title="Start date (YYYY-MM-DD)." htmlFor="tdc-startDate">
                  Start Date
                </label>
                <span className="sr-only" id="tdc-startDate-hint">
                  Start date in YYYY-MM-DD format.
                </span>
                <div className={`number-input${fieldError("startDate") ? " has-error" : ""}`}>
                  <input
                    id="tdc-startDate"
                    type="date"
                    maxLength={32}
                    value={form.startDate}
                    aria-describedby={`tdc-startDate-hint${fieldError("startDate") ? " tdc-startDate-error" : ""}`}
                    aria-invalid={fieldError("startDate") ? true : undefined}
                    onChange={(e) => updateField("startDate", e.target.value)}
                  />
                </div>
                {fieldError("startDate") && (
                  <p className="field__error" id="tdc-startDate-error" role="alert">
                    {fieldError("startDate")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="End date (YYYY-MM-DD)." htmlFor="tdc-endDate">
                  End Date
                </label>
                <span className="sr-only" id="tdc-endDate-hint">
                  End date in YYYY-MM-DD format.
                </span>
                <div className={`number-input${fieldError("endDate") ? " has-error" : ""}`}>
                  <input
                    id="tdc-endDate"
                    type="date"
                    maxLength={32}
                    value={form.endDate}
                    aria-describedby={`tdc-endDate-hint${fieldError("endDate") ? " tdc-endDate-error" : ""}`}
                    aria-invalid={fieldError("endDate") ? true : undefined}
                    onChange={(e) => updateField("endDate", e.target.value)}
                  />
                </div>
                {fieldError("endDate") && (
                  <p className="field__error" id="tdc-endDate-error" role="alert">
                    {fieldError("endDate")}
                  </p>
                )}
              </div>
            </div>
          )}

          <div className="input-grid">
            {renderIntField(
              "startHour",
              "Start Hour",
              form.startPeriod === "24h" ? "Hour 0–23." : "Hour 1–12.",
              form.startHour,
            )}
            {renderIntField("startMinute", "Start Minute", "Minute 0–59.", form.startMinute)}
            {renderIntField("startSecond", "Start Second", "Second 0–59.", form.startSecond)}
            <div className="field">
              <label title="AM, PM, or 24-hour clock." htmlFor="tdc-startPeriod">
                Start Format
              </label>
              <span className="sr-only" id="tdc-startPeriod-hint">
                Select AM, PM, or 24-hour format for start time.
              </span>
              <div className="number-input">
                <select
                  id="tdc-startPeriod"
                  value={form.startPeriod}
                  aria-describedby="tdc-startPeriod-hint"
                  onChange={(e) => updateField("startPeriod", e.target.value as DurationClockPeriod)}
                >
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                  <option value="24h">24-hour</option>
                </select>
              </div>
            </div>
          </div>

          <div className="input-grid" style={{ marginTop: "16px" }}>
            {renderIntField(
              "endHour",
              "End Hour",
              form.endPeriod === "24h" ? "Hour 0–23." : "Hour 1–12.",
              form.endHour,
            )}
            {renderIntField("endMinute", "End Minute", "Minute 0–59.", form.endMinute)}
            {renderIntField("endSecond", "End Second", "Second 0–59.", form.endSecond)}
            <div className="field">
              <label title="AM, PM, or 24-hour clock." htmlFor="tdc-endPeriod">
                End Format
              </label>
              <span className="sr-only" id="tdc-endPeriod-hint">
                Select AM, PM, or 24-hour format for end time.
              </span>
              <div className="number-input">
                <select
                  id="tdc-endPeriod"
                  value={form.endPeriod}
                  aria-describedby="tdc-endPeriod-hint"
                  onChange={(e) => updateField("endPeriod", e.target.value as DurationClockPeriod)}
                >
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                  <option value="24h">24-hour</option>
                </select>
              </div>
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
                <p className="answer-panel__label">EXACT DURATION</p>
                <p className="answer-panel__value">
                  {res.days > 0 ? (
                    <>
                      {nf.format(res.days)}
                      <span>d</span>{" "}
                    </>
                  ) : null}
                  {res.hours}
                  <span>h</span> {res.minutes}
                  <span>m</span> {res.seconds}
                  <span>s</span>
                </p>
                <p className="answer-panel__explanation">
                  {nf.format(res.totalSeconds)} total seconds
                  {res.crossedMidnight ? " · Wrapped overnight (+24h)." : "."}
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula</span> UTC timestamp difference in seconds, decomposed into d/h/m/s.
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Hours</span>
                  <strong className="mortgage-stat__value">{decNf.format(res.totalHours)}</strong>
                  <span className="mortgage-stat__sub">Decimal hours</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Minutes</span>
                  <strong className="mortgage-stat__value">{decNf.format(res.totalMinutes)}</strong>
                  <span className="mortgage-stat__sub">Decimal minutes</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Seconds</span>
                  <strong className="mortgage-stat__value">{nf.format(res.totalSeconds)}</strong>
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
