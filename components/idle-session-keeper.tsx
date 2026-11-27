"use client"

import { useEffect } from "react"

const IDLE_TIMEOUT = 15 * 60 * 1000
const REFRESH_INTERVAL = 30 * 1000
const ACTIVITY_WINDOW = 15 * 1000

export function IdleSessionKeeper({ active }: { active: boolean }) {
  useEffect(() => {
    if (!active) return

    let lastActivity = Date.now()
    let lastRefresh = 0
    let redirecting = false

    const refreshSession = async () => {
      if (Date.now() - lastRefresh < REFRESH_INTERVAL) return
      lastRefresh = Date.now()

      try {
        const response = await fetch("/api/hero-access/activity", { method: "POST", cache: "no-store" })
        if (response.status === 401 && !redirecting) {
          redirecting = true
          window.location.replace("/")
        }
      } catch {
        // Keep the current page usable if the session refresh request briefly fails.
      }
    }

    const recordActivity = () => {
      lastActivity = Date.now()
      void refreshSession()
    }

    const interval = window.setInterval(() => {
      const inactiveFor = Date.now() - lastActivity
      if (inactiveFor >= IDLE_TIMEOUT) {
        window.clearInterval(interval)
        window.location.replace("/")
        return
      }
      if (inactiveFor <= ACTIVITY_WINDOW) void refreshSession()
    }, REFRESH_INTERVAL)

    const activityEvents = ["pointerdown", "pointermove", "keydown", "touchstart", "wheel"] as const
    for (const eventName of activityEvents) {
      window.addEventListener(eventName, recordActivity, { passive: true })
    }
    void refreshSession()

    return () => {
      window.clearInterval(interval)
      for (const eventName of activityEvents) {
        window.removeEventListener(eventName, recordActivity)
      }
    }
  }, [active])

  return null
}
