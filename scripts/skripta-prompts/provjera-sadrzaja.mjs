// Provjera sadržaja poglavlja: prazna polja, krive kataloške oznake, doslovno preuzeto ispitno
// pitanje i mjesto točnog odgovora. Datoteke se samo čitaju (ne izvode se), pa radi za .js, .jsx i .json.
// Nalaz je prijedlog za pregled, ne potvrda. Tekst ispitnih pitanja se nikad ne ispisuje.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'

const PITANJE = ['q', 'question', 'pitanje']
const PONUDA = ['o', 'opts', 'options', 'a', 'choices', 'odgovori']
const TOCAN = ['t', 'correct', 'ok', 'ans', 'c', 'a', 'answer', 'tocan']
const OBRAZLOZENJE = ['exp', 'explanation', 'why', 'e', 'obj', 'obrazlozenje']

// ---- čitanje doslovnih objekata iz izvornoga koda ----
function leksemi(kod) {
  const t = []
  const re = /\s+|\/\/[^\n]*|\/\*[\s\S]*?\*\/|("(?:\\[\s\S]|[^"\\\n])*"|'(?:\\[\s\S]|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`)|([A-Za-z_$À-ž][\w$À-ž]*)|(-?\d+(?:\.\d+)?)|([\s\S])/gy
  let redak = 1, m
  while ((m = re.exec(kod))) {
    const [sve, niz, ime, broj, znak] = m
    if (niz) t.push({ v: 'niz', x: niz.slice(1, -1).replace(/\\(?:u([0-9a-fA-F]{4})|([\s\S]))/g, (_, u, c) => u ? String.fromCharCode(parseInt(u, 16)) : c === 'n' ? '\n' : c), redak, predlozak: niz[0] === '`' })
    else if (ime) t.push({ v: 'ime', x: ime, redak })
    else if (broj) t.push({ v: 'broj', x: Number(broj), redak })
    else if (znak) {
      // Regularni izraz: kosa crta na mjestu gdje ne može biti dijeljenje.
      const p = t.at(-1)
      if (znak === '/' && (!p || (p.v === 'znak' && '(,=:[!&|?{};'.includes(p.x)))) {
        const r = /\/(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n[])+\/[a-z]*/y
        r.lastIndex = m.index
        const x = r.exec(kod)
        if (x) { re.lastIndex = r.lastIndex; t.push({ v: 'ostalo', redak }); continue }
      }
      t.push({ v: 'znak', x: znak, redak })
    }
    redak += sve.split('\n').length - 1
  }
  return t
}

const NEPOZNATO = Symbol('izraz')
const z = (tok, c) => tok?.v === 'znak' && tok.x === c
function vrijednost(t, i) {
  const a = t[i]
  if (!a) return [NEPOZNATO, i + 1]
  let v, j = i + 1
  if (a.v === 'niz' || a.v === 'broj') v = a.x
  else if (a.v === 'ime' && ['true', 'false', 'null'].includes(a.x)) v = JSON.parse(a.x)
  else if (z(a, '[')) [v, j] = polje(t, i)
  else if (z(a, '{')) [v, j] = objekt(t, i)
  else v = NEPOZNATO
  // Sve što slijedi do , } ] znači da je vrijednost izraz, a ne doslovni podatak.
  let dubina = 0
  for (; j < t.length; j++) {
    const x = t[j].v === 'znak' ? t[j].x : ''
    if (dubina === 0 && (x === ',' || x === '}' || x === ']')) break
    if (x && '([{'.includes(x)) dubina++
    if (x && ')]}'.includes(x)) dubina--
    v = NEPOZNATO
  }
  return [v, j]
}
function polje(t, i) {
  const niz = []
  let j = i + 1
  while (j < t.length && !z(t[j], ']')) {
    if (z(t[j], ',')) { j++; continue }
    if (z(t[j], '}')) break
    const [v, k] = vrijednost(t, j)
    niz.push(v); j = k
  }
  return [niz, j + 1]
}
function objekt(t, i) {
  const o = {}
  let j = i + 1
  while (j < t.length && !z(t[j], '}')) {
    const k = t[j]
    if (z(k, ',')) { j++; continue }
    if ((k.v === 'ime' || k.v === 'niz' || k.v === 'broj') && z(t[j + 1], ':')) {
      const [v, n] = vrijednost(t, j + 2)
      o[k.x] = v; j = n
    } else { const [, n] = vrijednost(t, j); j = Math.max(n, j + 1); if (z(t[j], ']')) j++ }
  }
  return [o, j + 1]
}

