import type { Metadata } from "next"
import { cookies } from "next/headers"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { IdleSessionKeeper } from "@/components/idle-session-keeper"
import { hasHeroAccess, HERO_COOKIE } from "@/lib/hero-access"

export const metadata: Metadata = {
  title: "NERV // Archivo Central",
  description: "Expedientes clasificados del personal NERV, sus pilotos y las unidades Evangelion.",
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const cookieStore = await cookies()
  const hasAccess = hasHeroAccess(cookieStore.get(HERO_COOKIE)?.value)

  return (
    <html
      lang="es"
      suppressHydrationWarning
      className="antialiased"
    >
      <body>
        <ThemeProvider>
          <IdleSessionKeeper active={hasAccess} />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
