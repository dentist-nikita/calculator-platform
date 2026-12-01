"use client";

import { useEffect, useMemo, useState } from "react";
import {
  calculateAge,
  formatReadableDate,
  type AgeField,
  type AgeInput,
} from "@/lib/calculators/age";

function getLocalTodayIso(): string {
  const now = new Date();
  const y = String(now.getFullYear()).padStart(4, "0");
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

const SSR_INITIAL_INPUT: AgeInput = {
  birthDate: "1995-06-15",
  asOfDate: "2026-12-01",
};

export function AgeCalculator() {
  const [form, setForm] = useState<AgeInput>(SSR_INITIAL_INPUT);

  useEffect(() => {
    setForm((prev) => ({ ...prev, asOfDate: getLocalTodayIso() }));
  }, []);

  const calculation = useMemo(() => calculateAge(form), [form]);

  function updateField(key: AgeField, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: AgeField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function handleReset() {
    setForm({
      birthDate: "1995-06-15",
      asOfDate: getLocalTodayIso(),
    });
  }

  const res = calculation.ok ? calculation.result : null;
  const nf = new Intl.NumberFormat("en-US");

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="age-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DATE &amp; TIME · EXACT CALENDAR AGE</p>
          <h2 id="age-calculator-heading">Enter birth date &amp; target date</h2>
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

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
        <div className="field">
          <label title="Gregorian calendar date (YYYY-MM-DD, 1800–2200)." htmlFor="age-birthDate">Date of Birth</label>
          <span className="sr-only" id="age-birthDate-hint">
            Gregorian calendar date (YYYY-MM-DD, 1800–2200).
          </span>
          <div className={`number-input${fieldError("birthDate") ? " has-error" : ""}`}>
            <input
              id="age-birthDate"
              type="date"
              maxLength={32}
              value={form.birthDate}
              aria-describedby={`age-birthDate-hint${fieldError("birthDate") ? " age-birthDate-error" : ""}`}
              aria-invalid={fieldError("birthDate") ? true : undefined}
              onChange={(e) => updateField("birthDate", e.target.value)}
            />
          </div>
          {fieldError("birthDate") && (
            <p className="field__error" id="age-birthDate-error" role="alert">
              {fieldError("birthDate")}
            </p>
          )}
        </div>

        <div className="field">
          <div className="field__label-row">
            <label htmlFor="age-asOfDate">Age at the Date of</label>
            <button
              type="button"
              className="reset-btn"
              onClick={() => updateField("asOfDate", getLocalTodayIso())}
            >
              Today
            </button>
          </div>
          <span className="sr-only" id="age-asOfDate-hint">
            Must be on or after the date of birth.
          </span>
          <div className={`number-input${fieldError("asOfDate") ? " has-error" : ""}`}>
            <input
              id="age-asOfDate"
              type="date"
              maxLength={32}
              value={form.asOfDate}
              aria-describedby={`age-asOfDate-hint${fieldError("asOfDate") ? " age-asOfDate-error" : ""}`}
              aria-invalid={fieldError("asOfDate") ? true : undefined}
              onChange={(e) => updateField("asOfDate", e.target.value)}
            />
          </div>
          {fieldError("asOfDate") && (
            <p className="field__error" id="age-asOfDate-error" role="alert">
              {fieldError("asOfDate")}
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
                <p className="answer-panel__label">EXACT CALENDAR AGE</p>
                <p className="answer-panel__value">
                  {res.years} <span>{res.years === 1 ? "year" : "years"}</span>, {res.months}{" "}
                  <span>{res.months === 1 ? "month" : "months"}</span>, {res.days}{" "}
                  <span>{res.days === 1 ? "day" : "days"}</span>
                </p>
                <p className="answer-panel__explanation">
                  {res.isBirthdayToday
                    ? `Happy Birthday! As of ${formatReadableDate(res.asOfDate)}, your next birthday is today.`
                    : `Next birthday is ${formatReadableDate(res.nextBirthdayDate)} (in ${nf.format(res.daysUntilNextBirthday)} ${res.daysUntilNextBirthday === 1 ? "day" : "days"}).`}
                  {res.feb29Adjusted ? " Feb 29 birthdates are observed on Feb 28 in non-leap years." : ""}
                </p>
              </div>
              <p className="formula-caption">
                <span>Method</span> Proleptic Gregorian calendar arithmetic with month-end clamping and UTC day counts.
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Months</span>
                  <strong className="mortgage-stat__value">
                    {nf.format(res.totalMonths)} mo, {res.days} d
                  </strong>
                  <span className="mortgage-stat__sub">Calendar months elapsed</span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Weeks</span>
                  <strong className="mortgage-stat__value">
                    {nf.format(res.totalWeeks)} wk, {res.remainingWeekDays} d
                  </strong>
                  <span className="mortgage-stat__sub">7-day weeks elapsed</span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Days</span>
                  <strong className="mortgage-stat__value">{nf.format(res.totalDays)}</strong>
                  <span className="mortgage-stat__sub">Exact UTC calendar days</span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Hours</span>
                  <strong className="mortgage-stat__value">{nf.format(res.totalHours)}</strong>
                  <span className="mortgage-stat__sub">{nf.format(res.totalMinutes)} minutes</span>
                </div>
              </div>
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
