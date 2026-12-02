"use client";

import { useMemo, useState } from "react";
import {
  calculatePregnancyWeightGain,
  IOM_2009_GUIDELINES,
  type PregnancyCountType,
  type PregnancyWeightGainField,
  type PregnancyWeightGainInput,
  type UnitSystem,
} from "@/lib/calculators/pregnancy-weight-gain-calculator";

const INITIAL_INPUT: PregnancyWeightGainInput = {
  unitSystem: "us",
  pregnancyType: "singleton",
  currentWeek: "20",
  heightFeet: "5",
  heightInches: "5",
  preWeightLbs: "135",
  currentWeightLbs: "145",
  heightCm: "165",
  preWeightKg: "61",
  currentWeightKg: "66",
};

export function PregnancyWeightGainCalculator() {
  const [form, setForm] = useState<PregnancyWeightGainInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculatePregnancyWeightGain(form), [form]);

  function updateField<K extends keyof PregnancyWeightGainInput>(
    key: K,
    value: PregnancyWeightGainInput[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: PregnancyWeightGainField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="pwg-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · IOM 2009 GUIDELINES</p>
          <h2 id="pwg-calculator-heading">Enter stage, height, and weights</h2>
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

      <div className="mode-picker" role="group" aria-label="Unit system">
        {(
          [
            { id: "us", label: "US Units (ft, in, lbs)" },
            { id: "metric", label: "Metric Units (cm, kg)" },
          ] as Array<{ id: UnitSystem; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.unitSystem === item.id ? " is-active" : ""}`}
            aria-pressed={form.unitSystem === item.id}
            onClick={() => updateField("unitSystem", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Current gestational week from 1 to 40." htmlFor="pwg-week">
                Current pregnancy week
              </label>
              <span className="sr-only" id="pwg-week-hint">
                Enter your current gestational week between 1 and 40.
              </span>
              <div className={`number-input${fieldError("currentWeek") ? " has-error" : ""}`}>
                <input
                  id="pwg-week"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.currentWeek}
                  aria-invalid={fieldError("currentWeek") ? true : undefined}
                  aria-describedby={`pwg-week-hint${
                    fieldError("currentWeek") ? " pwg-week-error" : ""
                  }`}
                  onChange={(e) => updateField("currentWeek", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  wk
                </span>
              </div>
              {fieldError("currentWeek") && (
                <p className="field__error" id="pwg-week-error" role="alert">
                  {fieldError("currentWeek")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Singleton or twin pregnancy." htmlFor="pwg-type">
                Pregnancy type
              </label>
              <span className="sr-only" id="pwg-type-hint">
                Select singleton or twin pregnancy.
              </span>
              <div className="mode-picker" role="group" aria-label="Pregnancy type">
                {(
                  [
                    { id: "singleton", label: "Singleton" },
                    { id: "twins", label: "Twins" },
                  ] as Array<{ id: PregnancyCountType; label: string }>
                ).map((item) => (
                  <button
                    key={item.id}
                    id={item.id === "singleton" ? "pwg-type" : undefined}
                    type="button"
                    className={`mode-picker__button${
                      form.pregnancyType === item.id ? " is-active" : ""
                    }`}
                    aria-pressed={form.pregnancyType === item.id}
                    onClick={() => updateField("pregnancyType", item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {form.unitSystem === "us" ? (
              <>
                <div className="field">
                  <label title="Height feet portion (3–7 ft)." htmlFor="pwg-ft">
                    Height (feet)
                  </label>
                  <span className="sr-only" id="pwg-ft-hint">
                    Height feet portion from 3 to 7.
                  </span>
                  <div className={`number-input${fieldError("heightFeet") ? " has-error" : ""}`}>
                    <input
                      id="pwg-ft"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightFeet}
                      aria-invalid={fieldError("heightFeet") ? true : undefined}
                      aria-describedby={`pwg-ft-hint${
                        fieldError("heightFeet") ? " pwg-ft-error" : ""
                      }`}
                      onChange={(e) => updateField("heightFeet", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      ft
                    </span>
                  </div>
                  {fieldError("heightFeet") && (
                    <p className="field__error" id="pwg-ft-error" role="alert">
                      {fieldError("heightFeet")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Height inches portion (0–11.99 in)." htmlFor="pwg-in">
                    Height (inches)
                  </label>
                  <span className="sr-only" id="pwg-in-hint">
                    Height inches portion from 0 to 11.99.
                  </span>
                  <div className={`number-input${fieldError("heightInches") ? " has-error" : ""}`}>
                    <input
                      id="pwg-in"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightInches}
                      aria-invalid={fieldError("heightInches") ? true : undefined}
                      aria-describedby={`pwg-in-hint${
                        fieldError("heightInches") ? " pwg-in-error" : ""
                      }`}
                      onChange={(e) => updateField("heightInches", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      in
                    </span>
                  </div>
                  {fieldError("heightInches") && (
                    <p className="field__error" id="pwg-in-error" role="alert">
                      {fieldError("heightInches")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Weight before pregnancy in pounds." htmlFor="pwg-preLbs">
                    Pre-pregnancy weight
                  </label>
                  <span className="sr-only" id="pwg-preLbs-hint">
                    Weight before pregnancy in pounds (60–500 lbs).
                  </span>
                  <div className={`number-input${fieldError("preWeightLbs") ? " has-error" : ""}`}>
                    <input
                      id="pwg-preLbs"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.preWeightLbs}
                      aria-invalid={fieldError("preWeightLbs") ? true : undefined}
                      aria-describedby={`pwg-preLbs-hint${
                        fieldError("preWeightLbs") ? " pwg-preLbs-error" : ""
                      }`}
                      onChange={(e) => updateField("preWeightLbs", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      lbs
                    </span>
                  </div>
                  {fieldError("preWeightLbs") && (
                    <p className="field__error" id="pwg-preLbs-error" role="alert">
                      {fieldError("preWeightLbs")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Current weight in pounds." htmlFor="pwg-curLbs">
                    Current weight
                  </label>
                  <span className="sr-only" id="pwg-curLbs-hint">
                    Current weight in pounds (60–600 lbs).
                  </span>
                  <div
                    className={`number-input${fieldError("currentWeightLbs") ? " has-error" : ""}`}
                  >
                    <input
                      id="pwg-curLbs"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.currentWeightLbs}
                      aria-invalid={fieldError("currentWeightLbs") ? true : undefined}
                      aria-describedby={`pwg-curLbs-hint${
                        fieldError("currentWeightLbs") ? " pwg-curLbs-error" : ""
                      }`}
                      onChange={(e) => updateField("currentWeightLbs", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      lbs
                    </span>
                  </div>
                  {fieldError("currentWeightLbs") && (
                    <p className="field__error" id="pwg-curLbs-error" role="alert">
                      {fieldError("currentWeightLbs")}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <>
                <div className="field">
                  <label title="Height in centimeters (100–230 cm)." htmlFor="pwg-cm">
                    Height (cm)
                  </label>
                  <span className="sr-only" id="pwg-cm-hint">
                    Height in centimeters from 100 to 230.
                  </span>
                  <div className={`number-input${fieldError("heightCm") ? " has-error" : ""}`}>
                    <input
                      id="pwg-cm"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.heightCm}
                      aria-invalid={fieldError("heightCm") ? true : undefined}
                      aria-describedby={`pwg-cm-hint${
                        fieldError("heightCm") ? " pwg-cm-error" : ""
                      }`}
                      onChange={(e) => updateField("heightCm", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      cm
                    </span>
                  </div>
                  {fieldError("heightCm") && (
                    <p className="field__error" id="pwg-cm-error" role="alert">
                      {fieldError("heightCm")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Weight before pregnancy in kilograms." htmlFor="pwg-preKg">
                    Pre-pregnancy weight
                  </label>
                  <span className="sr-only" id="pwg-preKg-hint">
                    Weight before pregnancy in kilograms (25–230 kg).
                  </span>
                  <div className={`number-input${fieldError("preWeightKg") ? " has-error" : ""}`}>
                    <input
                      id="pwg-preKg"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.preWeightKg}
                      aria-invalid={fieldError("preWeightKg") ? true : undefined}
                      aria-describedby={`pwg-preKg-hint${
                        fieldError("preWeightKg") ? " pwg-preKg-error" : ""
                      }`}
                      onChange={(e) => updateField("preWeightKg", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      kg
                    </span>
                  </div>
                  {fieldError("preWeightKg") && (
                    <p className="field__error" id="pwg-preKg-error" role="alert">
                      {fieldError("preWeightKg")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Current weight in kilograms." htmlFor="pwg-curKg">
                    Current weight
                  </label>
                  <span className="sr-only" id="pwg-curKg-hint">
                    Current weight in kilograms (25–275 kg).
                  </span>
                  <div
                    className={`number-input${fieldError("currentWeightKg") ? " has-error" : ""}`}
                  >
                    <input
                      id="pwg-curKg"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.currentWeightKg}
                      aria-invalid={fieldError("currentWeightKg") ? true : undefined}
                      aria-describedby={`pwg-curKg-hint${
                        fieldError("currentWeightKg") ? " pwg-curKg-error" : ""
                      }`}
                      onChange={(e) => updateField("currentWeightKg", e.target.value)}
                    />
                    <span className="number-input__suffix" aria-hidden="true">
                      kg
                    </span>
                  </div>
                  {fieldError("currentWeightKg") && (
                    <p className="field__error" id="pwg-curKg-error" role="alert">
                      {fieldError("currentWeightKg")}
                    </p>
                  )}
                </div>
              </>
            )}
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
                <p className="answer-panel__label">
                  WEEK {res.currentWeek} RECOMMENDED GAIN ({res.bmiCategoryLabel.toUpperCase()})
                </p>
                <p className="answer-panel__value">
                  {res.hasOfficialGuideline ? (
                    res.unitSystem === "us" ? (
                      <>
                        {res.currentWeekMinLbs!.toFixed(1)} – {res.currentWeekMaxLbs!.toFixed(1)}{" "}
                        <span>lbs</span>
                      </>
                    ) : (
                      <>
                        {res.currentWeekMinKg!.toFixed(1)} – {res.currentWeekMaxKg!.toFixed(1)}{" "}
                        <span>kg</span>
                      </>
                    )
                  ) : (
                    <>
                      Consult OB/GYN <span>· Individualized</span>
                    </>
                  )}
                </p>
                <p className="answer-panel__explanation">
                  Status: <strong>{res.statusLabel}</strong> (current change:{" "}
                  {res.unitSystem === "us"
                    ? `${res.actualGainLbs >= 0 ? "+" : ""}${res.actualGainLbs.toFixed(1)} lbs`
                    : `${res.actualGainKg >= 0 ? "+" : ""}${res.actualGainKg.toFixed(1)} kg`}
                  ). <strong>Clinical disclaimer:</strong> Population guidelines from IOM/NAM
                  2009—always review individual weight targets with your prenatal clinician.
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula:</span>
                {res.formulaSummary}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Pre-pregnancy BMI</span>
                  <strong className="mortgage-stat__value">
                    {res.prePregnancyBmi.toFixed(1)} kg/m²
                  </strong>
                  <span className="mortgage-stat__sub">{res.bmiCategoryLabel}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Full-term target (40w)</span>
                  <strong className="mortgage-stat__value">
                    {res.hasOfficialGuideline
                      ? res.unitSystem === "us"
                        ? `${res.totalRecommendedMinLbs} – ${res.totalRecommendedMaxLbs} lbs`
                        : `${res.totalRecommendedMinKg} – ${res.totalRecommendedMaxKg} kg`
                      : "No official IOM range"}
                  </strong>
                  <span className="mortgage-stat__sub">{res.pregnancyType}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Gain to date</span>
                  <strong className="mortgage-stat__value">
                    {res.unitSystem === "us"
                      ? `${res.actualGainLbs >= 0 ? "+" : ""}${res.actualGainLbs.toFixed(1)} lbs`
                      : `${res.actualGainKg >= 0 ? "+" : ""}${res.actualGainKg.toFixed(1)} kg`}
                  </strong>
                  <span className="mortgage-stat__sub">Week {res.currentWeek}</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid height, pre-pregnancy weight, and current weight."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>IOM / NAM 2009 total pregnancy weight gain guidelines</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Pre-pregnancy BMI</th>
                    <th scope="col">Category</th>
                    <th scope="col">Singleton (lbs / kg)</th>
                    <th scope="col">Twins (lbs / kg)</th>
                  </tr>
                </thead>
                <tbody>
                  {IOM_2009_GUIDELINES.map((row) => (
                    <tr
                      key={row.categoryId}
                      style={
                        row.categoryId === res.bmiCategoryId
                          ? { backgroundColor: "#edf7f1", fontWeight: 700 }
                          : undefined
                      }
                    >
                      <td>{row.bmiRangeLabel}</td>
                      <td>{row.categoryLabel}</td>
                      <td>
                        {row.singletonTotalLbs[0]}–{row.singletonTotalLbs[1]} lbs (
                        {row.singletonTotalKg[0]}–{row.singletonTotalKg[1]} kg)
                      </td>
                      <td>
                        {row.twinsTotalLbs && row.twinsTotalKg
                          ? `${row.twinsTotalLbs[0]}–${row.twinsTotalLbs[1]} lbs (${row.twinsTotalKg[0]}–${row.twinsTotalKg[1]} kg)`
                          : "Insufficient data (consult OB/GYN)"}
                      </td>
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
