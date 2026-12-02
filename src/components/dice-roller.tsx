"use client";

import { useCallback, useEffect, useState } from "react";
import {
  rollDice,
  type DiceField,
  type DiceRollCalculation,
  type DiceRollInput,
  type DiceRollResult,
  type DiceSidesMode,
  type StandardDie,
} from "@/lib/calculators/dice-roller";

const STANDARD_DICE: StandardDie[] = [4, 6, 8, 10, 12, 20, 100];

const DEFAULT_INPUT: DiceRollInput = {
  diceCount: "2",
  sidesMode: "standard",
  standardSides: 6,
  customSides: "6",
  modifier: "0",
};

export function DiceRoller() {
  const [form, setForm] = useState<DiceRollInput>(DEFAULT_INPUT);
  const [calculation, setCalculation] = useState<DiceRollCalculation | null>(null);
  const [history, setHistory] = useState<DiceRollResult[]>([]);

  const performRoll = useCallback((nextForm: DiceRollInput) => {
    const res = rollDice(nextForm);
    setCalculation(res);
    if (res.ok) {
      setHistory((prev) => [res.result, ...prev].slice(0, 8));
    }
  }, []);

  useEffect(() => {
    performRoll(DEFAULT_INPUT);
  }, [performRoll]);

  function fieldError(key: DiceField): string | undefined {
    return calculation && !calculation.ok && calculation.field === key
      ? calculation.error
      : undefined;
  }

  function handleReset() {
    setForm(DEFAULT_INPUT);
    setHistory([]);
    performRoll(DEFAULT_INPUT);
  }

  const res = calculation && calculation.ok ? calculation.result : null;

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="dice-roller-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">ENTERTAINMENT · WEB CRYPTO POLYHEDRAL DICE</p>
          <h2 id="dice-roller-heading">Choose dice &amp; roll locally</h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Web Crypto RNG on this device
          </span>
          <button type="button" className="reset-btn" onClick={handleReset}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Die type selector">
        {STANDARD_DICE.map((die) => (
          <button
            key={die}
            type="button"
            className={
              form.sidesMode === "standard" && form.standardSides === die ? "is-active" : ""
            }
            onClick={() => {
              const next: DiceRollInput = {
                ...form,
                sidesMode: "standard" as DiceSidesMode,
                standardSides: die,
              };
              setForm(next);
              performRoll(next);
            }}
          >
            d{die}
          </button>
        ))}
        <button
          type="button"
          className={form.sidesMode === "custom" ? "is-active" : ""}
          onClick={() =>
            setForm((prev) => ({ ...prev, sidesMode: "custom" as DiceSidesMode }))
          }
        >
          Custom
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div className="input-grid">
            <div className="field">
              <label htmlFor="dr-count" title="Number of dice to roll (1 to 100).">
                Number of Dice
              </label>
              <span className="sr-only" id="dr-count-hint">
                Whole integer from 1 to 100.
              </span>
              <div className={`number-input${fieldError("diceCount") ? " has-error" : ""}`}>
                <input
                  id="dr-count"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.diceCount}
                  aria-describedby={`dr-count-hint${fieldError("diceCount") ? " dr-count-error" : ""}`}
                  aria-invalid={fieldError("diceCount") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, diceCount: e.target.value }))}
                />
                <span className="number-input__suffix">dice</span>
              </div>
              {fieldError("diceCount") && (
                <p className="field__error" id="dr-count-error" role="alert">
                  {fieldError("diceCount")}
                </p>
              )}
            </div>

            {form.sidesMode === "custom" && (
              <div className="field">
                <label htmlFor="dr-sides" title="Number of sides per die (2 to 1,000).">
                  Sides per Die
                </label>
                <span className="sr-only" id="dr-sides-hint">
                  Whole integer from 2 to 1000.
                </span>
                <div className={`number-input${fieldError("customSides") ? " has-error" : ""}`}>
                  <input
                    id="dr-sides"
                    type="text"
                    inputMode="numeric"
                    maxLength={32}
                    value={form.customSides}
                    aria-describedby={`dr-sides-hint${fieldError("customSides") ? " dr-sides-error" : ""}`}
                    aria-invalid={fieldError("customSides") ? true : undefined}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, customSides: e.target.value }))
                    }
                  />
                  <span className="number-input__suffix">sides</span>
                </div>
                {fieldError("customSides") && (
                  <p className="field__error" id="dr-sides-error" role="alert">
                    {fieldError("customSides")}
                  </p>
                )}
              </div>
            )}

            <div className="field">
              <label htmlFor="dr-modifier" title="Flat integer bonus or penalty added to total.">
                Modifier (+ / −)
              </label>
              <span className="sr-only" id="dr-modifier-hint">
                Optional flat integer modifier between minus 1000 and 1000.
              </span>
              <div className={`number-input${fieldError("modifier") ? " has-error" : ""}`}>
                <input
                  id="dr-modifier"
                  type="text"
                  inputMode="numeric"
                  maxLength={32}
                  value={form.modifier}
                  aria-describedby={`dr-modifier-hint${fieldError("modifier") ? " dr-modifier-error" : ""}`}
                  aria-invalid={fieldError("modifier") ? true : undefined}
                  onChange={(e) => setForm((prev) => ({ ...prev, modifier: e.target.value }))}
                />
              </div>
              {fieldError("modifier") && (
                <p className="field__error" id="dr-modifier-error" role="alert">
                  {fieldError("modifier")}
                </p>
              )}
            </div>
          </div>

          <div style={{ marginTop: "1rem" }}>
            <button
              type="button"
              className="primary-btn"
              onClick={() => performRoll(form)}
            >
              Roll Dice
            </button>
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
                <p className="answer-panel__label">ROLL RESULT · {res.notation}</p>
                <p className="answer-panel__value">
                  {res.total} <span>total</span>
                </p>
                <p className="answer-panel__explanation">
                  Individual dice: <strong>[{res.rolls.join(", ")}]</strong>
                  {res.modifier !== 0
                    ? ` (raw sum ${res.rawSum} ${res.modifier >= 0 ? "+" : "−"} ${Math.abs(res.modifier)})`
                    : ""}
                  .
                </p>
              </div>
              <p className="formula-caption">
                <span>Random Source</span> Unbiased <code>crypto.getRandomValues</code> with
                rejection sampling.
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Raw Dice Sum</span>
                  <strong className="mortgage-stat__value">{res.rawSum}</strong>
                  <span className="mortgage-stat__sub">Before modifier</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Expected Mean</span>
                  <strong className="mortgage-stat__value">
                    {res.expectedAverage.toFixed(1)}
                  </strong>
                  <span className="mortgage-stat__sub">Theoretical average</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Min Possible</span>
                  <strong className="mortgage-stat__value">{res.minPossible}</strong>
                  <span className="mortgage-stat__sub">All 1s + mod</span>
                </div>
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Max Possible</span>
                  <strong className="mortgage-stat__value">{res.maxPossible}</strong>
                  <span className="mortgage-stat__sub">All {res.sides}s + mod</span>
                </div>
              </div>
            </>
          ) : calculation && !calculation.ok ? (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">CHECK YOUR INPUT</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">{calculation.error}</p>
            </div>
          ) : (
            <div className="answer-panel" aria-live="polite" aria-atomic="true">
              <p className="answer-panel__label">READY TO ROLL</p>
              <p className="answer-panel__value">—</p>
              <p className="answer-panel__explanation">Click Roll Dice to generate a fair roll.</p>
            </div>
          )}
        </div>
      </div>

      {history.length > 0 && (
        <div className="table-scroll">
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Roll</th>
                <th>Notation</th>
                <th>Dice Values</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {history.map((item, index) => (
                <tr key={`${item.notation}-${index}-${item.total}`}>
                  <td>#{history.length - index}</td>
                  <td>{item.notation}</td>
                  <td>[{item.rolls.join(", ")}]</td>
                  <td>
                    <strong>{item.total}</strong>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
