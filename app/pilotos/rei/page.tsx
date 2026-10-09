import { RiArrowRightUpLine, RiFileWarningLine, RiLock2Line, RiShieldCheckLine } from "@remixicon/react"
import Link from "next/link"
import { EvaSubprofiles } from "@/components/eva-subprofiles"
import { evaProfiles } from "@/lib/evas"
import { pilots } from "@/lib/pilots"

const records = [
  ["00", "ACTIVACION EVA-00", "ENTRY PLUG // NUCLEO CENTRAL", "SINCRONIZACION 98.4%"],
  ["01", "EVALUACION PSICOLOGICA", "ARCHIVO PERSONAL // SECCION 3", "ACCESO PARCIAL"],
  ["02", "INCIDENTE TERMINAL DOGMA", "REGISTRO DE SEGURIDAD // NIVEL 5", "CLASIFICADO"],
]

const profile = [
  ["NOMBRE", "AYANAMI, REI"],
  ["DESIGNACION", "FIRST CHILD"],
  ["PILOTA ASIGNADA", "EVANGELION UNIDAD-00"],
  ["TUTOR LEGAL", "IKARI, GENSHI"],
  ["ESTADO", "ACTIVA / BAJO OBSERVACION"],
  ["NIVEL DE ACCESO", "ALPHA - RESTRINGIDO"],
]

export default function Page() {
  return (
    <main className="rei-page dossier-page">
      <div className="rei-orbit rei-orbit-one" />
      <div className="rei-orbit rei-orbit-two" />

      <nav className="rei-nav dossier-nav" aria-label="NERV dossier navigation">
        <Link className="rei-mark" href="/" aria-label="Volver al inicio NERV"><span className="rei-mark-ring" /><span>NERV // MAGI</span></Link>
        <p>ARCHIVO CENTRAL / TOKYO-3</p>
        <span className="dossier-date">EXP. 00-REI-A // 2015.10.01</span>
      </nav>

      <div className="dossier-alert"><RiFileWarningLine /> <span>DOCUMENTO CLASIFICADO — AUTORIZACION ALPHA REQUERIDA</span><b>NO DISTRIBUIR</b></div>

      <nav className="pilot-switcher" aria-label="Cambiar de expediente">
        <div className="pilot-switch-item">
          <span className="pilot-switch-current" aria-current="page">00 <span>REI</span></span>
          <Link href="/pilotos/rei#unidades" className="pilot-eva-switch-link">UNIDADES EVA</Link>
        </div>
        {pilots.map((pilot) => <div className="pilot-switch-item" key={pilot.slug}>
          <Link href={`/${pilot.slug}`} className="pilot-switch-link">{pilot.number} <span>{pilot.name}</span></Link>
          <Link href={`/${pilot.slug}#unidades`} className="pilot-eva-switch-link">UNIDADES EVA</Link>
        </div>)}
      </nav>

      <section id="inicio" className="rei-hero dossier-hero">
        <div className="rei-hero-copy">
          <p className="rei-kicker"><span /> NERV INTERNAL RECORD // SUBJECT 00</p>
          <p className="dossier-file">FICHA DE PERSONAL // CONFIDENCIAL</p>
          <h1>REI<br /><em>AYANAMI</em></h1>
          <p className="rei-intro">Sujeto reservado para el programa Evangelion. La informacion biologica y de origen queda restringida por orden directa del comandante.</p>
          <div className="dossier-clearance"><RiLock2Line /><span>ESTADO DE ARCHIVO</span><strong>CLASIFICADO</strong></div>
        </div>

        <div className="rei-portrait dossier-photo" aria-label="Fotografia clasificada de Rei Ayanami">
          <div className="rei-halo" />
          <div className="rei-portrait-frame"><div className="rei-grid" /><img className="rei-real-portrait rei-id-portrait" src="https://i.pinimg.com/originals/41/b5/87/41b587be9085d70680d49a27d2522424.gif" alt="Retrato frontal y serio de Rei Ayanami" /><span className="rei-photo-label">FOTO ID // AYA-00</span><span className="dossier-redact">RESTRINGIDO</span></div>
          <p className="rei-portrait-caption">SUJETO // FIRST CHILD<br />NERV PERSONNEL FILE</p>
        </div>
        <aside className="rei-status"><span className="rei-status-dot" /> MAGI SYSTEM ONLINE<strong>09:42:17</strong><span>TOKYO-3 // GEOFRONT</span></aside>
      </section>

      <section id="perfil" className="rei-data-section dossier-profile">
        <div className="rei-section-title"><p>SECCION 01 / IDENTIFICACION</p><h2>Ficha de<br /><em>personal.</em></h2></div>
        <div className="dossier-summary"><RiShieldCheckLine /><p>Autorizada para pilotar la Unidad-00. El perfil de compatibilidad presenta resultados fuera de los parametros habituales.</p></div>
        <div className="dossier-table">{profile.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      </section>
      <EvaSubprofiles units={evaProfiles.rei} />
      <section id="archivo" className="rei-archive dossier-archive">
        <div className="rei-archive-top"><p>SECCION 03 / REGISTROS VINCULADOS</p><span>3 ENTRADAS DISPONIBLES</span></div>
        <div className="rei-records">{records.map(([number, title, location, status]) => <article className="rei-record" key={number}><span className="rei-record-number">{number}</span><div><p>{location}</p><h3>{title}</h3></div><span className="rei-record-status">{status}</span><RiArrowRightUpLine /></article>)}</div>
        <article className="rei-impact-card rei-clone-report"><div><p>ANEXO SELLADO // TERMINAL DOGMA</p><h3>PROYECTO <em>REI.</em></h3><p className="rei-report-text">Se han localizado multiples cuerpos de reserva en las instalaciones inferiores. Su funcion permanece restringida a personal con autorizacion Alpha. Cualquier consulta sobre la Serie Ayanami debe ser remitida directamente al Comandante Ikari.</p></div><span>ESTADO: CUSTODIA NERV<br />ACCESO: NIVEL ALPHA</span></article>
      </section>

      <section className="pilot-directory" aria-labelledby="pilot-directory-title">
        <div className="rei-archive-top"><p id="pilot-directory-title">SECCION 04 / OTROS EXPEDIENTES</p><span>5 PILOTOS REGISTRADOS</span></div>
        <div className="pilot-directory-grid">{pilots.map((pilot) => <Link className={`pilot-directory-card pilot-${pilot.slug}`} href={`/${pilot.slug}`} key={pilot.slug}>
          <span className="pilot-directory-number">{pilot.number} // {pilot.designation}</span><strong>{pilot.name} <em>{pilot.surname}</em></strong><span className="pilot-directory-eva">{pilot.eva}</span><RiArrowRightUpLine />
        </Link>)}</div>
      </section>

      <footer id="secuencia" className="rei-footer dossier-footer"><p>PROPIEDAD DE NERV // DEPARTAMENTO DE OPERACIONES ESPECIALES</p><span><RiLock2Line /> EXPEDIENTE AYA-00 / FIN DE REGISTRO</span></footer>
    </main>
  )
}
