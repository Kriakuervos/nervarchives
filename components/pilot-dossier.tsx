import { RiArrowLeftLine, RiArrowRightUpLine, RiFileWarningLine, RiLock2Line, RiShieldCheckLine } from "@remixicon/react"
import Link from "next/link"
import type { CSSProperties } from "react"
import { EvaSubprofiles } from "@/components/eva-subprofiles"
import { evaProfiles } from "@/lib/evas"
import { pilots, type Pilot } from "@/lib/pilots"

export function PilotDossier({ pilot }: { pilot: Pilot }) {
  return (
    <main className={`rei-page dossier-page pilot-page pilot-${pilot.slug}`} style={{ "--pilot-accent": pilot.accent } as CSSProperties & { "--pilot-accent": string }}>
      <div className="rei-orbit rei-orbit-one" /><div className="rei-orbit rei-orbit-two" />
      <nav className="rei-nav dossier-nav" aria-label="Navegacion de expedientes NERV">
        <Link className="rei-mark" href="/pilotos/rei" aria-label="Volver al expediente de Rei"><span className="rei-mark-ring" /><span>NERV // MAGI</span></Link>
        <p>ARCHIVO CENTRAL / TOKYO-3</p><span className="dossier-date">EXP. {pilot.number}-{pilot.slug.toUpperCase()} // 2015.10.01</span>
      </nav>
      <nav className="pilot-switcher" aria-label="Cambiar de expediente">
        <div className="pilot-switch-item">
          <Link href="/pilotos/rei#inicio" className="pilot-switch-link">00 <span>REI</span></Link>
          <Link href="/pilotos/rei#unidades" className="pilot-eva-switch-link">UNIDADES EVA</Link>
        </div>
        {pilots.map((entry) => <div className="pilot-switch-item" key={entry.slug}>
          <Link href={`/${entry.slug}#inicio`} aria-current={entry.slug === pilot.slug ? "page" : undefined} className="pilot-switch-link">{entry.number} <span>{entry.name}</span></Link>
          <Link href={`/${entry.slug}#unidades`} className="pilot-eva-switch-link">UNIDADES EVA</Link>
        </div>)}
      </nav>
      <div className="dossier-alert"><RiFileWarningLine /><span>DOCUMENTO CLASIFICADO — AUTORIZACION ALPHA REQUERIDA</span><b>NO DISTRIBUIR</b></div>
      <section className="rei-hero dossier-hero">
        <div className="rei-hero-copy">
          <p className="rei-kicker"><span /> NERV INTERNAL RECORD // SUBJECT {pilot.number}</p>
          <p className="dossier-file">FICHA DE PERSONAL // CONFIDENCIAL</p>
          <h1>{pilot.name}<br /><em>{pilot.surname}</em></h1>
          <p className="pilot-theme">{pilot.theme}</p>
          <p className="rei-intro">{pilot.summary}</p>
          <div className="dossier-clearance"><RiLock2Line /><span>ESTADO DE ARCHIVO</span><strong>{pilot.status.split(" /")[0]}</strong></div>
        </div>
        <div className="rei-portrait dossier-photo" aria-label={`Fotografia clasificada de ${pilot.name} ${pilot.surname}`}>
          <div className="rei-halo" /><div className="rei-portrait-frame"><div className="rei-grid" /><img className="rei-real-portrait rei-id-portrait" src={pilot.image} alt={pilot.imageAlt} /><span className="rei-photo-label">FOTO ID // {pilot.slug.toUpperCase()}-{pilot.number}</span><span className="dossier-redact">RESTRINGIDO</span></div>
          <p className="rei-portrait-caption">SUJETO // {pilot.designation}<br />NERV PERSONNEL FILE</p>
        </div>
        <aside className="rei-status"><span className="rei-status-dot" /> MAGI SYSTEM ONLINE<strong>09:42:17</strong><span>TOKYO-3 // GEOFRONT</span></aside>
      </section>
      <section className="rei-data-section dossier-profile">
        <div className="rei-section-title"><p>SECCION 01 / IDENTIFICACION</p><h2>Ficha de<br /><em>personal.</em></h2></div>
        <div className="dossier-summary"><RiShieldCheckLine /><p>{pilot.summary}</p></div>
        <div className="dossier-table">{pilot.profile.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      </section>
      <EvaSubprofiles units={evaProfiles[pilot.slug]} />
      <section className="rei-archive dossier-archive">
        <div className="rei-archive-top"><p>SECCION 03 / REGISTROS VINCULADOS</p><span>3 ENTRADAS DISPONIBLES</span></div>
        <div className="rei-records">{pilot.records.map(([number, title, location, status]) => <article className="rei-record" key={number}><span className="rei-record-number">{number}</span><div><p>{location}</p><h3>{title}</h3></div><span className="rei-record-status">{status}</span><RiArrowRightUpLine /></article>)}</div>
        <article className="rei-impact-card rei-clone-report pilot-report"><div><p>ANEXO SELLADO // {pilot.eva}</p><h3>{pilot.reportTitle}</h3><p className="rei-report-text">{pilot.report}</p></div><span>ESTADO: {pilot.status}<br />DESIGNACION: {pilot.designation}</span></article>
      </section>
      <footer className="rei-footer dossier-footer"><Link href="/pilotos/rei" className="pilot-back"><RiArrowLeftLine /> VOLVER A REI</Link><span><RiLock2Line /> EXPEDIENTE {pilot.slug.toUpperCase()}-{pilot.number} / FIN DE REGISTRO</span></footer>
    </main>
  )
}
