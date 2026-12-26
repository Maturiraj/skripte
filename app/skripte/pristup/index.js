// Koja poglavlja predmet objavljuje i koje je prvo, otvoreno i bez prijave.
//
// Novi predmet dobiva datoteku ./<id predmeta>.js koja izvozi:
//   poglavlja   [{ id, naslov, opis, level?, razina? }]
//   prvo        jedan od tih zapisa
//   ucitajPrvo  async () => ({ html }) ili ({ modul, poglavlje })
// Predmet na zajedničkom kosturu koristi ./lekcija.js, a datoteku izrađuje napravi.mjs uz --objavi.
// Predmet bez te datoteke nije na popisu, pa se nepregledana skripta ne objavljuje slučajno.
import { SKRIPTE } from '../data'

const PREDMET = /^[a-z]{3}$/

export async function pristupPredmetu(id) {
  if (!PREDMET.test(id) || !SKRIPTE.some((s) => s.id === id)) return null
  try {
    return await import(`./${id}.js`)
  } catch (greska) {
    if (/Cannot find module|Unknown variable dynamic import/.test(greska?.message)) return null
    throw greska
  }
}

/** Predmeti s objavljenom skriptom. Hrvatski ima vlastitu stranicu. */
export async function objavljeniPredmeti() {
  const stanje = await Promise.all(SKRIPTE.map(async (s) => s.id === 'hrv' || await pristupPredmetu(s.id)))
  return SKRIPTE.filter((_, i) => stanje[i])
}
