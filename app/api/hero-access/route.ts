import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { getHeroAccessToken, HERO_COOKIE, isHeroPasswordValid } from "@/lib/hero-access"

export async function POST(request: Request) {
  let password: unknown

  try {
    const body = await request.json()
    password = body?.password
  } catch {
    return NextResponse.json({ success: false }, { status: 400 })
  }

  if (!isHeroPasswordValid(password)) {
    return NextResponse.json({ success: false }, { status: 401 })
  }

  const cookieStore = await cookies()
  cookieStore.set(HERO_COOKIE, getHeroAccessToken(), {
    httpOnly: true,
    maxAge: 60 * 15,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
  })

  return NextResponse.json({ success: true })
}
