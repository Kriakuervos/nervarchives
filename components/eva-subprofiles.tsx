import type { EvaUnit } from "@/lib/evas"

export function EvaSubprofiles({ units }: { units: EvaUnit[] }) {
  return (
    <section id="unidades" className="eva-subprofiles" aria-labelledby="eva-subprofiles-title">
      <div className="eva-subprofiles-heading">
        <p>SECCION 02 / HISTORIAL DE UNIDADES</p>
        <h2 id="eva-subprofiles-title">EVA <em>pilotados.</em></h2>
        <span>{String(units.length).padStart(2, "0")} REGISTROS ASOCIADOS</span>
      </div>
      <div className="eva-unit-grid">
        {units.map((unit) => (
          <article className="eva-unit-card" key={`${unit.designation}-${unit.continuity}`}>
            <div className="eva-unit-image"><img src={unit.image} alt={unit.imageAlt} loading="lazy" /><span>{unit.designation}</span></div>
            <div className="eva-unit-copy"><p className="eva-unit-continuity">{unit.continuity}</p><h3>{unit.title}</h3><p>{unit.description}</p><span className="eva-unit-connection">{unit.connection}</span></div>
          </article>
        ))}
      </div>
    </section>
  )
}
