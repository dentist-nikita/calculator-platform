"use client";

import { useMemo, useState } from "react";
import {
  calculateHeatIndex,
  type HeatIndexField,
  type HeatIndexInput,
  type HeatIndexMode,
  type TemperatureUnit,
} from "@/lib/calculators/heat-index-calculator";

const DEFAULT_INPUT: HeatIndexInput = {
  mode: "rh",
  temperature: "90",
  temperatureUnit: "F",
  relativeHumidity: "65",
  dewPoint: "76",
  dewPointUnit: "F",
};

export function HeatIndexCalculator() {
  const [form, setForm] = useState<HeatIndexInput>(DEFAULT_INPUT);

  const calculation = useMemo(() => calculateHeatIndex(form), [form]);
  const res = calculation.ok ? calculation.result : null;

  function fieldError(key: HeatIndexField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function handleReset() {
    setForm(DEFAULT_INPUT);
  }

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="heat-index-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">WEATHER · NWS ROTHFUSZ HEAT INDEX</p>
          <h2 id="heat-index-calculator-heading">Enter temperature &amp; humidity</h2>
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

      <div className="mode-picker" role="group" aria-label="Humidity input method">
        <button
          type="button"
          className={form.mode === "rh" ? "is-active" : ""}
          onClick={() => setForm((prev) => ({ ...prev, mode: "rh" as HeatIndexMode }))}
        >
          Relative Humidity (%)
        </button>
        <button
          type="button"
          className={form.mode === "dewpoint" ? "is-active" : ""}
          onClick={() => setForm((prev) => ({ ...prev, mode: "dewpoint" as HeatIndexMode }))}
        >
          Dew Point Temperature
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                htmlFor="hi-temperature"
                title="Air temperature must be at least 80 °F (26.7 °C) for the NWS Heat Index equation."
              >
                Air Temperature
              </label>
              <span className="sr-only" id="hi-temperature-hint">
                Air temperature of at least 80 degrees Fahrenheit (26.7 degrees Celsius).
              </span>
              <div className={`number-input${fieldError("temperature") ? " has-error" : ""}`}>
                <input
                  id="hi-temperature"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.temperature}
                  aria-describedby={`hi-temperature-hint${fieldError("temperature") ? " hi-temperature-error" : ""}`}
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
                <p className="field__error" id="hi-temperature-error" role="alert">
                  {fieldError("temperature")}
                </p>
              )}
            </div>

            {form.mode === "rh" ? (
              <div className="field">
                <label
                  htmlFor="hi-rh"
                  title="Relative humidity between 40% and 100% for NWS Rothfusz Heat Index."
                >
                  Relative Humidity (%)
                </label>
                <span className="sr-only" id="hi-rh-hint">
                  Relative humidity percentage between 40 and 100.
                </span>
                <div
                  className={`number-input${fieldError("relativeHumidity") ? " has-error" : ""}`}
                >
                  <input
                    id="hi-rh"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.relativeHumidity}
                    aria-describedby={`hi-rh-hint${fieldError("relativeHumidity") ? " hi-rh-error" : ""}`}
                    aria-invalid={fieldError("relativeHumidity") ? true : undefined}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, relativeHumidity: e.target.value }))
                    }
                  />
                  <span className="number-input__suffix">%</span>
                </div>
                {fieldError("relativeHumidity") && (
                  <p className="field__error" id="hi-rh-error" role="alert">
                    {fieldError("relativeHumidity")}
                  </p>
                )}
              </div>
            ) : (
              <div className="field">
                <label
                  htmlFor="hi-dewPoint"
                  title="Dew point temperature cannot exceed air temperature."
                >
                  Dew Point Temperature
                </label>
                <span className="sr-only" id="hi-dewPoint-hint">
                  Dew point temperature at or below the air temperature.
                </span>
                <div className={`number-input${fieldError("dewPoint") ? " has-error" : ""}`}>
                  <input
                    id="hi-dewPoint"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.dewPoint}
                    aria-describedby={`hi-dewPoint-hint${fieldError("dewPoint") ? " hi-dewPoint-error" : ""}`}
                    aria-invalid={fieldError("dewPoint") ? true : undefined}
                    onChange={(e) => setForm((prev) => ({ ...prev, dewPoint: e.target.value }))}
                  />
                  <select
                    aria-label="Dew point temperature unit"
                    value={form.dewPointUnit}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        dewPointUnit: e.target.value as TemperatureUnit,
                      }))
                    }
                  >
                    <option value="F">°F</option>
                    <option value="C">°C</option>
                    <option value="K">K</option>
                  </select>
                </div>
                {fieldError("dewPoint") && (
                  <p className="field__error" id="hi-dewPoint-error" role="alert">
                    {fieldError("dewPoint")}
                  </p>
                )}
              </div>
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
                <p className="answer-panel__label">NWS HEAT INDEX (APPARENT TEMP)</p>
                <p className="answer-panel__value">
                  {res.heatIndexF.toFixed(1)} <span>°F</span> ({res.heatIndexC.toFixed(1)}{" "}
                  <span>°C</span>)
                </p>
                <p className="answer-panel__explanation">
                  <strong>{res.cautionLevel}:</strong> {res.guidance}
                </p>
              </div>
              <p className="formula-caption">
                <span>Model</span> {res.formulaSummary}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Heat Gain</span>
                  <strong className="mortgage-stat__value">
                    +{(res.heatIndexF - res.airTempF).toFixed(1)} °F
                  </strong>
                  <span className="mortgage-stat__sub">Above air temperature</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Relative Humidity</span>
                  <strong className="mortgage-stat__value">
                    {res.relativeHumidity.toFixed(1)}%
                  </strong>
                  <span className="mortgage-stat__sub">Effective RH</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Dew Point</span>
                  <strong className="mortgage-stat__value">
                    {res.dewPointF.toFixed(1)} °F
                  </strong>
                  <span className="mortgage-stat__sub">{res.dewPointC.toFixed(1)} °C</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Kelvin</span>
                  <strong className="mortgage-stat__value">{res.heatIndexK.toFixed(2)} K</strong>
                  <span className="mortgage-stat__sub">Absolute scale</span>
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
                  : "Enter air temperature ≥ 80 °F (26.7 °C) and relative humidity ≥ 40%."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
