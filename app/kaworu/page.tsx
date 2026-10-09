import { PilotDossier } from "@/components/pilot-dossier"
import { pilots } from "@/lib/pilots"

export default function KaworuPage() {
  return <PilotDossier pilot={pilots[3]} />
}
