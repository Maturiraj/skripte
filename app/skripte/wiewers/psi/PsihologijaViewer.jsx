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
      tagline="Prvi rok je 11. lipnja 2027. u 9 sati. Vježbaj od metoda istraživanja do socijalnoga utjecaja."
    />
  )
}
