"use client";

import { useMemo, useState } from "react";
import {
  calculateLove,
  type LoveField,
  type LoveInput,
} from "@/lib/calculators/love-calculator";

const DEFAULT_INPUT: LoveInput = {
  nameOne: "Alex",
  nameTwo: "Jordan",
};

export function LoveCalculator() {
  const [form, setForm] = useState<LoveInput>(DEFAULT_INPUT);

  const calculation = useMemo(() => calculateLove(form), [form]);
  const res = calculation.ok ? calculation.result : null;

  function fieldError(key: LoveField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function handleReset() {
    setForm(DEFAULT_INPUT);
  }

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="love-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">ENTERTAINMENT · NOVELTY COMPATIBILITY TOY</p>
          <h2 id="love-calculator-heading">Enter two names (just for fun)</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Local-only · Never stored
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
              <label htmlFor="love-nameOne" title="First person's name (max 32 characters).">
                First Name
              </label>
              <span className="sr-only" id="love-nameOne-hint">
                First name, up to 32 characters, processed locally only.
              </span>
              <div className={`number-input${fieldError("nameOne") ? " has-error" : ""}`}>
                <input
                  id="love-nameOne"
                  type="text"
                  inputMode="text"
                  maxLength={32}
                  value={form.nameOne}
                  aria-describedby={`love-nameOne-hint${fieldError("nameOne") ? " love-nameOne-error" : ""}`}
                  aria-invalid={fieldError("nameOne") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, nameOne: e.target.value }))}
                />
              </div>
              {fieldError("nameOne") && (
                <p className="field__error" id="love-nameOne-error" role="alert">
                  {fieldError("nameOne")}
                </p>
              )}
            </div>

            <div className="field">
              <label htmlFor="love-nameTwo" title="Second person's name (max 32 characters).">
                Second Name
              </label>
              <span className="sr-only" id="love-nameTwo-hint">
                Second name, up to 32 characters, processed locally only.
              </span>
              <div className={`number-input${fieldError("nameTwo") ? " has-error" : ""}`}>
                <input
                  id="love-nameTwo"
                  type="text"
                  inputMode="text"
                  maxLength={32}
                  value={form.nameTwo}
                  aria-describedby={`love-nameTwo-hint${fieldError("nameTwo") ? " love-nameTwo-error" : ""}`}
                  aria-invalid={fieldError("nameTwo") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, nameTwo: e.target.value }))}
                />
              </div>
              {fieldError("nameTwo") && (
                <p className="field__error" id="love-nameTwo-error" role="alert">
                  {fieldError("nameTwo")}
                </p>
              )}
            </div>
          </div>

          <p className="mortgage-disclosure">
            <strong>Entertainment-only disclaimer:</strong> This tool uses a deterministic local
            string hash purely for lighthearted fun. It has no scientific, psychological, or
            predictive validity, and names are never transmitted or saved.
          </p>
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
                  PLAYFUL SCORE · {res.nameOneClean} &amp; {res.nameTwoClean}
                </p>
                <p className="answer-panel__value">
                  {res.scorePercent}
                  <span>%</span>
                </p>
                <p className="answer-panel__explanation">
                  <strong>{res.tierLabel}:</strong> {res.playfulNote}
                </p>
              </div>
              <p className="formula-caption">
                <span>Method</span> Order-independent local FNV-1a hash modulo 101
                (entertainment-only).
              </p>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter two names to generate a playful score."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
