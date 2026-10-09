import { notFound } from "next/navigation"
import { EmployeeDossier } from "@/components/employee-dossier"
import { employees, getEmployee } from "@/lib/employees"

export function generateStaticParams() {
  return employees.map(({ slug }) => ({ slug }))
}

export default async function EmpleadoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const employee = getEmployee(slug)
  if (!employee) notFound()
  return <EmployeeDossier employee={employee} />
}
