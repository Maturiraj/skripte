// Skripta iz geografije. Poglavlja prate 13 potpodručja ispitnoga kataloga NCVVO-a
// za 2026./2027.; opsežna potpodručja 2.2, 2.7 i 3.3 podijeljena su na po dva poglavlja.
//
// Novo ili izmijenjeno poglavlje: uredi poglavlja/gNN.js. U zadacima je točan
// odgovor uvijek PRVI u popisu, a u lekciji se odgovori miješaju.
// Popis poglavlja za karticu predmeta nalazi se u ../../data.js (id: "geo").
import { renderPoglavlje } from './predlozak/index.js'
import g01 from './poglavlja/g01.js'
import g02 from './poglavlja/g02.js'
import g03 from './poglavlja/g03.js'
import g04 from './poglavlja/g04.js'
import g05 from './poglavlja/g05.js'
import g06 from './poglavlja/g06.js'
import g07 from './poglavlja/g07.js'
import g08 from './poglavlja/g08.js'
import g09 from './poglavlja/g09.js'
import g10 from './poglavlja/g10.js'
import g11 from './poglavlja/g11.js'
import g12 from './poglavlja/g12.js'
import g13 from './poglavlja/g13.js'
import g14 from './poglavlja/g14.js'
import g15 from './poglavlja/g15.js'
import g16 from './poglavlja/g16.js'

export const GEO_PODACI = [g01, g02, g03, g04, g05, g06, g07, g08, g09, g10, g11, g12, g13, g14, g15, g16]

export const GEO_POGLAVLJA_META = GEO_PODACI.map((p) => ({
  id: p.id,
  broj: p.broj,
  kategorija: p.kategorija,
  naslov: p.naslov,
  opis: p.oznake.join(' · '),
  katalog: p.katalog,
  trajanje: p.trajanje,
}))

export const GEO_RAZINA = { id: 'geo', label: 'Geografija', poglavlja: GEO_POGLAVLJA_META }

/** Samostalna HTML lekcija za iframe ili null ako poglavlje ne postoji. */
export function geoPoglavljeHtml(id) {
  const p = GEO_PODACI.find((x) => x.id === id)
  return p ? renderPoglavlje(p, GEO_POGLAVLJA_META) : null
}
