"use client";

import { useMemo, useState } from "react";
import {
  calculatePregnancy,
  type IvfEmbryoAge,
  type PregnancyCalcMethod,
  type PregnancyField,
  type PregnancyInput,
} from "@/lib/calculators/pregnancy-calculator";

const INITIAL_INPUT: PregnancyInput = {
  method: "lmp",
  dueDate: "2026-10-08",
  lmpDate: "2026-01-01",
  cycleLength: "28",
  ultrasoundDate: "2026-06-04",
  ultrasoundWeeks: "22",
  ultrasoundDays: "0",
  conceptionDate: "2026-01-15",
  ivfTransferDate: "2026-01-20",
  ivfEmbryoAge: "5",
  referenceDate: "2026-05-21",
};

const METHOD_OPTIONS: Array<{ id: PregnancyCalcMethod; label: string }> = [
  { id: "due-date", label: "Due Date" },
  { id: "lmp", label: "Last Period (LMP)" },
  { id: "conception", label: "Conception Date" },
  { id: "ultrasound", label: "Ultrasound" },
  { id: "ivf", label: "IVF Transfer" },
];

export function PregnancyCalculator() {
  const [form, setForm] = useState<PregnancyInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculatePregnancy(form), [form]);

  function updateField<K extends keyof PregnancyInput>(key: K, value: PregnancyInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: PregnancyField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="pregnancy-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · PREGNANCY DATING</p>
          <h2 id="pregnancy-calculator-heading">Select dating method and reference date</h2>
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

      <div className="mode-picker" role="group" aria-label="Pregnancy dating method">
        {METHOD_OPTIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.method === item.id ? " is-active" : ""}`}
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
                <label title="Estimated due date in YYYY-MM-DD format." htmlFor="preg-dueDate">
                  Estimated due date
                </label>
                <span className="sr-only" id="preg-dueDate-hint">
                  Estimated due date in YYYY-MM-DD format.
                </span>
                <div className={`number-input${fieldError("dueDate") ? " has-error" : ""}`}>
                  <input
                    id="preg-dueDate"
                    type="date"
                    maxLength={32}
                    value={form.dueDate}
                    aria-invalid={fieldError("dueDate") ? true : undefined}
                    aria-describedby={`preg-dueDate-hint${
                      fieldError("dueDate") ? " preg-dueDate-error" : ""
                    }`}
                    onChange={(e) => updateField("dueDate", e.target.value)}
                  />
                </div>
                {fieldError("dueDate") && (
                  <p className="field__error" id="preg-dueDate-error" role="alert">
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
                    htmlFor="preg-lmpDate"
                  >
                    First day of last period (LMP)
                  </label>
                  <span className="sr-only" id="preg-lmpDate-hint">
                    First day of your last menstrual period in YYYY-MM-DD format.
                  </span>
                  <div className={`number-input${fieldError("lmpDate") ? " has-error" : ""}`}>
                    <input
                      id="preg-lmpDate"
                      type="date"
                      maxLength={32}
                      value={form.lmpDate}
                      aria-invalid={fieldError("lmpDate") ? true : undefined}
                      aria-describedby={`preg-lmpDate-hint${
                        fieldError("lmpDate") ? " preg-lmpDate-error" : ""
                      }`}
                      onChange={(e) => updateField("lmpDate", e.target.value)}
                    />
                  </div>
                  {fieldError("lmpDate") && (
                    <p className="field__error" id="preg-lmpDate-error" role="alert">
                      {fieldError("lmpDate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    title="Average menstrual cycle length (21–44 days; 28 days standard)."
                    htmlFor="preg-cycleLength"
                  >
                    Average cycle length
                  </label>
                  <span className="sr-only" id="preg-cycleLength-hint">
                    Average menstrual cycle length in days from 21 to 44.
                  </span>
                  <div className={`number-input${fieldError("cycleLength") ? " has-error" : ""}`}>
                    <input
                      id="preg-cycleLength"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.cycleLength}
                      aria-invalid={fieldError("cycleLength") ? true : undefined}
                      aria-describedby={`preg-cycleLength-hint${
                        fieldError("cycleLength") ? " preg-cycleLength-error" : ""
                      }`}
                      onChange={(e) => updateField("cycleLength", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      days
                    </span>
                  </div>
                  {fieldError("cycleLength") && (
                    <p className="field__error" id="preg-cycleLength-error" role="alert">
                      {fieldError("cycleLength")}
                    </p>
                  )}
                </div>
              </>
            )}

            {form.method === "conception" && (
              <div className="field">
                <label
                  title="Estimated or known conception date (YYYY-MM-DD)."
                  htmlFor="preg-conceptionDate"
                >
                  Conception date
                </label>
                <span className="sr-only" id="preg-conceptionDate-hint">
                  Estimated or known conception date in YYYY-MM-DD format.
                </span>
                <div className={`number-input${fieldError("conceptionDate") ? " has-error" : ""}`}>
                  <input
                    id="preg-conceptionDate"
                    type="date"
                    maxLength={32}
                    value={form.conceptionDate}
                    aria-invalid={fieldError("conceptionDate") ? true : undefined}
                    aria-describedby={`preg-conceptionDate-hint${
                      fieldError("conceptionDate") ? " preg-conceptionDate-error" : ""
                    }`}
                    onChange={(e) => updateField("conceptionDate", e.target.value)}
                  />
                </div>
                {fieldError("conceptionDate") && (
                  <p className="field__error" id="preg-conceptionDate-error" role="alert">
                    {fieldError("conceptionDate")}
                  </p>
                )}
              </div>
            )}

            {form.method === "ultrasound" && (
              <>
                <div className="field">
                  <label title="Date the ultrasound scan was performed." htmlFor="preg-usDate">
                    Ultrasound date
                  </label>
                  <span className="sr-only" id="preg-usDate-hint">
                    Date the ultrasound scan was performed in YYYY-MM-DD format.
                  </span>
                  <div
                    className={`number-input${fieldError("ultrasoundDate") ? " has-error" : ""}`}
                  >
                    <input
                      id="preg-usDate"
                      type="date"
                      maxLength={32}
                      value={form.ultrasoundDate}
                      aria-invalid={fieldError("ultrasoundDate") ? true : undefined}
                      aria-describedby={`preg-usDate-hint${
                        fieldError("ultrasoundDate") ? " preg-usDate-error" : ""
                      }`}
                      onChange={(e) => updateField("ultrasoundDate", e.target.value)}
                    />
                  </div>
                  {fieldError("ultrasoundDate") && (
                    <p className="field__error" id="preg-usDate-error" role="alert">
                      {fieldError("ultrasoundDate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    title="Gestational weeks measured on the ultrasound (0–42)."
                    htmlFor="preg-usWeeks"
                  >
                    Gestational age (weeks)
                  </label>
                  <span className="sr-only" id="preg-usWeeks-hint">
                    Gestational weeks measured on the ultrasound from 0 to 42.
                  </span>
                  <div
                    className={`number-input${fieldError("ultrasoundWeeks") ? " has-error" : ""}`}
                  >
                    <input
                      id="preg-usWeeks"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.ultrasoundWeeks}
                      aria-invalid={fieldError("ultrasoundWeeks") ? true : undefined}
                      aria-describedby={`preg-usWeeks-hint${
                        fieldError("ultrasoundWeeks") ? " preg-usWeeks-error" : ""
                      }`}
                      onChange={(e) => updateField("ultrasoundWeeks", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      wks
                    </span>
                  </div>
                  {fieldError("ultrasoundWeeks") && (
                    <p className="field__error" id="preg-usWeeks-error" role="alert">
                      {fieldError("ultrasoundWeeks")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    title="Additional gestational days measured on the ultrasound (0–6)."
                    htmlFor="preg-usDays"
                  >
                    Gestational age (days)
                  </label>
                  <span className="sr-only" id="preg-usDays-hint">
                    Additional gestational days measured on the ultrasound from 0 to 6.
                  </span>
                  <div
                    className={`number-input${fieldError("ultrasoundDays") ? " has-error" : ""}`}
                  >
                    <input
                      id="preg-usDays"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.ultrasoundDays}
                      aria-invalid={fieldError("ultrasoundDays") ? true : undefined}
                      aria-describedby={`preg-usDays-hint${
                        fieldError("ultrasoundDays") ? " preg-usDays-error" : ""
                      }`}
                      onChange={(e) => updateField("ultrasoundDays", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      days
                    </span>
                  </div>
                  {fieldError("ultrasoundDays") && (
                    <p className="field__error" id="preg-usDays-error" role="alert">
                      {fieldError("ultrasoundDays")}
                    </p>
                  )}
                </div>
              </>
            )}

            {form.method === "ivf" && (
              <>
                <div className="field">
                  <label title="Date of embryo transfer (YYYY-MM-DD)." htmlFor="preg-ivfDate">
                    IVF transfer date
                  </label>
                  <span className="sr-only" id="preg-ivfDate-hint">
                    Date of embryo transfer in YYYY-MM-DD format.
                  </span>
                  <div
                    className={`number-input${fieldError("ivfTransferDate") ? " has-error" : ""}`}
                  >
                    <input
                      id="preg-ivfDate"
                      type="date"
                      maxLength={32}
                      value={form.ivfTransferDate}
                      aria-invalid={fieldError("ivfTransferDate") ? true : undefined}
                      aria-describedby={`preg-ivfDate-hint${
                        fieldError("ivfTransferDate") ? " preg-ivfDate-error" : ""
                      }`}
                      onChange={(e) => updateField("ivfTransferDate", e.target.value)}
                    />
                  </div>
                  {fieldError("ivfTransferDate") && (
                    <p className="field__error" id="preg-ivfDate-error" role="alert">
                      {fieldError("ivfTransferDate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Embryo age at transfer (Day 3 or Day 5)." htmlFor="preg-ivfAge">
                    Embryo age at transfer
                  </label>
                  <span className="sr-only" id="preg-ivfAge-hint">
                    Select Day 3 embryo or Day 5 blastocyst transfer.
                  </span>
                  <div className="mode-picker" role="group" aria-label="Embryo age at transfer">
                    {(["3", "5"] as IvfEmbryoAge[]).map((age) => (
                      <button
                        key={age}
                        id={age === "3" ? "preg-ivfAge" : undefined}
                        type="button"
                        className={`mode-picker__button${
                          form.ivfEmbryoAge === age ? " is-active" : ""
                        }`}
                        aria-pressed={form.ivfEmbryoAge === age}
                        onClick={() => updateField("ivfEmbryoAge", age)}
                      >
                        Day {age} {age === "5" ? "(Blastocyst)" : "(Cleavage)"}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div className="field">
              <label
                title="Date on which to check your current gestational age (YYYY-MM-DD)."
                htmlFor="preg-refDate"
              >
                Check gestational age as of
              </label>
              <span className="sr-only" id="preg-refDate-hint">
                Reference date for calculating gestational week and trimester.
              </span>
              <div className={`number-input${fieldError("referenceDate") ? " has-error" : ""}`}>
                <input
                  id="preg-refDate"
                  type="date"
                  maxLength={32}
                  value={form.referenceDate}
                  aria-invalid={fieldError("referenceDate") ? true : undefined}
                  aria-describedby={`preg-refDate-hint${
                    fieldError("referenceDate") ? " preg-refDate-error" : ""
                  }`}
                  onChange={(e) => updateField("referenceDate", e.target.value)}
                />
              </div>
              {fieldError("referenceDate") && (
                <p className="field__error" id="preg-refDate-error" role="alert">
                  {fieldError("referenceDate")}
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
                <p className="answer-panel__label">ESTIMATED GESTATIONAL AGE</p>
                <p className="answer-panel__value">
                  {res.gestationalWeeks}w {res.gestationalRemainderDays}d{" "}
                  <span>· Due {res.formattedDueDate}</span>
                </p>
                <p className="answer-panel__explanation">
                  {res.isBeforePregnancyStart
                    ? "The selected reference date is before gestational day 0."
                    : `${res.trimesterLabel} (${res.progressPercent.toFixed(0)}% of 40 weeks). `}
                  <strong>Clinical disclaimer:</strong> Educational estimate only—not a medical
                  diagnosis or guarantee of delivery date. Confirm dating with your OB/GYN or
                  midwife.
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula:</span>
                {res.formulaSummary}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Estimated due date</span>
                  <strong className="mortgage-stat__value">{res.formattedDueDate}</strong>
                  <span className="mortgage-stat__sub">40w 0d reference</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Est. conception</span>
                  <strong className="mortgage-stat__value">{res.formattedConceptionDate}</strong>
                  <span className="mortgage-stat__sub">2w 0d gestational</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">
                    {res.daysUntilDue >= 0 ? "Days remaining" : "Days past EDD"}
                  </span>
                  <strong className="mortgage-stat__value">
                    {Math.abs(res.daysUntilDue)} days
                  </strong>
                  <span className="mortgage-stat__sub">Trimester {res.trimester}</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid dating details to estimate your pregnancy timeline."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>Estimated pregnancy milestones</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Milestone</th>
                    <th scope="col">Gestational age</th>
                    <th scope="col">Estimated date</th>
                    <th scope="col">Clinical context</th>
                  </tr>
                </thead>
                <tbody>
                  {res.milestones.map((row) => (
                    <tr key={row.label}>
                      <td>{row.label}</td>
                      <td>{row.gestationalAge}</td>
                      <td>{row.formattedDate}</td>
                      <td>{row.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
