"use client";

import { useMemo, useState } from "react";
import {
  calculateRomanNumeral,
  type RomanField,
  type RomanInput,
  type RomanMode,
} from "@/lib/calculators/roman-numeral-converter";

const INITIAL_INPUT: RomanInput = {
  mode: "toRoman",
  integer: "1994",
  roman: "MCMXCIV",
  month: "12",
  day: "1",
  year: "2026",
};

export function RomanNumeralConverter() {
  const [form, setForm] = useState<RomanInput>(INITIAL_INPUT);
  const calculation = useMemo(() => calculateRomanNumeral(form), [form]);

  function fieldError(field: RomanField): string | undefined {
    return !calculation.ok && calculation.field === field ? calculation.error : undefined;
  }

  function renderField(field: RomanField, label: string, tooltip: string, inputMode: "numeric" | "text" = "numeric") {
    const err = fieldError(field);
    const id = `roman-${field}`;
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
            inputMode={inputMode}
            maxLength={32}
            value={form[field]}
            aria-invalid={err ? true : undefined}
            aria-describedby={`${id}-hint${err ? ` ${id}-error` : ""}`}
            onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
          />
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
    <section className="calculator-card" aria-label="Roman numeral converter">
      <div className="calculator-card__topline">
        <span className="local-badge">Calculated on this device</span>
        <button type="button" className="reset-btn" onClick={() => setForm(INITIAL_INPUT)}>
          Reset defaults
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="mode-picker" role="group" aria-label="Conversion mode">
            {(
              [
                { id: "toRoman", label: "Number → Roman" },
                { id: "toInteger", label: "Roman → Number" },
                { id: "date", label: "Date → Roman" },
              ] as { id: RomanMode; label: string }[]
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={form.mode === opt.id ? "is-active" : undefined}
                aria-pressed={form.mode === opt.id}
                onClick={() => setForm((prev) => ({ ...prev, mode: opt.id }))}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="input-grid">
            {form.mode === "toRoman" &&
              renderField("integer", "Integer (1 – 3,999)", "Enter a whole number from 1 to 3999")}
            {form.mode === "toInteger" &&
              renderField(
                "roman",
                "Roman Numeral",
                "Enter a canonical Roman numeral (I through MMMCMXCIX)",
                "text",
              )}
            {form.mode === "date" && (
              <>
                {renderField("month", "Month (1 – 12)", "Month number from 1 to 12")}
                {renderField("day", "Day (1 – 31)", "Day number from 1 to 31")}
                {renderField("year", "Year (1 – 3999)", "Year from 1 to 3999")}
              </>
            )}
          </div>
        </div>

        <div className="calculator-workbench__result">
          <div
            className={`answer-panel${calculation.ok ? " answer-panel--success" : ""}`}
            aria-live="polite"
          >
            {calculation.ok ? (
              <>
                <span className="answer-panel__eyebrow">
                  {calculation.result.mode === "toRoman"
                    ? "ROMAN NUMERAL"
                    : calculation.result.mode === "toInteger"
                      ? "ARABIC INTEGER"
                      : "ROMAN NUMERAL DATE"}
                </span>
                <div className="answer-panel__value">{calculation.result.primaryText}</div>
                <p className="formula-caption">
                  {calculation.result.parts.map((p) => `${p.roman} (${p.value})`).join(" + ")}
                </p>
              </>
            ) : (
              <>
                <span className="answer-panel__eyebrow">CHECK YOUR INPUT</span>
                <p className="answer-panel__error">{calculation.error}</p>
              </>
            )}
          </div>
          <p className="mortgage-disclosure">
            Standard subtractive Roman numerals support integers from 1 (I) to 3,999 (MMMCMXCIX).
          </p>
        </div>
      </div>
    </section>
  );
}
