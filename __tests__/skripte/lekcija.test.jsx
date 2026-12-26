// @vitest-environment happy-dom
// Ponašanje kostura i pouzdanost provjere, na zamišljenom poglavlju.
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import PredmetViewer from '@/app/skripte/wiewers/lekcija/PredmetViewer'
import { broj } from '@/app/skripte/wiewers/lekcija/Zadaci'
import { spoji } from '@/app/skripte/wiewers/lekcija/poglavlje'
import { pregledajPoglavlje, pregledajPredmet } from '@/app/skripte/wiewers/lekcija/provjera'

const ZAHTJEVI = ['X/1', 'X/2']
const OBR = n => `Objašnjenje broj ${n} koje navodi razlog.`
const pitanje = (n, t) => ({ q: `Pitanje ${n}?`, o: ['prvi', 'drugi', 'treći', 'četvrti'].map(x => `${x} ${n}`), t, exp: OBR(n) })
const Crtez = ({ bezNaziva }) => <svg role="img" aria-label="probni crtež">{!bezNaziva && <text>naziv</text>}</svg>
const stvori = () => ({
  broj: 1, oznaka: 'X01', naslov: 'Probno poglavlje', uvod: 'Uvod.', trajanje: '10 min',
  dijagnostika: [{ ...pitanje('d', 1), lekcija: 'prva' }],
  lekcije: [{ id: 'prva', naslov: 'Prva lekcija', pokriva: ZAHTJEVI, blokovi: [
    { p: 'Tekst s **naglaskom**, *Homo sapiens*, 2 * 3 i <u>oznakom</u>.' }, { slika: 'crtez', opis: 'Opis crteža' }, { kljuc: ['Ključ', 'tekst'] }, { savjet: ['Savjet', 'tekst'] }, { greske: ['zabuna'] },
    { tablica: { zaglavlje: ['A', 'B'], redci: [['a', 'b']] } },
    { primjer: { id: 'pr-1', pokriva: ZAHTJEVI, q: 'Primjer?', koraci: ['Prvi korak', 'Drugi korak'], odgovor: 'Odgovor primjera' } },
    { provjera: pitanje('p', 2) },
  ] }],
  kartice: [['pojam', 'značenje']],
  vjezbe: [
    { id: 'v-otvoreni', vrsta: 'otvoreni', naslov: 'Otvoreni', pokriva: ['X/1'], q: 'Objasni.', kriteriji: ['prvi kriterij', 'drugi kriterij'], ogledni: 'Ogledni odgovor s dovoljno teksta.' },
    { id: 'v-razvrstaj', vrsta: 'razvrstaj', naslov: 'Razvrstaj', pokriva: ['X/2'], q: 'Razvrstaj.', skupine: ['jedno', 'drugo'], stavke: [['stavka a', 0, 'Razlog za stavku a.'], ['stavka b', 1, 'Razlog za stavku b.']] },
    { id: 'v-poredaj', vrsta: 'poredaj', naslov: 'Poredaj', pokriva: ['X/1'], q: 'Poredaj.', niz: ['korak 1', 'korak 2', 'korak 3', 'korak 4'], exp: OBR('n') },
    { id: 'v-oznaci', vrsta: 'oznaci', naslov: 'Označi', pokriva: ['X/1'], q: 'Označi.', slika: 'crtez', ponuda: ['rub', 'sredina'], rjesenje: { 1: 'sredina', 2: 'rub' }, exp: OBR('o') },
    { id: 'v-racun', vrsta: 'racun', naslov: 'Račun', pokriva: ['X/1'], q: 'Izračunaj.', polja: [['x', 1200.5, 'cm']], koraci: ['Postupak'], exp: OBR('r') },
  ],
  kviz: Array.from({ length: 8 }, (_, i) => ({ ...pitanje(i + 1, i % 4), pokriva: ['X/1'] })),
  sazetak: [['Bit', 'Sažeti tekst']],
  ciljevi: [['Mogu oboje.', ZAHTJEVI]],
  slike: { crtez: Crtez },
})
const PREDMET = {
  id: 'proba', obitelj: 'racunski', boja: '#123456', znak: '<svg xmlns="http://www.w3.org/2000/svg"/>', uvod: 'Uvod u predmet', izvor: { naziv: 'Katalog', url: 'https://example.com/' },
  cjeline: [{ id: 'A', naslov: 'Cjelina' }],
  poglavlja: [
    { id: 'poglavlje-01', broj: 1, cjelina: 'A', naslov: 'Probno poglavlje', opis: 'opis', implemented: true },
    { id: 'poglavlje-02', broj: 2, cjelina: 'A', naslov: 'Buduće poglavlje', opis: 'opis', implemented: false },
  ],
}

