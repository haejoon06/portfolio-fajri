import { createHash } from "node:crypto";
import { neon, type NeonQueryFunction } from "@neondatabase/serverless";

let cachedSql: NeonQueryFunction<false, false> | null = null;
let cachedUrl: string | undefined;

export function getSql(): NeonQueryFunction<false, false> | null {
  const url = process.env.DATABASE_URL;
  if (!url) {
    return null;
  }
  if (!cachedSql || cachedUrl !== url) {
    cachedSql = neon(url);
    cachedUrl = url;
  }
  return cachedSql;
}

export function getJakartaDay(date: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(date);
}

export function buildVisitorHash(
  ip: string,
  userAgent: string,
  pubId: string,
  day: string
): string {
  const salt = process.env.CLICK_HASH_SALT || "portfolio-fajri-local-salt";
  const normalizedIp = ip.trim() || "unknown";
  const normalizedUa = userAgent.trim().slice(0, 256) || "unknown";
  return createHash("sha256")
    .update(`${salt}|${normalizedIp}|${normalizedUa}|${pubId}|${day}`)
    .digest("hex");
}
