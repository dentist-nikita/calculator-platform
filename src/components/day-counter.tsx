"use client";

import { useMemo, useState } from "react";
import {
  calculateDayCount,
  US_FEDERAL_HOLIDAYS,
  type DayCounterField,
  type DayCounterInput,
  type UsHolidayId,
} from "@/lib/calculators/day-counter";

const ALL_HOLIDAY_IDS: UsHolidayId[] = US_FEDERAL_HOLIDAYS.map((h) => h.id);

const INITIAL_INPUT: DayCounterInput = {
  startDate: "2026-01-01",
  endDate: "2026-12-31",
  includeEndDay: false,
  excludeHolidays: false,
  selectedHolidays: ALL_HOLIDAY_IDS,
};

export function DayCounter() {
  const [form, setForm] = useState<DayCounterInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateDayCount(form), [form]);

  function fieldError(key: DayCounterField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function toggleHoliday(id: UsHolidayId) {
    setForm((prev) => {
      const exists = prev.selectedHolidays.includes(id);
      const selectedHolidays = exists
        ? prev.selectedHolidays.filter((item) => item !== id)
        : [...prev.selectedHolidays, id];
      return { ...prev, selectedHolidays };
    });
  }

  const res = calculation.ok ? calculation.result : null;
  const nf = new Intl.NumberFormat("en-US");

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="day-counter-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DATE &amp; TIME · CALENDAR &amp; BUSINESS DAYS</p>
          <h2 id="day-counter-heading">Count days between two dates</h2>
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
              <label title="Start calendar date (YYYY-MM-DD, 1800–2200)." htmlFor="dc-startDate">
                Start Date
              </label>
              <span className="sr-only" id="dc-startDate-hint">
                Start date in YYYY-MM-DD format between 1800 and 2200.
              </span>
              <div className={`number-input${fieldError("startDate") ? " has-error" : ""}`}>
                <input
                  id="dc-startDate"
                  type="date"
                  maxLength={32}
                  value={form.startDate}
                  aria-describedby={`dc-startDate-hint${fieldError("startDate") ? " dc-startDate-error" : ""}`}
                  aria-invalid={fieldError("startDate") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, startDate: e.target.value }))}
                />
              </div>
              {fieldError("startDate") && (
                <p className="field__error" id="dc-startDate-error" role="alert">
                  {fieldError("startDate")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="End calendar date (YYYY-MM-DD, 1800–2200)." htmlFor="dc-endDate">
                End Date
              </label>
              <span className="sr-only" id="dc-endDate-hint">
                End date in YYYY-MM-DD format on or after start date.
              </span>
              <div className={`number-input${fieldError("endDate") ? " has-error" : ""}`}>
                <input
                  id="dc-endDate"
                  type="date"
                  maxLength={32}
                  value={form.endDate}
                  aria-describedby={`dc-endDate-hint${fieldError("endDate") ? " dc-endDate-error" : ""}`}
                  aria-invalid={fieldError("endDate") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, endDate: e.target.value }))}
                />
              </div>
              {fieldError("endDate") && (
                <p className="field__error" id="dc-endDate-error" role="alert">
                  {fieldError("endDate")}
                </p>
              )}
            </div>
          </div>

          <div style={{ marginTop: "16px" }}>
            <label className="checkbox-row" htmlFor="dc-includeEndDay">
              <input
                id="dc-includeEndDay"
                type="checkbox"
                checked={form.includeEndDay}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, includeEndDay: e.target.checked }))
                }
              />
              <span>Include end day (+1 day, inclusive count)</span>
            </label>
          </div>

          <details className="mortgage-disclosure">
            <summary>Optional US federal holiday exclusion</summary>
            <div className="mortgage-disclosure__body">
              <label className="checkbox-row" htmlFor="dc-excludeHolidays">
                <input
                  id="dc-excludeHolidays"
                  type="checkbox"
                  checked={form.excludeHolidays}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, excludeHolidays: e.target.checked }))
                  }
                />
                <span>Exclude selected US federal holidays from business days</span>
              </label>

              {form.excludeHolidays && (
                <div className="input-grid" style={{ gap: "8px" }}>
                  {US_FEDERAL_HOLIDAYS.map((h) => (
                    <label key={h.id} className="checkbox-row" htmlFor={`dc-hol-${h.id}`} style={{ marginBottom: 0 }}>
                      <input
                        id={`dc-hol-${h.id}`}
                        type="checkbox"
                        checked={form.selectedHolidays.includes(h.id)}
                        onChange={() => toggleHoliday(h.id)}
                      />
                      <span>{h.label}</span>
                    </label>
                  ))}
                </div>
              )}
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
                <p className="answer-panel__label">
                  {res.includeEndDay ? "INCLUSIVE CALENDAR DAYS" : "CALENDAR DAYS BETWEEN DATES"}
                </p>
                <p className="answer-panel__value">
                  {nf.format(res.totalDays)} <span>{res.totalDays === 1 ? "day" : "days"}</span>
                </p>
                <p className="answer-panel__explanation">
                  {nf.format(res.weeks)} {res.weeks === 1 ? "week" : "weeks"}, {res.remainingDays}{" "}
                  {res.remainingDays === 1 ? "day" : "days"} · {res.startDayOfWeek} to{" "}
                  {res.endDayOfWeek}.
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula</span> Exact UTC day difference (86,400 s/day) with 5 U.S.C. § 6103
                observed-holiday rules.
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Business Days</span>
                  <strong className="mortgage-stat__value">{nf.format(res.businessDays)}</strong>
                  <span className="mortgage-stat__sub">
                    {res.excludeHolidays
                      ? `${res.holidaysMatched} weekday holidays excluded`
                      : "Mon–Fri weekdays"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Weekend Days</span>
                  <strong className="mortgage-stat__value">{nf.format(res.weekendDays)}</strong>
                  <span className="mortgage-stat__sub">Saturdays &amp; Sundays</span>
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
