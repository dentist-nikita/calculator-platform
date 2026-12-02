"use client";

import { useMemo, useState } from "react";
import {
  calculateOhmsLaw,
  type CurrentUnit,
  type OhmsLawField,
  type OhmsLawInput,
  type PowerUnit,
  type ResistanceUnit,
  type VoltageUnit,
} from "@/lib/calculators/ohms-law-calculator";

const INITIAL_INPUT: OhmsLawInput = {
  voltage: "110",
  voltageUnit: "V",
  current: "0.2",
  currentUnit: "A",
  resistance: "",
  resistanceUnit: "ohm",
  power: "",
  powerUnit: "W",
};

export function OhmsLawCalculator() {
  const [form, setForm] = useState<OhmsLawInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateOhmsLaw(form), [form]);

  function updateField<K extends keyof OhmsLawInput>(key: K, value: OhmsLawInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: OhmsLawField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="ohms-law-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">ELECTRONICS · DC OHM&apos;S &amp; JOULE&apos;S LAW</p>
          <h2 id="ohms-law-calculator-heading">
            Enter any 2 known values and leave the other 2 blank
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

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label title="Voltage across the circuit element." htmlFor="ohm-voltage">
                Voltage (V)
              </label>
              <span className="sr-only" id="ohm-voltage-hint">
                Enter voltage or leave blank to solve for voltage.
              </span>
              <div className={`number-input${fieldError("voltage") ? " has-error" : ""}`}>
                <input
                  id="ohm-voltage"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  placeholder="Leave blank to solve"
                  value={form.voltage}
                  aria-invalid={fieldError("voltage") ? true : undefined}
                  aria-describedby={`ohm-voltage-hint${
                    fieldError("voltage") ? " ohm-voltage-error" : ""
                  }`}
                  onChange={(e) => updateField("voltage", e.target.value)}
                />
                <select
                  aria-label="Voltage unit"
                  value={form.voltageUnit}
                  onChange={(e) => updateField("voltageUnit", e.target.value as VoltageUnit)}
                  style={{ border: "none", background: "transparent", paddingRight: "0.25rem" }}
                >
                  <option value="V">V</option>
                  <option value="mV">mV</option>
                  <option value="kV">kV</option>
                </select>
              </div>
              {fieldError("voltage") && (
                <p className="field__error" id="ohm-voltage-error" role="alert">
                  {fieldError("voltage")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Electric current flowing through the circuit." htmlFor="ohm-current">
                Current (I)
              </label>
              <span className="sr-only" id="ohm-current-hint">
                Enter current or leave blank to solve for current.
              </span>
              <div className={`number-input${fieldError("current") ? " has-error" : ""}`}>
                <input
                  id="ohm-current"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  placeholder="Leave blank to solve"
                  value={form.current}
                  aria-invalid={fieldError("current") ? true : undefined}
                  aria-describedby={`ohm-current-hint${
                    fieldError("current") ? " ohm-current-error" : ""
                  }`}
                  onChange={(e) => updateField("current", e.target.value)}
                />
                <select
                  aria-label="Current unit"
                  value={form.currentUnit}
                  onChange={(e) => updateField("currentUnit", e.target.value as CurrentUnit)}
                  style={{ border: "none", background: "transparent", paddingRight: "0.25rem" }}
                >
                  <option value="A">A</option>
                  <option value="mA">mA</option>
                </select>
              </div>
              {fieldError("current") && (
                <p className="field__error" id="ohm-current-error" role="alert">
                  {fieldError("current")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Electrical resistance in ohms." htmlFor="ohm-resistance">
                Resistance (R)
              </label>
              <span className="sr-only" id="ohm-resistance-hint">
                Enter resistance or leave blank to solve for resistance.
              </span>
              <div className={`number-input${fieldError("resistance") ? " has-error" : ""}`}>
                <input
                  id="ohm-resistance"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  placeholder="Leave blank to solve"
                  value={form.resistance}
                  aria-invalid={fieldError("resistance") ? true : undefined}
                  aria-describedby={`ohm-resistance-hint${
                    fieldError("resistance") ? " ohm-resistance-error" : ""
                  }`}
                  onChange={(e) => updateField("resistance", e.target.value)}
                />
                <select
                  aria-label="Resistance unit"
                  value={form.resistanceUnit}
                  onChange={(e) =>
                    updateField("resistanceUnit", e.target.value as ResistanceUnit)
                  }
                  style={{ border: "none", background: "transparent", paddingRight: "0.25rem" }}
                >
                  <option value="ohm">Ω</option>
                  <option value="kohm">kΩ</option>
                  <option value="Mohm">MΩ</option>
                </select>
              </div>
              {fieldError("resistance") && (
                <p className="field__error" id="ohm-resistance-error" role="alert">
                  {fieldError("resistance")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Electrical power dissipated or delivered." htmlFor="ohm-power">
                Power (P)
              </label>
              <span className="sr-only" id="ohm-power-hint">
                Enter power or leave blank to solve for power.
              </span>
              <div className={`number-input${fieldError("power") ? " has-error" : ""}`}>
                <input
                  id="ohm-power"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  placeholder="Leave blank to solve"
                  value={form.power}
                  aria-invalid={fieldError("power") ? true : undefined}
                  aria-describedby={`ohm-power-hint${
                    fieldError("power") ? " ohm-power-error" : ""
                  }`}
                  onChange={(e) => updateField("power", e.target.value)}
                />
                <select
                  aria-label="Power unit"
                  value={form.powerUnit}
                  onChange={(e) => updateField("powerUnit", e.target.value as PowerUnit)}
                  style={{ border: "none", background: "transparent", paddingRight: "0.25rem" }}
                >
                  <option value="W">W</option>
                  <option value="mW">mW</option>
                  <option value="kW">kW</option>
                </select>
              </div>
              {fieldError("power") && (
                <p className="field__error" id="ohm-power-error" role="alert">
                  {fieldError("power")}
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
                <p className="answer-panel__label">SOLVED FROM {res.knownPair.toUpperCase()}</p>
                <p className="answer-panel__value">
                  {res.resistanceDisplay} <span>· {res.powerDisplay}</span>
                </p>
                <p className="answer-panel__explanation">
                  V = <strong>{res.voltageDisplay}</strong> · I ={" "}
                  <strong>{res.currentDisplay}</strong> · R ={" "}
                  <strong>{res.resistanceDisplay}</strong> · P ={" "}
                  <strong>{res.powerDisplay}</strong>
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula:</span>
                {res.formulaSummary}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Voltage (V)</span>
                  <strong className="mortgage-stat__value">{res.voltageDisplay}</strong>
                  <span className="mortgage-stat__sub">DC / resistive RMS</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Current (I)</span>
                  <strong className="mortgage-stat__value">{res.currentDisplay}</strong>
                  <span className="mortgage-stat__sub">I = V ÷ R</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Resistance (R)</span>
                  <strong className="mortgage-stat__value">{res.resistanceDisplay}</strong>
                  <span className="mortgage-stat__sub">R = V ÷ I</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Power (P)</span>
                  <strong className="mortgage-stat__value">{res.powerDisplay}</strong>
                  <span className="mortgage-stat__sub">P = V × I</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter any 2 known values and leave 2 blank."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
