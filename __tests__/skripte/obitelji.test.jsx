// @vitest-environment happy-dom
// Četiri obitelji predmeta i skripta koja iz podataka izrađuje predmet.
import { readdirSync, readFileSync } from 'node:fs'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import Skripta from '@/app/skripte/wiewers/lekcija/Skripta'
import { OBITELJI, karticePoglavlja } from '@/app/skripte/wiewers/lekcija/obitelji'
import PrvoPoglavlje from '@/app/skripte/wiewers/lekcija/PrvoPoglavlje'
import { lekcija } from '@/app/skripte/pristup/lekcija'
import { kontrast, pregledajTemu, urediKartice } from '@/app/skripte/wiewers/lekcija/tema'
import { ponavljanja, pregledajPoglavlje, pregledajPredmet, pregledajZajednicke, zabranjeneTvrdnje } from '@/app/skripte/wiewers/lekcija/provjera'
import { csv, datoteke, imaPrikaz, prikaz, pristup, prvi, razradi, upisiPopis, upisiPrikaz } from '@/app/skripte/wiewers/lekcija/napravi.mjs'
import jezici from './primjeri/jezici'
import racunski from './primjeri/racunski'
import drustveni from './primjeri/drustveni'
import materinski from './primjeri/materinski'
import { Z } from './primjeri/zajednicko'

const PRIMJERI = { jezici, racunski, drustveni, materinski }
const predmet = (obitelj, ostalo = {}) => ({
  id: 'p-' + obitelj, obitelj, boja: '#123456', uvod: 'Uvod', izvor: { naziv: 'Katalog', url: 'https://example.com/' }, cjeline: [{ id: 'A', naslov: 'A' }],
  poglavlja: [{ id: 'poglavlje-01', broj: 1, cjelina: 'A', naslov: PRIMJERI[obitelj].naslov, opis: 'opis', implemented: true }], ...ostalo,
})
const otvori = async (obitelj, tab) => {
  render(<Skripta razine={[{ predmet: predmet(obitelj), ucitaj: { 'poglavlje-01': async () => PRIMJERI[obitelj] } }]} subject={{ name: 'Proba' }} chapter="poglavlje-01" />)
  await screen.findByRole('heading', { level: 1, name: PRIMJERI[obitelj].naslov })
  if (tab) fireEvent.click(screen.getByRole('tab', { name: tab }))
}
const ploca = k => within(document.getElementById('ploca-' + k))
beforeEach(() => localStorage.clear())
afterEach(cleanup)

describe.each(Object.keys(PRIMJERI))('obitelj %s', obitelj => {
  it('primjer prolazi provjeru i prikazuje kartice svoje obitelji', async () => {
    expect(pregledajPoglavlje(PRIMJERI[obitelj], [Z])).toEqual([])
    await otvori(obitelj)
    const ocekivane = karticePoglavlja(obitelj, PRIMJERI[obitelj]).map(k => k[1])
    expect(ocekivane.length).toBe(OBITELJI[obitelj].kartice.length)
    screen.getAllByRole('tab').forEach((t, i) => expect(t.textContent).toContain(ocekivane[i]))
  })
})