describe('provjera poglavlja', () => {
  const s = izmjena => { const p = stvori(); izmjena(p); return pregledajPoglavlje(p, ZAHTJEVI) }
  it('prihvaća potpuno poglavlje', () => expect(pregledajPoglavlje(stvori(), ZAHTJEVI)).toEqual([]))
  it.each([
    ['zahtjev bez lekcije', p => { p.lekcije[0].pokriva = ['X/1'] }, 'X/2 nema lekciju'],
    ['zahtjev bez primjera', p => { p.lekcije[0].blokovi[6].primjer.pokriva = ['X/1'] }, 'X/2 nema riješeni primjer'],
    ['zahtjev bez vježbe', p => { p.vjezbe.splice(1, 1) }, 'X/2 nema obrazloženu vježbu'],
    ['vježba bez obrazloženja', p => { p.vjezbe[1].stavke[0][2] = '' }, 'vježba v-razvrstaj: nema obrazloženje ili kriterije'],
    ['zahtjev bez cilja', p => { p.ciljevi[0][1] = ['X/1'] }, 'X/2 nema cilj'],
    ['nevaljan točan odgovor', p => { p.kviz[0].t = 4 }, 'pitanje „Pitanje 1?” točan odgovor nije valjan'],
    ['pitanje bez obrazloženja', p => { p.kviz[0].exp = '' }, 'pitanje „Pitanje 1?” nema obrazloženje'],
    ['ponovljena oznaka', p => { p.vjezbe[2].id = 'v-otvoreni' }, 'oznaka v-otvoreni se ponavlja'],
    ['tuđi zahtjev', p => { p.vjezbe[0].pokriva.push('Y/1') }, 'oznaka Y/1 ne pripada poglavlju'],
    ['nepostojeći crtež', p => { p.slike = {} }, 'nema crtež crtez'],
    ['nepoznat blok', p => { p.lekcije[0].blokovi.push({ html: 'x' }) }, 'nepoznat blok html'],
    ['krivi raspored odgovora', p => { p.kviz.forEach(q => { q.t = 0 }) }, 'točni odgovori nisu ravnomjerno raspoređeni (8/0/0/0)'],
  ])('odbija: %s', (_, izmjena, greska) => expect(s(izmjena)).toContain(greska))

  it('odbija zahtjev bez poglavlja i gotovo poglavlje koje se ne učitava', () => {
    const katalog = [{ id: 'X/1', poglavlje: 1 }, { id: 'X/2', poglavlje: 9 }, { id: 'X/3', poglavlje: 2 }]
    expect(pregledajPredmet(PREDMET, katalog, {})).toEqual(['katalog: X/2 nema poglavlje', 'poglavlje-01 je označeno gotovim, a ne učitava se'])
  })
})

