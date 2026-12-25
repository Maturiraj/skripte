'use client'
import StructuredSkriptaViewer from '../shared/StructuredSkriptaViewer'
import { psychologyModules } from '../../data/psi/modules'

// Tanki wrapper kao KemijaViewer: moduli se uvoze ovdje, a ne u ../../data.js,
// da se puni sadržaj učita tek kad učenik otvori psihologiju.
export default function PsihologijaViewer({ subject, onBack }) {
  return (
    <StructuredSkriptaViewer
      subject={{ ...subject, modules: psychologyModules }}
      onBack={onBack}
      kicker="Društveno-humanističko"
      tagline="Kompletna priprema za državnu maturu iz psihologije prema ispitnom katalogu 2026./2027. Od metoda istraživanja do socijalnoga utjecaja."
    />
  )
}
