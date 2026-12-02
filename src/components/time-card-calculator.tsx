"use client";

import { useMemo, useState } from "react";
import {
  calculateTimeCard,
  type TimeCardField,
  type TimeCardInput,
  type TimeCardRowInput,
} from "@/lib/calculators/time-card-calculator";

const INITIAL_INPUT: TimeCardInput = {
  rows: [
    { day: "Monday", from: "8:30 AM", to: "5:00 PM", breakTime: "0:30" },
    { day: "Tuesday", from: "8:30 AM", to: "5:00 PM", breakTime: "0:30" },
    { day: "Wednesday", from: "8:30 AM", to: "5:00 PM", breakTime: "0:30" },
    { day: "Thursday", from: "8:30 AM", to: "5:00 PM", breakTime: "0:30" },
    { day: "Friday", from: "8:30 AM", to: "5:00 PM", breakTime: "0:30" },
    { day: "Saturday", from: "", to: "", breakTime: "" },
    { day: "Sunday", from: "", to: "", breakTime: "" },
  ],
  hourlyRate: "",
  overtimeThresholdHours: "40",
  overtimeMultiplier: "1.5",
};

export function TimeCardCalculator() {
  const [form, setForm] = useState<TimeCardInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateTimeCard(form), [form]);

  function updateRow(index: number, key: keyof TimeCardRowInput, value: string) {
    setForm((prev) => {
      const nextRows = prev.rows.map((r, idx) => (idx === index ? { ...r, [key]: value } : r));
      return { ...prev, rows: nextRows };
    });
  }

  function updateField<K extends Exclude<keyof TimeCardInput, "rows">>(
    key: K,
    value: TimeCardInput[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: TimeCardField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;
  const decNf = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const usdNf = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="time-card-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DATE &amp; TIME · WEEKLY TIMESHEET &amp; OVERTIME</p>
          <h2 id="time-card-heading">Enter weekly shift times</h2>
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
          {form.rows.map((row, idx) => {
            const fromErr = fieldError(`row-${idx}-from`);
            const toErr = fieldError(`row-${idx}-to`);
            const breakErr = fieldError(`row-${idx}-breakTime`);
            return (
              <div
                key={row.day}
                style={{
                  paddingBottom: "12px",
                  marginBottom: "12px",
                  borderBottom: idx < form.rows.length - 1 ? "1px solid #eef2ef" : "none",
                }}
              >
                <div className="input-grid" style={{ gridTemplateColumns: "1fr 1fr 0.8fr", gap: "10px" }}>
                  <div className="field">
                    <label
                      title={`${row.day} start time (e.g. 8:30 AM or 08:30). Leave blank for day off.`}
                      htmlFor={`tcc-from-${idx}`}
                    >
                      {row.day} From
                    </label>
                    <span className="sr-only" id={`tcc-from-${idx}-hint`}>
                      Start time for {row.day}, e.g. 8:30 AM or 08:30.
                    </span>
                    <div className={`number-input${fromErr ? " has-error" : ""}`}>
                      <input
                        id={`tcc-from-${idx}`}
                        type="text"
                        maxLength={32}
                        placeholder="8:30 AM"
                        value={row.from}
                        aria-describedby={`tcc-from-${idx}-hint${fromErr ? ` tcc-from-${idx}-err` : ""}`}
                        aria-invalid={fromErr ? true : undefined}
                        onChange={(e) => updateRow(idx, "from", e.target.value)}
                      />
                    </div>
                    {fromErr && (
                      <p className="field__error" id={`tcc-from-${idx}-err`} role="alert">
                        {fromErr}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label
                      title={`${row.day} end time (e.g. 5:00 PM or 17:00).`}
                      htmlFor={`tcc-to-${idx}`}
                    >
                      To
                    </label>
                    <span className="sr-only" id={`tcc-to-${idx}-hint`}>
                      End time for {row.day}, e.g. 5:00 PM or 17:00.
                    </span>
                    <div className={`number-input${toErr ? " has-error" : ""}`}>
                      <input
                        id={`tcc-to-${idx}`}
                        type="text"
                        maxLength={32}
                        placeholder="5:00 PM"
                        value={row.to}
                        aria-describedby={`tcc-to-${idx}-hint${toErr ? ` tcc-to-${idx}-err` : ""}`}
                        aria-invalid={toErr ? true : undefined}
                        onChange={(e) => updateRow(idx, "to", e.target.value)}
                      />
                    </div>
                    {toErr && (
                      <p className="field__error" id={`tcc-to-${idx}-err`} role="alert">
                        {toErr}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label
                      title="Unpaid break in H:MM (e.g. 0:30) or minutes (e.g. 30)."
                      htmlFor={`tcc-break-${idx}`}
                    >
                      Break
                    </label>
                    <span className="sr-only" id={`tcc-break-${idx}-hint`}>
                      Break deduction for {row.day} in H:MM or minutes.
                    </span>
                    <div className={`number-input${breakErr ? " has-error" : ""}`}>
                      <input
                        id={`tcc-break-${idx}`}
                        type="text"
                        maxLength={32}
                        placeholder="0:30"
                        value={row.breakTime}
                        aria-describedby={`tcc-break-${idx}-hint${breakErr ? ` tcc-break-${idx}-err` : ""}`}
                        aria-invalid={breakErr ? true : undefined}
                        onChange={(e) => updateRow(idx, "breakTime", e.target.value)}
                      />
                    </div>
                    {breakErr && (
                      <p className="field__error" id={`tcc-break-${idx}-err`} role="alert">
                        {breakErr}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          <details className="mortgage-disclosure">
            <summary>Optional pay rate &amp; overtime settings</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label title="Optional hourly wage in USD." htmlFor="tcc-hourlyRate">
                    Hourly Rate ($)
                  </label>
                  <span className="sr-only" id="tcc-hourlyRate-hint">
                    Optional hourly wage in US dollars.
                  </span>
                  <div className={`number-input${fieldError("hourlyRate") ? " has-error" : ""}`}>
                    <input
                      id="tcc-hourlyRate"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      placeholder="25.00"
                      value={form.hourlyRate}
                      aria-describedby={`tcc-hourlyRate-hint${fieldError("hourlyRate") ? " tcc-hourlyRate-err" : ""}`}
                      aria-invalid={fieldError("hourlyRate") ? true : undefined}
                      onChange={(e) => updateField("hourlyRate", e.target.value)}
                    />
                    <span className="number-input__suffix">$/hr</span>
                  </div>
                  {fieldError("hourlyRate") && (
                    <p className="field__error" id="tcc-hourlyRate-err" role="alert">
                      {fieldError("hourlyRate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Weekly hours before overtime applies (FLSA standard: 40)." htmlFor="tcc-otThreshold">
                    Overtime Threshold
                  </label>
                  <span className="sr-only" id="tcc-otThreshold-hint">
                    Weekly hours before overtime begins, default 40.
                  </span>
                  <div className={`number-input${fieldError("overtimeThresholdHours") ? " has-error" : ""}`}>
                    <input
                      id="tcc-otThreshold"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.overtimeThresholdHours}
                      aria-describedby={`tcc-otThreshold-hint${fieldError("overtimeThresholdHours") ? " tcc-otThreshold-err" : ""}`}
                      aria-invalid={fieldError("overtimeThresholdHours") ? true : undefined}
                      onChange={(e) => updateField("overtimeThresholdHours", e.target.value)}
                    />
                    <span className="number-input__suffix">hrs/wk</span>
                  </div>
                  {fieldError("overtimeThresholdHours") && (
                    <p className="field__error" id="tcc-otThreshold-err" role="alert">
                      {fieldError("overtimeThresholdHours")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Overtime pay multiplier (FLSA standard: 1.5x)." htmlFor="tcc-otMult">
                    Overtime Multiplier
                  </label>
                  <span className="sr-only" id="tcc-otMult-hint">
                    Overtime multiplier, default 1.5x.
                  </span>
                  <div className={`number-input${fieldError("overtimeMultiplier") ? " has-error" : ""}`}>
                    <input
                      id="tcc-otMult"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.overtimeMultiplier}
                      aria-describedby={`tcc-otMult-hint${fieldError("overtimeMultiplier") ? " tcc-otMult-err" : ""}`}
                      aria-invalid={fieldError("overtimeMultiplier") ? true : undefined}
                      onChange={(e) => updateField("overtimeMultiplier", e.target.value)}
                    />
                    <span className="number-input__suffix">×</span>
                  </div>
                  {fieldError("overtimeMultiplier") && (
                    <p className="field__error" id="tcc-otMult-err" role="alert">
                      {fieldError("overtimeMultiplier")}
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
                <p className="answer-panel__label">WEEKLY TOTAL HOURS</p>
                <p className="answer-panel__value">
                  {decNf.format(res.totalHours)} <span>hrs</span>
                </p>
                <p className="answer-panel__explanation">
                  {res.wholeHours} hours, {res.remainingMinutes} minutes total
                  {res.totalPay !== null ? ` · Estimated gross pay: ${usdNf.format(res.totalPay)}` : "."}
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula</span> Sum of daily (Out − In − Break); OT above{" "}
                {res.overtimeThresholdHours} hrs at {res.overtimeMultiplier}×.
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Regular Hours</span>
                  <strong className="mortgage-stat__value">{decNf.format(res.regularHours)}</strong>
                  <span className="mortgage-stat__sub">
                    {res.regularPay !== null ? usdNf.format(res.regularPay) : "Up to threshold"}
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Overtime Hours</span>
                  <strong className="mortgage-stat__value">{decNf.format(res.overtimeHours)}</strong>
                  <span className="mortgage-stat__sub">
                    {res.overtimePay !== null ? usdNf.format(res.overtimePay) : `${res.overtimeMultiplier}× rate`}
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

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Daily breakdown</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th>Day</th>
                    <th>Break</th>
                    <th>Hours (H:MM)</th>
                    <th>Decimal Hours</th>
                  </tr>
                </thead>
                <tbody>
                  {res.rows.map((r) => {
                    const h = Math.floor(r.workedMinutes / 60);
                    const m = r.workedMinutes % 60;
                    return (
                      <tr key={r.day}>
                        <td>
                          {r.day}
                          {r.crossedMidnight ? " (overnight)" : ""}
                        </td>
                        <td>{r.isDayOff ? "—" : `${r.breakMinutes} min`}</td>
                        <td>{r.isDayOff ? "Day off" : `${h}:${String(m).padStart(2, "0")}`}</td>
                        <td>{decNf.format(r.decimalHours)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