describe('segmenti', () => {
  it('čitanje pokazuje tekst i zapisuje rezultat', async () => {
    await otvori('jezici', /Čitanje/)
    const c = ploca('citanje')
    expect(c.getByText(/den Zug nach Graz verpasst/)).toBeTruthy()
    fireEvent.click(c.getByText('Der Zug war schon weg.').closest('button'))
    expect(c.getByText('1/1')).toBeTruthy()
  })
  it('slušanje otkriva prijepis nakon odgovora i javlja kad zvuka nema', async () => {
    await otvori('jezici', /Slušanje/)
    const c = ploca('slusanje')
    expect(c.queryByText(/schon am Bahnhof/)).toBeNull()
    fireEvent.click(c.getByText('Er hat Tickets gekauft.').closest('button'))
    expect(c.getByText(/schon am Bahnhof/)).toBeTruthy()
  })
  it('prijevod objašnjava riječ i boduje prema kriterijima', async () => {
    await otvori('jezici', /Prijevod/)
    const c = ploca('prijevod')
    fireEvent.click(c.getByRole('button', { name: 'rosam' }))
    expect(c.getByText(/akuzativ jednine/)).toBeTruthy()
    fireEvent.change(c.getByLabelText('Tvoj tekst'), { target: { value: 'Djevojka daje ružu prijateljici.' } })
    fireEvent.click(c.getByRole('button', { name: 'Usporedi s kriterijima' }))
    fireEvent.change(c.getByLabelText(/Padeži/), { target: { value: '2' } })
    fireEvent.click(c.getByRole('button', { name: 'Zapiši 2 od 3' }))
    expect(c.getByText('2/3')).toBeTruthy()
  })
  it('esej broji riječi, a ogledni primjer pokazuje tek nakon vlastitoga teksta', async () => {
    await otvori('drustveni', /Esej/)
    const c = ploca('pisanje')
    fireEvent.change(c.getByLabelText('Tvoj tekst'), { target: { value: 'jedna dvije tri' } })
    expect(c.getByText('3 riječi, traži se 80 do 150')).toBeTruthy()
    expect(c.getByRole('button', { name: 'Usporedi s kriterijima' }).disabled).toBe(true)
    expect(c.queryByText(/Zapis u ustavu/)).toBeNull()
    fireEvent.change(c.getByLabelText('Tvoj tekst'), { target: { value: 'riječ '.repeat(30) } })
    fireEvent.click(c.getByRole('button', { name: 'Usporedi s kriterijima' }))
    expect(c.getByText(/Zapis u ustavu/)).toBeTruthy()
  })
  it('kartica Formule skuplja formule iz lekcija, a pokus skriva zaključak', async () => {
    await otvori('racunski', /Formule/)
    expect(ploca('formule').getByText('ρ = m / V')).toBeTruthy()
    fireEvent.click(screen.getByRole('tab', { name: 'Gradivo' }))
    expect(screen.queryByText(/Sol povećava gustoću/)).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Pokaži rezultat i zaključak' }))
    expect(screen.getByText(/Sol povećava gustoću/)).toBeTruthy()
  })
  it('predmet s dvjema razinama prvo nudi izbor', async () => {
    const razine = ['A', 'B'].map(r => ({ predmet: predmet('jezici', { id: 'x-' + r, razina: r }), ucitaj: {} }))
    const { unmount } = render(<Skripta razine={razine} subject={{ name: 'Proba' }} />)
    fireEvent.click(screen.getByRole('button', { name: 'B razina' }))
    expect(screen.getByRole('button', { name: /Perfekt/ })).toBeTruthy()
    unmount()
    render(<Skripta razine={razine} level="A" subject={{ name: 'Proba' }} />)
    expect(screen.queryByText('Odaberi razinu.')).toBeNull()
  })
})

describe('tema predmeta', () => {
  const tema = { akcent: '#d4a820', pozadina: '#130e05', povrsina: '#1e1709', tekst: '#f5ecd7', prigusen: '#a8956a', naslovFont: 'Georgia, serif', nazivi: { gradivo: 'Teorija' }, redoslijed: ['pisanje', 'gradivo'] }
  it('mijenja boje, font, nazive i redoslijed kartica', async () => {
    render(<Skripta razine={[{ predmet: predmet('drustveni', { tema }), ucitaj: { 'poglavlje-01': async () => drustveni } }]} subject={{ name: 'Proba' }} chapter="poglavlje-01" />)
    await screen.findByRole('tab', { name: 'Teorija' })
    expect(screen.getAllByRole('tab').slice(0, 2).map(t => t.textContent)).toEqual(['Esej1', 'Teorija'])
    const stil = document.querySelector('[data-predmet="p-drustveni"]').style
    expect([stil.getPropertyValue('--a'), stil.getPropertyValue('--bg'), stil.getPropertyValue('--fh')]).toEqual(['#d4a820', '#130e05', 'Georgia, serif'])
    expect(pregledajTemu(predmet('drustveni', { tema }))).toEqual([])
  })
  it('odbija nečitljive boje i nepoznata polja', () => {
    expect(kontrast('#000000', '#ffffff')).toBeCloseTo(21)
    expect(pregledajTemu(predmet('jezici', { tema: { akcent: '#331111', bojaX: 1 } })).join()).toMatch(/nepoznato polje bojaX.*kontrast akcent/)
    expect(urediKartice([['a', 'A'], ['b', 'B']], {})).toEqual([['a', 'A'], ['b', 'B']])
  })
})

