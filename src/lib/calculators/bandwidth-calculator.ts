export type UnitStandard = "si" | "iec";
export type DataSizeUnit = "B" | "KB" | "MB" | "GB" | "TB";
export type BandwidthUnit = "kbps" | "Mbps" | "Gbps" | "MBps";

export interface BandwidthInput {
  unitStandard: UnitStandard;
  fileSize: string;
  fileSizeUnit: DataSizeUnit;
  bandwidth: string;
  bandwidthUnit: BandwidthUnit;
}

export type BandwidthField = "fileSize" | "bandwidth";

export interface BandwidthResult {
  totalBytes: number;
  totalBits: number;
  bitsPerSecond: number;
  megabitsPerSecond: number;
  megabytesPerSecondSI: number;
  mebibytesPerSecondIEC: number;
  transferSeconds: number;
  formattedDuration: string;
  monthlyTransferBytes30d: number;
  monthlyTransferTB: number;
  monthlyTransferTiB: number;
  formulaSummary: string;
}

export type BandwidthResponse =
  | { ok: true; result: BandwidthResult }
  | { ok: false; field: BandwidthField; error: string };

const SI_MULTIPLIERS: Record<DataSizeUnit, number> = {
  B: 1,
  KB: 1e3,
  MB: 1e6,
  GB: 1e9,
  TB: 1e12,
};

const IEC_MULTIPLIERS: Record<DataSizeUnit, number> = {
  B: 1,
  KB: 1024,
  MB: 1024 ** 2,
  GB: 1024 ** 3,
  TB: 1024 ** 4,
};

const BANDWIDTH_BITS_PER_SEC: Record<BandwidthUnit, number> = {
  kbps: 1e3,
  Mbps: 1e6,
  Gbps: 1e9,
  MBps: 8 * 1e6,
};

function parsePositive(
  raw: string,
  label: string,
  max: number
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 32) {
    return { ok: false, error: `Enter a valid positive number for ${label}.` };
  }
  if (!/^[+-]?(\d+(\.\d*)?|\.\d+)$/.test(trimmed)) {
    return { ok: false, error: `Enter a valid positive number for ${label}.` };
  }
  const n = Number(trimmed);
  if (!Number.isFinite(n) || n <= 0 || n > max) {
    return { ok: false, error: `${label} must be > 0 and at most ${max.toLocaleString("en-US")}.` };
  }
  return { ok: true, value: n };
}

export function formatDurationSeconds(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return "—";
  if (totalSeconds < 1) {
    return `${(totalSeconds * 1000).toFixed(0)} ms`;
  }
  if (totalSeconds < 60) {
    return `${totalSeconds.toFixed(2)} sec`;
  }
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = Math.round(totalSeconds % 60);

  const parts: string[] = [];
  if (days > 0) parts.push(`${days}d`);
  if (hours > 0) parts.push(`${hours}h`);
  if (minutes > 0) parts.push(`${minutes}m`);
  if (seconds > 0 || parts.length === 0) parts.push(`${seconds}s`);
  return parts.join(" ");
}

export function calculateBandwidth(input: BandwidthInput): BandwidthResponse {
  const sizeParsed = parsePositive(input.fileSize, "File size", 1e12);
  if (!sizeParsed.ok) {
    return { ok: false, field: "fileSize", error: sizeParsed.error };
  }

  const bwParsed = parsePositive(input.bandwidth, "Bandwidth", 1e9);
  if (!bwParsed.ok) {
    return { ok: false, field: "bandwidth", error: bwParsed.error };
  }

  const sizeMult =
    input.unitStandard === "iec"
      ? IEC_MULTIPLIERS[input.fileSizeUnit]
      : SI_MULTIPLIERS[input.fileSizeUnit];

  const totalBytes = sizeParsed.value * sizeMult;
  const totalBits = totalBytes * 8;
  const bitsPerSecond = bwParsed.value * BANDWIDTH_BITS_PER_SEC[input.bandwidthUnit];
  const transferSeconds = totalBits / bitsPerSecond;

  const megabitsPerSecond = bitsPerSecond / 1e6;
  const megabytesPerSecondSI = bitsPerSecond / 8 / 1e6;
  const mebibytesPerSecondIEC = bitsPerSecond / 8 / 1024 ** 2;

  const secondsIn30Days = 30 * 86400;
  const monthlyTransferBytes30d = (bitsPerSecond / 8) * secondsIn30Days;
  const monthlyTransferTB = monthlyTransferBytes30d / 1e12;
  const monthlyTransferTiB = monthlyTransferBytes30d / 1024 ** 4;

  const unitLabel =
    input.unitStandard === "iec" && input.fileSizeUnit !== "B"
      ? input.fileSizeUnit.replace("B", "iB")
      : input.fileSizeUnit;

  return {
    ok: true,
    result: {
      totalBytes,
      totalBits,
      bitsPerSecond,
      megabitsPerSecond,
      megabytesPerSecondSI,
      mebibytesPerSecondIEC,
      transferSeconds,
      formattedDuration: formatDurationSeconds(transferSeconds),
      monthlyTransferBytes30d,
      monthlyTransferTB,
      monthlyTransferTiB,
      formulaSummary: `${sizeParsed.value} ${unitLabel} (${totalBits.toLocaleString(
        "en-US"
      )} bits) ÷ ${megabitsPerSecond.toLocaleString("en-US", {
        maximumFractionDigits: 3,
      })} Mbps = ${formatDurationSeconds(transferSeconds)}`,
    },
  };
}
