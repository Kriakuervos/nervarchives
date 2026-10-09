import { notFound } from "next/navigation"
import { AngelDossier } from "@/components/angel-dossier"
import { angels, getAngel } from "@/lib/angels"

export function generateStaticParams() {
  return angels.map(({ slug }) => ({ slug }))
}

export default async function AngelPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const angel = getAngel(slug)
  if (!angel) notFound()
  return <AngelDossier angel={angel} />
}
