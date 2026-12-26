// Zajednički raspored za strane jezike (Njemački, Talijanski, Španjolski, Francuski).
// Redoslijed blokova preuzet je iz skripte Engleskoga: gramatika, uporaba jezika,
// pisanje, čitanje i slušanje, završna priprema.
const BLOKOVI = [
  ['gramatika', 'Gramatika'],
  ['vokabular', 'Vokabular i uporaba jezika'],
  ['pisanje', 'Pisanje'],
  ['razumijevanje', 'Čitanje i slušanje'],
  ['priprema', 'Završna priprema'],
]
const RAZINE = [['A', 'Viša razina'], ['B', 'Osnovna razina']]

export const CJELINE = RAZINE.flatMap(([r, razina]) => BLOKOVI.map(([b, naslov]) => ({ id: `${r}-${b}`, naslov: `${razina} · ${naslov}` })))

/** `raspored`: { 'A-gramatika': [[naslov, opis], ...] }. `gotova`: brojevi gotovih poglavlja. */
export function poglavljaJezika(raspored, gotova) {
  let broj = 0
  return CJELINE.flatMap(({ id: cjelina }) => (raspored[cjelina] || []).map(([naslov, opis]) => {
    broj += 1
    const id = 'p' + String(broj).padStart(2, '0')
    return { id, broj, cjelina, naslov, opis, implemented: gotova.includes(broj) }
  }))
}

/** Razine za popis skripti: samo gotova poglavlja. */
export function razineJezika({ poglavlja }) {
  return RAZINE.map(([id, label]) => ({
    id, label,
    poglavlja: poglavlja.filter(m => m.cjelina.startsWith(id) && m.implemented).map(({ id, naslov, opis }) => ({ id, naziv: naslov, teme: [opis] })),
  })).filter(r => r.poglavlja.length)
}

/** Znak predmeta: oblačić s kraticom jezika u boji predmeta. */
export const znakJezika = (kratica, boja) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="6" y="14" width="88" height="60" rx="16" fill="none" stroke="${boja}" stroke-width="5"/><path d="M30 74l-6 18 24-18" fill="none" stroke="${boja}" stroke-width="5" stroke-linejoin="round"/><text x="50" y="57" text-anchor="middle" font-family="sans-serif" font-size="34" font-weight="700" fill="${boja}">${kratica}</text></svg>`
