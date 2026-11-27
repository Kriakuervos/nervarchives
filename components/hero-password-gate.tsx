"use client"

import { useState, type FormEvent } from "react"
import { RiLock2Line } from "@remixicon/react"

export function HeroPasswordGate() {
  const [password, setPassword] = useState("")
  const [error, setError] = useState(false)
  const [pending, setPending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(false)
    setPending(true)

    try {
      const response = await fetch("/api/hero-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      })

      if (!response.ok) {
        setError(true)
        return
      }

      window.location.reload()
    } catch {
      setError(true)
    } finally {
      setPending(false)
    }
  }

  return (
    <main className="nerv-home">
      <div className="nerv-home-grid" aria-hidden="true" />
      <header className="nerv-home-header">
        <span className="nerv-home-brand">
          <span className="nerv-brand-seal">N</span>
          <span>NERV <small>ARCHIVE DIVISION</small></span>
        </span>
        <span className="nerv-home-location">TOKYO-3 // CENTRAL DOGMA</span>
        <span className="nerv-home-signal"><i /> MAGI SYSTEM ONLINE</span>
      </header>
      <section className="nerv-gate-panel" aria-labelledby="nerv-gate-title">
        <p className="nerv-home-kicker"><span /> ACCESO RESTRINGIDO // AUTENTICACIÓN REQUERIDA</p>
        <h1 id="nerv-gate-title">ARCHIVO<br /><em>CLASIFICADO</em></h1>
        <p className="nerv-home-copy">Introduce la contraseña para acceder al archivo central de NERV.</p>
        <form className="nerv-gate-form" onSubmit={handleSubmit}>
          <label htmlFor="hero-password">CONTRASEÑA DE ACCESO</label>
          <input
            id="hero-password"
            name="password"
            type="password"
            autoComplete="current-password"
            autoFocus
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            aria-invalid={error}
            aria-describedby={error ? "hero-password-error" : undefined}
          />
          {error && <p id="hero-password-error" className="nerv-gate-error" role="alert">Contraseña incorrecta. Inténtalo de nuevo.</p>}
          <button type="submit" disabled={pending}>
            <RiLock2Line /> {pending ? "VERIFICANDO…" : "ENTRAR AL ARCHIVO"}
          </button>
        </form>
      </section>
      <footer className="nerv-home-footer">
        <span>PROPERTY OF NERV // ARCHIVE DIVISION</span>
        <span>SECURITY LEVEL <b>ALPHA</b></span>
        <span>2015 // TOKYO-3</span>
      </footer>
    </main>
  )
}
