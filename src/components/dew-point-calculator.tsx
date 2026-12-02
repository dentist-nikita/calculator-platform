"use client";

import { useMemo, useState } from "react";
import {
  calculateDewPoint,
  type DewPointField,
  type DewPointInput,
  type DewPointMode,
  type TemperatureUnit,
} from "@/lib/calculators/dew-point-calculator";

const DEFAULT_INPUT: DewPointInput = {
  mode: "dewpoint",
  temperature: "72",
  temperatureUnit: "F",
  relativeHumidity: "60",
  dewPoint: "57",
  dewPointUnit: "F",
};

export function DewPointCalculator() {
  const [form, setForm] = useState<DewPointInput>(DEFAULT_INPUT);

  const calculation = useMemo(() => calculateDewPoint(form), [form]);
  const res = calculation.ok ? calculation.result : null;

  function fieldError(key: DewPointField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function handleReset() {
    setForm(DEFAULT_INPUT);
  }

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="dew-point-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">WEATHER · MAGNUS-TETENS DEW POINT</p>
          <h2 id="dew-point-calculator-heading">Enter temperature &amp; humidity</h2>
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

      <div className="mode-picker" role="group" aria-label="Solve mode">
        <button
          type="button"
          className={form.mode === "dewpoint" ? "is-active" : ""}
          onClick={() => setForm((prev) => ({ ...prev, mode: "dewpoint" as DewPointMode }))}
        >
          Find Dew Point
        </button>
        <button
          type="button"
          className={form.mode === "humidity" ? "is-active" : ""}
          onClick={() => setForm((prev) => ({ ...prev, mode: "humidity" as DewPointMode }))}
        >
          Find Relative Humidity
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label
                htmlFor="dp-temperature"
                title="Air temperature between -45 °C (-49 °F) and 60 °C (140 °F)."
              >
                Air Temperature
              </label>
              <span className="sr-only" id="dp-temperature-hint">
                Air temperature between minus 45 and 60 degrees Celsius.
              </span>
              <div className={`number-input${fieldError("temperature") ? " has-error" : ""}`}>
                <input
                  id="dp-temperature"
                  type="text"
                  inputMode="decimal"
                  maxLength={32}
                  value={form.temperature}
                  aria-describedby={`dp-temperature-hint${fieldError("temperature") ? " dp-temperature-error" : ""}`}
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
                <p className="field__error" id="dp-temperature-error" role="alert">
                  {fieldError("temperature")}
                </p>
              )}
            </div>

            {form.mode === "dewpoint" ? (
              <div className="field">
                <label
                  htmlFor="dp-rh"
                  title="Relative humidity percentage greater than 0% up to 100%."
                >
                  Relative Humidity (%)
                </label>
                <span className="sr-only" id="dp-rh-hint">
                  Relative humidity percentage between 0.1 and 100.
                </span>
                <div
                  className={`number-input${fieldError("relativeHumidity") ? " has-error" : ""}`}
                >
                  <input
                    id="dp-rh"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.relativeHumidity}
                    aria-describedby={`dp-rh-hint${fieldError("relativeHumidity") ? " dp-rh-error" : ""}`}
                    aria-invalid={fieldError("relativeHumidity") ? true : undefined}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, relativeHumidity: e.target.value }))
                    }
                  />
                  <span className="number-input__suffix">%</span>
                </div>
                {fieldError("relativeHumidity") && (
                  <p className="field__error" id="dp-rh-error" role="alert">
                    {fieldError("relativeHumidity")}
                  </p>
                )}
              </div>
            ) : (
              <div className="field">
                <label
                  htmlFor="dp-dewPoint"
                  title="Dew point temperature at or below the air temperature."
                >
                  Dew Point Temperature
                </label>
                <span className="sr-only" id="dp-dewPoint-hint">
                  Dew point temperature at or below air temperature.
                </span>
                <div className={`number-input${fieldError("dewPoint") ? " has-error" : ""}`}>
                  <input
                    id="dp-dewPoint"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.dewPoint}
                    aria-describedby={`dp-dewPoint-hint${fieldError("dewPoint") ? " dp-dewPoint-error" : ""}`}
                    aria-invalid={fieldError("dewPoint") ? true : undefined}
                    onChange={(e) => setForm((prev) => ({ ...prev, dewPoint: e.target.value }))}
                  />
                  <select
                    aria-label="Dew point unit"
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
                  <p className="field__error" id="dp-dewPoint-error" role="alert">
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
                <p className="answer-panel__label">
                  {form.mode === "dewpoint" ? "DEW POINT TEMPERATURE" : "RELATIVE HUMIDITY"}
                </p>
                <p className="answer-panel__value">
                  {form.mode === "dewpoint" ? (
                    <>
                      {res.dewPointF.toFixed(1)} <span>°F</span> ({res.dewPointC.toFixed(1)}{" "}
                      <span>°C</span>)
                    </>
                  ) : (
                    <>
                      {res.relativeHumidity.toFixed(1)} <span>%</span>
                    </>
                  )}
                </p>
                <p className="answer-panel__explanation">
                  Comfort level: <strong>{res.comfortBand}</strong>.
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> {res.formulaSummary}
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Dew Point</span>
                  <strong className="mortgage-stat__value">
                    {res.dewPointF.toFixed(1)} °F
                  </strong>
                  <span className="mortgage-stat__sub">{res.dewPointC.toFixed(1)} °C</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Relative Humidity</span>
                  <strong className="mortgage-stat__value">
                    {res.relativeHumidity.toFixed(1)}%
                  </strong>
                  <span className="mortgage-stat__sub">Air saturation</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Vapor Pressure</span>
                  <strong className="mortgage-stat__value">
                    {res.actualVaporPressureHpa.toFixed(2)} hPa
                  </strong>
                  <span className="mortgage-stat__sub">
                    Sat: {res.saturationVaporPressureHpa.toFixed(2)} hPa
                  </span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Kelvin</span>
                  <strong className="mortgage-stat__value">{res.dewPointK.toFixed(2)} K</strong>
                  <span className="mortgage-stat__sub">Dew point absolute</span>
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
                  : "Enter valid air temperature and humidity or dew point."}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
