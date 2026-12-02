"use client";

import { useEffect, useMemo, useState } from "react";
import {
  calculateDayOfWeek,
  type DayOfWeekInput,
} from "@/lib/calculators/day-of-the-week-calculator";

function getLocalTodayIso(): string {
  const now = new Date();
  const y = String(now.getFullYear()).padStart(4, "0");
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const SSR_INITIAL_INPUT: DayOfWeekInput = {
  date: "2026-12-01",
};

export function DayOfTheWeekCalculator() {
  const [form, setForm] = useState<DayOfWeekInput>(SSR_INITIAL_INPUT);

  useEffect(() => {
    setForm({ date: getLocalTodayIso() });
  }, []);

  const calculation = useMemo(() => calculateDayOfWeek(form), [form]);
  const fieldError = !calculation.ok ? calculation.error : undefined;
  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="dow-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DATE &amp; TIME · GREGORIAN &amp; ISO 8601</p>
          <h2 id="dow-heading">Find the day of the week</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button
            type="button"
            className="reset-btn"
            onClick={() => setForm({ date: getLocalTodayIso() })}
          >
            Today
          </button>
        </div>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid" style={{ gridTemplateColumns: "1fr" }}>
            <div className="field">
              <label title="Gregorian calendar date (YYYY-MM-DD, years 1583–9999)." htmlFor="dow-date">
                Calendar Date
              </label>
              <span className="sr-only" id="dow-date-hint">
                Enter a Gregorian calendar date in YYYY-MM-DD format from 1583 to 9999.
              </span>
              <div className={`number-input${fieldError ? " has-error" : ""}`}>
                <input
                  id="dow-date"
                  type="date"
                  maxLength={32}
                  value={form.date}
                  aria-describedby={`dow-date-hint${fieldError ? " dow-date-error" : ""}`}
                  aria-invalid={fieldError ? true : undefined}
                  onChange={(e) => setForm({ date: e.target.value })}
                />
              </div>
              {fieldError && (
                <p className="field__error" id="dow-date-error" role="alert">
                  {fieldError}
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
                <p className="answer-panel__label">DAY OF THE WEEK</p>
                <p className="answer-panel__value">{res.dayOfWeek}</p>
                <p className="answer-panel__explanation">
                  {res.formattedDate} is the <strong>{res.occurrenceInMonth}</strong> (
                  {res.isWeekend ? "Weekend" : "Weekday"}).
                </p>
              </div>

              <p className="formula-caption">
                <span>Standard</span> Proleptic Gregorian calendar &amp; ISO 8601 week-numbering.
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">ISO 8601 Week</span>
                  <strong className="mortgage-stat__value">
                    W{String(res.isoWeek).padStart(2, "0")} ({res.isoWeekYear})
                  </strong>
                  <span className="mortgage-stat__sub">Quarter Q{res.quarter}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Day of Year</span>
                  <strong className="mortgage-stat__value">
                    {res.dayOfYear} / {res.daysInYear}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.daysRemainingInYear} days left · {res.isLeapYear ? "Leap year" : "Common year"}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">{fieldError ?? ""}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
