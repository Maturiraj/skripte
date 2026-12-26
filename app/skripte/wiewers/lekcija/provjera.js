// Provjera podataka predmeta na kosturu. Vraća popis grešaka; prazan popis znači da je sve u redu.
// Koriste je __tests__/skripte/predmeti.test.js i autori: node app/skripte/wiewers/lekcija/provjeri.mjs bio 02
import { OBITELJI, SEGMENTI, zadatci } from './obitelji.js'
import { pregledajTemu } from './tema.js'

// Obvezna polja bloka. Blokovi koji su samo tekst ili popis ovdje imaju null.
const BLOKOVI = {
  p: null, slika: null, kljuc: null, savjet: null, greske: null, vrijeme: null, stil: null, tablica: ['zaglavlje', 'redci'], usporedba: ['zaglavlje', 'redci'],
  primjer: ['id', 'pokriva', 'q', 'koraci', 'odgovor'], provjera: ['q', 'o', 'exp'],
  formula: ['naziv', 'izraz'], pokus: ['naslov', 'cilj', 'postupak', 'rezultat', 'zakljucak'], autor: ['ime', 'teza'], izvor: ['naslov', 'podrijetlo'],
  obrazac: ['naziv', 'oblik', 'uporaba', 'primjeri'], djelo: ['naslov', 'autor'],
}
const PUNO = 25 // najkraće obrazloženje koje nešto objašnjava
const dvostruki = niz => [...new Set(niz.filter((x, i) => niz.indexOf(x) !== i))]
const pun = (x, n = PUNO) => typeof x === 'string' && x.trim().length >= n

export const blokovi = (p, vrsta) => p.lekcije.flatMap(l => l.blokovi.map(b => b[vrsta]).filter(Boolean))

/** Ima li vježba obrazloženo rješenje ili kriterije. Samo takva ulazi u pokriće. */
export function obrazlozena(v) {
  if (v.vrsta === 'otvoreni') return v.kriteriji?.length >= 2 && pun(v.ogledni)
  if (v.vrsta === 'razvrstaj') return v.stavke.every(x => pun(x[2], 15))
  if (v.vrsta === 'racun') return pun(v.exp) && v.koraci?.length > 0
  return pun(v.exp)
}

/** `zahtjevi` moraju biti pokriveni ovim poglavljem, a `zajednicki` smiju biti (dijeli ih više poglavlja). */
export function pokrivenost(p, zahtjevi, zajednicki = []) {
  const oznake = niz => new Set(niz.flatMap(x => x.pokriva ?? []))
  const izvori = {
    'lekciju': oznake(p.lekcije),
    'riješeni primjer': oznake(blokovi(p, 'primjer').filter(x => x.koraci?.length >= 2 && x.odgovor)),
    'obrazloženu vježbu': oznake([...p.vjezbe.filter(obrazlozena), ...zadatci(p).map(([, x]) => x)]),
    'cilj': new Set(p.ciljevi.flatMap(c => c[1])),
  }
  const g = zahtjevi.flatMap(z => Object.entries(izvori).filter(([, s]) => !s.has(z)).map(([ime]) => `${z} nema ${ime}`))
  const sve = [...p.lekcije, ...blokovi(p, 'primjer'), ...p.vjezbe, ...p.kviz, ...zadatci(p).map(([, x]) => x)].flatMap(x => x.pokriva ?? []).concat(...p.ciljevi.map(c => c[1]))
  for (const o of new Set(sve)) if (!zahtjevi.includes(o) && !zajednicki.includes(o)) g.push(`oznaka ${o} ne pripada poglavlju`)
  return g
}

/** Zahtjev s više poglavlja mora biti pokriven zajedno, čim su sva ta poglavlja gotova. `gotova`: [{ broj, p }]. */
export function pregledajZajednicke(katalog, gotova) {
  return katalog.filter(z => Array.isArray(z.poglavlje) && z.poglavlje.every(b => gotova.some(x => x.broj === b))).flatMap(z => {
    const poglavlja = gotova.filter(x => z.poglavlje.includes(x.broj)).map(x => x.p)
    const spojeno = { lekcije: [], vjezbe: [], kviz: [], ciljevi: [] }
    for (const k of [...Object.keys(spojeno), ...SEGMENTI]) spojeno[k] = poglavlja.flatMap(p => p[k] ?? [])
    return pokrivenost(spojeno, [z.id]).filter(x => x.startsWith(z.id + ' nema'))
  })
}

