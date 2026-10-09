import { RiArrowRightUpLine, RiLock2Line } from "@remixicon/react"
import Link from "next/link"
import type { CSSProperties } from "react"
import { angels } from "@/lib/angels"

export function AngelDirectoryPage() {
  return (
    <main className="nerv-pilot-index angel-index">
      <header className="nerv-index-header">
        <Link className="nerv-home-brand" href="/" aria-label="Volver al inicio NERV"><span className="nerv-brand-seal">N</span><span>NERV <small>ARCHIVE DIVISION</small></span></Link>
        <div className="nerv-directory-shortcuts"><span><RiLock2Line /> ARCHIVO DE AMENAZAS // TOKYO-3</span><Link href="/empleados">VER EMPLEADOS <RiArrowRightUpLine /></Link></div>
      </header>
      <section className="nerv-index-intro">
        <p className="nerv-home-kicker"><span /> SECCION 03 // ARCHIVO DE ÁNGELES</p>
        <h1>REGISTRO DE <em>ÁNGELES</em></h1>
        <p>Expedientes de las entidades identificadas por NERV como Ángeles. Abre una ficha para consultar su naturaleza, capacidades, enfrentamiento y estado.</p>
        <p className="angel-index-note">CLASIFICACIÓN DE LA SERIE ORIGINAL // 18 REGISTROS</p>
      </section>
      <section className="angel-directory-grid" aria-label="Expedientes de Ángeles">
        {angels.map((angel) => (
          <Link className="angel-directory-card" href={`/angeles/${angel.slug}`} key={angel.slug} style={{ "--angel-accent": angel.accent } as CSSProperties}>
            <div className="angel-card-image"><img src={angel.image} alt={angel.imageAlt} loading="lazy" /><span>{angel.number} // {angel.title}</span></div>
            <div className="angel-card-copy"><p>{angel.kind}</p><h2>{angel.name}</h2><span>{angel.summary}</span><strong>ABRIR EXPEDIENTE <RiArrowRightUpLine /></strong></div>
          </Link>
        ))}
      </section>
      <footer className="nerv-home-footer"><span>PROPERTY OF NERV // ARCHIVE DIVISION</span><span>SECURITY LEVEL <b>ALPHA</b></span><Link href="/">VOLVER AL INICIO</Link></footer>
    </main>
  )
}
