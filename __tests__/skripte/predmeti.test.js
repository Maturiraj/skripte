// Zajednička provjera svih predmeta na kosturu. Predmet se prepoznaje po datoteci katalog.json.
import { describe, expect, it } from 'vitest'
import { ponavljanja, pregledajPoglavlje, pregledajPredmet, pregledajZajednicke, zahtjeviPoglavlja } from '@/app/skripte/wiewers/lekcija/provjera'

const katalozi = import.meta.glob('/app/skripte/data/*/katalog.json', { eager: true, import: 'default' })
const mete = import.meta.glob('/app/skripte/data/*/meta.js')
const popisi = import.meta.glob('/app/skripte/data/*/poglavlja/index.js')

const predmeti = await Promise.all(Object.entries(katalozi).map(async ([put, katalog]) => {
  const mapa = put.replace('/katalog.json', '')
  const { PREDMET } = await mete[mapa + '/meta.js']()
  const { UCITAJ } = await popisi[mapa + '/poglavlja/index.js']()
  const gotova = await Promise.all(PREDMET.poglavlja.filter(m => m.implemented && UCITAJ[m.id])
    .map(async m => [m.naslov, m, await UCITAJ[m.id]()]))
  return { ime: mapa.split('/').pop(), PREDMET, UCITAJ, katalog, gotova }
}))

it('svaki predmet ima vlastitu oznaku', () => {
  expect(new Set(predmeti.map(p => p.PREDMET.id)).size).toBe(predmeti.length)
})

describe.each(predmeti.map(p => [p.ime, p]))('%s', (_, p) => {
  it('svaki zahtjev ima poglavlje, a svako poglavlje cjelinu i zahtjeve', () => {
    expect(pregledajPredmet(p.PREDMET, p.katalog, p.UCITAJ)).toEqual([])
  })

  it.runIf(p.gotova.length)('gotova poglavlja pokrivaju katalog i imaju ispravne zadatke', () => {
    const greske = p.gotova.flatMap(([naslov, m, sadrzaj]) =>
      pregledajPoglavlje(sadrzaj, ...zahtjeviPoglavlja(p.katalog, m.broj)).map(g => `${naslov}: ${g}`))
    const gotova = p.gotova.map(([, m, sadrzaj]) => ({ broj: m.broj, p: sadrzaj }))
    expect([...greske, ...pregledajZajednicke(p.katalog, gotova), ...ponavljanja(gotova.map(x => x.p))]).toEqual([])
  })
})
