"use client";

import { useMemo, useState } from "react";
import {
  calculateBtu,
  type BtuAreaUnit,
  type BtuClimate,
  type BtuField,
  type BtuInput,
  type BtuInsulation,
  type BtuLengthUnit,
  type BtuMode,
  type BtuRoomType,
  type BtuSunExposure,
  type BtuTempUnit,
} from "@/lib/calculators/btu-calculator";

const INITIAL_INPUT: BtuInput = {
  mode: "ac",
  roomArea: "300",
  areaUnit: "sqft",
  ceilingHeight: "8",
  heightUnit: "ft",
  people: "2",
  roomType: "bedroom",
  insulation: "average",
  sunExposure: "average",
  climate: "average",
  roomWidth: "15",
  widthUnit: "ft",
  roomLength: "20",
  lengthUnit: "ft",
  generalHeight: "8",
  generalHeightUnit: "ft",
  generalInsulation: "average",
  tempDelta: "30",
  tempUnit: "F",
};

export function BtuCalculator() {
  const [form, setForm] = useState<BtuInput>(INITIAL_INPUT);

  const calculation = useMemo(() => calculateBtu(form), [form]);

  function updateField<K extends keyof BtuInput>(key: K, value: BtuInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function fieldError(key: BtuField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  const res = calculation.ok ? calculation.result : null;
  const nf = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
  const decNf = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="btu-calc-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">HOUSING &amp; BUILDING · HVAC SIZING</p>
          <h2 id="btu-calc-heading">Estimate cooling or heating BTU/hr</h2>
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

      <div className="mode-picker" role="group" aria-label="BTU calculation mode">
        {(
          [
            ["ac", "Room AC BTU Sizing"],
            ["general", "General Heating / Cooling BTU"],
          ] as [BtuMode, string][]
        ).map(([modeKey, label]) => (
          <button
            key={modeKey}
            type="button"
            className={`mode-picker__button${form.mode === modeKey ? " is-active" : ""}`}
            aria-pressed={form.mode === modeKey}
            onClick={() => updateField("mode", modeKey)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          {form.mode === "ac" ? (
            <>
              <div className="input-grid">
                <div className="field">
                  <label title="Floor area of the room or space." htmlFor="btu-roomArea">
                    Room Area
                  </label>
                  <span className="sr-only" id="btu-roomArea-hint">
                    Floor area of the room in square feet or square meters.
                  </span>
                  <div className={`number-input${fieldError("roomArea") ? " has-error" : ""}`}>
                    <input
                      id="btu-roomArea"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.roomArea}
                      aria-describedby={`btu-roomArea-hint${fieldError("roomArea") ? " btu-roomArea-err" : ""}`}
                      aria-invalid={fieldError("roomArea") ? true : undefined}
                      onChange={(e) => updateField("roomArea", e.target.value)}
                    />
                    <select
                      aria-label="Room area unit"
                      value={form.areaUnit}
                      onChange={(e) => updateField("areaUnit", e.target.value as BtuAreaUnit)}
                    >
                      <option value="sqft">sq ft</option>
                      <option value="sqm">sq m</option>
                    </select>
                  </div>
                  {fieldError("roomArea") && (
                    <p className="field__error" id="btu-roomArea-err" role="alert">
                      {fieldError("roomArea")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Ceiling height; ceilings above 8 ft scale up cooling load." htmlFor="btu-ceilingHeight">
                    Ceiling Height
                  </label>
                  <span className="sr-only" id="btu-ceilingHeight-hint">
                    Ceiling height in feet or meters.
                  </span>
                  <div className={`number-input${fieldError("ceilingHeight") ? " has-error" : ""}`}>
                    <input
                      id="btu-ceilingHeight"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      value={form.ceilingHeight}
                      aria-describedby={`btu-ceilingHeight-hint${fieldError("ceilingHeight") ? " btu-ceilingHeight-err" : ""}`}
                      aria-invalid={fieldError("ceilingHeight") ? true : undefined}
                      onChange={(e) => updateField("ceilingHeight", e.target.value)}
                    />
                    <select
                      aria-label="Ceiling height unit"
                      value={form.heightUnit}
                      onChange={(e) => updateField("heightUnit", e.target.value as BtuLengthUnit)}
                    >
                      <option value="ft">ft</option>
                      <option value="m">m</option>
                    </select>
                  </div>
                  {fieldError("ceilingHeight") && (
                    <p className="field__error" id="btu-ceilingHeight-err" role="alert">
                      {fieldError("ceilingHeight")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Adds 600 BTU/hr per person above 2 regular occupants." htmlFor="btu-people">
                    Regular Occupants
                  </label>
                  <span className="sr-only" id="btu-people-hint">
                    Number of people regularly inside the room.
                  </span>
                  <div className={`number-input${fieldError("people") ? " has-error" : ""}`}>
                    <input
                      id="btu-people"
                      type="text"
                      inputMode="numeric"
                      maxLength={32}
                      value={form.people}
                      aria-describedby={`btu-people-hint${fieldError("people") ? " btu-people-err" : ""}`}
                      aria-invalid={fieldError("people") ? true : undefined}
                      onChange={(e) => updateField("people", e.target.value)}
                    />
                  </div>
                  {fieldError("people") && (
                    <p className="field__error" id="btu-people-err" role="alert">
                      {fieldError("people")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label title="Kitchens add 4,000 BTU/hr for appliance heat." htmlFor="btu-roomType">
                    Room Type
                  </label>
                  <span className="sr-only" id="btu-roomType-hint">
                    Select room type such as bedroom, living room, kitchen, or entire house.
                  </span>
                  <div className="number-input">
                    <select
                      id="btu-roomType"
                      value={form.roomType}
                      aria-describedby="btu-roomType-hint"
                      onChange={(e) => updateField("roomType", e.target.value as BtuRoomType)}
                    >
                      <option value="bedroom">Bedroom</option>
                      <option value="living">Living Room</option>
                      <option value="kitchen">Kitchen (+4,000 BTU)</option>
                      <option value="house">Entire Floor / House</option>
                    </select>
                  </div>
                </div>
              </div>

              <details className="mortgage-disclosure">
                <summary>Insulation, sun exposure &amp; climate adjustments</summary>
                <div className="mortgage-disclosure__body">
                  <div className="input-grid">
                    <div className="field">
                      <label title="Building envelope & window sealing quality." htmlFor="btu-insulation">
                        Insulation Condition
                      </label>
                      <span className="sr-only" id="btu-insulation-hint">
                        Select good, average, or poor insulation condition.
                      </span>
                      <div className="number-input">
                        <select
                          id="btu-insulation"
                          value={form.insulation}
                          aria-describedby="btu-insulation-hint"
                          onChange={(e) => updateField("insulation", e.target.value as BtuInsulation)}
                        >
                          <option value="good">Good (−10%)</option>
                          <option value="average">Average (baseline)</option>
                          <option value="poor">Poor (+15%)</option>
                        </select>
                      </div>
                    </div>

                    <div className="field">
                      <label title="Direct sunlight on windows and walls." htmlFor="btu-sun">
                        Sun Exposure
                      </label>
                      <span className="sr-only" id="btu-sun-hint">
                        Select heavily shaded, average, or very sunny exposure.
                      </span>
                      <div className="number-input">
                        <select
                          id="btu-sun"
                          value={form.sunExposure}
                          aria-describedby="btu-sun-hint"
                          onChange={(e) => updateField("sunExposure", e.target.value as BtuSunExposure)}
                        >
                          <option value="shaded">Heavily Shaded (−10%)</option>
                          <option value="average">Average (baseline)</option>
                          <option value="sunny">Very Sunny (+10%)</option>
                        </select>
                      </div>
                    </div>

                    <div className="field">
                      <label title="Local summer climate zone." htmlFor="btu-climate">
                        Climate Zone
                      </label>
                      <span className="sr-only" id="btu-climate-hint">
                        Select cold, average, or hot climate zone.
                      </span>
                      <div className="number-input">
                        <select
                          id="btu-climate"
                          value={form.climate}
                          aria-describedby="btu-climate-hint"
                          onChange={(e) => updateField("climate", e.target.value as BtuClimate)}
                        >
                          <option value="cold">Cold (−10%)</option>
                          <option value="average">Average (baseline)</option>
                          <option value="hot">Hot (+10%)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </details>
            </>
          ) : (
            <div className="input-grid">
              <div className="field">
                <label title="Room width." htmlFor="btu-roomWidth">
                  Room Width
                </label>
                <span className="sr-only" id="btu-roomWidth-hint">
                  Room width in feet or meters.
                </span>
                <div className={`number-input${fieldError("roomWidth") ? " has-error" : ""}`}>
                  <input
                    id="btu-roomWidth"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.roomWidth}
                    aria-describedby={`btu-roomWidth-hint${fieldError("roomWidth") ? " btu-roomWidth-err" : ""}`}
                    aria-invalid={fieldError("roomWidth") ? true : undefined}
                    onChange={(e) => updateField("roomWidth", e.target.value)}
                  />
                  <select
                    aria-label="Room width unit"
                    value={form.widthUnit}
                    onChange={(e) => updateField("widthUnit", e.target.value as BtuLengthUnit)}
                  >
                    <option value="ft">ft</option>
                    <option value="m">m</option>
                  </select>
                </div>
                {fieldError("roomWidth") && (
                  <p className="field__error" id="btu-roomWidth-err" role="alert">
                    {fieldError("roomWidth")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Room length." htmlFor="btu-roomLength">
                  Room Length
                </label>
                <span className="sr-only" id="btu-roomLength-hint">
                  Room length in feet or meters.
                </span>
                <div className={`number-input${fieldError("roomLength") ? " has-error" : ""}`}>
                  <input
                    id="btu-roomLength"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.roomLength}
                    aria-describedby={`btu-roomLength-hint${fieldError("roomLength") ? " btu-roomLength-err" : ""}`}
                    aria-invalid={fieldError("roomLength") ? true : undefined}
                    onChange={(e) => updateField("roomLength", e.target.value)}
                  />
                  <select
                    aria-label="Room length unit"
                    value={form.lengthUnit}
                    onChange={(e) => updateField("lengthUnit", e.target.value as BtuLengthUnit)}
                  >
                    <option value="ft">ft</option>
                    <option value="m">m</option>
                  </select>
                </div>
                {fieldError("roomLength") && (
                  <p className="field__error" id="btu-roomLength-err" role="alert">
                    {fieldError("roomLength")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Room ceiling height." htmlFor="btu-genHeight">
                  Ceiling Height
                </label>
                <span className="sr-only" id="btu-genHeight-hint">
                  Ceiling height in feet or meters.
                </span>
                <div className={`number-input${fieldError("ceilingHeight") ? " has-error" : ""}`}>
                  <input
                    id="btu-genHeight"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.generalHeight}
                    aria-describedby={`btu-genHeight-hint${fieldError("ceilingHeight") ? " btu-genHeight-err" : ""}`}
                    aria-invalid={fieldError("ceilingHeight") ? true : undefined}
                    onChange={(e) => updateField("generalHeight", e.target.value)}
                  />
                  <select
                    aria-label="Ceiling height unit"
                    value={form.generalHeightUnit}
                    onChange={(e) => updateField("generalHeightUnit", e.target.value as BtuLengthUnit)}
                  >
                    <option value="ft">ft</option>
                    <option value="m">m</option>
                  </select>
                </div>
                {fieldError("ceilingHeight") && (
                  <p className="field__error" id="btu-genHeight-err" role="alert">
                    {fieldError("ceilingHeight")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Desired temperature change (ΔT)." htmlFor="btu-tempDelta">
                  Temperature Change (ΔT)
                </label>
                <span className="sr-only" id="btu-tempDelta-hint">
                  Desired temperature increase or decrease in Fahrenheit or Celsius.
                </span>
                <div className={`number-input${fieldError("tempDelta") ? " has-error" : ""}`}>
                  <input
                    id="btu-tempDelta"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={form.tempDelta}
                    aria-describedby={`btu-tempDelta-hint${fieldError("tempDelta") ? " btu-tempDelta-err" : ""}`}
                    aria-invalid={fieldError("tempDelta") ? true : undefined}
                    onChange={(e) => updateField("tempDelta", e.target.value)}
                  />
                  <select
                    aria-label="Temperature unit"
                    value={form.tempUnit}
                    onChange={(e) => updateField("tempUnit", e.target.value as BtuTempUnit)}
                  >
                    <option value="F">°F</option>
                    <option value="C">°C</option>
                  </select>
                </div>
                {fieldError("tempDelta") && (
                  <p className="field__error" id="btu-tempDelta-err" role="alert">
                    {fieldError("tempDelta")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Insulation quality affects envelope heat loss." htmlFor="btu-genIns">
                  Insulation Condition
                </label>
                <span className="sr-only" id="btu-genIns-hint">
                  Select good, average, or poor insulation.
                </span>
                <div className="number-input">
                  <select
                    id="btu-genIns"
                    value={form.generalInsulation}
                    aria-describedby="btu-genIns-hint"
                    onChange={(e) => updateField("generalInsulation", e.target.value as BtuInsulation)}
                  >
                    <option value="good">Good (0.10 BTU/ft³·°F)</option>
                    <option value="average">Average (0.133 BTU/ft³·°F)</option>
                    <option value="poor">Poor (0.18 BTU/ft³·°F)</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            <>
              <div
                className="answer-panel answer-panel--success"
                aria-live="polite"
                aria-atomic="true"
              >
                <p className="answer-panel__label">RECOMMENDED CAPACITY</p>
                <p className="answer-panel__value">
                  {nf.format(res.btuPerHour)} <span>BTU/hr</span>
                </p>
                <p className="answer-panel__explanation">
                  Equivalent to <strong>{decNf.format(res.coolingTons)} tons</strong> of
                  cooling/heating or <strong>{decNf.format(res.kilowatts)} kW</strong> (
                  {nf.format(res.watts)} W).
                </p>
              </div>

              <p className="formula-caption">
                <span>Formula</span>{" "}
                {res.mode === "ac"
                  ? "ENERGY STAR baseline (20 BTU/sq ft) × height, sun, insulation, climate + occupant/kitchen loads."
                  : "Volume (ft³) × ΔT (°F) × envelope factor k."}
              </p>

              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">HVAC Tonnage</span>
                  <strong className="mortgage-stat__value">{decNf.format(res.coolingTons)}</strong>
                  <span className="mortgage-stat__sub">1 ton = 12,000 BTU/hr</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Room Volume</span>
                  <strong className="mortgage-stat__value">{nf.format(res.volumeCuFt)}</strong>
                  <span className="mortgage-stat__sub">
                    cu ft ({nf.format(res.areaSqFt)} sq ft)
                  </span>
                </div>
              </div>
            </>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__explanation">
                {!calculation.ok ? calculation.error : ""}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
