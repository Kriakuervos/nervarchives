import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { hasHeroAccess, HERO_COOKIE } from "@/lib/hero-access"

export async function POST() {
  const cookieStore = await cookies()
  const token = cookieStore.get(HERO_COOKIE)?.value

  if (!token || !hasHeroAccess(token)) {
    return NextResponse.json({ success: false }, { status: 401, headers: { "Cache-Control": "no-store" } })
  }

  cookieStore.set(HERO_COOKIE, token, {
    httpOnly: true,
    maxAge: 60 * 15,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  })

  return NextResponse.json({ success: true }, { headers: { "Cache-Control": "no-store" } })
}