describe('čitanje', () => {
  beforeEach(() => localStorage.clear())
  afterEach(cleanup)
  const ucitaj = { 'poglavlje-01': async () => stvori() }
  const otvori = async tab => {
    render(<PredmetViewer predmet={PREDMET} ucitaj={ucitaj} subject={{ name: 'Proba' }} chapter="poglavlje-01" onBack={() => {}} />)
    await screen.findByRole('heading', { level: 1, name: 'Probno poglavlje' })
    fireEvent.click(screen.getByRole('tab', { name: tab }))
  }
  const vjezba = id => within(document.getElementById(id).closest('section'))
  const klik = (z, name) => fireEvent.click(z.getByRole('button', { name }))

  it('popis otvara samo gotovo poglavlje', async () => {
    render(<PredmetViewer predmet={PREDMET} ucitaj={ucitaj} subject={{ name: 'Proba' }} onBack={() => {}} />)
    expect(screen.queryByRole('button', { name: /Buduće poglavlje/ })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: /Probno poglavlje/ }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Probno poglavlje' })).toBeTruthy()
  })

  it('nakon neuspjelog učitavanja nudi novi pokušaj', async () => {
    const dohvat = vi.fn().mockRejectedValueOnce(new Error('mreža')).mockResolvedValue(stvori())
    render(<PredmetViewer predmet={PREDMET} ucitaj={{ 'poglavlje-01': dohvat }} subject={{ name: 'Proba' }} chapter="poglavlje-01" />)
    fireEvent.click(await screen.findByRole('button', { name: 'Učitaj ponovno' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Probno poglavlje' })).toBeTruthy()
  })

  it('tekst podržava naglasak, a HTML ne izvodi', async () => {
    await otvori(/Gradivo/)
    expect(screen.getByText('naglaskom').tagName).toBe('STRONG')
    expect(screen.getByText('Homo sapiens').tagName).toBe('EM')
    expect(screen.getByText(/2 \* 3 i/)).toBeTruthy()
    expect(screen.getByText(/<u>oznakom<\/u>/)).toBeTruthy()
    expect(screen.queryByText('Prvi korak')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Pokaži postupak' }))
    expect(screen.getByText('Prvi korak')).toBeTruthy()
  })

  it('dijagnostika upućuje na lekciju', async () => {
    await otvori(/Gradivo/)
    fireEvent.click(screen.getByRole('button', { name: 'Započni' }))
    fireEvent.click(screen.getByText('prvi d').closest('button'))
    fireEvent.click(screen.getByRole('button', { name: 'Pogledaj rezultat' }))
    expect(screen.getByRole('button', { name: 'Prva lekcija' })).toBeTruthy()
  })

  it('kviz zadržava objašnjenje, pamti cijeli pokušaj i ponavlja netočna', async () => {
    await otvori(/Kviz/)
    const kviz = within(document.getElementById('ploca-kviz')), { kviz: q } = stvori()
    q.forEach((x, i) => {
      fireEvent.click(kviz.getByText(x.o[i ? x.t : 3]).closest('button'))
      expect(kviz.getByText(x.exp)).toBeTruthy()
      klik(kviz, /Sljedeće pitanje|Pogledaj rezultat/)
    })
    expect(kviz.getByText('Zadnji cijeli pokušaj: 7/8')).toBeTruthy()
    klik(kviz, 'Ponovi netočna')
    expect(kviz.getByText('Pitanje 1?')).toBeTruthy()
    expect(JSON.parse(localStorage.getItem('skr_proba_poglavlje-01')).kviz).toEqual([7, 8])
  })

  it('otvoreni zadatak traži odgovor prije kriterija', async () => {
    await otvori(/Vježbe/)
    const z = vjezba('v-otvoreni')
    expect(z.getByRole('button', { name: 'Usporedi s kriterijima' }).disabled).toBe(true)
    expect(z.queryByText(/Ogledni odgovor/)).toBeNull()
    fireEvent.change(z.getByLabelText('Tvoj odgovor'), { target: { value: 'Moj dovoljno dug odgovor' } })
    klik(z, 'Usporedi s kriterijima')
    fireEvent.click(z.getByLabelText('prvi kriterij'))
    klik(z, 'Zapiši 1 od 2')
    expect(z.getByText('1/2')).toBeTruthy()
  })

  it('razvrstavanje, redoslijed, oznake i račun daju obrazloženje', async () => {
    await otvori(/Vježbe/)
    const r = vjezba('v-razvrstaj')
    fireEvent.click(r.getAllByRole('button', { name: 'jedno' })[0])
    fireEvent.click(r.getAllByRole('button', { name: 'drugo' })[1])
    klik(r, 'Provjeri')
    expect(r.getByText('Razlog za stavku b.')).toBeTruthy()
    expect(r.getByText('2 od 2')).toBeTruthy()
    const p = vjezba('v-poredaj')
    expect(p.getAllByRole('button').slice(0, 4).map(b => b.textContent)).not.toEqual(stvori().vjezbe[2].niz)
    for (const x of stvori().vjezbe[2].niz) klik(p, x)
    klik(p, 'Provjeri')
    expect(p.getByText('4 od 4')).toBeTruthy()
    const o = vjezba('v-oznaci')
    expect(o.queryByText('naziv')).toBeNull()
    fireEvent.change(o.getByLabelText('Dio 1'), { target: { value: 'sredina' } })
    fireEvent.change(o.getByLabelText('Dio 2'), { target: { value: 'rub' } })
    klik(o, 'Provjeri')
    expect(o.getByText('2 od 2')).toBeTruthy()
    const n = vjezba('v-racun')
    fireEvent.change(n.getByLabelText('x'), { target: { value: '1.200,5' } })
    klik(n, 'Provjeri')
    expect(n.getByText('1 od 1')).toBeTruthy()
  })

  it('spaja tekst i crteže te čita hrvatski zapis brojeva', async () => {
    expect(await spoji(Promise.resolve({ default: { a: 1 } }))).toEqual({ a: 1, slike: {} })
    expect([broj('1,2'), broj('1 200'), broj('0.75')]).toEqual([1.2, 1200, 0.75])
    expect(broj('abc')).toBeNaN()
  })
})
