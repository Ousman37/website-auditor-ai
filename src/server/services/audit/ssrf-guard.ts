import "server-only"

import dns from "node:dns/promises"
import { isIP } from "node:net"

/**
 * Blocks requests to internal/private network destinations before we ever
 * open a socket. Every hostname is resolved and every resolved address is
 * checked — this also covers "DNS rebinding" style attacks where a public
 * hostname resolves to a private IP.
 */

const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "localhost.localdomain",
  "metadata.google.internal",
])

const BLOCKED_HOSTNAME_SUFFIXES = [".local", ".internal", ".localhost"]

function isPrivateIPv4(address: string): boolean {
  const parts = address.split(".").map(Number)
  if (parts.length !== 4 || parts.some((part) => Number.isNaN(part))) {
    return true // malformed — fail closed
  }
  const [a, b] = parts

  if (a === 127) return true // loopback
  if (a === 10) return true // 10.0.0.0/8
  if (a === 172 && b >= 16 && b <= 31) return true // 172.16.0.0/12
  if (a === 192 && b === 168) return true // 192.168.0.0/16
  if (a === 169 && b === 254) return true // link-local, incl. cloud metadata (169.254.169.254)
  if (a === 100 && b >= 64 && b <= 127) return true // 100.64.0.0/10 (carrier-grade NAT)
  if (a === 0) return true // "this network"
  if (a >= 224) return true // multicast / reserved

  return false
}

function isPrivateIPv6(address: string): boolean {
  const normalized = address.toLowerCase()

  if (normalized === "::1") return true // loopback
  if (normalized === "::") return true // unspecified
  if (normalized.startsWith("fe80:")) return true // link-local
  if (normalized.startsWith("fc") || normalized.startsWith("fd")) return true // unique local (fc00::/7)
  if (normalized.startsWith("::ffff:")) {
    // IPv4-mapped IPv6 address — validate the embedded IPv4 address too.
    const mapped = normalized.replace("::ffff:", "")
    if (isIP(mapped) === 4) return isPrivateIPv4(mapped)
  }

  return false
}

export function isPrivateOrReservedIp(address: string): boolean {
  const version = isIP(address)
  if (version === 4) return isPrivateIPv4(address)
  if (version === 6) return isPrivateIPv6(address)
  return true // not a valid IP — fail closed
}

export function isBlockedHostname(hostname: string): boolean {
  const lower = hostname.toLowerCase()
  if (BLOCKED_HOSTNAMES.has(lower)) return true
  if (BLOCKED_HOSTNAME_SUFFIXES.some((suffix) => lower.endsWith(suffix))) {
    return true
  }
  return false
}

export interface SsrfCheckResult {
  allowed: boolean
  reason?: string
}

/**
 * Resolves `hostname` and verifies every A/AAAA record points at a public,
 * routable address. Must be called for the original host and again for
 * every redirect hop before the request is followed.
 */
export async function assertSafeToFetch(url: URL): Promise<SsrfCheckResult> {
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    return { allowed: false, reason: "Only http and https URLs are supported" }
  }

  const hostname = url.hostname

  if (isBlockedHostname(hostname)) {
    return { allowed: false, reason: "This host cannot be audited" }
  }

  // If the hostname is already a literal IP, skip DNS and check directly.
  if (isIP(hostname)) {
    if (isPrivateOrReservedIp(hostname)) {
      return { allowed: false, reason: "This host cannot be audited" }
    }
    return { allowed: true }
  }

  let addresses: string[]
  try {
    const records = await dns.lookup(hostname, { all: true, verbatim: true })
    addresses = records.map((record) => record.address)
  } catch {
    return { allowed: false, reason: "Could not resolve this hostname" }
  }

  if (addresses.length === 0) {
    return { allowed: false, reason: "Could not resolve this hostname" }
  }

  if (addresses.some(isPrivateOrReservedIp)) {
    return {
      allowed: false,
      reason: "This host resolves to a private network address",
    }
  }

  return { allowed: true }
}
