import { RiArrowRightUpLine, RiLock2Line } from "@remixicon/react"
import Link from "next/link"
import type { CSSProperties } from "react"
import { employees } from "@/lib/employees"

export function EmployeeDirectoryPage() {
  return (
    <main className="nerv-pilot-index employee-index">
      <header className="nerv-index-header">
        <Link className="nerv-home-brand" href="/" aria-label="Volver al inicio NERV"><span className="nerv-brand-seal">N</span><span>NERV <small>ARCHIVE DIVISION</small></span></Link>
        <div className="nerv-directory-shortcuts"><span><RiLock2Line /> DIRECTORIO DE PERSONAL // TOKYO-3</span><Link href="/pilotos">VER PILOTOS <RiArrowRightUpLine /></Link></div>
      </header>
      <section className="nerv-index-intro">
        <p className="nerv-home-kicker"><span /> SECCION 02 // PERSONAL NERV</p>
        <h1>ARCHIVO DE <em>EMPLEADOS</em></h1>
        <p>Expedientes del personal que dirige, mantiene y protege las operaciones de NERV. Selecciona un nombre para consultar su ficha de servicio.</p>
      </section>
      <section className="employee-directory-grid" aria-label="Expedientes de empleados">
        {employees.map((employee) => (
          <Link className="employee-directory-card" href={`/empleados/${employee.slug}`} key={employee.slug} style={{ "--employee-accent": employee.accent } as CSSProperties}>
            <span className="employee-directory-number">NERV PERSONNEL // {employee.number}</span>
            <strong>{employee.name} <em>{employee.surname}</em></strong>
            <span className="employee-directory-role">{employee.role}</span>
            <span className="employee-directory-department">{employee.department}</span>
            <RiArrowRightUpLine aria-hidden="true" />
          </Link>
        ))}
      </section>
      <footer className="nerv-home-footer"><span>PROPERTY OF NERV // ARCHIVE DIVISION</span><span>SECURITY LEVEL <b>ALPHA</b></span><Link href="/">VOLVER AL INICIO</Link></footer>
    </main>
  )
}
