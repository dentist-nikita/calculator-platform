"use client";

import { useMemo, useState } from "react";
import {
  convertShoeSize,
  getShoeTable,
  type ShoeCategory,
  type ShoeSizeInput,
  type ShoeSystem,
} from "@/lib/calculators/shoe-size-conversion";

const INITIAL_INPUT: ShoeSizeInput = {
  category: "men",
  fromSystem: "us",
  size: "9",
};

export function ShoeSizeConversion() {
  const [form, setForm] = useState<ShoeSizeInput>(INITIAL_INPUT);

  const calculation = useMemo(() => convertShoeSize(form), [form]);
  const table = useMemo(() => getShoeTable(form.category), [form.category]);

  function updateField<K extends keyof ShoeSizeInput>(key: K, value: ShoeSizeInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleCategoryChange(category: ShoeCategory) {
    const defaultSize = category === "youth" ? "4" : category === "women" ? "8" : "9";
    setForm({ category, fromSystem: "us", size: defaultSize });
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="shoe-size-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">SIZING REFERENCE · ISO/TS 19407 MONDOPOINT</p>
          <h2 id="shoe-size-heading">
            Convert US, UK, EU, and Mondopoint (cm) shoe sizes
          </h2>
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

      <div className="mode-picker" role="group" aria-label="Shoe size category">
        {(
          [
            { id: "men", label: "Men's" },
            { id: "women", label: "Women's" },
            { id: "youth", label: "Youth (Big Kids)" },
          ] as Array<{ id: ShoeCategory; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`mode-picker__button${form.category === item.id ? " is-active" : ""}`}
            aria-pressed={form.category === item.id}
            onClick={() => handleCategoryChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Choose the sizing system you are converting from." htmlFor="shoe-system">
                Input system
              </label>
              <span className="sr-only" id="shoe-system-hint">
                Select US, UK, EU, or Mondopoint cm as your starting size system.
              </span>
              <select
                id="shoe-system"
                value={form.fromSystem}
                aria-describedby="shoe-system-hint"
                onChange={(e) => updateField("fromSystem", e.target.value as ShoeSystem)}
              >
                <option value="us">US / Canada</option>
                <option value="uk">UK</option>
                <option value="eu">EU (Continental)</option>
                <option value="cm">Mondopoint / cm</option>
              </select>
            </div>

            <div className="field">
              <label title="Enter your shoe size or foot length in cm." htmlFor="shoe-size">
                Size / length
              </label>
              <span className="sr-only" id="shoe-size-hint">
                Enter numeric shoe size or foot length in centimeters.
              </span>
              <div className={`number-input${!calculation.ok ? " has-error" : ""}`}>
                <input
                  id="shoe-size"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.size}
                  aria-invalid={!calculation.ok ? true : undefined}
                  aria-describedby={`shoe-size-hint${!calculation.ok ? " shoe-size-error" : ""}`}
                  onChange={(e) => updateField("size", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  {form.fromSystem.toUpperCase()}
                </span>
              </div>
              {!calculation.ok && (
                <p className="field__error" id="shoe-size-error" role="alert">
                  {calculation.error}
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
                <p className="answer-panel__label">EQUIVALENT SHOE SIZES ({res.category.toUpperCase()})</p>
                <p className="answer-panel__value">
                  US {res.matched.us} <span>· UK {res.matched.uk} · EU {res.matched.eu}</span>
                </p>
                <p className="answer-panel__explanation">
                  Mondopoint foot length: <strong>{res.matched.cm.toFixed(1)} cm</strong> (
                  {res.inches.toFixed(2)} in).{" "}
                  {!res.isExact && "Matched to nearest standard half-size. "}
                  Brand lasts vary; verify against manufacturer charts when between sizes.
                </p>
              </div>

              <p className="formula-caption">
                <span>Standard:</span>
                {res.formulaSummary}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">US / Canada</span>
                  <strong className="mortgage-stat__value">{res.matched.us}</strong>
                  <span className="mortgage-stat__sub">{res.category}</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">UK</span>
                  <strong className="mortgage-stat__value">{res.matched.uk}</strong>
                  <span className="mortgage-stat__sub">Brannock equiv.</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">EU / Mondopoint</span>
                  <strong className="mortgage-stat__value">EU {res.matched.eu}</strong>
                  <span className="mortgage-stat__sub">{res.matched.cm.toFixed(1)} cm</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : "Enter a valid shoe size."}
              </p>
            </div>
          )}
        </div>
      </div>

      <details style={{ marginTop: "1rem" }}>
        <summary style={{ cursor: "pointer", fontWeight: 600 }}>
          View full {form.category === "men" ? "Men's" : form.category === "women" ? "Women's" : "Youth"} reference chart
        </summary>
        <div className="table-scroll" style={{ marginTop: "0.75rem" }}>
          <table className="schedule-table">
            <thead>
              <tr>
                <th>US</th>
                <th>UK</th>
                <th>EU</th>
                <th>Mondopoint (cm)</th>
              </tr>
            </thead>
            <tbody>
              {table.map((row) => (
                <tr key={`${row.us}-${row.cm}`}>
                  <td>{row.us}</td>
                  <td>{row.uk}</td>
                  <td>{row.eu}</td>
                  <td>{row.cm.toFixed(1)} cm</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
