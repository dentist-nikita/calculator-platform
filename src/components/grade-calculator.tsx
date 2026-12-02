"use client";

import { useMemo, useState } from "react";
import {
  calculateGrade,
  MAX_GRADE_ITEMS,
  type GradeField,
  type GradeItemInput,
  type GradeMode,
} from "@/lib/calculators/grade-calculator";

const INITIAL_ITEMS: GradeItemInput[] = [
  { id: "g1", name: "Homework", score: "92", weight: "20" },
  { id: "g2", name: "Project", score: "85", weight: "30" },
  { id: "g3", name: "Midterm", score: "88", weight: "25" },
];

export function GradeCalculator() {
  const [mode, setMode] = useState<GradeMode>("weighted");
  const [items, setItems] = useState<GradeItemInput[]>(INITIAL_ITEMS);
  const [nextId, setNextId] = useState(4);

  const [currentGrade, setCurrentGrade] = useState("86");
  const [targetGrade, setTargetGrade] = useState("90");
  const [finalWeight, setFinalWeight] = useState("30");

  const calculation = useMemo(() => {
    if (mode === "weighted") {
      return calculateGrade({ mode: "weighted", items });
    }
    return calculateGrade({
      mode: "final-needed",
      currentGrade,
      targetGrade,
      finalWeight,
    });
  }, [mode, items, currentGrade, targetGrade, finalWeight]);

  function fieldError(key: GradeField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function updateItem<K extends keyof GradeItemInput>(
    index: number,
    key: K,
    value: GradeItemInput[K],
  ) {
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [key]: value } : item)),
    );
  }

  function addItem() {
    if (items.length >= MAX_GRADE_ITEMS) return;
    const id = `g${nextId}`;
    setNextId((n) => n + 1);
    setItems((prev) => [
      ...prev,
      { id, name: `Item ${prev.length + 1}`, score: "90", weight: "10" },
    ]);
  }

  function removeItem(index: number) {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  function resetDefaults() {
    setMode("weighted");
    setItems(INITIAL_ITEMS);
    setNextId(4);
    setCurrentGrade("86");
    setTargetGrade("90");
    setFinalWeight("30");
  }

  const res = calculation.ok ? calculation.result : null;
  const itemsError = fieldError("items");

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="grade-calculator-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">EVERYDAY UTILITY · COURSE GRADES</p>
          <h2 id="grade-calculator-heading">
            {mode === "weighted"
              ? "Weighted assignment & exam average"
              : "Final exam score needed"}
          </h2>
        </div>
        <div className="calculator-card__actions">
          <span className="local-badge">
            <span aria-hidden="true">●</span> Calculated on this device
          </span>
          <button type="button" className="reset-btn" onClick={resetDefaults}>
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="tablist" aria-label="Grade calculation mode">
        <button
          type="button"
          role="tab"
          aria-selected={mode === "weighted"}
          className={`mode-picker__button${mode === "weighted" ? " is-active" : ""}`}
          onClick={() => setMode("weighted")}
        >
          Weighted Average
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mode === "final-needed"}
          className={`mode-picker__button${mode === "final-needed" ? " is-active" : ""}`}
          onClick={() => setMode("final-needed")}
        >
          Final Exam Needed
        </button>
      </div>

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          {mode === "weighted" ? (
            <>
              <div style={{ display: "grid", gap: "0.85rem" }}>
                {items.map((item, index) => {
                  const scoreErr = fieldError(`item-${index}-score`);
                  const weightErr = fieldError(`item-${index}-weight`);
                  return (
                    <div
                      key={item.id}
                      style={{
                        display: "grid",
                        gridTemplateColumns: "minmax(110px, 1.4fr) minmax(85px, 1fr) minmax(85px, 1fr) auto",
                        gap: "0.6rem",
                        alignItems: "start",
                      }}
                    >
                      <div className="field">
                        <label
                          htmlFor={`grade-item-${index}-name`}
                          title="Optional assignment or exam name (max 32 chars)."
                        >
                          Item {index + 1}
                        </label>
                        <span className="sr-only" id={`grade-item-${index}-name-hint`}>
                          Optional assignment or exam name, up to 32 characters.
                        </span>
                        <div className="number-input">
                          <input
                            id={`grade-item-${index}-name`}
                            type="text"
                            maxLength={32}
                            value={item.name}
                            aria-describedby={`grade-item-${index}-name-hint`}
                            onChange={(e) => updateItem(index, "name", e.target.value)}
                          />
                        </div>
                      </div>

                      <div className="field">
                        <label
                          htmlFor={`grade-item-${index}-score`}
                          title="Percentage score earned (0% to 200%)."
                        >
                          Score (%)
                        </label>
                        <span className="sr-only" id={`grade-item-${index}-score-hint`}>
                          Enter percentage score from 0 to 200.
                        </span>
                        <div className={`number-input${scoreErr ? " has-error" : ""}`}>
                          <input
                            id={`grade-item-${index}-score`}
                            type="text"
                            inputMode="decimal"
                            maxLength={32}
                            value={item.score}
                            aria-describedby={`grade-item-${index}-score-hint${scoreErr ? ` grade-item-${index}-score-error` : ""}`}
                            aria-invalid={scoreErr ? true : undefined}
                            onChange={(e) => updateItem(index, "score", e.target.value)}
                          />
                          <span className="number-input__suffix" aria-hidden="true">
                            %
                          </span>
                        </div>
                        {scoreErr && (
                          <p
                            className="field__error"
                            id={`grade-item-${index}-score-error`}
                            role="alert"
                          >
                            {scoreErr}
                          </p>
                        )}
                      </div>

                      <div className="field">
                        <label
                          htmlFor={`grade-item-${index}-weight`}
                          title="Syllabus weight for this item (0.01% to 100%)."
                        >
                          Weight (%)
                        </label>
                        <span className="sr-only" id={`grade-item-${index}-weight-hint`}>
                          Enter syllabus weight from 0.01 to 100 percent.
                        </span>
                        <div className={`number-input${weightErr ? " has-error" : ""}`}>
                          <input
                            id={`grade-item-${index}-weight`}
                            type="text"
                            inputMode="decimal"
                            maxLength={32}
                            value={item.weight}
                            aria-describedby={`grade-item-${index}-weight-hint${weightErr ? ` grade-item-${index}-weight-error` : ""}`}
                            aria-invalid={weightErr ? true : undefined}
                            onChange={(e) => updateItem(index, "weight", e.target.value)}
                          />
                          <span className="number-input__suffix" aria-hidden="true">
                            %
                          </span>
                        </div>
                        {weightErr && (
                          <p
                            className="field__error"
                            id={`grade-item-${index}-weight-error`}
                            role="alert"
                          >
                            {weightErr}
                          </p>
                        )}
                      </div>

                      <div className="field" style={{ paddingTop: "1.6rem" }}>
                        <button
                          type="button"
                          className="reset-btn"
                          onClick={() => removeItem(index)}
                          disabled={items.length <= 1}
                          aria-label={`Remove item ${index + 1}`}
                          title="Remove this grade item"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {itemsError && (
                <p className="field__error" role="alert" style={{ marginTop: "0.75rem" }}>
                  {itemsError}
                </p>
              )}

              <div style={{ marginTop: "0.9rem" }}>
                <button
                  type="button"
                  className="reset-btn"
                  onClick={addItem}
                  disabled={items.length >= MAX_GRADE_ITEMS}
                >
                  + Add item ({items.length}/{MAX_GRADE_ITEMS})
                </button>
              </div>
            </>
          ) : (
            <div className="input-grid">
              <div className="field">
                <label
                  htmlFor="grade-currentGrade"
                  title="Your current course grade before taking the final exam (0% to 200%)."
                >
                  Current Grade (%)
                </label>
                <span className="sr-only" id="grade-currentGrade-hint">
                  Enter current course grade from 0 to 200 percent.
                </span>
                <div className={`number-input${fieldError("currentGrade") ? " has-error" : ""}`}>
                  <input
                    id="grade-currentGrade"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={currentGrade}
                    aria-describedby={`grade-currentGrade-hint${fieldError("currentGrade") ? " grade-currentGrade-error" : ""}`}
                    aria-invalid={fieldError("currentGrade") ? true : undefined}
                    onChange={(e) => setCurrentGrade(e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    %
                  </span>
                </div>
                {fieldError("currentGrade") && (
                  <p className="field__error" id="grade-currentGrade-error" role="alert">
                    {fieldError("currentGrade")}
                  </p>
                )}
              </div>

              <div className="field">
                <label
                  htmlFor="grade-targetGrade"
                  title="The final overall course grade you want to achieve (0% to 200%)."
                >
                  Target Course Grade (%)
                </label>
                <span className="sr-only" id="grade-targetGrade-hint">
                  Enter target overall course grade from 0 to 200 percent.
                </span>
                <div className={`number-input${fieldError("targetGrade") ? " has-error" : ""}`}>
                  <input
                    id="grade-targetGrade"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={targetGrade}
                    aria-describedby={`grade-targetGrade-hint${fieldError("targetGrade") ? " grade-targetGrade-error" : ""}`}
                    aria-invalid={fieldError("targetGrade") ? true : undefined}
                    onChange={(e) => setTargetGrade(e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    %
                  </span>
                </div>
                {fieldError("targetGrade") && (
                  <p className="field__error" id="grade-targetGrade-error" role="alert">
                    {fieldError("targetGrade")}
                  </p>
                )}
              </div>

              <div className="field">
                <label
                  htmlFor="grade-finalWeight"
                  title="How much of your overall course grade depends on the final exam (0.01% to 100%)."
                >
                  Final Exam Weight (%)
                </label>
                <span className="sr-only" id="grade-finalWeight-hint">
                  Enter final exam weight from 0.01 to 100 percent.
                </span>
                <div className={`number-input${fieldError("finalWeight") ? " has-error" : ""}`}>
                  <input
                    id="grade-finalWeight"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={finalWeight}
                    aria-describedby={`grade-finalWeight-hint${fieldError("finalWeight") ? " grade-finalWeight-error" : ""}`}
                    aria-invalid={fieldError("finalWeight") ? true : undefined}
                    onChange={(e) => setFinalWeight(e.target.value)}
                  />
                  <span className="number-input__suffix" aria-hidden="true">
                    %
                  </span>
                </div>
                {fieldError("finalWeight") && (
                  <p className="field__error" id="grade-finalWeight-error" role="alert">
                    {fieldError("finalWeight")}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="calculator-workbench__result">
          {res ? (
            res.mode === "weighted" ? (
              <>
                <div
                  className="answer-panel answer-panel--success"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <p className="answer-panel__label">WEIGHTED COURSE AVERAGE</p>
                  <p className="answer-panel__value">
                    {res.weightedAverage.toFixed(2)}% ({res.letterGrade})
                  </p>
                  <p className="answer-panel__explanation">
                    Earned {res.earnedWeightedPoints.toFixed(2)} weighted points across{" "}
                    {res.totalWeight.toFixed(1)}% of total course weight.
                  </p>
                </div>
                <p className="formula-caption">
                  <span>Formula</span> Weighted Grade = Σ(Score × Weight) ÷ Σ(Weight)
                </p>
                <div className="calculator-workbench__stats">
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Letter Grade</span>
                    <strong className="mortgage-stat__value">{res.letterGrade}</strong>
                    <span className="mortgage-stat__sub">Standard US scale</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Weight Completed</span>
                    <strong className="mortgage-stat__value">{res.totalWeight.toFixed(1)}%</strong>
                    <span className="mortgage-stat__sub">Sum of entered weights</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Remaining Weight</span>
                    <strong className="mortgage-stat__value">
                      {res.remainingWeight.toFixed(1)}%
                    </strong>
                    <span className="mortgage-stat__sub">Left out of 100%</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Weighted Points</span>
                    <strong className="mortgage-stat__value">
                      {res.earnedWeightedPoints.toFixed(2)}
                    </strong>
                    <span className="mortgage-stat__sub">Points banked so far</span>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div
                  className="answer-panel answer-panel--success"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <p className="answer-panel__label">REQUIRED FINAL EXAM SCORE</p>
                  <p className="answer-panel__value">
                    {res.requiredFinalScore.toFixed(2)}%
                  </p>
                  <p className="answer-panel__explanation">
                    {res.feasibility === "already-secured"
                      ? `Your target of ${res.targetGrade}% is already secured even with 0% on the final.`
                      : res.feasibility === "extra-credit-needed"
                        ? `Requires ${res.requiredFinalScore.toFixed(1)}% (above 100% — extra credit needed).`
                        : `You need ${res.requiredFinalScore.toFixed(2)}% (${res.requiredLetterGrade}) on the final to finish with ${res.targetGrade}%.`}
                  </p>
                </div>
                <p className="formula-caption">
                  <span>Formula</span> Final = (Target − Current × (1 − w)) ÷ w
                </p>
                <div className="calculator-workbench__stats">
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Status</span>
                    <strong className="mortgage-stat__value">
                      {res.feasibility === "already-secured"
                        ? "Secured"
                        : res.feasibility === "extra-credit-needed"
                          ? "> 100%"
                          : "Achievable"}
                    </strong>
                    <span className="mortgage-stat__sub">On a 0–100% exam</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Current Weight</span>
                    <strong className="mortgage-stat__value">{res.currentWeight.toFixed(1)}%</strong>
                    <span className="mortgage-stat__sub">100% − final weight</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Final Weight</span>
                    <strong className="mortgage-stat__value">{res.finalWeight.toFixed(1)}%</strong>
                    <span className="mortgage-stat__sub">Portion of course</span>
                  </div>
                  <div className="mortgage-stat">
                    <span className="mortgage-stat__label">Required Letter</span>
                    <strong className="mortgage-stat__value">{res.requiredLetterGrade}</strong>
                    <span className="mortgage-stat__sub">Equivalent exam grade</span>
                  </div>
                </div>
              </>
            )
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

      {res && res.mode === "weighted" && (
        <div className="table-scroll" style={{ marginTop: "1.25rem" }}>
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Score</th>
                <th>Weight</th>
                <th>Weighted Contribution</th>
              </tr>
            </thead>
            <tbody>
              {res.breakdown.map((row) => (
                <tr key={row.id}>
                  <td>{row.name}</td>
                  <td>{row.score.toFixed(2)}%</td>
                  <td>{row.weight.toFixed(2)}%</td>
                  <td>{row.weightedContribution.toFixed(2)} pts</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
