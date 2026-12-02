export type UnitSystem = "us" | "metric";

export type CaloriesBurnedField = "weightLbs" | "weightKg" | "durationMinutes" | "customMet";

export interface ActivityOption {
  id: string;
  category: string;
  label: string;
  met: number;
}

export const ACTIVITY_OPTIONS: readonly ActivityOption[] = [
  { id: "walking-slow", category: "Walking & Hiking", label: "Walking, slow pace (2.0 mph)", met: 2.8 },
  { id: "walking-brisk", category: "Walking & Hiking", label: "Walking, brisk pace (3.5 mph)", met: 4.3 },
  { id: "hiking", category: "Walking & Hiking", label: "Hiking, cross-country", met: 6.0 },
  { id: "running-5mph", category: "Running", label: "Running, 5.0 mph (12 min/mi)", met: 8.3 },
  { id: "running-6mph", category: "Running", label: "Running, 6.0 mph (10 min/mi)", met: 9.8 },
  { id: "running-75mph", category: "Running", label: "Running, 7.5 mph (8 min/mi)", met: 11.5 },
  { id: "cycling-leisure", category: "Cycling", label: "Cycling, leisure (< 10 mph)", met: 4.0 },
  { id: "cycling-moderate", category: "Cycling", label: "Cycling, moderate (12–13.9 mph)", met: 8.0 },
  { id: "cycling-vigorous", category: "Cycling", label: "Cycling, vigorous (14–15.9 mph)", met: 10.0 },
  { id: "swimming-moderate", category: "Swimming", label: "Swimming laps, moderate effort", met: 5.8 },
  { id: "swimming-vigorous", category: "Swimming", label: "Swimming laps, vigorous effort", met: 9.8 },
  { id: "strength-general", category: "Gym & Conditioning", label: "Weight training, general", met: 3.5 },
  { id: "strength-vigorous", category: "Gym & Conditioning", label: "Weight training, vigorous", met: 6.0 },
  { id: "yoga-hatha", category: "Gym & Conditioning", label: "Yoga, Hatha", met: 2.5 },
  { id: "hiit-aerobics", category: "Gym & Conditioning", label: "Aerobics / circuit training", met: 7.3 },
  { id: "elliptical", category: "Gym & Conditioning", label: "Elliptical trainer, moderate", met: 5.0 },
  { id: "rowing-moderate", category: "Gym & Conditioning", label: "Rowing machine, moderate", met: 7.0 },
  { id: "basketball", category: "Sports", label: "Basketball, general game", met: 6.5 },
  { id: "soccer", category: "Sports", label: "Soccer, casual / general", met: 7.0 },
  { id: "tennis", category: "Sports", label: "Tennis, singles", met: 7.3 },
  { id: "gardening", category: "Daily Life", label: "Gardening / yard work", met: 3.8 },
  { id: "cleaning", category: "Daily Life", label: "Housework / general cleaning", met: 3.3 },
  { id: "custom", category: "Custom", label: "Custom MET value", met: 5.0 },
] as const;

export interface CaloriesBurnedInput {
  unitSystem: UnitSystem;
  activityId: string;
  customMet: string;
  weightLbs: string;
  weightKg: string;
  durationMinutes: string;
}

export interface DurationBreakdownRow {
  minutes: number;
  calories: number;
}

export interface CaloriesBurnedResult {
  unitSystem: UnitSystem;
  activityLabel: string;
  met: number;
  weightKg: number;
  weightLbs: number;
  durationMinutes: number;
  caloriesBurned: number;
  caloriesPerMinute: number;
  caloriesPerHour: number;
  breakdown: DurationBreakdownRow[];
}

export type CaloriesBurnedCalculation =
  | { ok: true; result: CaloriesBurnedResult }
  | { ok: false; field: CaloriesBurnedField; error: string };

export const LB_TO_KG = 0.45359237;

function parseBoundedNumber(
  raw: string,
  field: CaloriesBurnedField,
  label: string,
  min: number,
  max: number
): { ok: true; value: number } | { ok: false; field: CaloriesBurnedField; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter a value for ${label}.` };
  }
  if (trimmed.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const normalized = trimmed.replaceAll(",", "");
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(normalized)) {
    return { ok: false, field, error: `Enter a valid number for ${label}.` };
  }
  const value = Number(normalized);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (value < min || value > max) {
    return { ok: false, field, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value };
}

/**
 * Estimates energy expenditure using the ACSM MET equation:
 *   kcal/min = (MET * 3.5 * weightKg) / 200
 *   total kcal = kcal/min * durationMinutes
 */
export function calculateCaloriesBurned(input: CaloriesBurnedInput): CaloriesBurnedCalculation {
  let weightKg: number;
  let weightLbs: number;

  if (input.unitSystem === "us") {
    const wRes = parseBoundedNumber(input.weightLbs, "weightLbs", "Body weight (lbs)", 45, 700);
    if (!wRes.ok) return wRes;
    weightLbs = wRes.value;
    weightKg = weightLbs * LB_TO_KG;
  } else {
    const wRes = parseBoundedNumber(input.weightKg, "weightKg", "Body weight (kg)", 20, 320);
    if (!wRes.ok) return wRes;
    weightKg = wRes.value;
    weightLbs = weightKg / LB_TO_KG;
  }

  const durRes = parseBoundedNumber(
    input.durationMinutes,
    "durationMinutes",
    "Duration (minutes)",
    1,
    1440
  );
  if (!durRes.ok) return durRes;
  const durationMinutes = durRes.value;

  const selected = ACTIVITY_OPTIONS.find((a) => a.id === input.activityId) ?? ACTIVITY_OPTIONS[0];
  let met = selected.met;
  const activityLabel = selected.label;

  if (selected.id === "custom") {
    const metRes = parseBoundedNumber(input.customMet, "customMet", "Custom MET", 0.9, 25);
    if (!metRes.ok) return metRes;
    met = metRes.value;
  }

  const caloriesPerMinute = (met * 3.5 * weightKg) / 200;
  const caloriesBurned = caloriesPerMinute * durationMinutes;
  const caloriesPerHour = caloriesPerMinute * 60;

  const breakdown = [15, 30, 45, 60, 90].map((minutes) => ({
    minutes,
    calories: caloriesPerMinute * minutes,
  }));

  return {
    ok: true,
    result: {
      unitSystem: input.unitSystem,
      activityLabel,
      met,
      weightKg,
      weightLbs,
      durationMinutes,
      caloriesBurned,
      caloriesPerMinute,
      caloriesPerHour,
      breakdown,
    },
  };
}
