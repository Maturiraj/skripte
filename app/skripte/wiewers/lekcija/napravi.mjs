// Iz Maturiraj/podaci izrađuje kostur predmeta. Model zatim piše samo sadržaj poglavlja.
//   node app/skripte/wiewers/lekcija/napravi.mjs --predmet NJEM-A [--podaci ../podaci] [--suho]
// Nastaju data/<id>/{meta.js,katalog.json,poglavlja/*}. Postojeća se datoteka nikad ne prepisuje.
//   … --upisi      kad je gotovo barem jedno poglavlje: izrađuje wiewers/<predmet>/Skripta<Predmet>.jsx i
//                  upisuje predmet u data.js i wiewers/index.js. Do tada učenik vidi dosadašnji sadržaj.
//   … --objavi     nakon pregleda sadržaja: izrađuje pristup/<predmet>.js i wiewers/<predmet>/Prvo<Predmet>.jsx. Tek tada predmet je na popisu skripti,
//                  a prvo poglavlje čita i gost.
//   … --zamijeni   uz --upisi, kad predmet već ima vlastiti prikaz (npr. kemija ili sociologija).
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

// plan u podacima: [id predmeta u data.js, obitelj, naziv ako predmeta još nema u data.js]
export const PREDMETI = {
  NJEM: ['nje', 'jezici'], FRA: ['fra', 'jezici'], TAL: ['tal', 'jezici'], SPA: ['spn', 'jezici'], LAT: ['lat', 'jezici'], GRK: ['grk', 'jezici'],
  FIZ: ['fiz', 'racunski'], KEM: ['kem', 'racunski'], INF: ['inf', 'racunski'], LOG: ['log', 'racunski'], BIO: ['bio', 'racunski'],
  SOC: ['soc', 'drustveni'], PSI: ['psi', 'drustveni'], POV: ['pov', 'drustveni'], GEO: ['geo', 'drustveni'], PIG: ['pig', 'drustveni'], ETI: ['eti', 'drustveni'],
  FIL: ['fil', 'drustveni'], VJE: ['vje', 'drustveni'], LIU: ['lik', 'drustveni'], GLU: ['gla', 'drustveni'],
  SRP: ['srp', 'materinski', 'Srpski jezik'], CES: ['ces', 'materinski', 'Češki jezik'], MAG: ['mag', 'materinski', 'Mađarski jezik i književnost'], ITA: ['ita', 'materinski', 'Talijanski jezik i književnost'],
}

export function csv(tekst) {
  const redci = [[]]
  let polje = '', u = false
  const t = tekst.replace(/^\uFEFF/, '')
  for (let i = 0; i < t.length; i++) {
    const c = t[i]
    if (u) { if (c !== '"') polje += c; else if (t[i + 1] === '"') { polje += '"'; i++ } else u = false }
    else if (c === '"') u = true
    else if (c === ',') { redci.at(-1).push(polje); polje = '' }
    else if (c === '\n') { redci.at(-1).push(polje.replace(/\r$/, '')); polje = ''; redci.push([]) }
    else polje += c
  }
  if (polje || redci.at(-1).length) redci.at(-1).push(polje)
  const [zaglavlje, ...ostalo] = redci.filter(r => r.length > 1)
  return ostalo.map(r => Object.fromEntries(zaglavlje.map((k, i) => [k, r[i] ?? ''])))
}

const js = x => "'" + String(x).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\s+/g, ' ').trim() + "'"
const veliko = x => x[0].toUpperCase() + x.slice(1)

