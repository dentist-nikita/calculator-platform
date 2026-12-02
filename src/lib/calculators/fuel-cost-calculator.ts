export type DistanceUnit = "miles" | "km";
export type EfficiencyUnit = "mpg" | "l100km" | "kml";
export type PriceUnit = "gallon" | "liter";

export type FuelCostInput = {
  distance: string;
  distanceUnit: DistanceUnit;
  efficiency: string;
  efficiencyUnit: EfficiencyUnit;
  fuelPrice: string;
  priceUnit: PriceUnit;
  roundTrip: boolean;
  passengers: string;
};

export type FuelCostField = "distance" | "efficiency" | "fuelPrice" | "passengers";

export type FuelCostResult = {
  effectiveDistance: number;
  distanceUnit: DistanceUnit;
  distanceMiles: number;
  distanceKm: number;
  fuelGallons: number;
  fuelLiters: number;
  totalCost: number;
  costPerPassenger: number;
  costPerMile: number;
  costPerKm: number;
  mpgEquivalent: number;
  l100kmEquivalent: number;
  passengers: number;
  roundTrip: boolean;
};

export type FuelCostCalculation =
  | { ok: true; result: FuelCostResult }
  | { ok: false; field: FuelCostField; error: string };

/** NIST exact international mile in kilometers */
export const KM_PER_MILE = 1.609344;
/** NIST exact US liquid gallon in liters */
export const LITERS_PER_US_GALLON = 3.785411784;

const MAX_DISTANCE = 1_000_000;
const MAX_EFFICIENCY = 1_000;
const MAX_PRICE = 1_000;
const MAX_PASSENGERS = 20;

const DECIMAL_PATTERN = /^(?:\d+(?:\.\d*)?|\.\d+)$/;
const INT_PATTERN = /^\d+$/;

function parseBoundedDecimal(
  raw: string,
  field: FuelCostField,
  label: string,
  max: number,
  strictPositive = false
): number | FuelCostCalculation {
  if (raw.length > 32) {
    return { ok: false, field, error: `${label} must be 32 characters or fewer.` };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, field, error: `Enter ${label.toLowerCase()}.` };
  }
  if (!DECIMAL_PATTERN.test(trimmed)) {
    return {
      ok: false,
      field,
      error: `Enter a valid non-negative number for ${label.toLowerCase()}.`,
    };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, field, error: `${label} must be a finite number.` };
  }
  if (strictPositive && value <= 0) {
    return { ok: false, field, error: `${label} must be greater than 0.` };
  }
  if (value > max) {
    return {
      ok: false,
      field,
      error: `${label} cannot exceed ${new Intl.NumberFormat("en-US").format(max)}.`,
    };
  }
  return value;
}

/**
 * Calculates trip fuel consumption (US gallons & liters) and total fuel cost
 * across mixed imperial/metric distance, efficiency, and price units.
 */
export function calculateFuelCost(input: FuelCostInput): FuelCostCalculation {
  const distance = parseBoundedDecimal(input.distance, "distance", "Trip distance", MAX_DISTANCE);
  if (typeof distance !== "number") return distance;

  const efficiency = parseBoundedDecimal(
    input.efficiency,
    "efficiency",
    "Fuel efficiency",
    MAX_EFFICIENCY,
    true
  );
  if (typeof efficiency !== "number") return efficiency;

  const fuelPrice = parseBoundedDecimal(input.fuelPrice, "fuelPrice", "Fuel price", MAX_PRICE);
  if (typeof fuelPrice !== "number") return fuelPrice;

  if (input.passengers.length > 32) {
    return { ok: false, field: "passengers", error: "Passengers must be 32 characters or fewer." };
  }
  const passTrimmed = input.passengers.trim();
  if (!passTrimmed) {
    return { ok: false, field: "passengers", error: "Enter the number of passengers." };
  }
  if (!INT_PATTERN.test(passTrimmed)) {
    return {
      ok: false,
      field: "passengers",
      error: "Passengers must be a whole number between 1 and 20.",
    };
  }
  const passengers = Number(passTrimmed);
  if (!Number.isSafeInteger(passengers) || passengers < 1 || passengers > MAX_PASSENGERS) {
    return {
      ok: false,
      field: "passengers",
      error: "Passengers must be a whole number between 1 and 20.",
    };
  }

  const effectiveDistance = distance * (input.roundTrip ? 2 : 1);
  const distanceMiles =
    input.distanceUnit === "miles" ? effectiveDistance : effectiveDistance / KM_PER_MILE;
  const distanceKm =
    input.distanceUnit === "km" ? effectiveDistance : effectiveDistance * KM_PER_MILE;

  let fuelGallons: number;
  let fuelLiters: number;

  if (input.efficiencyUnit === "mpg") {
    fuelGallons = distanceMiles / efficiency;
    fuelLiters = fuelGallons * LITERS_PER_US_GALLON;
  } else if (input.efficiencyUnit === "l100km") {
    fuelLiters = (distanceKm / 100) * efficiency;
    fuelGallons = fuelLiters / LITERS_PER_US_GALLON;
  } else {
    // km/L
    fuelLiters = distanceKm / efficiency;
    fuelGallons = fuelLiters / LITERS_PER_US_GALLON;
  }

  const totalCost =
    input.priceUnit === "gallon" ? fuelGallons * fuelPrice : fuelLiters * fuelPrice;
  const costPerPassenger = totalCost / passengers;
  const costPerMile = distanceMiles > 0 ? totalCost / distanceMiles : 0;
  const costPerKm = distanceKm > 0 ? totalCost / distanceKm : 0;

  let mpgEquivalent: number;
  let l100kmEquivalent: number;
  if (input.efficiencyUnit === "mpg") {
    mpgEquivalent = efficiency;
    l100kmEquivalent = (100 * LITERS_PER_US_GALLON) / (efficiency * KM_PER_MILE);
  } else if (input.efficiencyUnit === "l100km") {
    l100kmEquivalent = efficiency;
    mpgEquivalent = (100 * LITERS_PER_US_GALLON) / (efficiency * KM_PER_MILE);
  } else {
    l100kmEquivalent = 100 / efficiency;
    mpgEquivalent = (efficiency * LITERS_PER_US_GALLON) / KM_PER_MILE;
  }

  return {
    ok: true,
    result: {
      effectiveDistance,
      distanceUnit: input.distanceUnit,
      distanceMiles,
      distanceKm,
      fuelGallons,
      fuelLiters,
      totalCost,
      costPerPassenger,
      costPerMile,
      costPerKm,
      mpgEquivalent,
      l100kmEquivalent,
      passengers,
      roundTrip: input.roundTrip,
    },
  };
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatNumber(value: number, decimals = 2): string {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}
