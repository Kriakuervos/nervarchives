import { PilotDossier } from "@/components/pilot-dossier"
import { pilots } from "@/lib/pilots"

export default function MariPage() {
  return <PilotDossier pilot={pilots[4]} />
}
