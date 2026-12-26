'use client'
import StructuredSkriptaViewer from '../shared/StructuredSkriptaViewer'
import { historyModules } from '../../data/pov/modules'

// Kao i kod Kemije: sadržaj se uvozi ovdje, a ne u ../../data.js, da se učita tek
// kad učenik otvori predmet.
export default function PovijestViewer({ subject, onBack }) {
  return (
    <StructuredSkriptaViewer
      subject={{ ...subject, modules: historyModules }}
      onBack={onBack}
      kicker="Društveno-humanističko"
      tagline="Sva četiri područja ispita iz Povijesti prema katalogu za 2026./2027., uz izvore, kronologiju i vježbu za zadatak produženoga odgovora. Prvi rok je 10. lipnja 2027. u 14:00."
    />
  )
}
