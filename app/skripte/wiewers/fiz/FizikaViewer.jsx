'use client'
import StructuredSkriptaViewer from '../shared/StructuredSkriptaViewer'
import { physicsModules } from '../../data/fiz/modules'

// Moduli se uvoze ovdje, a ne u ../../data.js, da se puni sadržaj učita tek kad
// učenik otvori fiziku (isti obrazac kao KemijaViewer).
export default function FizikaViewer({ subject, onBack }) {
  return (
    <StructuredSkriptaViewer
      subject={{ ...subject, modules: physicsModules }}
      onBack={onBack}
      kicker="Prirodoslovno"
      tagline="Prvi rok je 7. lipnja 2027. u 9 sati. Ispit traje 180 minuta. Uz svaku temu pronaći ćeš formule, riješene zadatke i kviz."
    />
  )
}
