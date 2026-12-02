"use client";

import { useMemo, useState } from "react";
import {
  calculateCourseHandicap,
  calculateWhsHandicapIndex,
  type CourseHandicapField,
  type CourseHandicapInput,
  type GolfRoundInput,
} from "@/lib/calculators/golf-handicap-calculator";

type GolfMode = "index" | "course";

const INITIAL_ROUNDS: GolfRoundInput[] = [
  { adjustedGrossScore: "85", courseRating: "70.3", slopeRating: "126", pcc: "0" },
  { adjustedGrossScore: "82", courseRating: "71.0", slopeRating: "120", pcc: "0" },
  { adjustedGrossScore: "88", courseRating: "70.0", slopeRating: "118", pcc: "0" },
  { adjustedGrossScore: "84", courseRating: "72.0", slopeRating: "125", pcc: "0" },
  { adjustedGrossScore: "86", courseRating: "71.5", slopeRating: "122", pcc: "0" },
];

const INITIAL_COURSE_INPUT: CourseHandicapInput = {
  handicapIndex: "10.0",
  slopeRating: "121",
  courseRating: "70.0",
  par: "72",
};

export function GolfHandicapCalculator() {
  const [mode, setMode] = useState<GolfMode>("index");
  const [rounds, setRounds] = useState<GolfRoundInput[]>(INITIAL_ROUNDS);
  const [courseForm, setCourseForm] = useState<CourseHandicapInput>(INITIAL_COURSE_INPUT);

  const indexCalc = useMemo(() => calculateWhsHandicapIndex(rounds), [rounds]);
  const courseCalc = useMemo(() => calculateCourseHandicap(courseForm), [courseForm]);

  function updateRound(index: number, key: keyof GolfRoundInput, value: string) {
    setRounds((prev) =>
      prev.map((row, idx) => (idx === index ? { ...row, [key]: value } : row))
    );
  }

  function addRound() {
    if (rounds.length >= 20) return;
    setRounds((prev) => [
      ...prev,
      { adjustedGrossScore: "85", courseRating: "71.0", slopeRating: "120", pcc: "0" },
    ]);
  }

  function removeRound(index: number) {
    if (rounds.length <= 3) return;
    setRounds((prev) => prev.filter((_, idx) => idx !== index));
  }

  function courseFieldError(key: CourseHandicapField): string | undefined {
    return !courseCalc.ok && courseCalc.field === key ? courseCalc.error : undefined;
  }

  return (
    <section
      className="calculator-card"
      id="calculator"
      aria-labelledby="golf-handicap-heading"
    >
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">GOLF · WORLD HANDICAP SYSTEM (WHS)</p>
          <h2 id="golf-handicap-heading">
            Calculate your WHS Handicap Index and Course Handicap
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
              setRounds(INITIAL_ROUNDS);
              setCourseForm(INITIAL_COURSE_INPUT);
            }}
          >
            Reset defaults
          </button>
        </div>
      </div>

      <div className="mode-picker" role="group" aria-label="Golf handicap calculation mode">
        <button
          type="button"
          className={`mode-picker__button${mode === "index" ? " is-active" : ""}`}
          aria-pressed={mode === "index"}
          onClick={() => setMode("index")}
        >
          Handicap Index (3–20 Rounds)
        </button>
        <button
          type="button"
          className={`mode-picker__button${mode === "course" ? " is-active" : ""}`}
          aria-pressed={mode === "course"}
          onClick={() => setMode("course")}
        >
          Course Handicap
        </button>
      </div>

      {mode === "index" ? (
        <div className="calculator-workbench">
          <div className="calculator-workbench__inputs">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <span style={{ fontSize: "0.9rem", fontWeight: 600 }}>
                18-Hole Rounds ({rounds.length}/20)
              </span>
              <button
                type="button"
                className="reset-btn"
                onClick={addRound}
                disabled={rounds.length >= 20}
              >
                + Add round
              </button>
            </div>

            <div className="table-scroll">
              <table className="schedule-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Score</th>
                    <th>Course Rating</th>
                    <th>Slope</th>
                    <th>Diff</th>
                    <th aria-label="Remove" />
                  </tr>
                </thead>
                <tbody>
                  {rounds.map((r, idx) => {
                    const diff = indexCalc.ok ? indexCalc.result.differentials[idx] : null;
                    return (
                      <tr key={idx}>
                        <td>{idx + 1}</td>
                        <td>
                          <label className="sr-only" htmlFor={`golf-score-${idx}`}>
                            Round {idx + 1} adjusted gross score
                          </label>
                          <input
                            id={`golf-score-${idx}`}
                            type="text"
                            inputMode="decimal"
                            maxLength={32}
                            value={r.adjustedGrossScore}
                            aria-describedby="golf-round-hint"
                            aria-invalid={
                              !indexCalc.ok &&
                              indexCalc.roundIndex === idx &&
                              indexCalc.field === "adjustedGrossScore"
                                ? true
                                : undefined
                            }
                            onChange={(e) =>
                              updateRound(idx, "adjustedGrossScore", e.target.value)
                            }
                            style={{ width: "64px", padding: "0.25rem 0.4rem" }}
                          />
                        </td>
                        <td>
                          <label className="sr-only" htmlFor={`golf-rating-${idx}`}>
                            Round {idx + 1} course rating
                          </label>
                          <input
                            id={`golf-rating-${idx}`}
                            type="text"
                            inputMode="decimal"
                            maxLength={32}
                            value={r.courseRating}
                            aria-describedby="golf-round-hint"
                            aria-invalid={
                              !indexCalc.ok &&
                              indexCalc.roundIndex === idx &&
                              indexCalc.field === "courseRating"
                                ? true
                                : undefined
                            }
                            onChange={(e) => updateRound(idx, "courseRating", e.target.value)}
                            style={{ width: "64px", padding: "0.25rem 0.4rem" }}
                          />
                        </td>
                        <td>
                          <label className="sr-only" htmlFor={`golf-slope-${idx}`}>
                            Round {idx + 1} slope rating
                          </label>
                          <input
                            id={`golf-slope-${idx}`}
                            type="text"
                            inputMode="decimal"
                            maxLength={32}
                            value={r.slopeRating}
                            aria-describedby="golf-round-hint"
                            aria-invalid={
                              !indexCalc.ok &&
                              indexCalc.roundIndex === idx &&
                              indexCalc.field === "slopeRating"
                                ? true
                                : undefined
                            }
                            onChange={(e) => updateRound(idx, "slopeRating", e.target.value)}
                            style={{ width: "64px", padding: "0.25rem 0.4rem" }}
                          />
                        </td>
                        <td>{diff !== null ? diff.toFixed(1) : "—"}</td>
                        <td>
                          <button
                            type="button"
                            className="reset-btn"
                            onClick={() => removeRound(idx)}
                            disabled={rounds.length <= 3}
                            aria-label={`Remove round ${idx + 1}`}
                          >
                            ×
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <span className="sr-only" id="golf-round-hint">
              Enter adjusted gross score (50–180), course rating (55–85), and slope rating (55–155).
            </span>
          </div>

          <div className="calculator-workbench__result">
            {indexCalc.ok ? (
              <>
                <div
                  className="answer-panel answer-panel--success"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <p className="answer-panel__label">WHS HANDICAP INDEX</p>
                  <p className="answer-panel__value">
                    {indexCalc.result.handicapIndex.toFixed(1)}{" "}
                    <span>
                      · Best {indexCalc.result.usedCount} of {indexCalc.result.roundCount} rounds
                    </span>
                  </p>
                  <p className="answer-panel__explanation">
                    Computed using official WHS Score Differential averaging and small-sample
                    adjustments (capped at 54.0).
                  </p>
                </div>

                <p className="formula-caption">
                  <span>Formula:</span>
                  {indexCalc.result.formulaSummary}
                </p>
              </>
            ) : (
              <div className="answer-panel" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__explanation" role="alert">
                  {indexCalc.error}
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="calculator-workbench">
          <div className="calculator-workbench__inputs">
            <div className="input-grid">
              <div className="field">
                <label title="Your current WHS Handicap Index (-10.0 to 54.0)." htmlFor="ch-index">
                  Handicap Index
                </label>
                <span className="sr-only" id="ch-index-hint">
                  Enter your WHS Handicap Index between -10 and 54.
                </span>
                <div className={`number-input${courseFieldError("handicapIndex") ? " has-error" : ""}`}>
                  <input
                    id="ch-index"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={courseForm.handicapIndex}
                    aria-invalid={courseFieldError("handicapIndex") ? true : undefined}
                    aria-describedby={`ch-index-hint${
                      courseFieldError("handicapIndex") ? " ch-index-error" : ""
                    }`}
                    onChange={(e) =>
                      setCourseForm((prev) => ({ ...prev, handicapIndex: e.target.value }))
                    }
                  />
                </div>
                {courseFieldError("handicapIndex") && (
                  <p className="field__error" id="ch-index-error" role="alert">
                    {courseFieldError("handicapIndex")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Tee Slope Rating (55–155, standard 113)." htmlFor="ch-slope">
                  Slope Rating
                </label>
                <span className="sr-only" id="ch-slope-hint">
                  Enter tee slope rating from 55 to 155.
                </span>
                <div className={`number-input${courseFieldError("slopeRating") ? " has-error" : ""}`}>
                  <input
                    id="ch-slope"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={courseForm.slopeRating}
                    aria-invalid={courseFieldError("slopeRating") ? true : undefined}
                    aria-describedby={`ch-slope-hint${
                      courseFieldError("slopeRating") ? " ch-slope-error" : ""
                    }`}
                    onChange={(e) =>
                      setCourseForm((prev) => ({ ...prev, slopeRating: e.target.value }))
                    }
                  />
                </div>
                {courseFieldError("slopeRating") && (
                  <p className="field__error" id="ch-slope-error" role="alert">
                    {courseFieldError("slopeRating")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Tee Course Rating (55–85)." htmlFor="ch-rating">
                  Course Rating
                </label>
                <span className="sr-only" id="ch-rating-hint">
                  Enter tee course rating from 55 to 85.
                </span>
                <div className={`number-input${courseFieldError("courseRating") ? " has-error" : ""}`}>
                  <input
                    id="ch-rating"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={courseForm.courseRating}
                    aria-invalid={courseFieldError("courseRating") ? true : undefined}
                    aria-describedby={`ch-rating-hint${
                      courseFieldError("courseRating") ? " ch-rating-error" : ""
                    }`}
                    onChange={(e) =>
                      setCourseForm((prev) => ({ ...prev, courseRating: e.target.value }))
                    }
                  />
                </div>
                {courseFieldError("courseRating") && (
                  <p className="field__error" id="ch-rating-error" role="alert">
                    {courseFieldError("courseRating")}
                  </p>
                )}
              </div>

              <div className="field">
                <label title="Course Par (typically 70–72)." htmlFor="ch-par">
                  Course Par
                </label>
                <span className="sr-only" id="ch-par-hint">
                  Enter course par from 54 to 78.
                </span>
                <div className={`number-input${courseFieldError("par") ? " has-error" : ""}`}>
                  <input
                    id="ch-par"
                    type="text"
                    inputMode="decimal"
                    maxLength={32}
                    value={courseForm.par}
                    aria-invalid={courseFieldError("par") ? true : undefined}
                    aria-describedby={`ch-par-hint${
                      courseFieldError("par") ? " ch-par-error" : ""
                    }`}
                    onChange={(e) => setCourseForm((prev) => ({ ...prev, par: e.target.value }))}
                  />
                </div>
                {courseFieldError("par") && (
                  <p className="field__error" id="ch-par-error" role="alert">
                    {courseFieldError("par")}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="calculator-workbench__result">
            {courseCalc.ok ? (
              <>
                <div
                  className="answer-panel answer-panel--success"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  <p className="answer-panel__label">WHS COURSE HANDICAP</p>
                  <p className="answer-panel__value">
                    {courseCalc.result.courseHandicap}{" "}
                    <span>strokes (unrounded {courseCalc.result.unrounded.toFixed(2)})</span>
                  </p>
                  <p className="answer-panel__explanation">
                    Target score for net par on this tee is{" "}
                    <strong>
                      {Number(courseForm.par) + courseCalc.result.courseHandicap}
                    </strong>
                    .
                  </p>
                </div>
                <p className="formula-caption">
                  <span>Formula:</span>
                  {courseCalc.result.formulaSummary}
                </p>
              </>
            ) : (
              <div className="answer-panel" aria-live="polite" aria-atomic="true">
                <p className="answer-panel__label">CHECK YOUR INPUT</p>
                <p className="answer-panel__explanation">{courseCalc.error}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
