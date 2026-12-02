export type MaskInputMode = "cidr" | "mask";

export interface IpSubnetInput {
  maskMode: MaskInputMode;
  ipAddress: string;
  cidrPrefix: string;
  subnetMask: string;
}

export type IpSubnetField = "ipAddress" | "cidrPrefix" | "subnetMask";

export interface IpSubnetResult {
  ipAddress: string;
  cidrPrefix: number;
  subnetMask: string;
  wildcardMask: string;
  networkAddress: string;
  broadcastAddress: string;
  usableFirst: string;
  usableLast: string;
  totalHosts: number;
  usableHosts: number;
  ipClass: "Class A" | "Class B" | "Class C" | "Class D (Multicast)" | "Class E (Experimental)";
  scopeNote: string;
  isPrivate: boolean;
  ipBinary: string;
  maskBinary: string;
  networkBinary: string;
  specialRoutingNote: string | null;
}

export type IpSubnetOutcome =
  | { ok: true; result: IpSubnetResult }
  | { ok: false; field: IpSubnetField; error: string };

const OCTET_PATTERN = /^\d{1,3}$/;
const PREFIX_PATTERN = /^\/?(\d{1,2})$/;

export function parseIpv4ToUint32(
  raw: string,
): { ok: true; value: number; normalized: string } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (trimmed.length === 0) {
    return { ok: false, error: "Enter an IPv4 address." };
  }
  if (trimmed.length > 32) {
    return { ok: false, error: "IPv4 address must be 32 characters or fewer." };
  }

  const parts = trimmed.split(".");
  if (parts.length !== 4) {
    return { ok: false, error: "Enter 4 dot-separated octets (e.g., 192.168.1.42)." };
  }

  const octets: number[] = [];
  for (let i = 0; i < 4; i += 1) {
    const part = parts[i];
    if (!OCTET_PATTERN.test(part)) {
      return { ok: false, error: `Octet ${i + 1} must be an integer from 0 to 255.` };
    }
    const num = Number(part);
    if (!Number.isInteger(num) || num < 0 || num > 255) {
      return { ok: false, error: `Octet ${i + 1} must be between 0 and 255.` };
    }
    octets.push(num);
  }

  const value =
    (((octets[0] << 24) | (octets[1] << 16) | (octets[2] << 8) | octets[3]) >>> 0);

  return { ok: true, value, normalized: octets.join(".") };
}

export function uint32ToIpv4(value: number): string {
  return [
    (value >>> 24) & 255,
    (value >>> 16) & 255,
    (value >>> 8) & 255,
    value & 255,
  ].join(".");
}

export function uint32ToBinaryDotted(value: number): string {
  return [
    ((value >>> 24) & 255).toString(2).padStart(8, "0"),
    ((value >>> 16) & 255).toString(2).padStart(8, "0"),
    ((value >>> 8) & 255).toString(2).padStart(8, "0"),
    (value & 255).toString(2).padStart(8, "0"),
  ].join(".");
}

export function prefixToMaskUint32(prefix: number): number {
  if (prefix === 0) return 0;
  return (0xffffffff << (32 - prefix)) >>> 0;
}

export function maskUint32ToPrefix(mask: number): number | null {
  for (let prefix = 0; prefix <= 32; prefix += 1) {
    if (prefixToMaskUint32(prefix) === mask) {
      return prefix;
    }
  }
  return null;
}

export function classifyIpv4(ip: number): {
  ipClass: IpSubnetResult["ipClass"];
  scopeNote: string;
  isPrivate: boolean;
} {
  const firstOctet = (ip >>> 24) & 255;
  const secondOctet = (ip >>> 16) & 255;

  let ipClass: IpSubnetResult["ipClass"];
  if (firstOctet <= 127) ipClass = "Class A";
  else if (firstOctet <= 191) ipClass = "Class B";
  else if (firstOctet <= 223) ipClass = "Class C";
  else if (firstOctet <= 239) ipClass = "Class D (Multicast)";
  else ipClass = "Class E (Experimental)";

  if (firstOctet === 10) {
    return { ipClass, scopeNote: "Private (RFC 1918: 10.0.0.0/8)", isPrivate: true };
  }
  if (firstOctet === 172 && secondOctet >= 16 && secondOctet <= 31) {
    return { ipClass, scopeNote: "Private (RFC 1918: 172.16.0.0/12)", isPrivate: true };
  }
  if (firstOctet === 192 && secondOctet === 168) {
    return { ipClass, scopeNote: "Private (RFC 1918: 192.168.0.0/16)", isPrivate: true };
  }
  if (firstOctet === 127) {
    return { ipClass, scopeNote: "Loopback (RFC 1122: 127.0.0.0/8)", isPrivate: true };
  }
  if (firstOctet === 169 && secondOctet === 254) {
    return { ipClass, scopeNote: "Link-Local (RFC 3927: 169.254.0.0/16)", isPrivate: true };
  }
  if (firstOctet === 100 && secondOctet >= 64 && secondOctet <= 127) {
    return { ipClass, scopeNote: "Shared / CGNAT (RFC 6598: 100.64.0.0/10)", isPrivate: true };
  }
  if (ip === 0xffffffff) {
    return { ipClass, scopeNote: "Limited Broadcast (255.255.255.255)", isPrivate: true };
  }
  if (firstOctet >= 224 && firstOctet <= 239) {
    return { ipClass, scopeNote: "Multicast (RFC 5771: 224.0.0.0/4)", isPrivate: false };
  }
  if (firstOctet >= 240) {
    return { ipClass, scopeNote: "Reserved / Experimental (240.0.0.0/4)", isPrivate: false };
  }
  if (firstOctet === 0) {
    return { ipClass, scopeNote: "Current Network (RFC 1122: 0.0.0.0/8)", isPrivate: true };
  }

  return { ipClass, scopeNote: "Public Routable IPv4", isPrivate: false };
}

