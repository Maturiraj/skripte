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
      tagline="Priprema za državnu maturu iz fizike prema ispitnom katalogu za 2026./2027.: teorija, formule, riješeni zadatci i kviz uz svaku temu."
    />
  )
}
