// @vitest-environment happy-dom
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { SKRIPTE } from '@/app/skripte/data'
import katalog from '@/app/skripte/data/bio/katalog.json'
import { BIO_CJELINE, BIO_POGLAVLJA_META as META } from '@/app/skripte/data/bio/meta'
import { BIO_UCITAJ } from '@/app/skripte/data/bio/poglavlja'
import BiologijaViewer from '@/app/skripte/wiewers/bio/BiologijaViewer'
import { SLIKE } from '@/app/skripte/wiewers/bio/slike'
import { broj } from '@/app/skripte/wiewers/lekcija/Zadaci'

const gotova = META.filter(m => m.implemented)
const poglavlja = await Promise.all(gotova.map(async m => [m.naslov, m, (await BIO_UCITAJ[m.id]()).default]))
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

describe('pokrivenost kataloga iz Biologije 2026./2027.', () => {
  it('svaka od 635 stavki ima svoje poglavlje, a svako poglavlje svoje stavke', () => {
    expect(katalog).toHaveLength(635)
    expect(new Set(katalog.map(z => z.id)).size).toBe(635)
    const brojevi = new Set(META.map(m => m.broj))
    expect(katalog.filter(z => !brojevi.has(z.poglavlje))).toEqual([])
    expect(META.filter(m => !katalog.some(z => z.poglavlje === m.broj))).toEqual([])
    expect(META.filter(m => !BIO_CJELINE.some(c => c.id === m.cjelina))).toEqual([])
  })

  it('poglavlje je otvoreno učeniku samo ako postoji sadržaj', () => {
    expect(Object.keys(BIO_UCITAJ)).toEqual(gotova.map(m => m.id))
  })

  it.each(poglavlja)('%s: svaki zahtjev ima lekciju, primjer, obrazloženu vježbu i cilj', (_, m, p) => {
    const zahtjevi = katalog.filter(z => z.poglavlje === m.broj).map(z => z.id)
    expect(nepokriveno(p, zahtjevi)).toEqual([])
    const oznake = [...p.lekcije, ...blokovi(p, 'primjer'), ...p.vjezbe, ...p.kviz].flatMap(x => x.pokriva)
    expect(oznake.filter(o => !zahtjevi.includes(o))).toEqual([])
  })

  it('provjera pokrivenosti pada kad se ukloni vježba', () => {
    const [, m, p] = poglavlja[0]
    const zahtjevi = katalog.filter(z => z.poglavlje === m.broj).map(z => z.id)
    const bez = { ...p, vjezbe: p.vjezbe.filter(v => v.id !== 'v-spojevi') }
    expect(nepokriveno(bez, zahtjevi)).toEqual(['B.3.6.3/1.1: vježba'])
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
    for (const s of blokovi(p, 'slika')) expect({ ...SLIKE, ...p.slike }[s], s).toBeTruthy()
    for (const t of blokovi(p, 'tablica')) for (const r of t.redci) expect(r).toHaveLength(t.zaglavlje.length)
    for (const v of p.vjezbe) {
      if (v.slika) expect({ ...SLIKE, ...p.slike }[v.slika], v.id).toBeTruthy()
      if (v.vrsta === 'razvrstaj') for (const [x, t] of v.stavke) expect(v.skupine[t], x).toBeTruthy()
      if (v.vrsta === 'oznaci') {
        expect([...v.ponuda].sort()).toEqual(Object.values(v.rjesenje).sort())
      }
      if (v.vrsta === 'racun') for (const f of v.polja) expect(Number.isFinite(f[1])).toBe(true)
    }
  })
})

