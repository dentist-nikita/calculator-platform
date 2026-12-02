"use client";

import { useMemo, useState } from "react";
import {
  APPLIANCE_PRESETS,
  calculateElectricity,
  type ElectricityField,
  type ElectricityInput,
  type PowerInputUnit,
} from "@/lib/calculators/electricity-calculator";

const INITIAL_INPUT: ElectricityInput = {
  power: "1000",
  powerUnit: "W",
  hoursPerDay: "4",
  ratePerKwh: "0.16",
  daysPerMonth: "30",
};

export function ElectricityCalculator() {
  const [presetId, setPresetId] = useState<string>("custom");
  const [form, setForm] = useState<ElectricityInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateElectricity(form), [form]);

  function updateField<K extends keyof ElectricityInput>(key: K, value: ElectricityInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handlePresetChange(id: string) {
    setPresetId(id);
    const preset = APPLIANCE_PRESETS.find((p) => p.id === id);
    if (preset) {
      setForm((prev) => ({
        ...prev,
        power: preset.watts,
        powerUnit: "W",
        hoursPerDay: preset.hoursPerDay,
      }));
    }
  }

  function fieldError(key: ElectricityField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="electricity-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">ENERGY &amp; COST · KILOWATT-HOUR (KWH) BILLING</p>
          <h2 id="electricity-calculator-heading">
            Estimate daily, monthly, and annual electricity usage and cost
          </h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button
            type="button"
            className="reset-btn"
            onClick={() => {
              setPresetId("custom");
              setForm(INITIAL_INPUT);
            }}
          >
            Reset defaults
          </button>
        </div>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field" style={{ gridColumn: "1 / -1" }}>
              <label title="Optional preset to prefill typical US appliance wattage." htmlFor="elec-preset">
                Appliance preset (optional)
              </label>
              <span className="sr-only" id="elec-preset-hint">
                Optionally select a common appliance to populate wattage and daily usage.
              </span>
              <select
                id="elec-preset"
                value={presetId}
                aria-describedby="elec-preset-hint"
                onChange={(e) => handlePresetChange(e.target.value)}
              >
                {APPLIANCE_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label title="Appliance power draw in watts (W) or kilowatts (kW)." htmlFor="elec-power">
                Power draw
              </label>
              <span className="sr-only" id="elec-power-hint">
                Enter appliance power draw in watts or kilowatts.
              </span>
              <div className={`number-input${fieldError("power") ? " has-error" : ""}`}>
                <input
                  id="elec-power"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.power}
                  aria-invalid={fieldError("power") ? true : undefined}
                  aria-describedby={`elec-power-hint${
                    fieldError("power") ? " elec-power-error" : ""
                  }`}
                  onChange={(e) => {
                    setPresetId("custom");
                    updateField("power", e.target.value);
                  }}
                />
                <select
                  aria-label="Power unit"
                  value={form.powerUnit}
                  onChange={(e) => updateField("powerUnit", e.target.value as PowerInputUnit)}
                  style={{ border: "none", background: "transparent", paddingRight: "0.25rem" }}
                >
                  <option value="W">W</option>
                  <option value="kW">kW</option>
                </select>
              </div>
              {fieldError("power") && (
                <p className="field__error" id="elec-power-error" role="alert">
                  {fieldError("power")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Average hours per day the device runs (0–24)." htmlFor="elec-hours">
                Usage per day
              </label>
              <span className="sr-only" id="elec-hours-hint">
                Enter hours of operation per day from 0 to 24.
              </span>
              <div className={`number-input${fieldError("hoursPerDay") ? " has-error" : ""}`}>
                <input
                  id="elec-hours"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.hoursPerDay}
                  aria-invalid={fieldError("hoursPerDay") ? true : undefined}
                  aria-describedby={`elec-hours-hint${
                    fieldError("hoursPerDay") ? " elec-hours-error" : ""
                  }`}
                  onChange={(e) => updateField("hoursPerDay", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  hrs/day
                </span>
              </div>
              {fieldError("hoursPerDay") && (
                <p className="field__error" id="elec-hours-error" role="alert">
                  {fieldError("hoursPerDay")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Utility electricity tariff in US dollars per kWh." htmlFor="elec-rate">
                Electricity rate
              </label>
              <span className="sr-only" id="elec-rate-hint">
                Enter electricity rate in dollars per kilowatt-hour.
              </span>
              <div className={`number-input${fieldError("ratePerKwh") ? " has-error" : ""}`}>
                <input
                  id="elec-rate"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.ratePerKwh}
                  aria-invalid={fieldError("ratePerKwh") ? true : undefined}
                  aria-describedby={`elec-rate-hint${
                    fieldError("ratePerKwh") ? " elec-rate-error" : ""
                  }`}
                  onChange={(e) => updateField("ratePerKwh", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  $/kWh
                </span>
              </div>
              {fieldError("ratePerKwh") && (
                <p className="field__error" id="elec-rate-error" role="alert">
                  {fieldError("ratePerKwh")}
                </p>
              )}
            </div>

            <div className="field">
              <label title="Billing cycle length in days (default 30)." htmlFor="elec-days">
                Days per month
              </label>
              <span className="sr-only" id="elec-days-hint">
                Enter number of days per billing month from 1 to 31.
              </span>
              <div className={`number-input${fieldError("daysPerMonth") ? " has-error" : ""}`}>
                <input
                  id="elec-days"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.daysPerMonth}
                  aria-invalid={fieldError("daysPerMonth") ? true : undefined}
                  aria-describedby={`elec-days-hint${
                    fieldError("daysPerMonth") ? " elec-days-error" : ""
                  }`}
                  onChange={(e) => updateField("daysPerMonth", e.target.value)}
                />
                <span className="number-input__suffix" aria-hidden="true">
                  days
                </span>
              </div>
              {fieldError("daysPerMonth") && (
                <p className="field__error" id="elec-days-error" role="alert">
                  {fieldError("daysPerMonth")}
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
                <p className="answer-panel__label">ESTIMATED MONTHLY ELECTRICITY COST</p>
                <p className="answer-panel__value">
                  ${res.monthlyCost.toFixed(2)}{" "}
                  <span>· {res.monthlyKwh.toFixed(1)} kWh/mo</span>
                </p>
                <p className="answer-panel__explanation">
                  Daily: <strong>${res.dailyCost.toFixed(2)}</strong> ({res.dailyKwh.toFixed(2)}{" "}
                  kWh) · Annual: <strong>${res.annualCost.toFixed(2)}</strong> (
                  {res.annualKwh.toFixed(0)} kWh)
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula:</span>
                {res.formulaSummary}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Daily usage</span>
                  <strong className="mortgage-stat__value">{res.dailyKwh.toFixed(2)} kWh</strong>
                  <span className="mortgage-stat__sub">${res.dailyCost.toFixed(2)} / day</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Monthly usage</span>
                  <strong className="mortgage-stat__value">{res.monthlyKwh.toFixed(1)} kWh</strong>
                  <span className="mortgage-stat__sub">${res.monthlyCost.toFixed(2)} / mo</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Annual usage</span>
                  <strong className="mortgage-stat__value">{res.annualKwh.toFixed(0)} kWh</strong>
                  <span className="mortgage-stat__sub">${res.annualCost.toFixed(2)} / yr</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter valid power, usage hours, and electricity rate."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
