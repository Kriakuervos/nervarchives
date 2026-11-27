import { NervHome } from "@/components/nerv-home"
import { HeroPasswordGate } from "@/components/hero-password-gate"
import { cookies } from "next/headers"
import { hasHeroAccess, HERO_COOKIE } from "@/lib/hero-access"

export default async function Page() {
  const cookieStore = await cookies()
  const hasAccess = hasHeroAccess(cookieStore.get(HERO_COOKIE)?.value)

  return hasAccess ? <NervHome /> : <HeroPasswordGate />
}
