import { PilotDossier } from "@/components/pilot-dossier"
import { pilots } from "@/lib/pilots"

export default function AsukaPage() {
  return <PilotDossier pilot={pilots[1]} />
}