/** Isto pitanje ne smije stajati na dva mjesta u predmetu. */
export function ponavljanja(poglavlja) {
  const pitanja = poglavlja.flatMap(p => [...p.dijagnostika, ...blokovi(p, 'provjera'), ...p.kviz, ...p.vjezbe.filter(v => v.vrsta === 'otvoreni'), ...zadatci(p).flatMap(([, x]) => x.pitanja ?? [])].map(q => q.q))
  return dvostruki(pitanja.map(q => q.trim().toLowerCase())).map(q => `pitanje se ponavlja: ${q}`)
}

// Učestalost na ispitu i postotak učenika smiju se navesti samo uz službeni izvor.
const ZABRANJENO = [
  /(najčešće|često|redovito|uvijek|gotovo svake godine)[^.;]{0,50}(na maturi|na ispitu|u ispitu|na državnoj)/i,
  /(na maturi|na ispitu|u ispitu)[^.;]{0,50}(najčešće|često|redovito|uvijek|svake godine)/i,
  /\d+\s*%\s*(učenika|maturanata|pristupnika|pitanja|zadataka)/i,
]
export function zabranjeneTvrdnje(p) {
  const g = [], obidi = x => {
    if (typeof x === 'string') { for (const r of ZABRANJENO) { const m = x.match(r); if (m) { g.push(`tvrdnja o ispitu bez izvora: „${m[0]}”`); break } } if (/<\/?(p|b|i|strong|em|br|div|span|sub|sup)\b/i.test(x)) g.push(`HTML u tekstu: ${x.slice(0, 60)}`) }
    else if (x && typeof x === 'object') Object.entries(x).forEach(([k, v]) => { if (k !== 'slike') obidi(v) })
  }
  obidi(p)
  return g
}

function pitanje(q) {
  const g = []
  if (!Array.isArray(q.o) || q.o.length !== 4 || new Set(q.o).size !== 4) g.push('nema četiri različita odgovora')
  if (!Number.isInteger(q.t) || q.o?.[q.t] === undefined) g.push('točan odgovor nije valjan')
  if (!pun(q.exp)) g.push('nema obrazloženje')
  return g.map(x => `pitanje „${q.q}” ${x}`)
}

function vjezba(v, slike) {
  const g = []
  const jednak = (a, b) => a.length === b.length && [...a].sort().every((x, i) => x === [...b].sort()[i])
  if (!obrazlozena(v)) g.push('nema obrazloženje ili kriterije')
  if (v.slika && !slike[v.slika]) g.push(`nema crtež ${v.slika}`)
  switch (v.vrsta) {
    case 'otvoreni': break
    case 'poredaj': if (v.niz.length < 3 || new Set(v.niz).size !== v.niz.length) g.push('niz je prekratak ili se pojmovi ponavljaju'); break
    case 'razvrstaj': for (const [x, t] of v.stavke) if (!v.skupine[t]) g.push(`stavka „${x}” nema valjanu skupinu`); break
    case 'oznaci': if (!v.slika || !jednak(v.ponuda, Object.values(v.rjesenje))) g.push('ponuda se ne slaže s rješenjem ili nema crteža'); break
    case 'racun': if (!v.polja.length || v.polja.some(f => !Number.isFinite(f[1]))) g.push('rezultat nije broj'); break
    default: g.push(`nepoznata vrsta ${v.vrsta}`)
  }
  return g.map(x => `vježba ${v.id}: ${x}`)
}

function segment(vrsta, x) {
  const g = []
  if (!x.id || !x.naslov) g.push('nema id ili naslov')
  if (vrsta === 'citanje') { if (!x.odlomci?.length) g.push('nema tekst'); if (!x.podrijetlo) g.push('nema podrijetlo teksta') }
  if (vrsta === 'slusanje') { if (!x.prijepis?.length) g.push('nema prijepis'); if (!x.jezik) g.push('nema oznaku jezika') }
  if (vrsta === 'citanje' || vrsta === 'slusanje') { if (!x.pitanja?.length) g.push('nema pitanja'); g.push(...(x.pitanja ?? []).flatMap(pitanje)) }
  if (vrsta === 'pisanje' || vrsta === 'prijevod') {
    if (!(x.kriteriji?.length >= 2) || x.kriteriji.some(k => k.length !== 3 || !Number.isInteger(k[2]) || k[2] < 1)) g.push('kriteriji trebaju naziv, opis i bodove')
    if (vrsta === 'pisanje' && (!pun(x.ogledni) || !(x.opseg?.[0] <= x.opseg?.[1]))) g.push('nema ogledni primjer ili opseg')
    if (vrsta === 'prijevod' && (!x.izvornik || !x.prijevod || !x.rijeci?.length || !x.podrijetlo)) g.push('nema izvornik, podrijetlo, riječi ili prijevod')
  }
  return g.map(m => `${vrsta} ${x.id}: ${m}`)
}

