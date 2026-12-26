'use client'
import StructuredSkriptaViewer from '../shared/StructuredSkriptaViewer'
import { informaticsModules } from '../../data/inf/modules'

// Moduli se uvoze ovdje, a ne u ../../data.js, da se puni sadržaj učita tek kad
// učenik otvori informatiku (isti obrazac kao KemijaViewer).
export default function InformatikaViewer({ subject, onBack }) {
  return (
    <StructuredSkriptaViewer
      subject={{ ...subject, modules: informaticsModules }}
      onBack={onBack}
      kicker="Prirodoslovno"
      tagline="Priprema za državnu maturu iz informatike prema katalogu za 2026./2027.: zapis podataka, logika, programiranje u Pythonu i C++-u te digitalna pismenost."
    />
  )
}