const jeNiz = x => typeof x === 'string' || typeof x === 'number'
/** Svi objekti s pitanjem, ma koliko duboko bili, s brojem retka. */
export function pitanja(kod, pomak = 0) {
  const t = leksemi(kod), van = []
  for (let i = 0; i < t.length; i++) {
    // Hrvatske skripte drže cijelu stranicu (i njezin JS) u jednom predlošku.
    if (t[i].predlozak && /\b(q|question|pitanje|ans|correct)\s*:/.test(t[i].x)) van.push(...pitanja(t[i].x, pomak + t[i].redak - 1))
    if (!z(t[i], '{')) continue
    const [o] = objekt(t, i)
    const kq = PITANJE.find(k => typeof o[k] === 'string')
      // Brzi drilovi imaju rečenicu umjesto pitanja; prepoznaju se samo uz ključ.
      ?? (['ans', 'correct', 'ok'].some(k => k in o) ? ['s', 'n', 'text', 'stem'].find(k => typeof o[k] === 'string') : undefined)
    if (!kq) continue
    const ko = PONUDA.find(k => Array.isArray(o[k]) && o[k].every(jeNiz))
    const kt = TOCAN.find(k => k !== ko && k in o && o[k] !== NEPOZNATO)
    const ke = OBRAZLOZENJE.find(k => k in o)
    if (!o[kq].trim() && !(ko && o[ko].length)) continue // početno stanje u kodu, ne pitanje
    van.push({ redak: pomak + t[i].redak, q: o[kq], o: ko ? o[ko].map(String) : null, t: kt ? o[kt] : undefined, imaT: TOCAN.some(k => k !== ko && k in o), e: ke ? o[ke] : undefined })
  }
  return van
}

/** Indeks točnog odgovora ili null ako se iz zapisa ne može odrediti. */
export function tocanIndeks({ o, t }) {
  if (Number.isInteger(t)) return t
  if (typeof t !== 'string') return null
  const i = o.indexOf(t)
  if (i >= 0) return i
  return /^[A-Ha-h]$/.test(t) ? t.toUpperCase().charCodeAt(0) - 65 : null
}

// ---- usporedba sa službenim ispitima ----
export const normaliziraj = s => String(s).replace(/<[^>]+>/g, ' ').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd').replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
const nizovi = (rijeci, n = 8) => Array.from({ length: Math.max(0, rijeci.length - n + 1) }, (_, i) => rijeci.slice(i, i + n).join(' '))

export function indeksIspita(stavke) {
  const cijela = new Map(), dijelovi = new Map()
  const dodaj = (m, k, v) => (m.get(k) ?? m.set(k, []).get(k)).push(v)
  for (const s of stavke) {
    const q = normaliziraj(s.pitanje ?? '')
    if (!q) continue
    const x = { id: s.id, o: new Set(Object.values(s.ponudeno ?? {}).map(normaliziraj)) }
    dodaj(cijela, q, x)
    for (const d of new Set(nizovi(q.split(' ')))) dodaj(dijelovi, d, x)
  }
  return { cijela, dijelovi }
}

/** Vraća {vrsta, id} ili null. Kratka pitanja i ustaljene formulacije (u više od tri zadatka) ne broje se. */
export function preuzeto(p, indeks) {
  const q = normaliziraj(p.q), rijeci = q.split(' ')
  const ponuda = (p.o ?? []).map(normaliziraj)
  const iste = x => ponuda.filter(o => x.o.has(o)).length
  const cijela = indeks.cijela.get(q)
  if (cijela) {
    const x = cijela.find(x => iste(x) >= 3)
    if (x) return { vrsta: 'isto pitanje i odgovori', id: x.id }
    if (rijeci.length >= 8 && cijela.length <= 3) return { vrsta: 'isto pitanje', id: cijela[0].id }
  }
  for (const d of nizovi(rijeci)) {
    const x = indeks.dijelovi.get(d)
    if (x && x.length <= 3) {
      const y = x.find(y => iste(y) >= 2)
      if (y) return { vrsta: 'vrlo slično', id: y.id }
    }
  }
  return null
}