/** Cijelo poglavlje: pokrivenost, oznake, pitanja, vježbe, segmenti, tablice i crteži. */
export function pregledajPoglavlje(p, zahtjevi, zajednicki) {
  const g = [...pokrivenost(p, zahtjevi, zajednicki), ...zabranjeneTvrdnje(p)], slike = p.slike || {}
  for (const polje of ['oznaka', 'naslov', 'uvod', 'trajanje']) if (!pun(p[polje], 1)) g.push(`nedostaje ${polje}`)
  for (const id of dvostruki([...p.lekcije, ...blokovi(p, 'primjer'), ...p.vjezbe, ...zadatci(p).map(([, x]) => x)].map(x => x.id))) g.push(`oznaka ${id} se ponavlja`)
  for (const q of [...p.dijagnostika, ...blokovi(p, 'provjera'), ...p.kviz]) g.push(...pitanje(q))
  for (const d of p.dijagnostika) if (!p.lekcije.some(l => l.id === d.lekcija)) g.push(`dijagnostika upućuje na nepostojeću lekciju ${d.lekcija}`)
  for (const v of p.vjezbe) g.push(...vjezba(v, slike))
  for (const b of p.lekcije.flatMap(l => l.blokovi)) {
    const [[vrsta, v]] = Object.entries(b)
    if (!(vrsta in BLOKOVI)) g.push(`nepoznat blok ${vrsta}`)
    else for (const k of BLOKOVI[vrsta] ?? []) if (v[k] === undefined || (k !== 'pokriva' && v[k].length === 0)) g.push(`blok ${vrsta} nema ${k}`)
  }
  for (const k of SEGMENTI) for (const x of p[k] ?? []) g.push(...segment(k, x))
  for (const x of blokovi(p, 'slika')) if (!slike[x]) g.push(`nema crtež ${x}`)
  for (const t of [...blokovi(p, 'tablica'), ...blokovi(p, 'usporedba')]) for (const r of t.redci) if (r.length !== t.zaglavlje.length) g.push(`redak tablice „${r[0]}” nema točan broj stupaca`)
  if (p.kviz.length < 8) g.push('kviz ima manje od osam pitanja')
  const po = [0, 1, 2, 3].map(t => p.kviz.filter(q => q.t === t).length)
  if (Math.min(...po) < Math.floor(p.kviz.length / 8)) g.push(`točni odgovori nisu ravnomjerno raspoređeni (${po.join('/')})`)
  const odaju = p.kviz.filter(q => q.o?.[q.t] !== undefined && q.o.every((o, i) => i === q.t || o.length < q.o[q.t].length)).length
  if (odaju > p.kviz.length / 2) g.push(`točan je odgovor najdulji u ${odaju} od ${p.kviz.length} pitanja`)
  return g
}

/** Meta predmeta prema katalogu i popisu učitavanja. */
export function pregledajPredmet(predmet, katalog, ucitaj) {
  const { poglavlja, cjeline, id, obitelj, boja, uvod, izvor } = predmet
  const g = pregledajTemu(predmet)
  if (!id || !/^#[0-9a-f]{6}$/i.test(boja) || !uvod || !izvor?.naziv || !/^https:\/\//.test(izvor.url)) g.push('meta: id, boja, uvod i izvor su obvezni')
  if (!OBITELJI[obitelj]) g.push(`nepoznata obitelj ${obitelj}`)
  if (!katalog.length) g.push('katalog je prazan')
  for (const x of dvostruki(katalog.map(z => z.id))) g.push(`katalog: ${x} se ponavlja`)
  for (const x of dvostruki(poglavlja.map(m => m.id))) g.push(`poglavlje ${x} se ponavlja`)
  for (const z of katalog) if (![z.poglavlje].flat().every(b => poglavlja.some(m => m.broj === b))) g.push(`katalog: ${z.id} nema poglavlje`)
  for (const m of poglavlja) {
    if (!cjeline.some(c => c.id === m.cjelina)) g.push(`${m.id} nema cjelinu`)
    if (!katalog.some(z => [z.poglavlje].flat().includes(m.broj)) && !m.bezZahtjeva) g.push(`${m.id} nema nijedan zahtjev`)
    if (m.implemented && !m.opis) g.push(`${m.id} nema opis`)
    if (m.implemented && !ucitaj[m.id]) g.push(`${m.id} je označeno gotovim, a ne učitava se`)
  }
  return g
}

/** Zahtjevi poglavlja: [obvezni, zajednički]. */
export const zahtjeviPoglavlja = (katalog, broj) => [katalog.filter(z => z.poglavlje === broj).map(z => z.id), katalog.filter(z => Array.isArray(z.poglavlje) && z.poglavlje.includes(broj)).map(z => z.id)]
