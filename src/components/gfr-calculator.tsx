"use client";

import { useMemo, useState } from "react";
import {
  calculateGfr,
  KDIGO_GFR_STAGES,
  type BiologicalSex,
  type CreatinineUnit,
  type GfrEquationMode,
  type GfrField,
  type GfrInput,
} from "@/lib/calculators/gfr-calculator";

const INITIAL_INPUT: GfrInput = {
  equationMode: "creatinine",
  creatinineUnit: "mg_dl",
  creatinine: "0.9",
  cystatinC: "0.85",
  age: "50",
  sex: "male",
};

export function GfrCalculator() {
  const [form, setForm] = useState<GfrInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateGfr(form), [form]);

  function updateField<K extends keyof GfrInput>(key: K, value: GfrInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: GfrField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="gfr-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HEALTH &amp; FITNESS · CKD-EPI 2021 RACE-FREE</p>
          <h2 id="gfr-calculator-heading">Enter adult lab values and age</h2>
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

      <div className="mode-picker" role="group" aria-label="CKD-EPI 2021 equation">
        {(
          [
            { id: "creatinine", label: "CKD-EPI 2021 Creatinine Only" },
            { id: "creatinine-cystatin", label: "CKD-EPI 2021 Creatinine + Cystatin C" },
          ] as Array<{ id: GfrEquationMode; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.equationMode === item.id ? " is-active" : ""}`}
            aria-pressed={form.equationMode === item.id}
            onClick={() => updateField("equationMode", item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Creatinine unit (mg/dL or µmol/L)." htmlFor="gfr-scrUnit">
                Creatinine unit
              </label>
              <span className="sr-only" id="gfr-scrUnit-hint">
                Select serum creatinine unit: mg/dL or µmol/L.
              </span>
              <div className="mode-picker" role="group" aria-label="Serum creatinine unit">
                {(
                  [
                    { id: "mg_dl", label: "mg/dL" },
                    { id: "umol_l", label: "µmol/L" },
                  ] as Array<{ id: CreatinineUnit; label: string }>
                ).map((item) => (
                  <button
                    key={item.id}
                    id={item.id === "mg_dl" ? "gfr-scrUnit" : undefined}
                    type="button"
                    className={`mode-picker__button${
                      form.creatinineUnit === item.id ? " is-active" : ""
                    }`}
                    aria-pressed={form.creatinineUnit === item.id}
                    onClick={() => updateField("creatinineUnit", item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label
                title={
                  form.creatinineUnit === "mg_dl"
                    ? "Serum creatinine in mg/dL (0.1–30)."
                    : "Serum creatinine in µmol/L (8.8–2652)."
                }
                htmlFor="gfr-scr"
              >
                Serum creatinine (SCr)
              </label>
              <span className="sr-only" id="gfr-scr-hint">
                Enter serum creatinine value in{" "}
                {form.creatinineUnit === "mg_dl" ? "mg/dL" : "µmol/L"}.
              </span>
              <div className={`number-input${fieldError("creatinine") ? " has-error" : ""}`}>
                <input
                  id="gfr-scr"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.creatinine}
                  aria-invalid={fieldError("creatinine") ? true : undefined}
                  aria-describedby={`gfr-scr-hint${
                    fieldError("creatinine") ? " gfr-scr-error" : ""
                  }`}
                  onChange={(e) => updateField("creatinine", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {form.creatinineUnit === "mg_dl" ? "mg/dL" : "µmol/L"}
                </span>
              </div>
              {fieldError("creatinine") && (
                <p className="field__error" id="gfr-scr-error" role="alert">
                  {fieldError("creatinine")}
                </p>
              )}
            </div>

            {form.equationMode === "creatinine-cystatin" && (
              <div className="field">
                <label
                  title="Serum cystatin C in mg/L (0.2–15)."
                  htmlFor="gfr-cysc"
                >
                  Serum cystatin C
                </label>
                <span className="sr-only" id="gfr-cysc-hint">
                  Enter serum cystatin C in mg/L from 0.2 to 15.
                </span>
                <div className={`number-input${fieldError("cystatinC") ? " has-error" : ""}`}>
                  <input
                    id="gfr-cysc"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.cystatinC}
                    aria-invalid={fieldError("cystatinC") ? true : undefined}
                    aria-describedby={`gfr-cysc-hint${
                      fieldError("cystatinC") ? " gfr-cysc-error" : ""
                    }`}
                    onChange={(e) => updateField("cystatinC", e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    mg/L
                  </span>
                </div>
                {fieldError("cystatinC") && (
                  <p className="field__error" id="gfr-cysc-error" role="alert">
                    {fieldError("cystatinC")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label title="Adult age in years (18–120)." htmlFor="gfr-age">
                Age (adults 18+)
              </label>
              <span className="sr-only" id="gfr-age-hint">
                Enter adult age in years between 18 and 120.
              </span>
              <div className={`number-input${fieldError("age") ? " has-error" : ""}`}>
                <input
                  id="gfr-age"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.age}
                  aria-invalid={fieldError("age") ? true : undefined}
                  aria-describedby={`gfr-age-hint${fieldError("age") ? " gfr-age-error" : ""}`}
                  onChange={(e) => updateField("age", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  yrs
                </span>
              </div>
              {fieldError("age") && (
                <p className="field__error" id="gfr-age-error" role="alert">
                  {fieldError("age")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Biological sex used in CKD-EPI 2021 coefficients." htmlFor="gfr-sex">
                Sex
              </label>
              <span className="sr-only" id="gfr-sex-hint">
                Select male or female for CKD-EPI 2021 coefficients.
              </span>
              <div className="mode-picker" role="group" aria-label="Sex">
                {(
                  [
                    { id: "male", label: "Male" },
                    { id: "female", label: "Female" },
                  ] as Array<{ id: BiologicalSex; label: string }>
                ).map((item) => (
                  <button
                    key={item.id}
                    id={item.id === "male" ? "gfr-sex" : undefined}
                    type="button"
                    className={`mode-picker__button${form.sex === item.id ? " is-active" : ""}`}
                    aria-pressed={form.sex === item.id}
                    onClick={() => updateField("sex", item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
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
                <p className="answer-panel__label">ESTIMATED GFR (CKD-EPI 2021 RACE-FREE)</p>
                <p className="answer-panel__value">
                  {Math.round(res.egfr)}{" "}
                  <span>
                    mL/min/1.73 m² · {res.kdigoStage.stage} ({res.kdigoStage.label})
                  </span>
                </p>
                <p className="answer-panel__explanation">
                  {res.kdigoStage.description}{" "}
                  <strong>Clinical &amp; physician-review disclaimer:</strong> eGFR is a screening
                  estimate only—CKD diagnosis requires persistence ≥3 months, albuminuria testing,
                  and physician interpretation.
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula:</span>
                {res.formulaSummary}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Exact eGFR</span>
                  <strong className="mortgage-stat__value">{res.egfr.toFixed(1)}</strong>
                  <span className="mortgage-stat__sub">mL/min/1.73 m²</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">KDIGO category</span>
                  <strong className="mortgage-stat__value">{res.kdigoStage.stage}</strong>
                  <span className="mortgage-stat__sub">{res.kdigoStage.rangeLabel}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">SCr equivalent</span>
                  <strong className="mortgage-stat__value">
                    {res.creatinineMgDl.toFixed(2)} mg/dL
                  </strong>
                  <span className="mortgage-stat__sub">
                    {Math.round(res.creatinineUmolL)} µmol/L
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid adult serum creatinine and age values."}
              </p>
            </div>
          )}
        </div>
      </div>

      {res && (
        <div className="mortgage-results">
          <div className="mortgage-schedule">
            <div className="mortgage-schedule__header">
              <h3>KDIGO GFR categories (G1–G5)</h3>
            </div>
            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th scope="col">Category</th>
                    <th scope="col">eGFR (mL/min/1.73 m²)</th>
                    <th scope="col">Clinical description</th>
                  </tr>
                </thead>
                <tbody>
                  {KDIGO_GFR_STAGES.map((row) => (
                    <tr
                      key={row.stage}
                      style={
                        row.stage === res.kdigoStage.stage
                          ? { backgroundColor: "#edf7f1", fontWeight: 700 }
                          : undefined
                      }
                    >
                      <td>{row.stage}</td>
                      <td>{row.rangeLabel}</td>
                      <td>{row.label}</td>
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
