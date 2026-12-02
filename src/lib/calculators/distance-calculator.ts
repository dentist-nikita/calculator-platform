export type DistanceMode = "2d" | "3d" | "latlong";

export type DistanceField =
  | "x1"
  | "y1"
  | "z1"
  | "x2"
  | "y2"
  | "z2"
  | "lat1"
  | "lon1"
  | "lat2"
  | "lon2";

export interface DistanceInput {
  mode: DistanceMode;
  x1: string;
  y1: string;
  z1: string;
  x2: string;
  y2: string;
  z2: string;
  lat1: string;
  lon1: string;
  lat2: string;
  lon2: string;
}

export interface DistanceResult {
  mode: DistanceMode;
  distance: number;
  dx?: number;
  dy?: number;
  dz?: number;
  midpoint?: { x: number; y: number; z?: number };
  distanceKm?: number;
  distanceMiles?: number;
  distanceNauticalMiles?: number;
  distanceMeters?: number;
  initialBearingDeg?: number;
}

export type DistanceCalculationResult =
  | { ok: true; result: DistanceResult }
  | { ok: false; field: DistanceField; error: string };

const MAX_INPUT_LENGTH = 32;
const MAX_COORD = 1e12;
const EARTH_RADIUS_KM = 6371.0088; // IUGG mean Earth radius
const KM_PER_MILE = 1.609344; // Exact NIST SP 811
const KM_PER_NM = 1.852; // Exact international nautical mile

function parseBoundedNumber(
  raw: string,
  label: string,
  min: number,
  max: number,
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, error: `Enter a value for ${label}.` };
  }
  if (trimmed.length > MAX_INPUT_LENGTH) {
    return { ok: false, error: `${label} must be ${MAX_INPUT_LENGTH} characters or fewer.` };
  }
  const normalized = trimmed.replace(/,/g, "");
  if (!/^[+-]?(\d+(\.\d+)?|\.\d+)$/.test(normalized)) {
    return { ok: false, error: `Enter a valid number for ${label}.` };
  }
  const num = Number(normalized);
  if (!Number.isFinite(num)) {
    return { ok: false, error: `${label} must be a finite number.` };
  }
  if (num < min || num > max) {
    return { ok: false, error: `${label} must be between ${min} and ${max}.` };
  }
  return { ok: true, value: num };
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function calculateDistance(input: DistanceInput): DistanceCalculationResult {
  if (input.mode === "2d") {
    const px1 = parseBoundedNumber(input.x1, "x₁", -MAX_COORD, MAX_COORD);
    if (!px1.ok) return { ok: false, field: "x1", error: px1.error };
    const py1 = parseBoundedNumber(input.y1, "y₁", -MAX_COORD, MAX_COORD);
    if (!py1.ok) return { ok: false, field: "y1", error: py1.error };
    const px2 = parseBoundedNumber(input.x2, "x₂", -MAX_COORD, MAX_COORD);
    if (!px2.ok) return { ok: false, field: "x2", error: px2.error };
    const py2 = parseBoundedNumber(input.y2, "y₂", -MAX_COORD, MAX_COORD);
    if (!py2.ok) return { ok: false, field: "y2", error: py2.error };

    const dx = px2.value - px1.value;
    const dy = py2.value - py1.value;
    const distance = Math.hypot(dx, dy);

    return {
      ok: true,
      result: {
        mode: "2d",
        distance,
        dx,
        dy,
        midpoint: { x: (px1.value + px2.value) / 2, y: (py1.value + py2.value) / 2 },
      },
    };
  }

  if (input.mode === "3d") {
    const px1 = parseBoundedNumber(input.x1, "x₁", -MAX_COORD, MAX_COORD);
    if (!px1.ok) return { ok: false, field: "x1", error: px1.error };
    const py1 = parseBoundedNumber(input.y1, "y₁", -MAX_COORD, MAX_COORD);
    if (!py1.ok) return { ok: false, field: "y1", error: py1.error };
    const pz1 = parseBoundedNumber(input.z1, "z₁", -MAX_COORD, MAX_COORD);
    if (!pz1.ok) return { ok: false, field: "z1", error: pz1.error };
    const px2 = parseBoundedNumber(input.x2, "x₂", -MAX_COORD, MAX_COORD);
    if (!px2.ok) return { ok: false, field: "x2", error: px2.error };
    const py2 = parseBoundedNumber(input.y2, "y₂", -MAX_COORD, MAX_COORD);
    if (!py2.ok) return { ok: false, field: "y2", error: py2.error };
    const pz2 = parseBoundedNumber(input.z2, "z₂", -MAX_COORD, MAX_COORD);
    if (!pz2.ok) return { ok: false, field: "z2", error: pz2.error };

    const dx = px2.value - px1.value;
    const dy = py2.value - py1.value;
    const dz = pz2.value - pz1.value;
    const distance = Math.hypot(dx, dy, dz);

    return {
      ok: true,
      result: {
        mode: "3d",
        distance,
        dx,
        dy,
        dz,
        midpoint: {
          x: (px1.value + px2.value) / 2,
          y: (py1.value + py2.value) / 2,
          z: (pz1.value + pz2.value) / 2,
        },
      },
    };
  }

  // Haversine lat/long great-circle distance
  const pLat1 = parseBoundedNumber(input.lat1, "Latitude 1", -90, 90);
  if (!pLat1.ok) return { ok: false, field: "lat1", error: pLat1.error };
  const pLon1 = parseBoundedNumber(input.lon1, "Longitude 1", -180, 180);
  if (!pLon1.ok) return { ok: false, field: "lon1", error: pLon1.error };
  const pLat2 = parseBoundedNumber(input.lat2, "Latitude 2", -90, 90);
  if (!pLat2.ok) return { ok: false, field: "lat2", error: pLat2.error };
  const pLon2 = parseBoundedNumber(input.lon2, "Longitude 2", -180, 180);
  if (!pLon2.ok) return { ok: false, field: "lon2", error: pLon2.error };

  const phi1 = toRad(pLat1.value);
  const phi2 = toRad(pLat2.value);
  const dPhi = toRad(pLat2.value - pLat1.value);
  const dLambda = toRad(pLon2.value - pLon1.value);

  const sinDPhi = Math.sin(dPhi / 2);
  const sinDLambda = Math.sin(dLambda / 2);
  const a = sinDPhi * sinDPhi + Math.cos(phi1) * Math.cos(phi2) * sinDLambda * sinDLambda;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(Math.max(0, 1 - a)));

  const distanceKm = EARTH_RADIUS_KM * c;
  const distanceMiles = distanceKm / KM_PER_MILE;
  const distanceNauticalMiles = distanceKm / KM_PER_NM;
  const distanceMeters = distanceKm * 1000;

  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x = Math.cos(phi1) * Math.sin(phi2) - Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
  const initialBearingDeg = ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;

  return {
    ok: true,
    result: {
      mode: "latlong",
      distance: distanceKm,
      distanceKm,
      distanceMiles,
      distanceNauticalMiles,
      distanceMeters,
      initialBearingDeg,
    },
  };
}
