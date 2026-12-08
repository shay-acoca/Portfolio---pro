import { createHash, timingSafeEqual } from "crypto"
import type { NextRequest } from "next/server"

const digest = (value: string) => createHash("sha256").update(value).digest()

/** Constant-time string comparison (hashing first makes both sides the same length). */
export function safeEqual(a: string, b: string): boolean {
  return timingSafeEqual(digest(a), digest(b))
}

/** Checks the admin bearer token sent by /admin against ADMIN_PASSWORD. */
export function isAdminAuthorized(request: NextRequest): boolean {
  const adminPassword = process.env.ADMIN_PASSWORD
  if (!adminPassword) return false
  const header = request.headers.get("authorization") || ""
  return safeEqual(header, `Bearer ${adminPassword}`)
}

const hits = new Map<string, { count: number; reset: number }>()

/**
 * Small fixed-window limiter kept in memory. It is per server instance, so it slows down
 * guessing and spam rather than giving a hard guarantee, which is enough for this site.
 */
export function rateLimited(request: NextRequest, bucket: string, max: number, windowMs: number): boolean {
  const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0]?.trim() || "unknown"
  const key = `${bucket}:${ip}`
  const now = Date.now()
  const entry = hits.get(key)
  if (!entry || entry.reset <= now) {
    if (hits.size > 5000) for (const [k, v] of hits) if (v.reset <= now) hits.delete(k)
    hits.set(key, { count: 1, reset: now + windowMs })
    return false
  }
  entry.count += 1
  return entry.count > max
}

export const tooManyRequests = () =>
  new Response(JSON.stringify({ success: false, error: "Too many requests, try again later" }), {
    status: 429,
    headers: { "content-type": "application/json", "retry-after": "600" },
  })
