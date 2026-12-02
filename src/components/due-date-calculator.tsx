"use client";

import { useMemo, useState } from "react";
import {
  calculateDueDate,
  type DueDateField,
  type DueDateInput,
  type DueDateIvfAge,
  type DueDateMethod,
} from "@/lib/calculators/due-date-calculator";

const INITIAL_INPUT: DueDateInput = {
  method: "lmp",
  lmpDate: "2026-01-01",
  cycleLength: "28",
  conceptionDate: "2026-01-15",
  ultrasoundDate: "2026-03-12",
  ultrasoundWeeks: "10",
  ultrasoundDays: "0",
  ivfTransferDate: "2026-01-20",
  ivfEmbryoAge: "5",
  referenceDate: "2026-04-09",
};

const METHOD_OPTIONS: Array<{ id: DueDateMethod; label: string }> = [
  { id: "lmp", label: "Last Period (LMP)" },
  { id: "conception", label: "Conception Date" },
  { id: "ultrasound", label: "Ultrasound" },
  { id: "ivf", label: "IVF Transfer" },
];

export function DueDateCalculator() {
  const [form, setForm] = useState<DueDateInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateDueDate(form), [form]);

  function updateField<K extends keyof DueDateInput>(key: K, value: DueDateInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: DueDateField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="due-date-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · DUE DATE ESTIMATOR</p>
          <h2 id="due-date-calculator-heading">Choose how to estimate your due date</h2>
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

      <div className="mode-picker" role="group" aria-label="Due date estimation method">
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
            {form.method === "lmp" && (
              <>
                <div className="field">
                  <label
                    title="First day of your last menstrual period (YYYY-MM-DD)."
                    htmlFor="dd-lmpDate"
                  >
                    First day of last period (LMP)
                  </label>
                  <span className="sr-only" id="dd-lmpDate-hint">
                    First day of your last menstrual period in YYYY-MM-DD format.
                  </span>
                  <div className={`number-input${fieldError("lmpDate") ? " has-error" : ""}`}>
                    <input
                      id="dd-lmpDate"
                      type="date"
                      maxLength={32}
                      value={form.lmpDate}
                      aria-invalid={fieldError("lmpDate") ? true : undefined}
                      aria-describedby={`dd-lmpDate-hint${
                        fieldError("lmpDate") ? " dd-lmpDate-error" : ""
                      }`}
                      onChange={(e) => updateField("lmpDate", e.target.value)}
                    />
                  </div>
                  {fieldError("lmpDate") && (
                    <p className="field__error" id="dd-lmpDate-error" role="alert">
                      {fieldError("lmpDate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    title="Average menstrual cycle length (21–44 days; 28 days standard)."
                    htmlFor="dd-cycleLength"
                  >
                    Average cycle length
                  </label>
                  <span className="sr-only" id="dd-cycleLength-hint">
                    Average menstrual cycle length in days from 21 to 44.
                  </span>
                  <div className={`number-input${fieldError("cycleLength") ? " has-error" : ""}`}>
                    <input
                      id="dd-cycleLength"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.cycleLength}
                      aria-invalid={fieldError("cycleLength") ? true : undefined}
                      aria-describedby={`dd-cycleLength-hint${
                        fieldError("cycleLength") ? " dd-cycleLength-error" : ""
                      }`}
                      onChange={(e) => updateField("cycleLength", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      days
                    </span>
                  </div>
                  {fieldError("cycleLength") && (
                    <p className="field__error" id="dd-cycleLength-error" role="alert">
                      {fieldError("cycleLength")}
                    </p>
                  )}
                </div>
              </>
            )}

            {form.method === "conception" && (
              <div className="field">
                <label
                  title="Known or estimated conception date (YYYY-MM-DD)."
                  htmlFor="dd-conceptionDate"
                >
                  Conception date
                </label>
                <span className="sr-only" id="dd-conceptionDate-hint">
                  Known or estimated conception date in YYYY-MM-DD format.
                </span>
                <div className={`number-input${fieldError("conceptionDate") ? " has-error" : ""}`}>
                  <input
                    id="dd-conceptionDate"
                    type="date"
                    maxLength={32}
                    value={form.conceptionDate}
                    aria-invalid={fieldError("conceptionDate") ? true : undefined}
                    aria-describedby={`dd-conceptionDate-hint${
                      fieldError("conceptionDate") ? " dd-conceptionDate-error" : ""
                    }`}
                    onChange={(e) => updateField("conceptionDate", e.target.value)}
                  />
                </div>
                {fieldError("conceptionDate") && (
                  <p className="field__error" id="dd-conceptionDate-error" role="alert">
                    {fieldError("conceptionDate")}
                  </p>
                )}
              </div>
            )}

            {form.method === "ultrasound" && (
              <>
                <div className="field">
                  <label title="Date of ultrasound scan (YYYY-MM-DD)." htmlFor="dd-usDate">
                    Ultrasound date
                  </label>
                  <span className="sr-only" id="dd-usDate-hint">
                    Date of ultrasound scan in YYYY-MM-DD format.
                  </span>
                  <div
                    className={`number-input${fieldError("ultrasoundDate") ? " has-error" : ""}`}
                  >
                    <input
                      id="dd-usDate"
                      type="date"
                      maxLength={32}
                      value={form.ultrasoundDate}
                      aria-invalid={fieldError("ultrasoundDate") ? true : undefined}
                      aria-describedby={`dd-usDate-hint${
                        fieldError("ultrasoundDate") ? " dd-usDate-error" : ""
                      }`}
                      onChange={(e) => updateField("ultrasoundDate", e.target.value)}
                    />
                  </div>
                  {fieldError("ultrasoundDate") && (
                    <p className="field__error" id="dd-usDate-error" role="alert">
                      {fieldError("ultrasoundDate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Ultrasound gestational weeks (0–42)." htmlFor="dd-usWeeks">
                    Gestational age (weeks)
                  </label>
                  <span className="sr-only" id="dd-usWeeks-hint">
                    Ultrasound gestational weeks from 0 to 42.
                  </span>
                  <div
                    className={`number-input${fieldError("ultrasoundWeeks") ? " has-error" : ""}`}
                  >
                    <input
                      id="dd-usWeeks"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.ultrasoundWeeks}
                      aria-invalid={fieldError("ultrasoundWeeks") ? true : undefined}
                      aria-describedby={`dd-usWeeks-hint${
                        fieldError("ultrasoundWeeks") ? " dd-usWeeks-error" : ""
                      }`}
                      onChange={(e) => updateField("ultrasoundWeeks", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      wks
                    </span>
                  </div>
                  {fieldError("ultrasoundWeeks") && (
                    <p className="field__error" id="dd-usWeeks-error" role="alert">
                      {fieldError("ultrasoundWeeks")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Additional gestational days (0–6)." htmlFor="dd-usDays">
                    Gestational age (days)
                  </label>
                  <span className="sr-only" id="dd-usDays-hint">
                    Additional gestational days from 0 to 6.
                  </span>
                  <div
                    className={`number-input${fieldError("ultrasoundDays") ? " has-error" : ""}`}
                  >
                    <input
                      id="dd-usDays"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.ultrasoundDays}
                      aria-invalid={fieldError("ultrasoundDays") ? true : undefined}
                      aria-describedby={`dd-usDays-hint${
                        fieldError("ultrasoundDays") ? " dd-usDays-error" : ""
                      }`}
                      onChange={(e) => updateField("ultrasoundDays", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      days
                    </span>
                  </div>
                  {fieldError("ultrasoundDays") && (
                    <p className="field__error" id="dd-usDays-error" role="alert">
                      {fieldError("ultrasoundDays")}
                    </p>
                  )}
                </div>
              </>
            )}

            {form.method === "ivf" && (
              <>
                <div className="field">
                  <label title="IVF embryo transfer date (YYYY-MM-DD)." htmlFor="dd-ivfDate">
                    IVF transfer date
                  </label>
                  <span className="sr-only" id="dd-ivfDate-hint">
                    IVF embryo transfer date in YYYY-MM-DD format.
                  </span>
                  <div
                    className={`number-input${fieldError("ivfTransferDate") ? " has-error" : ""}`}
                  >
                    <input
                      id="dd-ivfDate"
                      type="date"
                      maxLength={32}
                      value={form.ivfTransferDate}
                      aria-invalid={fieldError("ivfTransferDate") ? true : undefined}
                      aria-describedby={`dd-ivfDate-hint${
                        fieldError("ivfTransferDate") ? " dd-ivfDate-error" : ""
                      }`}
                      onChange={(e) => updateField("ivfTransferDate", e.target.value)}
                    />
                  </div>
                  {fieldError("ivfTransferDate") && (
                    <p className="field__error" id="dd-ivfDate-error" role="alert">
                      {fieldError("ivfTransferDate")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Embryo age at transfer (Day 3 or Day 5)." htmlFor="dd-ivfAge">
                    Embryo age at transfer
                  </label>
                  <span className="sr-only" id="dd-ivfAge-hint">
                    Select Day 3 embryo or Day 5 blastocyst transfer.
                  </span>
                  <div className="mode-picker" role="group" aria-label="Embryo age at transfer">
                    {(["3", "5"] as DueDateIvfAge[]).map((age) => (
                      <button
                        key={age}
                        id={age === "3" ? "dd-ivfAge" : undefined}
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
                title="Reference date for computing current gestational age (YYYY-MM-DD)."
                htmlFor="dd-refDate"
              >
                Check gestational age as of
              </label>
              <span className="sr-only" id="dd-refDate-hint">
                Reference date in YYYY-MM-DD format.
              </span>
              <div className={`number-input${fieldError("referenceDate") ? " has-error" : ""}`}>
                <input
                  id="dd-refDate"
                  type="date"
                  maxLength={32}
                  value={form.referenceDate}
                  aria-invalid={fieldError("referenceDate") ? true : undefined}
                  aria-describedby={`dd-refDate-hint${
                    fieldError("referenceDate") ? " dd-refDate-error" : ""
                  }`}
                  onChange={(e) => updateField("referenceDate", e.target.value)}
                />
              </div>
              {fieldError("referenceDate") && (
                <p className="field__error" id="dd-refDate-error" role="alert">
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
                <p className="answer-panel__label">ESTIMATED DUE DATE (EDD)</p>
                <p className="answer-panel__value">
                  {res.formattedDueDate}{" "}
                  <span>
                    · {res.gestationalWeeks}w {res.gestationalRemainderDays}d
                  </span>
                </p>
                <p className="answer-panel__explanation">
                  {res.trimesterLabel}. Only about 4% of births occur on the exact due date; most
                  full-term births happen between {res.formattedEarlyTermDate} (37w) and{" "}
                  {res.formattedFullTermDate} (39w+). <strong>Clinical disclaimer:</strong>{" "}
                  Informational estimate only—confirm with your obstetric clinician.
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula:</span>
                {res.formulaSummary}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Current gestational age</span>
                  <strong className="mortgage-stat__value">
                    {res.gestationalWeeks}w {res.gestationalRemainderDays}d
                  </strong>
                  <span className="mortgage-stat__sub">Trimester {res.trimester}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Early term (37w 0d)</span>
                  <strong className="mortgage-stat__value">{res.formattedEarlyTermDate}</strong>
                  <span className="mortgage-stat__sub">ACOG term start</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Est. conception</span>
                  <strong className="mortgage-stat__value">{res.formattedConceptionDate}</strong>
                  <span className="mortgage-stat__sub">266 days before EDD</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid dating details to estimate your due date."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
