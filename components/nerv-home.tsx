import { RiArrowRightUpLine, RiLock2Line } from "@remixicon/react"
import Link from "next/link"

export function NervHome() {
  return (
    <main className="nerv-home">
      <div className="nerv-home-grid" aria-hidden="true" />
      <header className="nerv-home-header">
        <Link className="nerv-home-brand" href="/" aria-label="NERV, inicio">
          <span className="nerv-brand-seal">N</span>
          <span>NERV <small>ARCHIVE DIVISION</small></span>
        </Link>
        <span className="nerv-home-location">TOKYO-3 // CENTRAL DOGMA</span>
        <span className="nerv-home-signal"><i /> MAGI SYSTEM ONLINE</span>
      </header>
      <section className="nerv-home-hero">
        <img className="nerv-hero-emblem" src="/nerv-logo.png" alt="" aria-hidden="true" />
        <p className="nerv-home-kicker"><span /> DEPARTAMENTO DE ARCHIVOS // ACCESO INTERNO</p>
        <h1>ARCHIVOS<br /><em>DE TOKYO-3</em></h1>
        <p className="nerv-home-copy">Somos NERV. Creamos y custodiamos los expedientes de nuestros pilotos, empleados y las entidades que amenazan a la humanidad.</p>
        <div className="nerv-home-stamp"><RiLock2Line /><span>DOCUMENTACION CENTRALIZADA</span><b>CLASIFICACION ALPHA</b></div>
        <div className="nerv-home-index">
          <span><b>06</b> EXPEDIENTES DE PILOTOS</span>
          <span><b>09</b> EXPEDIENTES DE EMPLEADOS</span>
          <span><b>18</b> REGISTROS DE ÁNGELES</span>
          <span><b>09</b> REGISTROS DE UNIDADES</span>
          <span><b>01</b> ARCHIVO CENTRAL</span>
        </div>
      </section>
      <nav className="nerv-access-rail" aria-label="Directorios NERV">
        <Link className="nerv-pilots-rail" href="/pilotos" aria-label="Abrir directorio de pilotos">
          <span className="nerv-pilots-rail-top">DIRECTORIO // SECCION 01</span>
          <strong>PILOTOS</strong>
          <span className="nerv-pilots-rail-bottom">ABRIR ARCHIVOS <RiArrowRightUpLine /></span>
        </Link>
        <Link className="nerv-pilots-rail nerv-employees-rail" href="/empleados" aria-label="Abrir directorio de empleados">
          <span className="nerv-pilots-rail-top">DIRECTORIO // SECCION 02</span>
          <strong>EMPLEADOS</strong>
          <span className="nerv-pilots-rail-bottom">ABRIR ARCHIVOS <RiArrowRightUpLine /></span>
        </Link>
        <Link className="nerv-pilots-rail nerv-angels-rail" href="/angeles" aria-label="Abrir archivo de Ángeles">
          <span className="nerv-pilots-rail-top">ARCHIVO // SECCION 03</span>
          <strong>ÁNGELES</strong>
          <span className="nerv-pilots-rail-bottom">ABRIR ARCHIVOS <RiArrowRightUpLine /></span>
        </Link>
      </nav>
      <footer className="nerv-home-footer">
        <span>PROPERTY OF NERV // ARCHIVE DIVISION</span>
        <span>SECURITY LEVEL <b>ALPHA</b></span>
        <span>2015 // TOKYO-3</span>
      </footer>
    </main>
  )
}