describe('čitanje poglavlja', () => {
  const subject = SKRIPTE.find(x => x.id === 'bio')
  const [, , p] = poglavlja[0]
  beforeEach(() => localStorage.clear())
  afterEach(cleanup)
  const otvori = async tab => {
    render(<BiologijaViewer subject={subject} chapter="poglavlje-01" onBack={() => {}} />)
    await screen.findByRole('heading', { level: 1, name: p.naslov })
    fireEvent.click(screen.getByRole('tab', { name: tab }))
  }
  const vjezba = id => within(document.getElementById(id).closest('section'))

  it('iz popisa otvara gotovo poglavlje, a ostala označuje kao pripremu', async () => {
    render(<BiologijaViewer subject={subject} onBack={() => {}} />)
    expect(screen.getAllByText(/^U pripremi/)).toHaveLength(META.length - gotova.length)
    fireEvent.click(screen.getByRole('button', { name: /Od molekule do biosfere/ }))
    expect(await screen.findByRole('heading', { level: 1, name: p.naslov })).toBeTruthy()
  })

  it('kviz zadržava objašnjenje do nastavka i pamti rezultat', async () => {
    await otvori(/Kviz/)
    const kviz = within(document.getElementById('ploca-kviz'))
    for (const [i, q] of p.kviz.entries()) {
      const izbor = i === 0 ? (q.t + 1) % 4 : q.t
      fireEvent.click(kviz.getByText(q.o[izbor]).closest('button'))
      expect(kviz.getByText(q.exp)).toBeTruthy()
      fireEvent.click(kviz.getByRole('button', { name: /Sljedeće pitanje|Pogledaj rezultat/ }))
    }
    expect(kviz.getByText(/Zadnji cijeli pokušaj: 11\/12/)).toBeTruthy()
    fireEvent.click(kviz.getByRole('button', { name: 'Ponovi netočna' }))
    expect(kviz.getByText(p.kviz[0].q)).toBeTruthy()
    expect(JSON.parse(localStorage.getItem('skr_bio_poglavlje-01')).kviz).toEqual([11, 12])
  })

  it('dugi odgovor prvo traži učenikov tekst, zatim pokazuje kriterije', async () => {
    await otvori(/Vježbe/)
    const v = p.vjezbe.find(x => x.id === 'v-krumpir')
    const z = vjezba(v.id)
    expect(z.queryByText(v.ogledni)).toBeNull()
    expect(z.getByRole('button', { name: 'Usporedi s kriterijima' }).disabled).toBe(true)
    fireEvent.change(z.getByLabelText('Tvoj odgovor'), { target: { value: 'Male kockice imaju veću površinu.' } })
    fireEvent.click(z.getByRole('button', { name: 'Usporedi s kriterijima' }))
    expect(z.getByText(v.ogledni)).toBeTruthy()
    fireEvent.click(z.getByLabelText(v.kriteriji[0]))
    fireEvent.click(z.getByRole('button', { name: 'Zapiši 1 od 3' }))
    expect(z.getByText('1/3')).toBeTruthy()
  })

  it('račun prihvaća decimalni zarez, a oznake na slici se provjeravaju', async () => {
    await otvori(/Vježbe/)
    const r = vjezba('v-racun')
    for (const [ime, x] of [['P', '150'], ['V', '125'], ['P : V', '1,2']]) fireEvent.change(r.getByLabelText(ime), { target: { value: x } })
    fireEvent.click(r.getByRole('button', { name: 'Provjeri' }))
    expect(r.getByText('3 od 3')).toBeTruthy()
    const l = vjezba('v-list')
    const { rjesenje } = p.vjezbe.find(x => x.id === 'v-list')
    for (const [b, ime] of Object.entries(rjesenje)) fireEvent.change(l.getByLabelText('Dio ' + b), { target: { value: ime } })
    fireEvent.click(l.getByRole('button', { name: 'Provjeri' }))
    expect(l.getByText('5 od 5')).toBeTruthy()
  })

  it('redoslijed razina i razvrstavanje daju obrazloženje', async () => {
    await otvori(/Vježbe/)
    const v = p.vjezbe.find(x => x.id === 'v-poredaj')
    const z = vjezba(v.id)
    for (const x of v.niz) fireEvent.click(z.getByRole('button', { name: x }))
    fireEvent.click(z.getByRole('button', { name: 'Provjeri' }))
    expect(z.getByText(v.exp)).toBeTruthy()
    expect(z.getByText('9 od 9')).toBeTruthy()
    const w = p.vjezbe.find(x => x.id === 'v-tkiva')
    const t = vjezba(w.id)
    w.stavke.forEach(([, i], n) => fireEvent.click(within(t.getAllByRole('group')[n]).getByRole('button', { name: w.skupine[i] })))
    fireEvent.click(t.getByRole('button', { name: 'Provjeri' }))
    expect(t.getByText('5 od 5')).toBeTruthy()
  })

  it('čita brojeve u hrvatskom zapisu', () => {
    expect([broj('1,2'), broj('1.200,5'), broj('1 200'), broj('0.75')]).toEqual([1.2, 1200.5, 1200, 0.75])
    expect(broj('abc')).toBeNaN()
  })
})
