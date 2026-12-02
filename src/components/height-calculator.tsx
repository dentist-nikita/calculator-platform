"use client";

import { useMemo, useState } from "react";
import {
  calculateHeight,
  type HeightField,
  type HeightInput,
} from "@/lib/calculators/height-calculator";

const INITIAL_INPUT: HeightInput = {
  mode: "converter",
  direction: "usToMetric",
  feet: "5",
  inches: "10",
  centimeters: "177.8",
  childSex: "boy",
  unitSystem: "us",
  motherFeet: "5",
  motherInches: "5",
  fatherFeet: "5",
  fatherInches: "10",
  motherCm: "165",
  fatherCm: "178",
};

function fmt(n: number, decimals = 2): string {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: decimals,
  });
}

export function HeightCalculator() {
  const [form, setForm] = useState<HeightInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateHeight(form), [form]);

  function fieldError(field: HeightField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  function renderNumberField(
    field: HeightField,
    label: string,
    unit: string,
    tooltip: string,
  ) {
    const err = fieldError(field);
    const id = `height-${field}`;
    return (
      <div className="field" key={field}>
        <label htmlFor={id} title={tooltip}>
          {label}
        </label>
        <span className="sr-only" id={`${id}-hint`}>
          {tooltip}
        </span>
        <div className={`number-input${err ? " has-error" : ""}`}>
          <input
            id={id}
            type="text"
            inputMode="decimal"
            maxLength={32}
            value={form[field]}
            aria-invalid={err ? true : undefined}
            aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
            onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
          />
          <span className="unit">{unit}</span>
        </div>
        {err && (
          <p className="field__error" id={`${id}-error`} role="alert">
            {err}
          </p>
        )}
      </div>
    );
  }

  return (
    <section className="calculator-card" aria-label="Height calculator">
      <div className="calculator-card__topline">
        <span className="local-badge">Calculated on this device</span>
        <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
          Reset defaults
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="mode-picker" role="group" aria-label="Calculator mode">
            <button
              type="button"
              className={form.mode === "converter" ? "is-active" : undefined}
              aria-pressed={form.mode === "converter"}
              onClick={() => setForm((prev) => ({ ...prev, mode: "converter" }))}
            >
              Height Converter
            </button>
            <button
              type="button"
              className={form.mode === "childPredictor" ? "is-active" : undefined}
              aria-pressed={form.mode === "childPredictor"}
              onClick={() => setForm((prev) => ({ ...prev, mode: "childPredictor" }))}
            >
              Child Height Predictor
            </button>
          </div>

          {form.mode === "converter" ? (
            <>
              <div className="mode-picker" role="group" aria-label="Conversion direction">
                <button
                  type="button"
                  className={form.direction === "usToMetric" ? "is-active" : undefined}
                  aria-pressed={form.direction === "usToMetric"}
                  onClick={() => setForm((prev) => ({ ...prev, direction: "usToMetric" }))}
                >
                  ft / in → cm / m
                </button>
                <button
                  type="button"
                  className={form.direction === "metricToUs" ? "is-active" : undefined}
                  aria-pressed={form.direction === "metricToUs"}
                  onClick={() => setForm((prev) => ({ ...prev, direction: "metricToUs" }))}
                >
                  cm → ft / in
                </button>
              </div>

              <div className="input-grid">
                {form.direction === "usToMetric" ? (
                  <>
                    {renderNumberField("feet", "Feet", "ft", "Whole feet from 0 to 9")}
                    {renderNumberField("inches", "Inches", "in", "Inches from 0 to 11.99")}
                  </>
                ) : (
                  renderNumberField(
                    "centimeters",
                    "Height",
                    "cm",
                    "Height in centimeters (0.1 to 300)",
                  )
                )}
              </div>
            </>
          ) : (
            <>
              <div className="mode-picker" role="group" aria-label="Child sex">
                <button
                  type="button"
                  className={form.childSex === "boy" ? "is-active" : undefined}
                  aria-pressed={form.childSex === "boy"}
                  onClick={() => setForm((prev) => ({ ...prev, childSex: "boy" }))}
                >
                  Boy
                </button>
                <button
                  type="button"
                  className={form.childSex === "girl" ? "is-active" : undefined}
                  aria-pressed={form.childSex === "girl"}
                  onClick={() => setForm((prev) => ({ ...prev, childSex: "girl" }))}
                >
                  Girl
                </button>
              </div>

              <div className="mode-picker" role="group" aria-label="Parent height units">
                <button
                  type="button"
                  className={form.unitSystem === "us" ? "is-active" : undefined}
                  aria-pressed={form.unitSystem === "us"}
                  onClick={() => setForm((prev) => ({ ...prev, unitSystem: "us" }))}
                >
                  US (ft / in)
                </button>
                <button
                  type="button"
                  className={form.unitSystem === "metric" ? "is-active" : undefined}
                  aria-pressed={form.unitSystem === "metric"}
                  onClick={() => setForm((prev) => ({ ...prev, unitSystem: "metric" }))}
                >
                  Metric (cm)
                </button>
              </div>

              <div className="input-grid">
                {form.unitSystem === "us" ? (
                  <>
                    {renderNumberField("motherFeet", "Mother's Feet", "ft", "Mother's height feet")}
                    {renderNumberField("motherInches", "Mother's Inches", "in", "Mother's height inches")}
                    {renderNumberField("fatherFeet", "Father's Feet", "ft", "Father's height feet")}
                    {renderNumberField("fatherInches", "Father's Inches", "in", "Father's height inches")}
                  </>
                ) : (
                  <>
                    {renderNumberField("motherCm", "Mother's Height", "cm", "Mother's height in cm")}
                    {renderNumberField("fatherCm", "Father's Height", "cm", "Father's height in cm")}
                  </>
                )}
              </div>
            </>
          )}
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${calculation.ok ? " answer-panel--success" : ""}`}
            aria-live="polite"
          >
            {calculation.ok ? (
              calculation.result.mode === "converter" ? (
                <>
                  <span className="answer-panel__eyebrow">CONVERTED HEIGHT</span>
                  <div className="answer-panel__value">
                    {calculation.result.direction === "usToMetric"
                      ? `${fmt(calculation.result.centimeters, 2)} cm`
                      : `${calculation.result.feetPart} ft ${fmt(calculation.result.inchesPart, 1)} in`}
                  </div>
                  <p className="formula-caption">
                    {fmt(calculation.result.meters, 4)} m ·{" "}
                    {fmt(calculation.result.totalInches, 2)} total in
                  </p>
                  <div className="mortgage-summary-grid">
                    <div className="mortgage-stat">
                      <span>Centimeters</span>
                      <strong>{fmt(calculation.result.centimeters, 2)} cm</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Meters</span>
                      <strong>{fmt(calculation.result.meters, 4)} m</strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Feet &amp; Inches</span>
                      <strong>
                        {calculation.result.feetPart} ft {fmt(calculation.result.inchesPart, 1)} in
                      </strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Total Inches</span>
                      <strong>{fmt(calculation.result.totalInches, 2)} in</strong>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <span className="answer-panel__eyebrow">ESTIMATED ADULT HEIGHT</span>
                  <div className="answer-panel__value">
                    {calculation.result.predictedFeetPart} ft{" "}
                    {fmt(calculation.result.predictedInchesPart, 1)} in
                  </div>
                  <p className="formula-caption">
                    {fmt(calculation.result.predictedCm, 1)} cm ·{" "}
                    {fmt(calculation.result.predictedCm / 100, 3)} m
                  </p>
                  <div className="mortgage-summary-grid">
                    <div className="mortgage-stat">
                      <span>Expected Range (cm)</span>
                      <strong>
                        {fmt(calculation.result.rangeLowCm, 1)} –{" "}
                        {fmt(calculation.result.rangeHighCm, 1)} cm
                      </strong>
                    </div>
                    <div className="mortgage-stat">
                      <span>Expected Range (ft/in)</span>
                      <strong>
                        {calculation.result.rangeLowFeetPart}&apos;
                        {fmt(calculation.result.rangeLowInchesPart, 0)}&quot; –{" "}
                        {calculation.result.rangeHighFeetPart}&apos;
                        {fmt(calculation.result.rangeHighInchesPart, 0)}&quot;
                      </strong>
                    </div>
                  </div>
                </>
              )
            ) : (
              <>
                <span className="answer-panel__eyebrow">CHECK YOUR INPUT</span>
                <p className="answer-panel__error">{calculation.error}</p>
              </>
            )}
          </div>
          <p className="mortgage-disclosure">
            {form.mode === "converter"
              ? "Uses exact NIST/BIPM definition: 1 inch = 2.54 cm, 1 foot = 30.48 cm."
              : "Estimate only: Tanner mid-parental formula provides a statistical target (±8.5 cm / ±3.3 in) and is not medical advice."}
          </p>
        </div>
      </div>
    </section>
  );
}
