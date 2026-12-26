// @vitest-environment happy-dom
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { SKRIPTE } from '@/app/skripte/data'
import katalog from '@/app/skripte/data/fil/katalog.json'
import { FIL_CJELINE, FIL_POGLAVLJA_META as META } from '@/app/skripte/data/fil/meta'
import { FIL_UCITAJ } from '@/app/skripte/data/fil/poglavlja'
import FilozofijaViewer from '@/app/skripte/wiewers/fil/FilozofijaViewer'

const gotova = META.filter(m => m.implemented)
const poglavlja = await Promise.all(gotova.map(async m => [m.naslov, m, (await FIL_UCITAJ[m.id]()).default]))
const blokovi = (p, vrsta) => p.lekcije.flatMap(l => l.blokovi.map(b => b[vrsta]).filter(Boolean))
const pitanja = p => [...p.dijagnostika, ...blokovi(p, 'provjera'), ...p.kviz]
const PUNO = 25 // najkraće obrazloženje koje nešto objašnjava

// Vježba se računa u pokriće samo ako ima obrazloženo rješenje ili kriterije.
const obrazlozena = v => v.vrsta === 'otvoreni' ? v.kriteriji.length >= 2 && v.ogledni.length > PUNO
  : v.vrsta === 'razvrstaj' ? v.stavke.every(x => x[2]?.length >= 15)
    : v.exp?.length > PUNO

function nepokriveno(p, zahtjevi) {
  const ima = niz => new Set(niz.flatMap(x => x.pokriva ?? []))
  const izvori = {
    lekcija: ima(p.lekcije),
    primjer: ima(blokovi(p, 'primjer').filter(x => x.koraci.length >= 2 && x.odgovor)),
    vježba: ima(p.vjezbe.filter(obrazlozena)),
    cilj: new Set(p.ciljevi.flatMap(c => c[1])),
  }
  return zahtjevi.flatMap(z => Object.entries(izvori).filter(([, s]) => !s.has(z)).map(([vrsta]) => `${z}: ${vrsta}`))
}

describe('pokrivenost kataloga iz Filozofije 2026./2027.', () => {
  it('svaki od 52 ishoda i svaka stavka imaju poglavlje, a svako poglavlje svoje stavke', () => {
    expect(katalog.filter(z => /^\d\.\d\.\d$/.test(z.id))).toHaveLength(52)
    expect(new Set(katalog.map(z => z.id)).size).toBe(katalog.length)
    const brojevi = new Set(META.map(m => m.broj))
    expect(katalog.filter(z => !brojevi.has(z.poglavlje))).toEqual([])
    expect(META.filter(m => !katalog.some(z => z.poglavlje === m.broj))).toEqual([])
    expect(META.filter(m => !FIL_CJELINE.some(c => c.id === m.cjelina))).toEqual([])
  })

  it('poglavlje je otvoreno učeniku samo ako postoji sadržaj', () => {
    expect(Object.keys(FIL_UCITAJ)).toEqual(gotova.map(m => m.id))
  })

  it.each(poglavlja)('%s: svaki zahtjev ima lekciju, primjer, obrazloženu vježbu i cilj', (_, m, p) => {
    const zahtjevi = katalog.filter(z => z.poglavlje === m.broj).map(z => z.id)
    expect(p.broj).toBe(m.broj)
    expect(nepokriveno(p, zahtjevi)).toEqual([])
    const oznake = [...p.lekcije, ...blokovi(p, 'primjer'), ...p.vjezbe, ...p.kviz].flatMap(x => x.pokriva)
    expect(oznake.filter(o => !zahtjevi.includes(o))).toEqual([])
  })
})

describe.each(poglavlja)('%s: ispravnost zadataka', (_, m, p) => {
  it('pitanja imaju četiri različita odgovora, jedan točan i objašnjenje', () => {
    for (const q of pitanja(p)) {
      expect(new Set(q.o).size, q.q).toBe(4)
      expect(q.o[q.t], q.q).toBeTruthy()
      expect(q.exp.length, q.q).toBeGreaterThan(PUNO)
    }
    // Točni odgovori ravnomjerno su raspoređeni i ne odaju se duljinom.
    for (const t of [0, 1, 2, 3]) expect(p.kviz.filter(q => q.t === t).length, 'ABCD'[t]).toBeGreaterThanOrEqual(2)
    const najdulji = p.kviz.filter(q => q.o.every((o, i) => i === q.t || o.length < q.o[q.t].length))
    expect(najdulji.length).toBeLessThanOrEqual(p.kviz.length / 2)
  })

  it('oznake, slike, skupine i računi upućuju na ono što postoji', () => {
    const ids = [...p.lekcije, ...blokovi(p, 'primjer'), ...p.vjezbe].map(x => x.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const d of p.dijagnostika) expect(p.lekcije.map(l => l.id)).toContain(d.lekcija)
    for (const s of blokovi(p, 'slika')) expect({ ...p.slike }[s], s).toBeTruthy()
    for (const t of blokovi(p, 'tablica')) for (const r of t.redci) expect(r).toHaveLength(t.zaglavlje.length)
    for (const v of p.vjezbe) {
      if (v.slika) expect({ ...p.slike }[v.slika], v.id).toBeTruthy()
      if (v.vrsta === 'razvrstaj') for (const [x, t] of v.stavke) expect(v.skupine[t], x).toBeTruthy()
      if (v.vrsta === 'oznaci') {
        expect([...v.ponuda].sort()).toEqual(Object.values(v.rjesenje).sort())
      }
      if (v.vrsta === 'racun') for (const f of v.polja) expect(Number.isFinite(f[1])).toBe(true)
    }
  })
})

describe('čitanje poglavlja', () => {
  const subject = SKRIPTE.find(x => x.id === 'fil')
  afterEach(cleanup)

  it('iz popisa otvara gotovo poglavlje, a ostala označuje kao pripremu', async () => {
    render(<FilozofijaViewer subject={subject} onBack={() => {}} />)
    expect(screen.queryAllByText(/^U pripremi/)).toHaveLength(META.length - gotova.length)
    for (const [naslov, m] of poglavlja.slice(0, 1)) {
      cleanup()
      render(<FilozofijaViewer subject={subject} chapter={m.id} onBack={() => {}} />)
      expect(await screen.findByRole('heading', { level: 1, name: naslov })).toBeTruthy()
    }
  })
})
