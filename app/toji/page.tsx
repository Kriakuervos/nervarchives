import { PilotDossier } from "@/components/pilot-dossier"
import { pilots } from "@/lib/pilots"

export default function TojiPage() {
  return <PilotDossier pilot={pilots[2]} />
}
