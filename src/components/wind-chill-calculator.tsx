"use client";

import { useMemo, useState } from "react";
import {
  calculateWindChill,
  type TemperatureUnit,
  type WindChillField,
  type WindChillInput,
  type WindSpeedUnit,
} from "@/lib/calculators/wind-chill-calculator";

const DEFAULT_INPUT: WindChillInput = {
  temperature: "30",
  temperatureUnit: "F",
  windSpeed: "15",
  windSpeedUnit: "mph",
};

export function WindChillCalculator() {
  const [form, setForm] = useState<WindChillInput>(DEFAULT_INPUT);

  const calculation = useMemo(() => calculateWindChill(form), [form]);
  const res = calculation.ok ? calculation.result : null;

  function fieldError(key: WindChillField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function handleReset() {
    setForm(DEFAULT_INPUT);
  }

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="wind-chill-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">WEATHER · NWS WIND CHILL INDEX</p>
          <h2 id="wind-chill-calculator-heading">Enter air temperature &amp; wind speed</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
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
              <label
                htmlFor="wc-temperature"
                title="Air temperature must be 50 °F (10 °C) or lower for the NWS Wind Chill formula."
              >
                Air Temperature
              </label>
              <span className="sr-only" id="wc-temperature-hint">
                Air temperature at or below 50 degrees Fahrenheit (10 degrees Celsius).
              </span>
              <div className={`number-input${fieldError("temperature") ? " has-error" : ""}`}>
                <input
                  id="wc-temperature"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.temperature}
                  aria-describedby={`wc-temperature-hint${fieldError("temperature") ? " wc-temperature-error" : ""}`}
                  aria-invalid={fieldError("temperature") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, temperature: e.target.value }))}
                />
                <select
                  aria-label="Air temperature unit"
                  value={form.temperatureUnit}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      temperatureUnit: e.target.value as TemperatureUnit,
                    }))
                  }
                >
                  <option value="F">°F</option>
                  <option value="C">°C</option>
                  <option value="K">K</option>
                </select>
              </div>
              {fieldError("temperature") && (
                <p className="field__error" id="wc-temperature-error" role="alert">
                  {fieldError("temperature")}
                </p>
              )}
            </div>

            <div className="field">
              <label
                htmlFor="wc-windSpeed"
                title="Wind speed must be at least 3 mph (4.8 km/h) for the NWS Wind Chill formula."
              >
                Wind Speed
              </label>
              <span className="sr-only" id="wc-windSpeed-hint">
                Wind speed of at least 3 miles per hour (4.8 kilometers per hour).
              </span>
              <div className={`number-input${fieldError("windSpeed") ? " has-error" : ""}`}>
                <input
                  id="wc-windSpeed"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.windSpeed}
                  aria-describedby={`wc-windSpeed-hint${fieldError("windSpeed") ? " wc-windSpeed-error" : ""}`}
                  aria-invalid={fieldError("windSpeed") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, windSpeed: e.target.value }))}
                />
                <select
                  aria-label="Wind speed unit"
                  value={form.windSpeedUnit}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      windSpeedUnit: e.target.value as WindSpeedUnit,
                    }))
                  }
                >
                  <option value="mph">mph</option>
                  <option value="kmh">km/h</option>
                  <option value="ms">m/s</option>
                  <option value="knots">knots</option>
                </select>
              </div>
              {fieldError("windSpeed") && (
                <p className="field__error" id="wc-windSpeed-error" role="alert">
                  {fieldError("windSpeed")}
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
                <p className="answer-panel__label">NWS WIND CHILL TEMPERATURE</p>
                <p className="answer-panel__value">
                  {res.windChillF.toFixed(1)} <span>°F</span> ({res.windChillC.toFixed(1)}{" "}
                  <span>°C</span>)
                </p>
                <p className="answer-panel__explanation">
                  <strong>{res.frostbiteRisk}.</strong> {res.guidance}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> {res.formulaSummary}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Feels-Like Drop</span>
                  <strong className="mortgage-stat__value">
                    {(res.airTempF - res.windChillF).toFixed(1)} °F
                  </strong>
                  <span className="mortgage-stat__sub">Below actual air temp</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Kelvin</span>
                  <strong className="mortgage-stat__value">{res.windChillK.toFixed(2)} K</strong>
                  <span className="mortgage-stat__sub">Absolute scale</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Air Temp</span>
                  <strong className="mortgage-stat__value">
                    {res.airTempF.toFixed(1)} °F
                  </strong>
                  <span className="mortgage-stat__sub">{res.airTempC.toFixed(1)} °C</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Wind Speed</span>
                  <strong className="mortgage-stat__value">
                    {res.windSpeedMph.toFixed(1)} mph
                  </strong>
                  <span className="mortgage-stat__sub">{res.windSpeedKmh.toFixed(1)} km/h</span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">
                {!calculation.ok
                  ? calculation.error
                  : "Enter air temperature ≤ 50 °F (10 °C) and wind speed ≥ 3 mph (4.8 km/h)."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