/** Iz redaka CSV-a izračuna poglavlja, cjeline i katalog. */
export function razradi({ plan, katalog, raspored }) {
  const oznake = plan.map(p => p.Poglavlje)
  const cjeline = [], poglavlja = plan.map((p, i) => {
    const r = raspored.find(x => x.Oznaka === p.Poglavlje)
    const naslov = (r?.Blok || 'Gradivo').split(' · ')[0].trim()
    let c = cjeline.find(x => x.naslov === naslov)
    if (!c) cjeline.push(c = { id: String.fromCharCode(65 + cjeline.length), naslov })
    return { broj: i + 1, plan: p.Poglavlje, cjelina: c.id, naslov: p.Naslov, napomena: r?.Napomena || '' }
  })
  const zahtjevi = katalog.map(z => {
    const brojevi = z.Plan.split(',').map(x => oznake.indexOf(x.trim()) + 1).filter(Boolean)
    if (!brojevi.length) throw new Error(`${z.ID} nema poglavlje u planu`)
    return { id: z.ID, str: Number(z.Referenca.match(/#page=(\d+)/)?.[1] ?? 0), vrsta: z.Vrsta, stavka: z.Zahtjev, poglavlje: brojevi.length === 1 ? brojevi[0] : brojevi }
  })
  for (const p of poglavlja) p.bezZahtjeva = !zahtjevi.some(z => [z.poglavlje].flat().includes(p.broj))
  return { cjeline, poglavlja, zahtjevi, pdf: katalog[0]?.Referenca.split('#')[0] }
}

export function datoteke({ plan, id, razina, obitelj, naziv, boja, znak, podaci }) {
  const { cjeline, poglavlja, zahtjevi, pdf } = podaci
  const nn = b => String(b).padStart(2, '0'), slovo = id[0]
  const segmenti = { jezici: ['citanje', 'slusanje', ...(/^(LAT|GRK)/.test(plan) ? ['prijevod'] : []), 'pisanje'], racunski: [], drustveni: ['citanje', 'pisanje'], materinski: ['citanje', 'pisanje'] }[obitelj]
  const mapa = `app/skripte/data/${id}/`
  return {
    [mapa + 'katalog.json']: '[\n' + zahtjevi.map(z => JSON.stringify(z)).join(',\n') + '\n]\n',
    [mapa + 'tema.js']: `// Izgled predmeta. Mijenja se samo ova datoteka; polja i pravila su u wiewers/lekcija/README.md.
export const TEMA = {
  akcent: ${js(boja)},
  znak: ${js(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="84" fill="#0e1220" stroke="${boja}" stroke-width="8"/><text x="100" y="134" text-anchor="middle" font-family="Georgia,serif" font-size="96" fill="${boja}">${znak}</text></svg>`)},
}
`,
    [mapa + 'meta.js']: `// Izradila skripta wiewers/lekcija/napravi.mjs iz plana ${plan}. Smije se mijenjati.
// implemented postavi na true tek kad poglavlje prođe provjeri.mjs. Opis je jedna rečenica za učenika.
import { TEMA } from './tema.js'

const P = (broj, cjelina, naslov, opis, implemented = false, ostalo = {}) => ({
  id: 'poglavlje-' + String(broj).padStart(2, '0'), broj, cjelina, naslov, opis, implemented, ...ostalo,
})

export const PREDMET = {
  id: ${js(id)},${razina ? `\n  razina: ${js(razina)},` : ''}
  obitelj: ${js(obitelj)},
  boja: TEMA.akcent,
  tema: TEMA,
  uvod: ${js(`Gradivo, riješeni primjeri i vježbe prema ispitnom katalogu.`)},
  izvor: { naziv: 'Ispitni katalog, NCVVO', url: ${js(pdf)} },
  cjeline: [
${cjeline.map(c => `    { id: ${js(c.id)}, naslov: ${js(c.naslov)} },`).join('\n')}
  ],
  poglavlja: [
${poglavlja.map(p => `    P(${p.broj}, ${js(p.cjelina)}, ${js(p.naslov)}, ''${p.bezZahtjeva ? ', false, { bezZahtjeva: true }' : ''}),`).join('\n')}
  ],
}
`,
    [mapa + 'poglavlja/index.js']: `import { spoji } from '../../../wiewers/lekcija/poglavlje'

// Svako se poglavlje učitava tek kad ga učenik otvori. Crteži su drugi argument: import('../../../wiewers/${id}/slike/${slovo}01')
export const UCITAJ = {
${poglavlja.map(p => `  'poglavlje-${nn(p.broj)}': () => spoji(import('./${slovo}${nn(p.broj)}')),`).join('\n')}
}
`,
    ...Object.fromEntries(poglavlja.map(p => {
      const svoji = zahtjevi.filter(z => [z.poglavlje].flat().includes(p.broj))
      return [`${mapa}poglavlja/${slovo}${nn(p.broj)}.js`, `// ${p.plan} · ${p.naslov}. Oblik polja: wiewers/lekcija/README.md, primjer: __tests__/skripte/primjeri/${obitelj}.js
${p.napomena ? `// Napomena iz plana: ${p.napomena.replace(/\s+/g, ' ')}\n` : ''}// Zahtjevi${svoji.length ? '' : ': nema, poglavlje je priprema ili sistematizacija'}
${svoji.map(z => `//   ${z.id}${Array.isArray(z.poglavlje) ? ` (zajedno s ${z.poglavlje.filter(b => b !== p.broj).join(', ')}. poglavljem)` : ''}: ${z.stavka.replace(/\s+/g, ' ')}`).join('\n')}
const poglavlje = {
  broj: ${p.broj},
  oznaka: ${js(slovo.toUpperCase() + nn(p.broj))},
  naslov: ${js(p.naslov)},
  uvod: '',
  trajanje: '',
  dijagnostika: [],
  lekcije: [],
${segmenti.map(x => `  ${x}: [],\n`).join('')}  kartice: [],
  vjezbe: [],
  kviz: [],
  sazetak: [],
  ciljevi: [],
}

export default poglavlje
`.replace(/\n\nconst poglavlje/, '\nconst poglavlje')]
    })),
  }
}

/** Prikaz predmeta sa svim razinama koje već imaju podatke. */
export function prikaz(ids) {
  const ime = i => i.replace(/[^a-z0-9]/g, '').toUpperCase()
  return `'use client'
import Skripta from '../lekcija/Skripta'
${ids.map(i => `import { PREDMET as ${ime(i)} } from '../../data/${i}/meta'\nimport { UCITAJ as ${ime(i)}_UCITAJ } from '../../data/${i}/poglavlja'`).join('\n')}

const RAZINE = [${ids.map(i => `{ predmet: ${ime(i)}, ucitaj: ${ime(i)}_UCITAJ }`).join(', ')}]

export default function Prikaz(props) {
  return <Skripta {...props} razine={RAZINE} />
}
`
}

/** Datoteka pristupa. Prva navedena razina je ona koju čita gost. */
export function pristup(predmet, ids) {
  const ime = i => i.replace(/[^a-z0-9]/g, '').toUpperCase()
  return `${ids.map(i => `import { PREDMET as ${ime(i)} } from '../data/${i}/meta'\nimport { UCITAJ as ${ime(i)}_UCITAJ } from '../data/${i}/poglavlja'`).join('\n')}
import Prikaz from '../wiewers/${predmet}/Prvo${veliko(predmet)}'
import { lekcija } from './lekcija'

export const { poglavlja, prvo, ucitajPrvo } = lekcija([${ids.map(i => `{ predmet: ${ime(i)}, ucitaj: ${ime(i)}_UCITAJ }`).join(', ')}], Prikaz)
`
}

/** Prvo poglavlje za gosta: klijentska datoteka s izravnim uvozom crteža predmeta. */
export function prvi(ids) {
  return `'use client'
import PrvoPoglavlje from '../lekcija/PrvoPoglavlje'
import { UCITAJ } from '../../data/${ids[0]}/poglavlja'

export default function Prvo(props) {
  return <PrvoPoglavlje {...props} ucitaj={UCITAJ} />
}
`
}

/** Kraj uglate zagrade koja počinje na indeksu `od`. */
function kraj(tekst, od) {
  let n = 0, navodnik = ''
  for (let i = od; i < tekst.length; i++) {
    const c = tekst[i]
    if (navodnik) { if (c === '\\') i++; else if (c === navodnik) navodnik = '' }
    else if (c === '"' || c === "'" || c === '`') navodnik = c
    else if (c === '[') n++
    else if (c === ']' && --n === 0) return i + 1
  }
  throw new Error('Zagrada u data.js nije zatvorena')
}