// ---- katalog ----
export function katalog(podaci) {
  const ids = new Set()
  const mapa = join(podaci, 'analiza')
  for (const plan of readdirSync(mapa)) {
    const f = join(mapa, plan, 'Katalog.csv')
    if (existsSync(f)) for (const m of readFileSync(f, 'utf8').matchAll(/^\uFEFF?"?([A-ZČŠŽĆĐ][A-ZČŠŽĆĐ0-9-]*-\d+)"?,/gm)) ids.add(m[1])
  }
  const prefiksi = new Set([...ids].map(x => x.replace(/(-\d+)+$/, '')))
  return { ids, prefiksi }
}
export function kriveOznake(kod, { ids, prefiksi }) {
  const van = []
  kod.split('\n').forEach((r, i) => {
    for (const [x] of r.matchAll(/(?<![\w-])[A-ZČŠŽĆĐ]{2,}(?:-[A-ZČŠŽĆĐ]+)*(?:-\d{2,3}){2}(?![\w-])/g))
      if (prefiksi.has(x.replace(/(-\d+)+$/, '')) && !ids.has(x)) van.push({ redak: i + 1, oznaka: x })
  })
  return van
}

// ---- provjera datoteke ----
export function provjeriKod(kod, { kat, ispiti } = {}) {
  const sva = pitanja(kod), nalazi = []
  const dodaj = (redak, vrsta, opis = '') => nalazi.push({ redak, vrsta, opis })
  const sObr = sva.filter(p => p.o && p.e !== undefined).length
  const vidjeno = new Map(), bezObr = []
  for (const p of sva) {
    if (!p.q.trim()) dodaj(p.redak, 'prazno', 'pitanje')
    if (p.o) {
      if (p.o.length < 2) dodaj(p.redak, 'prazno', 'manje od dva odgovora')
      if (p.o.some(x => !x.trim())) dodaj(p.redak, 'prazno', 'ponuđeni odgovor')
      else if (new Set(p.o.map(x => x.trim())).size !== p.o.length) dodaj(p.redak, 'isti odgovor dvaput')
      const i = tocanIndeks(p)
      if (!p.imaT) dodaj(p.redak, 'prazno', 'nema točnog odgovora')
      else if (i !== null && (i < 0 || i >= p.o.length)) dodaj(p.redak, 'točan odgovor ne postoji', `${i} od ${p.o.length}`)
      if (typeof p.e === 'string' && !p.e.trim()) dodaj(p.redak, 'prazno', 'obrazloženje')
      else if (p.e === undefined && sObr > sva.length / 2) bezObr.push(p.redak)
      const kljuc = normaliziraj(p.q) + '|' + p.o.map(normaliziraj).sort().join('|')
      if (vidjeno.has(kljuc)) dodaj(p.redak, 'pitanje se ponavlja', `redak ${vidjeno.get(kljuc)}`)
      else vidjeno.set(kljuc, p.redak)
    }
    const x = ispiti && preuzeto(p, ispiti)
    if (x) dodaj(p.redak, x.vrsta + ' na ispitu', x.id)
  }
  if (bezObr.length) dodaj(bezObr[0], 'bez obrazloženja', `${bezObr.length} pitanja`)
  // Mjesto točnog odgovora, odvojeno po broju ponuđenih.
  const mjesta = {}
  for (const p of sva) if (p.o?.length >= 3) { const i = tocanIndeks(p); if (i >= 0 && i < p.o.length) (mjesta[p.o.length] ??= Array(p.o.length).fill(0))[i]++ }
  for (const [n, m] of Object.entries(mjesta)) {
    const ukupno = m.reduce((a, b) => a + b, 0), najvise = Math.max(...m)
    if (ukupno >= 8 && najvise / ukupno > 0.5) dodaj(0, 'točan odgovor na istom mjestu', `${'ABCDEFGH'[m.indexOf(najvise)]} u ${najvise} od ${ukupno} (n=${n})`)
  }
  if (kat) for (const k of kriveOznake(kod, kat)) dodaj(k.redak, 'oznaka nije u katalogu', k.oznaka)
  const gumbi = (kod.match(/data-ans=/g) ?? []).length
  return { pitanja: sva.length, sPonudom: sva.filter(p => p.o).length, gumbi, nalazi }
}

export function datoteke(putovi) {
  return putovi.flatMap(p => statSync(p).isDirectory() ? datoteke(readdirSync(p).filter(x => !x.startsWith('_backup')).map(x => join(p, x))) : /\.(m?js|jsx|json|html)$/.test(p) ? [p] : [])
}

/** Ispitne stavke iz privatne baze (PREDMET/razina/rok.jsonl). */
export function stavkeBaze(baza) {
  return readdirSync(baza).filter(d => /^[A-ZČŠŽĆĐ]+$/.test(d)).flatMap(d => {
    const svi = x => readdirSync(x, { withFileTypes: true }).flatMap(e => e.isDirectory() ? svi(join(x, e.name)) : e.name.endsWith('.jsonl') ? [join(x, e.name)] : [])
    return svi(join(baza, d)).flatMap(f => readFileSync(f, 'utf8').split('\n').filter(Boolean).map(JSON.parse))
  })
}