/**
 * Calculates IPv4 subnetting details per RFC 4632 (CIDR) and RFC 3021 (/31).
 */
export function calculateIpSubnet(input: IpSubnetInput): IpSubnetOutcome {
  const parsedIp = parseIpv4ToUint32(input.ipAddress);
  if (!parsedIp.ok) {
    return { ok: false, field: "ipAddress", error: parsedIp.error };
  }

  let cidrPrefix: number;
  if (input.maskMode === "cidr") {
    const trimmed = input.cidrPrefix.trim();
    if (trimmed.length === 0) {
      return { ok: false, field: "cidrPrefix", error: "Enter a CIDR prefix (/0 to /32)." };
    }
    if (trimmed.length > 32) {
      return {
        ok: false,
        field: "cidrPrefix",
        error: "CIDR prefix must be 32 characters or fewer.",
      };
    }
    const match = PREFIX_PATTERN.exec(trimmed);
    if (!match) {
      return {
        ok: false,
        field: "cidrPrefix",
        error: "CIDR prefix must be a whole number from 0 to 32 (e.g., 24 or /24).",
      };
    }
    const parsed = Number(match[1]);
    if (!Number.isInteger(parsed) || parsed < 0 || parsed > 32) {
      return {
        ok: false,
        field: "cidrPrefix",
        error: "CIDR prefix must be between 0 and 32.",
      };
    }
    cidrPrefix = parsed;
  } else {
    const parsedMask = parseIpv4ToUint32(input.subnetMask);
    if (!parsedMask.ok) {
      return { ok: false, field: "subnetMask", error: parsedMask.error };
    }
    const derivedPrefix = maskUint32ToPrefix(parsedMask.value);
    if (derivedPrefix === null) {
      return {
        ok: false,
        field: "subnetMask",
        error: "Subnet mask must have contiguous 1-bits followed by 0-bits (e.g., 255.255.255.0).",
      };
    }
    cidrPrefix = derivedPrefix;
  }

  const maskInt = prefixToMaskUint32(cidrPrefix);
  const wildcardInt = (~maskInt) >>> 0;
  const networkInt = (parsedIp.value & maskInt) >>> 0;
  const broadcastInt = (networkInt | wildcardInt) >>> 0;

  const totalHosts = 2 ** (32 - cidrPrefix);
  let usableHosts: number;
  let usableFirstInt: number;
  let usableLastInt: number;
  let specialRoutingNote: string | null = null;

  if (cidrPrefix === 32) {
    usableHosts = 1;
    usableFirstInt = networkInt;
    usableLastInt = networkInt;
    specialRoutingNote = "/32 single-host route (network, host, and broadcast refer to one IP).";
  } else if (cidrPrefix === 31) {
    usableHosts = 2;
    usableFirstInt = networkInt;
    usableLastInt = broadcastInt;
    specialRoutingNote = "/31 point-to-point link (RFC 3021): both addresses are usable.";
  } else {
    usableHosts = totalHosts - 2;
    usableFirstInt = (networkInt + 1) >>> 0;
    usableLastInt = (broadcastInt - 1) >>> 0;
  }

  const classification = classifyIpv4(parsedIp.value);

  return {
    ok: true,
    result: {
      ipAddress: parsedIp.normalized,
      cidrPrefix,
      subnetMask: uint32ToIpv4(maskInt),
      wildcardMask: uint32ToIpv4(wildcardInt),
      networkAddress: uint32ToIpv4(networkInt),
      broadcastAddress: uint32ToIpv4(broadcastInt),
      usableFirst: uint32ToIpv4(usableFirstInt),
      usableLast: uint32ToIpv4(usableLastInt),
      totalHosts,
      usableHosts,
      ipClass: classification.ipClass,
      scopeNote: classification.scopeNote,
      isPrivate: classification.isPrivate,
      ipBinary: uint32ToBinaryDotted(parsedIp.value),
      maskBinary: uint32ToBinaryDotted(maskInt),
      networkBinary: uint32ToBinaryDotted(networkInt),
      specialRoutingNote,
    },
  };
}