export function upisiPopis(tekst, predmet, ids, naziv, boja) {
  const ime = i => 'M_' + i.replace(/[^a-z0-9]/g, '').toUpperCase()
  const uvoz = ids.map(i => `import { PREDMET as ${ime(i)} } from './data/${i}/meta'`).filter(x => !tekst.includes(x))
  const alat = "import { razineZaPopis } from './wiewers/lekcija/poglavlje'"
  if (!tekst.includes(alat)) uvoz.unshift(alat)
  const razine = `razineZaPopis(${ids.map(ime).join(', ')})`
  const m = tekst.match(new RegExp(`id: ["']${predmet}["'],`))
  if (!m) tekst = tekst.replace(/\n\]\nexport const SUBJECTS_OBVEZNI/, `\n  {\n    id: "${predmet}",\n    name: "${naziv}",\n    sym: "${naziv[0]}",\n    color: "${boja}",\n    razine: ${razine},\n  },\n]\nexport const SUBJECTS_OBVEZNI`)
  else {
    const od = tekst.indexOf('razine: ', m.index) + 8
    const doKraja = tekst[od] === '[' ? kraj(tekst, od) : tekst.indexOf(')', od) + 1
    tekst = tekst.slice(0, od) + razine + tekst.slice(doKraja)
  }
  return uvoz.length ? uvoz.join('\n') + '\n' + tekst : tekst
}