describe('pristup', () => {
  const razine = [{ predmet: predmet('drustveni', { razina: 'A' }), ucitaj: { 'poglavlje-01': async () => ({ ...drustveni, slike: { x: () => null } }) } }]
  it('gostu daje cijelo prvo poglavlje u obliku koji može poslati poslužitelj', async () => {
    const Prikaz = props => <PrvoPoglavlje {...props} ucitaj={razine[0].ucitaj} />
    const p = lekcija(razine, Prikaz), { Prikaz: P, ...o } = await p.ucitajPrvo()
    expect(P).toBe(Prikaz)
    expect(p.poglavlja).toEqual([{ id: 'poglavlje-01', naslov: 'Podjela vlasti', opis: 'opis', level: 'A', razina: 'A razina' }])
    expect(p.prvo).toBe(p.poglavlja[0])
    expect(JSON.parse(JSON.stringify(o))).toEqual(o)
    render(<P predmet={o.predmet} poglavlje={o.lekcija} />)
    expect(screen.getByRole('heading', { level: 1, name: 'Podjela vlasti' })).toBeTruthy()
    expect(screen.queryByRole('button', { name: /Sva poglavlja/ })).toBeNull()
  })
  it('datoteka pristupa nastaje iz istih razina', () => {
    const kod = pristup('nje', ['nje-a', 'nje-b'])
    expect(kod).toContain('lekcija([{ predmet: NJEA, ucitaj: NJEA_UCITAJ }, { predmet: NJEB, ucitaj: NJEB_UCITAJ }], Prikaz)')
    expect(kod).toContain("import Prikaz from '../wiewers/nje/PrvoNje'")
    expect(prvi(['nje-a', 'nje-b'])).toContain("from '../../data/nje-a/poglavlja'")
  })
  it('zajednički prikaz ne slaže putanju uvoza od varijable, jer to ruši produkcijski build', () => {
    const mapa = 'app/skripte/wiewers/lekcija/'
    for (const f of readdirSync(mapa).filter(f => /\.jsx?$/.test(f))) expect(readFileSync(mapa + f, 'utf8')).not.toMatch(/import\(\s*`/)
  })
})

describe('dodatne provjere', () => {
  it('poglavlje bez kataloških zahtjeva smije imati riješeni primjer', () => {
    const p = structuredClone(racunski)
    for (const x of [...p.lekcije, ...p.vjezbe, ...p.kviz, p.lekcije[0].blokovi.find(b => b.primjer).primjer]) x.pokriva = []
    p.ciljevi[0][1] = []
    expect(pregledajPoglavlje(p, [])).toEqual([])
  })
  it('odbija tvrdnje o učestalosti i HTML', () => {
    expect(zabranjeneTvrdnje({ a: 'Ovo se često pojavljuje na maturi.', b: ['Griješi 60 % učenika.'], c: 'Tekst <b>x</b>' })).toHaveLength(3)
    expect(zabranjeneTvrdnje({ a: 'Tijelo gubi 60 % vode. Na ispitu prvo pročitaj pitanje.' })).toEqual([])
  })
  it('nalazi pitanje koje se ponavlja u drugom poglavlju', () => expect(ponavljanja([racunski, racunski]).length).toBeGreaterThan(0))
  it('zajednički zahtjev provjerava tek kad su sva njegova poglavlja gotova', () => {
    const katalog = [{ id: 'X', poglavlje: [1, 2] }], a = { broj: 1, p: { ...racunski } }, b = { broj: 2, p: { ...racunski } }
    expect(pregledajZajednicke(katalog, [a])).toEqual([])
    expect(pregledajZajednicke(katalog, [a, b])).toHaveLength(4)
    expect(pregledajPoglavlje(racunski, [], [Z])).toEqual([])
  })
  it.each([
    ['citanje', x => { x.podrijetlo = '' }, 'nema podrijetlo'], ['slusanje', x => { x.prijepis = [] }, 'nema prijepis'],
    ['pisanje', x => { x.kriteriji = [] }, 'kriteriji'], ['prijevod', x => { x.rijeci = [] }, 'nema izvornik'],
  ])('odbija nepotpun segment %s', (k, pokvari, greska) => {
    const p = structuredClone(jezici); pokvari(p[k][0])
    expect(pregledajPoglavlje(p, [Z]).join()).toContain(greska)
  })
})

describe('napravi.mjs', () => {
  const izvor = {
    plan: csv('\uFEFFPoglavlje,Naslov,Stavke\nNJEMA-01,"Red riječi, veznici",\nNJEMA-02,Čitanje,\nNJEMA-03,Ispitna strategija,\n'),
    katalog: csv('ID,Vrsta,Zahtjev,Plan,Referenca\nN-1,Kataloška stavka,"kaže ""zašto""",NJEMA-01,https://www.ncvvo.hr/x.pdf#page=10\nN-2,Kataloška stavka,razumije tekst,"NJEMA-01, NJEMA-02",https://www.ncvvo.hr/x.pdf#page=11\n'),
    raspored: csv('Blok,Oznaka,Naslov,Napomena\nGramatika · 1,NJEMA-01,Red riječi,Paziti na veznike\nČitanje,NJEMA-02,Čitanje,\nČitanje,NJEMA-03,Strategija,\n'),
  }
  const podaci = razradi(izvor)
  const f = datoteke({ plan: 'NJEM-A', id: 'nje-a', razina: 'A', obitelj: 'jezici', naziv: "Njemački 'jezik'", boja: '#38bdf8', znak: 'N', podaci })
  const izvedi = kod => new Function('TEMA', kod.replace(/^import .*$/gm, '').replace(/export default \w+/, m => 'return ' + m.split(' ').pop()).replace(/export const (\w+)/g, 'const $1') + '\n;return typeof PREDMET === "undefined" ? undefined : PREDMET')({ akcent: '#38bdf8' })

  it('zahtjeve raspoređuje po poglavljima, a zajedničke označuje', () => {
    expect(podaci.zahtjevi.map(z => [z.id, z.str, z.stavka, z.poglavlje])).toEqual([['N-1', 10, 'kaže "zašto"', 1], ['N-2', 11, 'razumije tekst', [1, 2]]])
    expect(podaci.poglavlja.map(p => p.bezZahtjeva)).toEqual([false, false, true])
    expect(podaci.cjeline.map(c => c.naslov)).toEqual(['Gramatika', 'Čitanje'])
  })
  it('izrađuje valjan predmet i prazna poglavlja sa zahtjevima', () => {
    const meta = izvedi(f['app/skripte/data/nje-a/meta.js'])
    expect(pregledajPredmet(meta, JSON.parse(f['app/skripte/data/nje-a/katalog.json']), {})).toEqual([])
    const p1 = f['app/skripte/data/nje-a/poglavlja/n01.js']
    expect(p1).toContain('N-2 (zajedno s 2. poglavljem): razumije tekst')
    expect(izvedi(p1)).toMatchObject({ broj: 1, oznaka: 'N01', naslov: 'Red riječi, veznici', slusanje: [], pisanje: [] })
    expect(Object.keys(f)).toHaveLength(7)
    expect(f['app/skripte/data/nje-a/tema.js']).toContain("akcent: '#38bdf8'")
  })
  it('upisuje predmet jednom i ne gubi druge predmete', () => {
    const popis = 'export const SKRIPTE = [\n  {\n    id: "nje",\n    name: "Njemački",\n    razine: [{ id: "V", teme: ["[a"] }],\n  },\n  {\n    id: "x",\n    razine: [],\n  },\n]\nexport const SUBJECTS_OBVEZNI = 1'
    const jednom = upisiPopis(popis, 'nje', ['nje-a'], 'Njemački', '#38bdf8')
    expect(jednom).toContain('razine: razineZaPopis(M_NJEA),\n  },\n  {\n    id: "x"')
    const dvaput = upisiPopis(jednom, 'nje', ['nje-a', 'nje-b'], 'Njemački', '#38bdf8')
    expect(dvaput).toContain('razineZaPopis(M_NJEA, M_NJEB)')
    expect(dvaput.match(/razineZaPopis }/g)).toHaveLength(1)
    expect(upisiPopis(popis, 'srp', ['srp'], 'Srpski jezik', '#a78bfa')).toContain('id: "srp"')
    const prikazi = 'x\n\nconst SUBJECT_VIEWERS = {\n  kem: KemijaViewer,\n}\n'
    expect(imaPrikaz(prikazi, 'kem')).toBe(true)
    const novi = upisiPrikaz(prikazi, 'kem')
    expect(novi).toContain('  kem: SkriptaKem,\n}')
    expect(novi).not.toContain('KemijaViewer,')
    expect(imaPrikaz(novi, 'kem')).toBe(false)
    expect(upisiPrikaz(novi, 'kem')).toBe(novi)
    expect(prikaz(['nje-a', 'nje-b'])).toContain('{ predmet: NJEA, ucitaj: NJEA_UCITAJ }, { predmet: NJEB, ucitaj: NJEB_UCITAJ }')
  })
})
