import { describe, expect, it } from "vitest";
import {
  calculateIpSubnet,
  maskUint32ToPrefix,
  parseIpv4ToUint32,
  prefixToMaskUint32,
  uint32ToIpv4,
} from "./ip-subnet-calculator";

describe("ip-subnet-calculator", () => {
  it("computes standard /24 private subnet in CIDR mode", () => {
    const outcome = calculateIpSubnet({
      maskMode: "cidr",
      ipAddress: "192.168.1.42",
      cidrPrefix: "/24",
      subnetMask: "255.255.255.0",
    });

    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;

    expect(outcome.result.cidrPrefix).toBe(24);
    expect(outcome.result.subnetMask).toBe("255.255.255.0");
    expect(outcome.result.wildcardMask).toBe("0.0.0.255");
    expect(outcome.result.networkAddress).toBe("192.168.1.0");
    expect(outcome.result.broadcastAddress).toBe("192.168.1.255");
    expect(outcome.result.usableFirst).toBe("192.168.1.1");
    expect(outcome.result.usableLast).toBe("192.168.1.254");
    expect(outcome.result.totalHosts).toBe(256);
    expect(outcome.result.usableHosts).toBe(254);
    expect(outcome.result.ipClass).toBe("Class C");
    expect(outcome.result.isPrivate).toBe(true);
    expect(outcome.result.specialRoutingNote).toBeNull();
  });

  it("derives CIDR prefix in dotted subnet mask mode", () => {
    const outcome = calculateIpSubnet({
      maskMode: "mask",
      ipAddress: "172.16.5.10",
      cidrPrefix: "24",
      subnetMask: "255.255.0.0",
    });

    expect(outcome.ok).toBe(true);
    if (!outcome.ok) return;

    expect(outcome.result.cidrPrefix).toBe(16);
    expect(outcome.result.networkAddress).toBe("172.16.0.0");
    expect(outcome.result.broadcastAddress).toBe("172.16.255.255");
    expect(outcome.result.totalHosts).toBe(65536);
    expect(outcome.result.usableHosts).toBe(65534);
    expect(outcome.result.ipClass).toBe("Class B");
    expect(outcome.result.isPrivate).toBe(true);
  });

  it("handles /31 RFC 3021 point-to-point and /32 single-host and /0 boundaries", () => {
    const p2p = calculateIpSubnet({
      maskMode: "cidr",
      ipAddress: "10.0.0.4",
      cidrPrefix: "31",
      subnetMask: "",
    });
    expect(p2p.ok).toBe(true);
    if (p2p.ok) {
      expect(p2p.result.usableHosts).toBe(2);
      expect(p2p.result.usableFirst).toBe("10.0.0.4");
      expect(p2p.result.usableLast).toBe("10.0.0.5");
      expect(p2p.result.specialRoutingNote).toContain("RFC 3021");
    }

    const host = calculateIpSubnet({
      maskMode: "cidr",
      ipAddress: "8.8.8.8",
      cidrPrefix: "32",
      subnetMask: "",
    });
    expect(host.ok).toBe(true);
    if (host.ok) {
      expect(host.result.totalHosts).toBe(1);
      expect(host.result.usableHosts).toBe(1);
      expect(host.result.isPrivate).toBe(false);
      expect(host.result.scopeNote).toBe("Public Routable IPv4");
    }

    const zeroPrefix = calculateIpSubnet({
      maskMode: "cidr",
      ipAddress: "0.0.0.0",
      cidrPrefix: "0",
      subnetMask: "",
    });
    expect(zeroPrefix.ok).toBe(true);
    if (zeroPrefix.ok) {
      expect(zeroPrefix.result.totalHosts).toBe(4294967296);
      expect(zeroPrefix.result.usableHosts).toBe(4294967294);
    }
  });

  it("validates helper conversions and rejects invalid IP, CIDR, and non-contiguous masks", () => {
    expect(uint32ToIpv4(prefixToMaskUint32(24))).toBe("255.255.255.0");
    const parsed25 = parseIpv4ToUint32("255.255.255.128");
    expect(parsed25.ok).toBe(true);
    if (parsed25.ok) {
      expect(maskUint32ToPrefix(parsed25.value)).toBe(25);
    }

    const badIp = calculateIpSubnet({
      maskMode: "cidr",
      ipAddress: "192.168.1.256",
      cidrPrefix: "24",
      subnetMask: "",
    });
    expect(badIp.ok).toBe(false);
    if (!badIp.ok) expect(badIp.field).toBe("ipAddress");

    const badPrefix = calculateIpSubnet({
      maskMode: "cidr",
      ipAddress: "192.168.1.1",
      cidrPrefix: "33",
      subnetMask: "",
    });
    expect(badPrefix.ok).toBe(false);
    if (!badPrefix.ok) expect(badPrefix.field).toBe("cidrPrefix");

    const nonContiguousMask = calculateIpSubnet({
      maskMode: "mask",
      ipAddress: "192.168.1.1",
      cidrPrefix: "24",
      subnetMask: "255.0.255.0",
    });
    expect(nonContiguousMask.ok).toBe(false);
    if (!nonContiguousMask.ok) expect(nonContiguousMask.field).toBe("subnetMask");
  });
});
