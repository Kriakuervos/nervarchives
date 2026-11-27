import "server-only"

import { createHmac, timingSafeEqual } from "node:crypto"

const HERO_PASSWORD = process.env.HERO_PASSWORD ?? ""
const HERO_COOKIE = "nerv-hero-access"

function createAccessToken() {
  return createHmac("sha256", HERO_PASSWORD).update("nerv-hero-access").digest("hex")
}

export function isHeroPasswordValid(password: unknown) {
  if (!HERO_PASSWORD || typeof password !== "string") return false
  const supplied = Buffer.from(password)
  const expected = Buffer.from(HERO_PASSWORD)
  return supplied.length === expected.length && timingSafeEqual(supplied, expected)
}

export function hasHeroAccess(token: string | undefined) {
  if (!token) return false
  const supplied = Buffer.from(token)
  const expected = Buffer.from(createAccessToken())
  return supplied.length === expected.length && timingSafeEqual(supplied, expected)
}

export function getHeroAccessToken() {
  return createAccessToken()
}

export { HERO_COOKIE }
