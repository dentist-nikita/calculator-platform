"use client";

import { useMemo, useState } from "react";
import {
  calculateGpa,
  formatGpa,
  LETTER_GRADE_OPTIONS,
  MAX_GPA_COURSES,
  type GpaCourseInput,
  type GpaField,
  type GpaInput,
  type LetterGradeOption,
} from "@/lib/calculators/gpa-calculator";

const INITIAL_COURSES: GpaCourseInput[] = [
  { id: "c1", name: "Math", credits: "3", grade: "A" },
  { id: "c2", name: "English", credits: "3", grade: "B+" },
  { id: "c3", name: "History", credits: "2", grade: "A-" },
  { id: "c4", name: "Science", credits: "4", grade: "B" },
];

const INITIAL_INPUT: GpaInput = {
  courses: INITIAL_COURSES,
  priorGpa: "",
  priorCredits: "",
};

export function GpaCalculator() {
  const [form, setForm] = useState<GpaInput>(INITIAL_INPUT);
  const [nextId, setNextId] = useState(5);

  const calculation = useMemo(() => calculateGpa(form), [form]);

  function fieldError(key: GpaField): string | undefined {
    return !calculation.ok && calculation.field === key ? calculation.error : undefined;
  }

  function updateCourse<K extends keyof GpaCourseInput>(
    index: number,
    key: K,
    value: GpaCourseInput[K],
  ) {
    setForm((prev) => ({
      ...prev,
      courses: prev.courses.map((course, i) =>
        i === index ? { ...course, [key]: value } : course,
      ),
    }));
  }

  function addCourse() {
    if (form.courses.length >= MAX_GPA_COURSES) return;
    const id = `c${nextId}`;
    setNextId((n) => n + 1);
    setForm((prev) => ({
      ...prev,
      courses: [
        ...prev.courses,
        { id, name: `Course ${prev.courses.length + 1}`, credits: "3", grade: "A" },
      ],
    }));
  }

  function removeCourse(index: number) {
    if (form.courses.length <= 1) return;
    setForm((prev) => ({
      ...prev,
      courses: prev.courses.filter((_, i) => i !== index),
    }));
  }

  function resetDefaults() {
    setForm(INITIAL_INPUT);
    setNextId(5);
  }

  const res = calculation.ok ? calculation.result : null;
  const coursesError = fieldError("courses");

  return (
    <section className="calculator-card" id="calculator" aria-labelledby="gpa-calculator-heading">
      <div className="calculator-card__topline">
        <div>
          <p className="eyebrow">EVERYDAY UTILITY · ACADEMIC GPA</p>
          <h2 id="gpa-calculator-heading">Enter courses, credits &amp; letter grades</h2>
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

      <div className="calculator-workbench">
        <div className="calculator-workbench__inputs">
          <div style={{ display: "grid", gap: "0.85rem" }}>
            {form.courses.map((course, index) => {
              const creditsErr = fieldError(`course-${index}-credits`);
              const gradeErr = fieldError(`course-${index}-grade`);
              return (
                <div
                  key={course.id}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(110px, 1.4fr) minmax(76px, 0.8fr) minmax(120px, 1.1fr) auto",
                    gap: "0.6rem",
                    alignItems: "start",
                  }}
                >
                  <div className="field">
                    <label
                      htmlFor={`gpa-course-${index}-name`}
                      title="Optional course label (max 32 characters)."
                    >
                      Course {index + 1}
                    </label>
                    <span className="sr-only" id={`gpa-course-${index}-name-hint`}>
                      Optional course name, up to 32 characters.
                    </span>
                    <div className="number-input">
                      <input
                        id={`gpa-course-${index}-name`}
                        type="text"
                        maxLength={32}
                        value={course.name}
                        aria-describedby={`gpa-course-${index}-name-hint`}
                        onChange={(e) => updateCourse(index, "name", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label
                      htmlFor={`gpa-course-${index}-credits`}
                      title="Course credit hours (greater than 0, up to 30)."
                    >
                      Credits
                    </label>
                    <span className="sr-only" id={`gpa-course-${index}-credits-hint`}>
                      Enter credit hours between 0.5 and 30.
                    </span>
                    <div className={`number-input${creditsErr ? " has-error" : ""}`}>
                      <input
                        id={`gpa-course-${index}-credits`}
                        type="text"
                        inputMode="decimal"
                        maxLength={32}
                        value={course.credits}
                        aria-describedby={`gpa-course-${index}-credits-hint${creditsErr ? ` gpa-course-${index}-credits-error` : ""}`}
                        aria-invalid={creditsErr ? true : undefined}
                        onChange={(e) => updateCourse(index, "credits", e.target.value)}
                      />
                    </div>
                    {creditsErr && (
                      <p className="field__error" id={`gpa-course-${index}-credits-error`} role="alert">
                        {creditsErr}
                      </p>
                    )}
                  </div>

                  <div className="field">
                    <label
                      htmlFor={`gpa-course-${index}-grade`}
                      title="US 4.0 letter grade (Pass/No Pass are excluded from GPA)."
                    >
                      Grade
                    </label>
                    <span className="sr-only" id={`gpa-course-${index}-grade-hint`}>
                      Select a US 4.0 letter grade or Pass/No Pass.
                    </span>
                    <div className={`number-input${gradeErr ? " has-error" : ""}`}>
                      <select
                        id={`gpa-course-${index}-grade`}
                        value={course.grade}
                        aria-describedby={`gpa-course-${index}-grade-hint${gradeErr ? ` gpa-course-${index}-grade-error` : ""}`}
                        aria-invalid={gradeErr ? true : undefined}
                        onChange={(e) =>
                          updateCourse(index, "grade", e.target.value as LetterGradeOption)
                        }
                        style={{
                          width: "100%",
                          border: 0,
                          background: "transparent",
                          font: "inherit",
                          color: "inherit",
                          padding: "0.55rem 0.45rem",
                        }}
                      >
                        {LETTER_GRADE_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    {gradeErr && (
                      <p className="field__error" id={`gpa-course-${index}-grade-error`} role="alert">
                        {gradeErr}
                      </p>
                    )}
                  </div>

                  <div className="field" style={{ paddingTop: "1.6rem" }}>
                    <button
                      type="button"
                      className="reset-btn"
                      onClick={() => removeCourse(index)}
                      disabled={form.courses.length <= 1}
                      aria-label={`Remove course ${index + 1}`}
                      title="Remove this course row"
                    >
                      ×
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {coursesError && (
            <p className="field__error" role="alert" style={{ marginTop: "0.75rem" }}>
              {coursesError}
            </p>
          )}

          <div style={{ marginTop: "0.9rem" }}>
            <button
              type="button"
              className="reset-btn"
              onClick={addCourse}
              disabled={form.courses.length >= MAX_GPA_COURSES}
            >
              + Add course ({form.courses.length}/{MAX_GPA_COURSES})
            </button>
          </div>

          <details className="mortgage-disclosure">
            <summary>Include prior cumulative GPA (optional)</summary>
            <div className="mortgage-disclosure__body">
              <div className="input-grid">
                <div className="field">
                  <label
                    htmlFor="gpa-priorGpa"
                    title="Your existing cumulative GPA before this term (0.00 to 4.00)."
                  >
                    Prior Cumulative GPA
                  </label>
                  <span className="sr-only" id="gpa-priorGpa-hint">
                    Optional prior cumulative GPA from 0.00 to 4.00.
                  </span>
                  <div className={`number-input${fieldError("priorGpa") ? " has-error" : ""}`}>
                    <input
                      id="gpa-priorGpa"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      placeholder="e.g. 3.50"
                      value={form.priorGpa}
                      aria-describedby={`gpa-priorGpa-hint${fieldError("priorGpa") ? " gpa-priorGpa-error" : ""}`}
                      aria-invalid={fieldError("priorGpa") ? true : undefined}
                      onChange={(e) => setForm((prev) => ({ ...prev, priorGpa: e.target.value }))}
                    />
                  </div>
                  {fieldError("priorGpa") && (
                    <p className="field__error" id="gpa-priorGpa-error" role="alert">
                      {fieldError("priorGpa")}
                    </p>
                  )}
                </div>

                <div className="field">
                  <label
                    htmlFor="gpa-priorCredits"
                    title="Graded credit hours completed before this term (0 to 400)."
                  >
                    Prior Completed Credits
                  </label>
                  <span className="sr-only" id="gpa-priorCredits-hint">
                    Optional prior graded credit hours from 0 to 400.
                  </span>
                  <div className={`number-input${fieldError("priorCredits") ? " has-error" : ""}`}>
                    <input
                      id="gpa-priorCredits"
                      type="text"
                      inputMode="decimal"
                      maxLength={32}
                      placeholder="e.g. 30"
                      value={form.priorCredits}
                      aria-describedby={`gpa-priorCredits-hint${fieldError("priorCredits") ? " gpa-priorCredits-error" : ""}`}
                      aria-invalid={fieldError("priorCredits") ? true : undefined}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, priorCredits: e.target.value }))
                      }
                    />
                  </div>
                  {fieldError("priorCredits") && (
                    <p className="field__error" id="gpa-priorCredits-error" role="alert">
                      {fieldError("priorCredits")}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </details>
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
                  {res.hasPrior ? "CUMULATIVE GPA (4.0 SCALE)" : "TERM GPA (4.0 SCALE)"}
                </p>
                <p className="answer-panel__value">{formatGpa(res.cumulativeGpa)}</p>
                <p className="answer-panel__explanation">
                  {res.hasPrior
                    ? `Combines ${res.priorCredits} prior credits (${formatGpa(res.priorGpa)} GPA) with ${res.termGradedCredits} term graded credits.`
                    : `Based on ${res.termGradedCredits} graded credits and ${res.termQualityPoints.toFixed(1)} quality points.`}
                </p>
              </div>
              <p className="formula-caption">
                <span>Formula</span> GPA = Total Quality Points ÷ Total Graded Credits
              </p>
              <div className="calculator-workbench__stats">
                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Term GPA</span>
                  <strong className="mortgage-stat__value">
                    {res.termGpa !== null ? formatGpa(res.termGpa) : "N/A (P/NP)"}
                  </strong>
                  <span className="mortgage-stat__sub">
                    {res.termGradedCredits} graded credits
                  </span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Term Quality Points</span>
                  <strong className="mortgage-stat__value">
                    {res.termQualityPoints.toFixed(2)}
                  </strong>
                  <span className="mortgage-stat__sub">Sum of credits × grade points</span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Total Term Credits</span>
                  <strong className="mortgage-stat__value">{res.termTotalCredits}</strong>
                  <span className="mortgage-stat__sub">Includes P/NP if any</span>
                </div>

                <div className="mortgage-stat">
                  <span className="mortgage-stat__label">Cumulative Credits</span>
                  <strong className="mortgage-stat__value">{res.cumulativeCredits}</strong>
                  <span className="mortgage-stat__sub">
                    {res.cumulativeQualityPoints.toFixed(2)} total points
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

      {res && (
        <div className="table-scroll" style={{ marginTop: "1.25rem" }}>
          <table className="schedule-table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Credits</th>
                <th>Letter Grade</th>
                <th>Grade Points</th>
                <th>Quality Points</th>
              </tr>
            </thead>
            <tbody>
              {res.breakdown.map((row) => (
                <tr key={row.id}>
                  <td>{row.name}</td>
                  <td>{row.credits}</td>
                  <td>{row.grade}</td>
                  <td>{row.gradePoints !== null ? row.gradePoints.toFixed(1) : "Excluded"}</td>
                  <td>{row.qualityPoints !== null ? row.qualityPoints.toFixed(2) : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
