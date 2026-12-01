"use client";

import { useMemo, useState } from "react";
import {
  calculateDate,
  type DateField,
  type DateMode,
  type DateOperation,
} from "@/lib/calculators/date";

const DEFAULT_BETWEEN = {
  startDate: "2026-01-01",
  endDate: "2026-12-31",
  includeEndDay: false,
};

const DEFAULT_OFFSET = {
  baseDate: "2026-01-01",
  operation: "add" as DateOperation,
  years: "0",
  months: "1",
  weeks: "0",
  days: "0",
};

export function DateCalculator() {
  const [mode, setMode] = useState<DateMode>("between");
  const [between, setBetween] = useState(DEFAULT_BETWEEN);
  const [offset, setOffset] = useState(DEFAULT_OFFSET);

  const calculation = useMemo(() => {
    if (mode === "between") {
      return calculateDate({ mode: "between", ...between });
    }
    return calculateDate({ mode: "add-subtract", ...offset });
  }, [mode, between, offset]);

  function fieldError(field: DateField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  function handleReset() {
    setBetween(DEFAULT_BETWEEN);
    setOffset(DEFAULT_OFFSET);
  }

  const nf = new Intl.NumberFormat("en-US");
  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="date-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DATE &amp; TIME · CALENDAR ARITHMETIC</p>
          <h2 id="date-calculator-heading">
            {mode === "between" ? "Days between two dates" : "Add or subtract from a date"}
          </h2>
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

      <div className="mode-picker" role="group" aria-label="Date calculation mode">
        <button
          type="button"
          className={`mode-picker__button${mode === "between" ? " is-active" : ""}`}
          aria-pressed={mode === "between"}
          onClick={() => setMode("between")}
        >
          Days between two dates
        </button>
        <button
          type="button"
          className={`mode-picker__button${mode === "add-subtract" ? " is-active" : ""}`}
          aria-pressed={mode === "add-subtract"}
          onClick={() => setMode("add-subtract")}
        >
          Add / subtract from a date
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          {mode === "between" ? (
        <>
          <div className="input-grid">
            <div className="field">
              <label title="First date in the range (YYYY-MM-DD)." htmlFor="date-startDate">Start Date</label>
              <span className="sr-only" id="date-startDate-hint">
                First date in the range (YYYY-MM-DD).
              </span>
              <div className={`number-input${fieldError("startDate") ? " has-error" : ""}`}>
                <input
                  id="date-startDate"
                  type="date"
                  maxLength={32}
                  value={between.startDate}
                  aria-describedby={`date-startDate-hint${fieldError("startDate") ? " date-startDate-error" : ""}`}
                  aria-invalid={fieldError("startDate") ? true : undefined}
                  onChange={(e) => setBetween((p) => ({ ...p, startDate: e.target.value }))}
                />
              </div>
              {fieldError("startDate") && (
                <p className="field__error" id="date-startDate-error" role="alert">
                  {fieldError("startDate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Second date in the range (YYYY-MM-DD)." htmlFor="date-endDate">End Date</label>
              <span className="sr-only" id="date-endDate-hint">
                Second date in the range (YYYY-MM-DD).
              </span>
              <div className={`number-input${fieldError("endDate") ? " has-error" : ""}`}>
                <input
                  id="date-endDate"
                  type="date"
                  maxLength={32}
                  value={between.endDate}
                  aria-describedby={`date-endDate-hint${fieldError("endDate") ? " date-endDate-error" : ""}`}
                  aria-invalid={fieldError("endDate") ? true : undefined}
                  onChange={(e) => setBetween((p) => ({ ...p, endDate: e.target.value }))}
                />
              </div>
              {fieldError("endDate") && (
                <p className="field__error" id="date-endDate-error" role="alert">
                  {fieldError("endDate")}
                </p>
              )}
            </div>
          </div>

          <label title="Base date to offset from (YYYY-MM-DD)." className="checkbox-row" style={{ marginTop: "16px", marginBottom: 0 }}>
            <input
              type="checkbox"
              checked={between.includeEndDay}
              onChange={(e) => setBetween((p) => ({ ...p, includeEndDay: e.target.checked }))}
            />
            <span>Include end day in calculation (adds 1 day)</span>
          </label>
        </>
      ) : (
        <div className="input-grid">
          <div className="field">
            <label htmlFor="date-baseDate">Start Date</label>
            <span className="sr-only" id="date-baseDate-hint">
              Base date to offset from (YYYY-MM-DD).
            </span>
            <div className={`number-input${fieldError("baseDate") ? " has-error" : ""}`}>
              <input
                id="date-baseDate"
                type="date"
                maxLength={32}
                value={offset.baseDate}
                aria-describedby={`date-baseDate-hint${fieldError("baseDate") ? " date-baseDate-error" : ""}`}
                aria-invalid={fieldError("baseDate") ? true : undefined}
                onChange={(e) => setOffset((p) => ({ ...p, baseDate: e.target.value }))}
              />
            </div>
            {fieldError("baseDate") && (
              <p className="field__error" id="date-baseDate-error" role="alert">
                {fieldError("baseDate")}
              </p>
            )}
          </div>

          <div className="field">
            <span className="sr-only" style={{ marginBottom: "4px", fontWeight: 700, color: "#23332d" }}>
              Operation
            </span>
            <span className="sr-only">Choose whether to move forward or backward.</span>
            <div className="unit-toggle" role="group" aria-label="Add or subtract">
              <button
                type="button"
                className={`unit-toggle__btn${offset.operation === "add" ? " is-active" : ""}`}
                aria-pressed={offset.operation === "add"}
                style={{ flex: 1, minHeight: "44px", fontSize: "13px" }}
                onClick={() => setOffset((p) => ({ ...p, operation: "add" }))}
              >
                + Add
              </button>
              <button
                type="button"
                className={`unit-toggle__btn${offset.operation === "subtract" ? " is-active" : ""}`}
                aria-pressed={offset.operation === "subtract"}
                style={{ flex: 1, minHeight: "44px", fontSize: "13px" }}
                onClick={() => setOffset((p) => ({ ...p, operation: "subtract" }))}
              >
                − Subtract
              </button>
            </div>
          </div>

          {(
            [
              { key: "years", label: "Years", hint: "Whole years (0–1,000).", suffix: "yr" },
              { key: "months", label: "Months", hint: "Whole months (0–12,000).", suffix: "mo" },
              { key: "weeks", label: "Weeks", hint: "Whole weeks (0–52,000).", suffix: "wk" },
              { key: "days", label: "Days", hint: "Whole days (0–365,000).", suffix: "d" },
            ] as const
          ).map(({ key, label, hint, suffix }) => {
            const err = fieldError(key);
            const id = `date-${key}`;
            return (
              <div className="field" key={key}>
                <label htmlFor={id}>{label}</label>
                <span className="sr-only" id={`${id}-hint`}>
                  {hint}
                </span>
                <div className={`number-input${err ? " has-error" : ""}`}>
                  <input
                    id={id}
                    type="text"
                    inputMode="numeric"
                    maxLength={32}
                    value={offset[key]}
                    aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
                    aria-invalid={err ? true : undefined}
                    onChange={(e) => setOffset((p) => ({ ...p, [key]: e.target.value }))}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    {suffix}
                  </span>
                </div>
                {err && (
                  <p className="field__error" id={`${id}-error`} role="alert">
                    {err}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
        </div>

        <div className="calculator-workbench__result">
          {res && res.mode === "between" ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">DURATION BETWEEN DATES</p>
                <p className="answer-panel__value">
                  {nf.format(res.totalDays)} <span>{res.totalDays === 1 ? "day" : "days"}</span>
                </p>
                <p className="answer-panel__explanation">
                  {nf.format(res.weeks)} {res.weeks === 1 ? "week" : "weeks"} and {res.remainingDays}{" "}
                  {res.remainingDays === 1 ? "day" : "days"}.
                  {res.includeEndDay ? " End day included." : " End day excluded."}
                  {res.isReversed ? " Note: End date is earlier than start date (showing absolute span)." : ""}
                </p>
              </div>
              <p className="formula-caption">
                <span>Method</span> UTC calendar arithmetic with O(1) weekday/weekend counting.
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Calendar Span</span>
                  <strong className="mortgage-stat__value">
                    {res.calendarYears}y {res.calendarMonths}m {res.calendarDays}d
                  </strong>
                  <span className="mortgage-stat__sub">Exact years, months, and days</span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Business Days (Mon–Fri)</span>
                  <strong className="mortgage-stat__value">{nf.format(res.businessDays)}</strong>
                  <span className="mortgage-stat__sub">Excludes Saturdays &amp; Sundays (excludes public holidays)</span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Weekend Days</span>
                  <strong className="mortgage-stat__value">{nf.format(res.weekendDays)}</strong>
                  <span className="mortgage-stat__sub">Saturdays and Sundays in span</span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Weeks + Days</span>
                  <strong className="mortgage-stat__value">
                    {nf.format(res.weeks)} wk, {res.remainingDays} d
                  </strong>
                  <span className="mortgage-stat__sub">Total {nf.format(res.totalDays)} calendar days</span>
                </div>
              </div>
            </>
          ) : res && res.mode === "add-subtract" ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">RESULTING DATE</p>
                <p className="answer-panel__value">
                  {res.formattedResultDate} <span>({res.dayOfWeek})</span>
                </p>
                <p className="answer-panel__explanation">
                  ISO date: {res.resultDate} ({res.totalDaysDelta >= 0 ? "+" : ""}
                  {nf.format(res.totalDaysDelta)} days from {res.baseDate}).
                </p>
              </div>
              <p className="formula-caption">
                <span>Method</span> Years and months are applied first (clamped to month-end), followed by weeks and days.
              </p>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">{!calculation.ok ? calculation.error : ""}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
