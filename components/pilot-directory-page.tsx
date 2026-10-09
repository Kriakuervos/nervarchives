import { RiArrowRightUpLine, RiLock2Line } from "@remixicon/react"
import Link from "next/link"
import { pilots } from "@/lib/pilots"

const rei = {
  slug: "rei",
  number: "00",
  name: "REI",
  surname: "AYANAMI",
  designation: "FIRST CHILD",
  eva: "EVANGELION UNIDAD-00",
  image: "https://www.citypng.com/public/uploads/preview/hd-rei-ayanami-face-png-31624304681ojde2ol9sx.png?v=2023062912",
  imageAlt: "Retrato de Rei Ayanami con el rostro completo visible",
  status: "ACTIVA / BAJO OBSERVACION",
}

const allPilots = [rei, ...pilots]

export function PilotDirectoryPage() {
  return (
    <main className="nerv-pilot-index">
      <header className="nerv-index-header">
        <Link className="nerv-home-brand" href="/" aria-label="Volver al inicio NERV">
          <span className="nerv-brand-seal">N</span><span>NERV <small>ARCHIVE DIVISION</small></span>
        </Link>
        <div className="nerv-directory-shortcuts"><span><RiLock2Line /> DIRECTORIO DE PERSONAL // TOKYO-3</span><Link href="/empleados">VER EMPLEADOS <RiArrowRightUpLine /></Link></div>
      </header>
      <section className="nerv-index-intro">
        <p className="nerv-home-kicker"><span /> SECCION 01 // PERSONAL DE PILOTAJE</p>
        <h1>ARCHIVO DE <em>PILOTOS</em></h1>
        <p>Expedientes registrados por la division de archivos de NERV. Selecciona un sujeto para consultar su perfil y el historial de unidades asociadas.</p>
      </section>
      <section className="nerv-pilot-grid" aria-label="Expedientes de pilotos">
        {allPilots.map((pilot) => {
          const href = pilot.slug === "rei" ? "/pilotos/rei" : `/${pilot.slug}`
          return (
            <article className={`nerv-pilot-card pilot-${pilot.slug}`} key={pilot.slug}>
              <div className="nerv-pilot-card-photo"><img className={`pilot-card-photo-${pilot.slug}`} src={pilot.image} alt={pilot.imageAlt} loading="lazy" /><span>{pilot.number} // {pilot.designation}</span></div>
              <div className="nerv-pilot-card-info">
                <p>{pilot.status}</p>
                <h2>{pilot.name}<em>{pilot.surname}</em></h2>
                <span className="nerv-pilot-unit">{pilot.eva}</span>
                <Link href={href}>ABRIR EXPEDIENTE <RiArrowRightUpLine /></Link>
              </div>
            </article>
          )
        })}
      </section>
      <footer className="nerv-home-footer"><span>PROPERTY OF NERV // ARCHIVE DIVISION</span><span>SECURITY LEVEL <b>ALPHA</b></span><Link href="/">VOLVER AL INICIO</Link></footer>
    </main>
  )
}
