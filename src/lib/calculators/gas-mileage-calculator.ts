export type GasUnitSystem = "us" | "metric";
export type GasInputMode = "odometer" | "distance";
export type GasMileageField =
  | "currentOdometer"
  | "previousOdometer"
  | "distance"
  | "fuelAdded"
  | "fuelPrice";

export interface GasMileageInput {
  unitSystem: GasUnitSystem;
  inputMode: GasInputMode;
  currentOdometer: string;
  previousOdometer: string;
  distance: string;
  fuelAdded: string;
  fuelPrice: string;
}

export interface GasMileageResult {
  unitSystem: GasUnitSystem;
  distanceMiles: number;
  distanceKm: number;
  fuelGallonsUs: number;
  fuelLiters: number;
  mpgUs: number;
  mpgImperial: number;
  litersPer100Km: number;
  kmPerLiter: number;
  totalFuelCost: number | null;
  costPerMile: number | null;
  costPer100Km: number | null;
  formulaSummary: string;
}

export type GasMileageCalculation =
  | { ok: true; result: GasMileageResult }
  | { ok: false; field: GasMileageField; error: string };

const NUMBER_RE = /^[+-]?(?:\d+\.?\d*|\.\d+)$/;
const MILES_TO_KM = 1.609344;
const US_GAL_TO_LITERS = 3.785411784;
const IMP_GAL_TO_LITERS = 4.54609;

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

export function calculateGasMileage(input: GasMileageInput): GasMileageCalculation {
  let distanceRaw: number;

  if (input.inputMode === "odometer") {
    const prevParsed = parseBoundedNumber(input.previousOdometer, 0, 2_000_000, "previous odometer reading");
    if (!prevParsed.ok) {
      return { ok: false, field: "previousOdometer", error: prevParsed.error };
    }
    const currParsed = parseBoundedNumber(input.currentOdometer, 0, 2_000_000, "current odometer reading");
    if (!currParsed.ok) {
      return { ok: false, field: "currentOdometer", error: currParsed.error };
    }
    if (currParsed.value <= prevParsed.value) {
      return {
        ok: false,
        field: "currentOdometer",
        error: "Current odometer reading must be greater than previous odometer reading.",
      };
    }
    distanceRaw = currParsed.value - prevParsed.value;
  } else {
    const distParsed = parseBoundedNumber(input.distance, 0.01, 1_000_000, "distance driven");
    if (!distParsed.ok) {
      return { ok: false, field: "distance", error: distParsed.error };
    }
    distanceRaw = distParsed.value;
  }

  const fuelParsed = parseBoundedNumber(input.fuelAdded, 0.01, 100_000, "fuel added");
  if (!fuelParsed.ok) {
    return { ok: false, field: "fuelAdded", error: fuelParsed.error };
  }

  let fuelPrice: number | null = null;
  if (input.fuelPrice.trim() !== "") {
    const priceParsed = parseBoundedNumber(input.fuelPrice, 0, 1000, "fuel price");
    if (!priceParsed.ok) {
      return { ok: false, field: "fuelPrice", error: priceParsed.error };
    }
    fuelPrice = priceParsed.value;
  }

  const distanceMiles = input.unitSystem === "us" ? distanceRaw : distanceRaw / MILES_TO_KM;
  const distanceKm = input.unitSystem === "us" ? distanceRaw * MILES_TO_KM : distanceRaw;
  const fuelGallonsUs = input.unitSystem === "us" ? fuelParsed.value : fuelParsed.value / US_GAL_TO_LITERS;
  const fuelLiters = input.unitSystem === "us" ? fuelParsed.value * US_GAL_TO_LITERS : fuelParsed.value;

  const mpgUs = distanceMiles / fuelGallonsUs;
  const kmPerLiter = distanceKm / fuelLiters;
  const litersPer100Km = (fuelLiters / distanceKm) * 100;
  const fuelGallonsImp = fuelLiters / IMP_GAL_TO_LITERS;
  const mpgImperial = distanceMiles / fuelGallonsImp;

  const totalFuelCost = fuelPrice !== null ? fuelParsed.value * fuelPrice : null;
  const costPerMile = totalFuelCost !== null ? totalFuelCost / distanceMiles : null;
  const costPer100Km = totalFuelCost !== null ? (totalFuelCost / distanceKm) * 100 : null;

  return {
    ok: true,
    result: {
      unitSystem: input.unitSystem,
      distanceMiles,
      distanceKm,
      fuelGallonsUs,
      fuelLiters,
      mpgUs,
      mpgImperial,
      litersPer100Km,
      kmPerLiter,
      totalFuelCost,
      costPerMile,
      costPer100Km,
      formulaSummary:
        input.unitSystem === "us"
          ? "MPG = Distance (mi) ÷ Fuel (gal); L/100km = 235.2146 ÷ MPG"
          : "L/100km = (Fuel (L) ÷ Distance (km)) × 100; km/L = Distance ÷ Fuel",
    },
  };
}