export function upisiPrikaz(tekst, predmet) {
  const ime = `Skripta${veliko(predmet)}`
  if (tekst.includes(`./${predmet}/${ime}'`)) return tekst
  tekst = tekst.replace(/\nconst SUBJECT_VIEWERS = \{/, `const ${ime} = dynamic(() => import('./${predmet}/${ime}'), { ssr: false })\n$&`)
  tekst = tekst.replace(new RegExp(`\\n  ${predmet}: \\w+,`), '')
  return tekst.replace(/(\nconst SUBJECT_VIEWERS = \{[\s\S]*?)\n\}/, `$1\n  ${predmet}: ${ime},\n}`)
}

export const imaPrikaz = (tekst, predmet) => new RegExp(`\\n  ${predmet}: (?!Skripta)\\w+,`).test(tekst)

async function glavno() {
  const arg = ime => { const i = process.argv.indexOf('--' + ime); return i < 0 ? undefined : process.argv[i + 1] }
  const suho = process.argv.includes('--suho'), plan = arg('predmet')
  const korijen = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..', '..')
  const podatci = path.resolve(arg('podaci') || path.join(korijen, '..', 'podaci'))
  const [osnova, razina] = (plan || '').split('-')
  if (!PREDMETI[osnova]) throw new Error(`Navedi --predmet: ${Object.keys(PREDMETI).join(', ')}, uz -A ili -B gdje postoje razine.`)
  const [predmet, obitelj, novi] = PREDMETI[osnova]
  const id = razina ? `${predmet}-${razina.toLowerCase()}` : predmet
  const citaj = f => { const p = path.join(podatci, f); if (!existsSync(p)) throw new Error(`Nema ${p}. Kloniraj Maturiraj/podaci, grana feat/rokovi-2027, i zadaj --podaci.`); return csv(readFileSync(p, 'utf8')) }
  const planRedci = citaj(`analiza/${plan}/Plan.csv`)
  const oznake = new Set(planRedci.map(p => p.Poglavlje))
  const podaci = razradi({ plan: planRedci, katalog: citaj(`analiza/${plan}/Katalog.csv`), raspored: citaj('podaci/Poglavlja-2027.csv').filter(r => oznake.has(r.Oznaka)) })

  const popis = path.join(korijen, 'app/skripte/data.js'), prikazi = path.join(korijen, 'app/skripte/wiewers/index.js')
  const tekst = readFileSync(popis, 'utf8'), od = tekst.search(new RegExp(`id: ["']${predmet}["'],`))
  const polje = k => od < 0 ? undefined : tekst.slice(od, od + 400).match(new RegExp(`${k}: ["']([^"']+)["']`))?.[1]
  const naziv = polje('name') || novi, boja = polje('color') || '#a78bfa'
  const nove = datoteke({ plan, id, razina, obitelj, naziv, boja, znak: polje('sym') || naziv[0], podaci })
  const pisi = (f, sadrzaj, prepisi) => {
    const p = path.join(korijen, f), postoji = existsSync(p)
    if (postoji && !prepisi) return console.log('zadržano  ' + f)
    if (postoji && readFileSync(p, 'utf8') === sadrzaj) return
    if (!suho) { mkdirSync(path.dirname(p), { recursive: true }); writeFileSync(p, sadrzaj) }
    console.log((postoji ? 'dopunjeno ' : 'novo      ') + f)
  }
  for (const [f, sadrzaj] of Object.entries(nove)) pisi(f, sadrzaj)
  const mape = path.join(korijen, 'app/skripte/data')
  const ids = [...new Set([id, ...readdirSync(mape).filter(x => (x === predmet || x.startsWith(predmet + '-')) && existsSync(path.join(mape, x, 'katalog.json')))])].sort()
  const registar = readFileSync(prikazi, 'utf8')
  if (process.argv.includes('--upisi')) {
    if (imaPrikaz(registar, predmet) && !process.argv.includes('--zamijeni')) throw new Error(`${predmet} već ima vlastiti prikaz. Ako ga nova skripta doista zamjenjuje, dodaj --zamijeni.`)
    for (const x of ids) {
      const { PREDMET } = await import(pathToFileURL(path.join(mape, x, 'meta.js')).href)
      if (!PREDMET.poglavlja.some(m => m.implemented)) throw new Error(`${x} nema nijedno gotovo poglavlje.`)
    }
    pisi(`app/skripte/wiewers/${predmet}/Skripta${veliko(predmet)}.jsx`, prikaz(ids), true)
    pisi('app/skripte/data.js', upisiPopis(tekst, predmet, ids, naziv, boja), true)
    pisi('app/skripte/wiewers/index.js', upisiPrikaz(registar, predmet), true)
  }
  if (process.argv.includes('--objavi')) {
    if (!readFileSync(prikazi, 'utf8').includes(`  ${predmet}: Skripta${veliko(predmet)},`)) throw new Error('Prvo upiši prikaz: --upisi.')
    pisi(`app/skripte/pristup/${predmet}.js`, pristup(predmet, ids))
    pisi(`app/skripte/wiewers/${predmet}/Prvo${veliko(predmet)}.jsx`, prvi(ids))
  }
  console.log(`${plan}: ${podaci.poglavlja.length} poglavlja, ${podaci.zahtjevi.length} zahtjeva, obitelj ${obitelj}.`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  glavno().catch(e => { console.error(e.message); process.exitCode = 1 })
}
