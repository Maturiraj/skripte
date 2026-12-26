// Provjera podataka predmeta na kosturu. Vraća popis grešaka; prazan popis znači da je sve u redu.
// Koriste je __tests__/skripte/predmeti.test.js i autori: node app/skripte/wiewers/lekcija/provjeri.mjs bio 02
const BLOKOVI = ['p', 'slika', 'kljuc', 'savjet', 'greske', 'tablica', 'primjer', 'provjera']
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

export function pokrivenost(p, zahtjevi) {
  const oznake = niz => new Set(niz.flatMap(x => x.pokriva ?? []))
  const izvori = {
    'lekciju': oznake(p.lekcije),
    'riješeni primjer': oznake(blokovi(p, 'primjer').filter(x => x.koraci?.length >= 2 && x.odgovor)),
    'obrazloženu vježbu': oznake(p.vjezbe.filter(obrazlozena)),
    'cilj': new Set(p.ciljevi.flatMap(c => c[1])),
  }
  const g = zahtjevi.flatMap(z => Object.entries(izvori).filter(([, s]) => !s.has(z)).map(([ime]) => `${z} nema ${ime}`))
  const sve = [...p.lekcije, ...blokovi(p, 'primjer'), ...p.vjezbe, ...p.kviz].flatMap(x => x.pokriva ?? []).concat(...p.ciljevi.map(c => c[1]))
  for (const o of new Set(sve)) if (!zahtjevi.includes(o)) g.push(`oznaka ${o} ne pripada poglavlju`)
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

/** Cijelo poglavlje: pokrivenost, oznake, pitanja, vježbe, tablice i crteži. */
export function pregledajPoglavlje(p, zahtjevi) {
  const g = pokrivenost(p, zahtjevi), slike = p.slike || {}
  for (const polje of ['oznaka', 'naslov', 'uvod', 'trajanje']) if (!pun(p[polje], 1)) g.push(`nedostaje ${polje}`)
  for (const id of dvostruki([...p.lekcije, ...blokovi(p, 'primjer'), ...p.vjezbe].map(x => x.id))) g.push(`oznaka ${id} se ponavlja`)
  for (const q of [...p.dijagnostika, ...blokovi(p, 'provjera'), ...p.kviz]) g.push(...pitanje(q))
  for (const d of p.dijagnostika) if (!p.lekcije.some(l => l.id === d.lekcija)) g.push(`dijagnostika upućuje na nepostojeću lekciju ${d.lekcija}`)
  for (const v of p.vjezbe) g.push(...vjezba(v, slike))
  for (const b of p.lekcije.flatMap(l => l.blokovi)) if (!BLOKOVI.includes(Object.keys(b)[0])) g.push(`nepoznat blok ${Object.keys(b)[0]}`)
  for (const x of blokovi(p, 'slika')) if (!slike[x]) g.push(`nema crtež ${x}`)
  for (const t of blokovi(p, 'tablica')) for (const r of t.redci) if (r.length !== t.zaglavlje.length) g.push(`redak tablice „${r[0]}” nema točan broj stupaca`)
  if (p.kviz.length < 8) g.push('kviz ima manje od osam pitanja')
  const po = [0, 1, 2, 3].map(t => p.kviz.filter(q => q.t === t).length)
  if (Math.min(...po) < Math.floor(p.kviz.length / 8)) g.push(`točni odgovori nisu ravnomjerno raspoređeni (${po.join('/')})`)
  const odaju = p.kviz.filter(q => q.o?.[q.t] !== undefined && q.o.every((o, i) => i === q.t || o.length < q.o[q.t].length)).length
  if (odaju > p.kviz.length / 2) g.push(`točan je odgovor najdulji u ${odaju} od ${p.kviz.length} pitanja`)
  return g
}

/** Meta predmeta prema katalogu i popisu učitavanja. */
export function pregledajPredmet({ poglavlja, cjeline, id, boja, uvod, izvor }, katalog, ucitaj) {
  const g = []
  if (!id || !/^#[0-9a-f]{6}$/i.test(boja) || !uvod || !izvor?.naziv || !/^https:\/\//.test(izvor.url)) g.push('meta: id, boja, uvod i izvor su obvezni')
  if (!katalog.length) g.push('katalog je prazan')
  for (const x of dvostruki(katalog.map(z => z.id))) g.push(`katalog: ${x} se ponavlja`)
  for (const x of dvostruki(poglavlja.map(m => m.id))) g.push(`poglavlje ${x} se ponavlja`)
  for (const z of katalog) if (!poglavlja.some(m => m.broj === z.poglavlje)) g.push(`katalog: ${z.id} nema poglavlje`)
  for (const m of poglavlja) {
    if (!cjeline.some(c => c.id === m.cjelina)) g.push(`${m.id} nema cjelinu`)
    if (!katalog.some(z => z.poglavlje === m.broj) && !m.bezZahtjeva) g.push(`${m.id} nema nijedan zahtjev`)
    if (m.implemented && !ucitaj[m.id]) g.push(`${m.id} je označeno gotovim, a ne učitava se`)
  }
  return g
}
