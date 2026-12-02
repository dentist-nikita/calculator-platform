"use client";

import { useMemo, useState } from "react";
import {
  calculatePregnancyConception,
  type PregnancyConceptionField,
  type PregnancyConceptionInput,
  type PregnancyConceptionMethod,
} from "@/lib/calculators/pregnancy-conception-calculator";

const INITIAL_INPUT: PregnancyConceptionInput = {
  method: "due-date",
  dueDate: "2026-12-06",
  lmpDate: "2026-03-01",
  cycleLength: "28",
  ultrasoundDate: "2026-06-01",
  ultrasoundWeeks: "13",
  ultrasoundDays: "1",
};

const METHOD_OPTIONS: Array<{ id: PregnancyConceptionMethod; label: string }> = [
  { id: "due-date", label: "Due Date" },
  { id: "lmp", label: "Last Period (LMP)" },
  { id: "ultrasound", label: "Ultrasound" },
];

export function PregnancyConceptionCalculator() {
  const [form, setForm] = useState<PregnancyConceptionInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculatePregnancyConception(form), [form]);

  function updateField<K extends keyof PregnancyConceptionInput>(
    key: K,
    value: PregnancyConceptionInput[K],
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: PregnancyConceptionField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="pregnancy-conception-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · PREGNANCY DATING</p>
          <h2 id="pregnancy-conception-heading">Choose dating method and enter date</h2>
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

      <div className="mode-picker" role="group" aria-label="Dating method">
        {METHOD_OPTIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-pill${form.method === item.id ? " is-active" : ""}`}
            aria-pressed={form.method === item.id}
            onClick={() => updateField("method", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            {form.method === "due-date" && (
              <div className="field">
                <label
                  title="Your estimated due date (40 weeks from LMP in YYYY-MM-DD format)."
                  htmlFor="pcc-dueDate"
                >
                  Estimated due date
                </label>
                <span className="sr-only" id="pcc-dueDate-hint">
                  Enter your estimated due date in YYYY-MM-DD format.
                </span>
                <div className={`number-input${fieldError("dueDate") ? " has-error" : ""}`}>
                  <input
                    id="pcc-dueDate"
                    type="date"
                    maxLength={32}
                    value={form.dueDate}
                    aria-invalid={fieldError("dueDate") ? true : undefined}
                    aria-describedby={`pcc-dueDate-hint${
                      fieldError("dueDate") ? " pcc-dueDate-error" : ""
                    }`}
                    onChange={(e) => updateField("dueDate", e.target.value)}
                  />
                </div>
                {fieldError("dueDate") && (
                  <p className="field__error" id="pcc-dueDate-error" role="alert">
                    {fieldError("dueDate")}
                  </p>
                )}
              </div>
            )}

            {form.method === "lmp" && (
              <>
                <div className="field">
                  <label
                    title="First day of your last menstrual period (YYYY-MM-DD)."
                    htmlFor="pcc-lmpDate"
                  >
                    First day of last period (LMP)
                  </label>
                  <span className="sr-only" id="pcc-lmpDate-hint">
                    Enter the first day of your last menstrual period in YYYY-MM-DD format.
                  </span>
                  <div className={`number-input${fieldError("lmpDate") ? " has-error" : ""}`}>
                    <input
                      id="pcc-lmpDate"
                      type="date"
                      maxLength={32}
                      value={form.lmpDate}
                      aria-invalid={fieldError("lmpDate") ? true : undefined}
                      aria-describedby={`pcc-lmpDate-hint${
                        fieldError("lmpDate") ? " pcc-lmpDate-error" : ""
                      }`}
                      onChange={(e) => updateField("lmpDate", e.target.value)}
                    />
                  </div>
                  {fieldError("lmpDate") && (
                    <p className="field__error" id="pcc-lmpDate-error" role="alert">
                      {fieldError("lmpDate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    title="Average menstrual cycle length between 22 and 44 days."
                    htmlFor="pcc-cycleLength"
                  >
                    Average cycle length (22–44 days)
                  </label>
                  <span className="sr-only" id="pcc-cycleLength-hint">
                    Enter average cycle length in whole days from 22 to 44.
                  </span>
                  <div className={`number-input${fieldError("cycleLength") ? " has-error" : ""}`}>
                    <input
                      id="pcc-cycleLength"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.cycleLength}
                      aria-invalid={fieldError("cycleLength") ? true : undefined}
                      aria-describedby={`pcc-cycleLength-hint${
                        fieldError("cycleLength") ? " pcc-cycleLength-error" : ""
                      }`}
                      onChange={(e) => updateField("cycleLength", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      days
                    </span>
                  </div>
                  {fieldError("cycleLength") && (
                    <p className="field__error" id="pcc-cycleLength-error" role="alert">
                      {fieldError("cycleLength")}
                    </p>
                  )}
                </div>
              </>
            )}

            {form.method === "ultrasound" && (
              <>
                <div className="field">
                  <label
                    title="Date the ultrasound scan was performed (YYYY-MM-DD)."
                    htmlFor="pcc-ultrasoundDate"
                  >
                    Date of ultrasound
                  </label>
                  <span className="sr-only" id="pcc-ultrasoundDate-hint">
                    Enter the date of your ultrasound scan in YYYY-MM-DD format.
                  </span>
                  <div
                    className={`number-input${fieldError("ultrasoundDate") ? " has-error" : ""}`}
                  >
                    <input
                      id="pcc-ultrasoundDate"
                      type="date"
                      maxLength={32}
                      value={form.ultrasoundDate}
                      aria-invalid={fieldError("ultrasoundDate") ? true : undefined}
                      aria-describedby={`pcc-ultrasoundDate-hint${
                        fieldError("ultrasoundDate") ? " pcc-ultrasoundDate-error" : ""
                      }`}
                      onChange={(e) => updateField("ultrasoundDate", e.target.value)}
                    />
                  </div>
                  {fieldError("ultrasoundDate") && (
                    <p className="field__error" id="pcc-ultrasoundDate-error" role="alert">
                      {fieldError("ultrasoundDate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    title="Completed gestational weeks measured at ultrasound (0–42)."
                    htmlFor="pcc-ultrasoundWeeks"
                  >
                    Gestational age: weeks
                  </label>
                  <span className="sr-only" id="pcc-ultrasoundWeeks-hint">
                    Enter completed gestational weeks at the ultrasound from 0 to 42.
                  </span>
                  <div
                    className={`number-input${fieldError("ultrasoundWeeks") ? " has-error" : ""}`}
                  >
                    <input
                      id="pcc-ultrasoundWeeks"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.ultrasoundWeeks}
                      aria-invalid={fieldError("ultrasoundWeeks") ? true : undefined}
                      aria-describedby={`pcc-ultrasoundWeeks-hint${
                        fieldError("ultrasoundWeeks") ? " pcc-ultrasoundWeeks-error" : ""
                      }`}
                      onChange={(e) => updateField("ultrasoundWeeks", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      wks
                    </span>
                  </div>
                  {fieldError("ultrasoundWeeks") && (
                    <p className="field__error" id="pcc-ultrasoundWeeks-error" role="alert">
                      {fieldError("ultrasoundWeeks")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    title="Additional gestational days measured at ultrasound (0–6)."
                    htmlFor="pcc-ultrasoundDays"
                  >
                    Gestational age: days
                  </label>
                  <span className="sr-only" id="pcc-ultrasoundDays-hint">
                    Enter additional gestational days at the ultrasound from 0 to 6.
                  </span>
                  <div
                    className={`number-input${fieldError("ultrasoundDays") ? " has-error" : ""}`}
                  >
                    <input
                      id="pcc-ultrasoundDays"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.ultrasoundDays}
                      aria-invalid={fieldError("ultrasoundDays") ? true : undefined}
                      aria-describedby={`pcc-ultrasoundDays-hint${
                        fieldError("ultrasoundDays") ? " pcc-ultrasoundDays-error" : ""
                      }`}
                      onChange={(e) => updateField("ultrasoundDays", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      days
                    </span>
                  </div>
                  {fieldError("ultrasoundDays") && (
                    <p className="field__error" id="pcc-ultrasoundDays-error" role="alert">
                      {fieldError("ultrasoundDays")}
                    </p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${res ? " answer-panel--success" : ""}`}
            aria-live="polite"
            aria-atomic="true"
          >
            {res ? (
              <>
                <p className="answer-panel__eyebrow">ESTIMATED CONCEPTION DATE</p>
                <div className="answer-panel__value">{res.formattedConceptionDate}</div>
                <p className="answer-panel__sub">
                  Most likely window: <strong>{res.formattedConceptionWindow}</strong>
                </p>
              </>
            ) : (
              <>
                <p className="answer-panel__eyebrow">CHECK YOUR INPUT</p>
                <div className="answer-panel__value">—</div>
                <p className="answer-panel__sub">
                  {!calculation.ok ? calculation.error : "Enter valid dating values."}
                </p>
              </>
            )}
          </div>

          {res && (
            <>
              <p className="formula-caption">{res.formulaSummary}</p>

              <div className="mortgage-summary-grid">
                <div className="mortgage-stat">
                  <span>Likely Intercourse Window</span>
                  <strong>{res.formattedIntercourseWindow}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>Estimated Due Date</span>
                  <strong>{res.formattedDueDate}</strong>
                </div>
                <div className="mortgage-stat">
                  <span>28-Day Equivalent LMP</span>
                  <strong>{res.formattedEquivalentLmp}</strong>
                </div>
              </div>
            </>
          )}

          <p className="mortgage-disclosure">
            <strong>Clinical note:</strong> Estimates use standard ACOG gestational intervals (266
            days from fertilization, 280 days from a 28-day LMP) and are not a medical diagnosis.
            Confirm gestational dating with an OB/GYN or midwife.
          </p>
        </div>
      </div>
    </section>
  );
}
