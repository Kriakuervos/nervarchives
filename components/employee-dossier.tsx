import { RiArrowLeftLine, RiArrowRightUpLine, RiFileWarningLine, RiLock2Line, RiShieldCheckLine } from "@remixicon/react"
import Link from "next/link"
import type { CSSProperties } from "react"
import { employees, type Employee } from "@/lib/employees"

export function EmployeeDossier({ employee }: { employee: Employee }) {
  return (
    <main className="rei-page dossier-page employee-page" style={{ "--employee-accent": employee.accent } as CSSProperties}>
      <div className="rei-orbit rei-orbit-one" /><div className="rei-orbit rei-orbit-two" />
      <nav className="rei-nav dossier-nav">
        <Link className="rei-mark" href="/" aria-label="Volver al inicio NERV"><span className="rei-mark-ring" /><span>NERV // MAGI</span></Link>
        <p>ARCHIVO CENTRAL / TOKYO-3</p><span className="dossier-date">EMP. {employee.number}-{employee.slug.toUpperCase()} // 2015.10.01</span>
      </nav>
      <nav className="employee-switcher" aria-label="Cambiar de expediente de empleado">
        {employees.map((entry) => <Link href={`/empleados/${entry.slug}`} aria-current={entry.slug === employee.slug ? "page" : undefined} key={entry.slug}>
          <span>{entry.number}</span> {entry.name === "DRA. RITSUKO" ? "RITSUKO" : entry.name}
        </Link>)}
      </nav>
      <div className="dossier-alert"><RiFileWarningLine /><span>DOCUMENTO CLASIFICADO — AUTORIZACION ALPHA REQUERIDA</span><b>NO DISTRIBUIR</b></div>
      <section className="employee-hero">
        <div className="employee-hero-copy">
          <p className="rei-kicker"><span /> NERV INTERNAL RECORD // STAFF {employee.number}</p>
          <p className="dossier-file">FICHA DE EMPLEADO // CONFIDENCIAL</p>
          <h1>{employee.name}<br /><em>{employee.surname}</em></h1>
          <p className="employee-theme">{employee.theme}</p>
          <p className="rei-intro">{employee.summary}</p>
          {employee.slug === "naoko" && <div className="employee-death-record"><span>REGISTRO DE DEFUNCION // INCIDENTE HISTORICO</span><p>Naoko estranguló a Rei I durante un arrebato. A continuación, se arrojó desde una pasarela elevada y cayó sobre el MAGI; su muerte se registra como suicidio.</p></div>}
          <div className="dossier-clearance"><RiLock2Line /><span>ESTADO DE ARCHIVO</span><strong>{employee.status}</strong></div>
        </div>
        <div className="employee-portrait">
          <div className="employee-portrait-halo" />
          <div className="employee-portrait-frame"><div className="rei-grid" /><img src={employee.image} alt={employee.imageAlt} /><span className="rei-photo-label">FOTO ID // {employee.slug.toUpperCase()}-{employee.number}</span></div>
          <p className="rei-portrait-caption">{employee.role}<br />NERV PERSONNEL FILE</p>
        </div>
        <aside className="rei-status"><span className="rei-status-dot" /> MAGI SYSTEM ONLINE<strong>09:42:17</strong><span>TOKYO-3 // GEOFRONT</span></aside>
      </section>
      <section className="rei-data-section employee-profile">
        <div className="rei-section-title"><p>SECCION 01 / IDENTIFICACION</p><h2>Ficha de<br /><em>servicio.</em></h2></div>
        <div className="dossier-summary"><RiShieldCheckLine /><p>{employee.summary}</p></div>
        <div className="dossier-table">{employee.profile.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>
      </section>
      <section className="rei-archive employee-archive">
        <div className="rei-archive-top"><p>SECCION 02 / DIRECTORIO DE PERSONAL</p><Link href="/empleados">VER TODOS LOS EMPLEADOS <RiArrowRightUpLine /></Link></div>
        <p className="employee-archive-copy">El acceso al resto de expedientes del personal NERV está disponible desde el directorio.</p>
      </section>
      <footer className="rei-footer dossier-footer"><Link href="/empleados" className="pilot-back"><RiArrowLeftLine /> VOLVER AL DIRECTORIO</Link><span><RiLock2Line /> EXPEDIENTE {employee.slug.toUpperCase()}-{employee.number} / FIN DE REGISTRO</span></footer>
    </main>
  )
}
