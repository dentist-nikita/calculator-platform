"use client";

import { useMemo, useState } from "react";
import {
  calculateTimeZone,
  MAJOR_TIME_ZONES,
  type TimeZoneField,
  type TimeZoneInput,
} from "@/lib/calculators/time-zone-calculator";

const INITIAL_INPUT: TimeZoneInput = {
  date: "2026-06-15",
  time: "09:00",
  fromZone: "America/New_York",
  toZone: "Europe/London",
};

export function TimeZoneCalculator() {
  const [form, setForm] = useState<TimeZoneInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateTimeZone(form), [form]);

  function updateField<K extends keyof TimeZoneInput>(key: K, value: TimeZoneInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(field: TimeZoneField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  function handleSwapZones() {
    setForm((prev) => ({
      ...prev,
      fromZone: prev.toZone,
      toZone: prev.fromZone,
    }));
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="tz-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">DATE &amp; TIME · IANA TIME ZONE CONVERTER</p>
          <h2 id="tz-calculator-heading">Convert time across global IANA zones</h2>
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
              <label
                htmlFor="tz-date"
                title="Calendar date in the source time zone (YYYY-MM-DD)."
              >
                Date
              </label>
              <span className="sr-only" id="tz-date-hint">
                Calendar date in the source time zone (YYYY-MM-DD).
              </span>
              <div className={`number-input${fieldError("date") ? " has-error" : ""}`}>
                <input
                  id="tz-date"
                  type="date"
                  maxLength={32}
                  value={form.date}
                  aria-invalid={fieldError("date") ? true : undefined}
                  aria-describedby={`tz-date-hint${fieldError("date") ? " tz-date-error" : ""}`}
                  onChange={(e) => updateField("date", e.target.value)}
                />
              </div>
              {fieldError("date") && (
                <p className="field__error" id="tz-date-error" role="alert">
                  {fieldError("date")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                htmlFor="tz-time"
                title="Local wall-clock time in the source time zone (24-hour HH:MM)."
              >
                Time (source local)
              </label>
              <span className="sr-only" id="tz-time-hint">
                Local wall-clock time in the source time zone (24-hour HH:MM).
              </span>
              <div className={`number-input${fieldError("time") ? " has-error" : ""}`}>
                <input
                  id="tz-time"
                  type="time"
                  maxLength={32}
                  value={form.time}
                  aria-invalid={fieldError("time") ? true : undefined}
                  aria-describedby={`tz-time-hint${fieldError("time") ? " tz-time-error" : ""}`}
                  onChange={(e) => updateField("time", e.target.value)}
                />
              </div>
              {fieldError("time") && (
                <p className="field__error" id="tz-time-error" role="alert">
                  {fieldError("time")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                htmlFor="tz-fromZone"
                title="Source IANA time zone for the entered date and time."
              >
                From time zone
              </label>
              <span className="sr-only" id="tz-fromZone-hint">
                Source IANA time zone for the entered date and time.
              </span>
              <div className={`number-input${fieldError("fromZone") ? " has-error" : ""}`}>
                <select
                  id="tz-fromZone"
                  value={form.fromZone}
                  aria-invalid={fieldError("fromZone") ? true : undefined}
                  aria-describedby={`tz-fromZone-hint${fieldError("fromZone") ? " tz-fromZone-error" : ""}`}
                  onChange={(e) => updateField("fromZone", e.target.value)}
                  style={{ width: "100%", height: "100%", border: 0, background: "transparent", padding: "0 10px" }}
                >
                  {MAJOR_TIME_ZONES.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.label}
                    </option>
                  ))}
                </select>
              </div>
              {fieldError("fromZone") && (
                <p className="field__error" id="tz-fromZone-error" role="alert">
                  {fieldError("fromZone")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                htmlFor="tz-toZone"
                title="Target IANA time zone to convert the date and time into."
              >
                To time zone
              </label>
              <span className="sr-only" id="tz-toZone-hint">
                Target IANA time zone to convert the date and time into.
              </span>
              <div className={`number-input${fieldError("toZone") ? " has-error" : ""}`}>
                <select
                  id="tz-toZone"
                  value={form.toZone}
                  aria-invalid={fieldError("toZone") ? true : undefined}
                  aria-describedby={`tz-toZone-hint${fieldError("toZone") ? " tz-toZone-error" : ""}`}
                  onChange={(e) => updateField("toZone", e.target.value)}
                  style={{ width: "100%", height: "100%", border: 0, background: "transparent", padding: "0 10px" }}
                >
                  {MAJOR_TIME_ZONES.map((z) => (
                    <option key={z.id} value={z.id}>
                      {z.label}
                    </option>
                  ))}
                </select>
              </div>
              {fieldError("toZone") && (
                <p className="field__error" id="tz-toZone-error" role="alert">
                  {fieldError("toZone")}
                </p>
              )}
            </div>
          </div>

          <div style={{ marginTop: "14px" }}>
            <button type="button" className="reset-btn" onClick={handleSwapZones}>
              Swap From / To zones
            </button>
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
          >
            {res ? (
              <>
                <span className="answer-panel__label">
                  CONVERTED TIME ({res.target.city.toUpperCase()})
                </span>
                <strong className="answer-panel__value">
                  {res.target.formattedTime12}
                </strong>
                <p className="answer-panel__sub">
                  {res.target.weekday}, {res.target.formattedDate} · {res.target.shortZoneName} (
                  {res.target.utcOffsetLabel})
                </p>
              </>
            ) : (
              <>
                <span className="answer-panel__label">CHECK YOUR INPUT</span>
                <strong className="answer-panel__value">—</strong>
                <p className="answer-panel__sub">{!calculation.ok ? calculation.error : ""}</p>
              </>
            )}
          </div>

          {res && (
            <>
              <div className="formula-caption">
                <span>
                  {res.source.formattedTime24} ({res.source.utcOffsetLabel}) →{" "}
                  {res.target.formattedTime24} ({res.target.utcOffsetLabel})
                </span>
                <strong>{res.offsetDifferenceLabel}</strong>
              </div>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Source DST status</span>
                  <strong>{res.source.dstStatusLabel}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Target DST status</span>
                  <strong>{res.target.dstStatusLabel}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Calendar day shift</span>
                  <strong>{res.dayShiftLabel}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>UTC timestamp</span>
                  <strong style={{ fontSize: "13px" }}>{res.utcIso.replace(".000Z", "Z")}</strong>
                </div>
              </div>

              {res.dstNotice && (
                <p className="mortgage-disclosure" role="note">
                  {res.dstNotice}
                </p>
              )}
            </>
          )}
        </div>
      </div>

      {res && (
        <div style={{ marginTop: "24px" }}>
          <h3 style={{ fontSize: "16px", marginBottom: "10px" }}>
            World clock comparison at this exact instant
          </h3>
          <div className="table-scroll">
            <table className="schedule-table">
              <thead>
                <tr>
                  <th scope="col">City / Zone</th>
                  <th scope="col">Date</th>
                  <th scope="col">Local Time (12h)</th>
                  <th scope="col">24h Time</th>
                  <th scope="col">UTC Offset</th>
                  <th scope="col">DST Status</th>
                </tr>
              </thead>
              <tbody>
                {res.worldClocks.map((clock) => (
                  <tr key={clock.zoneId}>
                    <td>
                      <strong>{clock.city}</strong>{" "}
                      <span style={{ color: "#536159", fontSize: "12px" }}>
                        ({clock.shortZoneName})
                      </span>
                    </td>
                    <td>{clock.formattedDate}</td>
                    <td>{clock.formattedTime12}</td>
                    <td>{clock.formattedTime24}</td>
                    <td>{clock.utcOffsetLabel}</td>
                    <td>{clock.dstStatusLabel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
