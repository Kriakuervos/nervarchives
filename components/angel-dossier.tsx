import { RiArrowLeftLine, RiArrowRightUpLine, RiFileWarningLine, RiLock2Line } from "@remixicon/react"
import Link from "next/link"
import type { CSSProperties } from "react"
import { angels, type Angel } from "@/lib/angels"

export function AngelDossier({ angel }: { angel: Angel }) {
  const currentIndex = angels.findIndex(({ slug }) => slug === angel.slug)
  const previous = angels[(currentIndex - 1 + angels.length) % angels.length]
  const next = angels[(currentIndex + 1) % angels.length]

  return (
    <main className="rei-page angel-page" style={{ "--angel-accent": angel.accent } as CSSProperties}>
      <div className="rei-orbit rei-orbit-one" /><div className="rei-orbit rei-orbit-two" />
      <nav className="rei-nav dossier-nav">
        <Link className="rei-mark" href="/" aria-label="Volver al inicio NERV"><span className="rei-mark-ring" /><span>NERV // MAGI</span></Link>
        <p>ARCHIVO DE AMENAZAS / TOKYO-3</p><span className="dossier-date">ANG. {angel.number}-{angel.slug.toUpperCase()} // CLASIFICADO</span>
      </nav>
      <nav className="angel-switcher" aria-label="Cambiar de expediente de Ángel">
        {angels.map((entry) => <Link href={`/angeles/${entry.slug}`} aria-current={entry.slug === angel.slug ? "page" : undefined} key={entry.slug}><span>{entry.number}</span> {entry.name}</Link>)}
      </nav>
      <div className="dossier-alert"><RiFileWarningLine /><span>AMENAZA EXTRATERRESTRE // PROTOCOLO DE CONTENCIÓN ALPHA</span><b>NO ACERCARSE</b></div>
      <section className="angel-hero">
        <div className="angel-hero-copy">
          <p className="rei-kicker"><span /> NERV THREAT RECORD // SUBJECT {angel.number}</p>
          <p className="dossier-file">FICHA DE ENTIDAD // CLASIFICACIÓN {angel.kind}</p>
          <h1>{angel.name}<br /><em>{angel.title}</em></h1>
          <p className="angel-summary">{angel.summary}</p>
          <div className="angel-status"><RiLock2Line /><span>ESTADO DEL SUJETO</span><strong>{angel.profile.find(([label]) => label === "ESTADO")?.[1] ?? "CLASIFICADO"}</strong></div>
        </div>
        <figure className="angel-portrait">
          <div className="angel-portrait-frame"><div className="rei-grid" /><img src={angel.image} alt={angel.imageAlt} /><figcaption>REGISTRO VISUAL // {angel.number} — {angel.name}</figcaption></div>
          <p className="angel-photo-note">{angel.kind}<br />ARCHIVO DE AMENAZAS // NERV</p>
        </figure>
      </section>
      <section className="angel-data-section">
        <div className="angel-section-heading"><p>SECCION 01 / IDENTIFICACION</p><h2>Datos del<br /><em>sujeto.</em></h2></div>
        <p className="angel-description">{angel.appearance}</p>
        <div className="angel-facts">{angel.profile.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      </section>
      <section className="angel-report-section">
        <div className="angel-section-heading"><p>SECCION 02 / ANALISIS DE CAMPO</p><h2>Registro de<br /><em>contacto.</em></h2></div>
        <div className="angel-report-grid"><article><span>CAPACIDADES</span><p>{angel.abilities}</p></article><article><span>ENFRENTAMIENTO</span><p>{angel.encounter}</p></article><article><span>RESULTADO</span><p>{angel.outcome}</p></article></div>
      </section>
      <section className="angel-related-section">
        <div className="rei-archive-top"><p>SECCION 03 / ENTIDADES RELACIONADAS</p><Link href="/angeles">VER DIRECTORIO COMPLETO <RiArrowRightUpLine /></Link></div>
        <nav className="angel-previous-next" aria-label="Expedientes anterior y siguiente">
          <Link href={`/angeles/${previous.slug}`}><RiArrowLeftLine /><span>ANTERIOR<strong>{previous.number} // {previous.name}</strong></span></Link>
          <Link href={`/angeles/${next.slug}`}><span>SIGUIENTE<strong>{next.number} // {next.name}</strong></span><RiArrowRightUpLine /></Link>
        </nav>
      </section>
      <footer className="rei-footer dossier-footer"><Link href="/angeles" className="pilot-back"><RiArrowLeftLine /> VOLVER AL DIRECTORIO</Link><span><RiLock2Line /> EXPEDIENTE {angel.number}-{angel.slug.toUpperCase()} / FIN DE REGISTRO</span></footer>
    </main>
  )
}
