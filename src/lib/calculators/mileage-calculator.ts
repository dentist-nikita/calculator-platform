export type DistanceUnit = "mi" | "km";
export type MileageInputMode = "distance" | "odometer";
export type MileageField =
  | "distance"
  | "startOdometer"
  | "endOdometer"
  | "averageSpeed"
  | "reimbursementRate"
  | "mpg"
  | "fuelPrice";

export interface MileageInput {
  distanceUnit: DistanceUnit;
  inputMode: MileageInputMode;
  distance: string;
  startOdometer: string;
  endOdometer: string;
  averageSpeed: string;
  reimbursementRate: string;
  mpg: string;
  fuelPrice: string;
}

export interface MileageResult {
  distanceMiles: number;
  distanceKm: number;
  drivingTimeHours: number;
  drivingHoursPart: number;
  drivingMinutesPart: number;
  reimbursementUsd: number;
  reimbursementRatePerMile: number;
  estimatedFuelGallons: number | null;
  estimatedFuelCostUsd: number | null;
  netAfterFuelUsd: number | null;
  formulaSummary: string;
}

export type MileageCalculation =
  | { ok: true; result: MileageResult }
  | { ok: false; field: MileageField; error: string };

const NUMBER_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)$/;
const MILES_TO_KM = 1.609344;

function parseBoundedNumber(
  raw: string,
  min: number,
  max: number,
  label: string
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: `Enter ${label}.` };
  }
  if (trimmed.length > 32 || !NUMBER_RE.test(trimmed)) {
    return { ok: false, error: `${label} must be a valid number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, error: `${label} must be finite.` };
  }
  if (value < min || value > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value };
}

export function calculateMileage(input: MileageInput): MileageCalculation {
  let rawDistance: number;

  if (input.inputMode === "distance") {
    const distParsed = parseBoundedNumber(input.distance, 0, 1_000_000, "trip distance");
    if (!distParsed.ok) {
      return { ok: false, field: "distance", error: distParsed.error };
    }
    rawDistance = distParsed.value;
  } else {
    const startParsed = parseBoundedNumber(input.startOdometer, 0, 2_000_000, "starting odometer");
    if (!startParsed.ok) {
      return { ok: false, field: "startOdometer", error: startParsed.error };
    }
    const endParsed = parseBoundedNumber(input.endOdometer, 0, 2_000_000, "ending odometer");
    if (!endParsed.ok) {
      return { ok: false, field: "endOdometer", error: endParsed.error };
    }
    if (endParsed.value < startParsed.value) {
      return {
        ok: false,
        field: "endOdometer",
        error: "Ending odometer must be greater than or equal to starting odometer.",
      };
    }
    rawDistance = endParsed.value - startParsed.value;
  }

  const speedParsed = parseBoundedNumber(input.averageSpeed, 1, 500, "average speed");
  if (!speedParsed.ok) {
    return { ok: false, field: "averageSpeed", error: speedParsed.error };
  }

  const rateParsed = parseBoundedNumber(input.reimbursementRate, 0, 20, "reimbursement rate");
  if (!rateParsed.ok) {
    return { ok: false, field: "reimbursementRate", error: rateParsed.error };
  }

  const distanceMiles = input.distanceUnit === "mi" ? rawDistance : rawDistance / MILES_TO_KM;
  const distanceKm = input.distanceUnit === "mi" ? rawDistance * MILES_TO_KM : rawDistance;

  const drivingTimeHours = rawDistance / speedParsed.value;
  const totalMinutes = Math.round(drivingTimeHours * 60);
  const drivingHoursPart = Math.floor(totalMinutes / 60);
  const drivingMinutesPart = totalMinutes % 60;

  const reimbursementUsd = distanceMiles * rateParsed.value;

  let estimatedFuelGallons: number | null = null;
  let estimatedFuelCostUsd: number | null = null;
  let netAfterFuelUsd: number | null = null;

  if (input.mpg.trim() !== "") {
    const mpgParsed = parseBoundedNumber(input.mpg, 1, 300, "fuel economy (MPG)");
    if (!mpgParsed.ok) {
      return { ok: false, field: "mpg", error: mpgParsed.error };
    }
    estimatedFuelGallons = distanceMiles / mpgParsed.value;

    if (input.fuelPrice.trim() !== "") {
      const priceParsed = parseBoundedNumber(input.fuelPrice, 0, 100, "fuel price");
      if (!priceParsed.ok) {
        return { ok: false, field: "fuelPrice", error: priceParsed.error };
      }
      estimatedFuelCostUsd = estimatedFuelGallons * priceParsed.value;
      netAfterFuelUsd = reimbursementUsd - estimatedFuelCostUsd;
    }
  }

  return {
    ok: true,
    result: {
      distanceMiles,
      distanceKm,
      drivingTimeHours,
      drivingHoursPart,
      drivingMinutesPart,
      reimbursementUsd,
      reimbursementRatePerMile: rateParsed.value,
      estimatedFuelGallons,
      estimatedFuelCostUsd,
      netAfterFuelUsd,
      formulaSummary: "Time = Distance ÷ Speed; Reimbursement = Miles × Rate",
    },
  };
}
