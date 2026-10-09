import { PilotDossier } from "@/components/pilot-dossier"
import { pilots } from "@/lib/pilots"

export default function ShinjiPage() {
  return <PilotDossier pilot={pilots[0]} />
}
