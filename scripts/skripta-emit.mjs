/**
 * skripta-emit.mjs — čisto stvaranje sadržaja datoteka za jedan predmet iz
 * checkpoint zapisa (curriculum skeleton + generirana poglavlja), u formatu
 * identičnom postojećem modulu kem (vidi app/skripte/data/kem/).
 *
 * Odvojeno od gen-skripta.mjs da bi string-building logika (buildSubjectFiles)
 * bila testabilna bez pravog Anthropic poziva — writeSubjectFiles je jedini dio
 * koji dira disk.
 */
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { createHash } from 'node:crypto'
import { fileURLToPath } from 'node:url'

export function slugify(str) {
  return String(str || '')
    .replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .normalize('NFD').replace(/\p{M}/gu, '') // ukloni kombinirajuće dijakritičke znakove (é→e, ü→u, č→c, ...)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-+|-+$)/g, '')
}

export function toPascalCase(str) {
  return slugify(str).split('-').filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join('')
}

export function toCamelCase(str) {
  const p = toPascalCase(str)
  return p ? p[0].toLowerCase() + p.slice(1) : p
}

/**
 * @param {object} params
 * @param {string} params.id predmet id, npr. 'fiz'
 * @param {{curriculum: object, chapters: Record<string,object>}} params.entry checkpoint zapis za predmet
 * @param {{name?:string, sym?:string, color?:string, obvezno?:boolean}} params.subject meta iz lib/data/subjects.js
 * @param {string} params.category kategorija ('jezici'|'prirodni'|'drustveni'|'umjetnost')
 * @param {string} params.model Claude model korišten za generiranje
 * @returns {{moduleFileName:string, moduleFileContent:string, modulesFileContent:string, indexFileContent:string} | null}
 */
export function buildSubjectFiles({ id, entry, subject, category, model }) {
  if (!entry?.curriculum) return null
  const chapterMetas = entry.curriculum.chapters || []
  const fullChapters = chapterMetas
    .map((meta, i) => {
      const body = entry.chapters?.[meta.slug]
      if (!body) return null
      return { ...meta, ...body, slug: meta.slug, title: meta.title, subtitle: meta.subtitle, order: i + 1 }
    })
    .filter(Boolean)
  if (fullChapters.length === 0) return null

  const moduleSlug = slugify(entry.curriculum.title) || `${id}-modul-01`
  const modulePascal = toPascalCase(entry.curriculum.title) || toPascalCase(id)
  const moduleVar = `module01${modulePascal}`

  // ── modules/01-<slug>.js ──────────────────────────────────────────────────────
  const usedNames = new Set()
  const chapterVarNames = []
  const chapterVarLines = fullChapters.map((ch) => {
    let varName = toCamelCase(ch.slug) || 'poglavlje'
    while (usedNames.has(varName)) varName += '_'
    usedNames.add(varName)
    chapterVarNames.push(varName)
    return `const ${varName} = ${JSON.stringify(ch, null, 2)}\n`
  })

  const moduleMetaJson = JSON.stringify(
    {
      slug: moduleSlug,
      title: entry.curriculum.title,
      subtitle: entry.curriculum.subtitle,
      icon: entry.curriculum.icon,
      color: entry.curriculum.color,
      colorDim: entry.curriculum.colorDim,
      order: 1,
    },
    null,
    2,
  )
  // moduleMetaJson završava s "\n}" — zamijeni to dodatnim "chapters" poljem prije zatvaranja.
  const moduleObjLiteral = moduleMetaJson.slice(0, -2) + `,\n  "chapters": [${chapterVarNames.join(', ')}],\n}`

  const moduleFileContent = `// AUTO-GENERIRANO skriptom scripts/gen-skripta.mjs (kategorija: ${category}, model: ${model})
// Modul 01: ${entry.curriculum.title}
// Provjeriti sadržaj prije objave — vidi scripts/.skripta-checkpoint.json za sirove odgovore.

${chapterVarLines.join('\n')}
export const ${moduleVar} = ${moduleObjLiteral}
`
  const moduleFileName = `01-${moduleSlug}.js`

  // ── modules.js ────────────────────────────────────────────────────────────────
  const modulesFileContent = `// AUTO-GENERIRANO skriptom scripts/gen-skripta.mjs
import { ${moduleVar} } from './modules/${moduleFileName}'

export const ${id}Modules = [
  {
    slug: ${moduleVar}.slug,
    title: ${moduleVar}.title,
    subtitle: ${moduleVar}.subtitle,
    icon: ${moduleVar}.icon,
    color: ${moduleVar}.color,
    colorDim: ${moduleVar}.colorDim,
    order: 1,
    chapterMetas: ${moduleVar}.chapters.map(c => ({
      slug: c.slug, title: c.title, subtitle: c.subtitle, duration: c.duration,
      difficulty: c.difficulty, maturaRelevance: c.maturaRelevance, order: c.order,
    })),
    _chapters: ${moduleVar}.chapters,
  },
]
`

  // ── index.js ──────────────────────────────────────────────────────────────────
  const indexFileContent = `// AUTO-GENERIRANO skriptom scripts/gen-skripta.mjs
import { ${id}Modules } from './modules.js'

const ${id} = {
  id: ${JSON.stringify(id)},
  name: ${JSON.stringify(subject?.name || id)},
  sym: ${JSON.stringify(subject?.sym || '')},
  color: ${JSON.stringify(subject?.color || '#34d399')},
  obvezno: ${!!subject?.obvezno},

  razine: ${id}Modules.map(mod => ({
    id: mod.slug,
    label: mod.title,
    poglavlja: mod.chapterMetas.map(ch => ({
      id: ch.slug,
      naziv: ch.title,
      teme: [ch.subtitle],
    })),
  })),

  modules: ${id}Modules,
}

export default ${id}
`

  return { moduleFileName, moduleFileContent, modulesFileContent, indexFileContent }
}

export function writeSubjectFiles(dataDir, id, files) {
  const subjectDir = resolve(dataDir, id)
  const modulesDir = resolve(subjectDir, 'modules')
  // Ručno izrađenu skriptu (npr. geo) generator ne smije prepisati.
  const index = resolve(subjectDir, 'index.js')
  if (existsSync(index) && !readFileSync(index, 'utf8').includes('AUTO-GENERIRANO')) {
    throw new Error(`[${id}] ima ručno izrađenu skriptu u ${subjectDir}; ne prepisujem je.`)
  }
  mkdirSync(modulesDir, { recursive: true })
  writeFileSync(resolve(modulesDir, files.moduleFileName), files.moduleFileContent, 'utf8')
  writeFileSync(resolve(subjectDir, 'modules.js'), files.modulesFileContent, 'utf8')
  writeFileSync(resolve(subjectDir, 'index.js'), files.indexFileContent, 'utf8')
}

// ── Jedno poglavlje iz jedne datoteke JSON ────────────────────────────────────
//   node scripts/skripta-emit.mjs poglavlje.json --katalog Katalog.csv [--izlaz mapa]
// AI piše samo gradivo (JSON); ovaj kod ga provjerava, miješa odgovore i slaže datoteku.

const POLJA = ['predmet', 'slug', 'title', 'subtitle', 'duration', 'difficulty', 'maturaRelevance', 'order', 'plan', 'katalog', 'izvori',
  'mustKnow', 'quickConcept', 'theory', 'maturaPattern', 'taskPatterns', 'shortcuts', 'formulas', 'tasks', 'mistakes', 'quiz', 'ultraSummary', 'connections']
const PITANJE = ['q', 'opts', 'answer', 'exp', 'redoslijed']
const BEZ_MIJESANJA = /ništa od navedenog|ništa od ponuđenog|sve (od )?(navedeno|navedenog|ponuđeno)|\boba(dvoje)?\b|i jedno i drugo|\b[A-D] i [A-D]\b/i
// Slovo ponuđenog odgovora u obrazloženju („točno je pod A”) nakon miješanja pokazuje na krivi odgovor.
const SLOVO = new RegExp([
  String.raw`(?<!\p{L})[Pp]od (\([A-Da-d]\)|[A-Da-d]\)|[A-D](?![\p{L}\d-]))`,
  String.raw`(?<!\p{L})([Oo]dgovor|[Oo]pcij|[Ss]lov[oaiu]|[Tt]vrdnj|[Pp]onud)\p{L}* \(?[A-D](?![\p{L}\d-])`,
  String.raw`(?<![\p{L}\d-])\(?[A-D]\)? je (točan|točna|točno|netočan|netočna|netočno|ispravan|ispravna|ispravno)(?!\p{L})`,
  String.raw`(?<!\p{L})([Tt]očan|[Tt]očna|[Tt]očno|[Nn]etočan|[Nn]etočna|[Nn]etočno|[Ii]spravan|[Ii]spravna|[Ii]spravno)( je)?:? \(?[A-D](?![\p{L}\d-])`,
].join('|'), 'u')

/** Brojevi i godine idu redom: miješanje bi niz pokvarilo. */
export function cuvaRedoslijed({ opts, redoslijed }) {
  if (redoslijed === 'zadrzan') return true
  if (opts.some(o => BEZ_MIJESANJA.test(o))) return true
  return opts.every(o => /^\s*[-−]?\d+([.,]\d+)?(\s*(%|\.|\.? stoljeć[ea]|\.? godine?))?\s*$/.test(o))
}

/** Isti ulaz daje isti raspored (bez slučajnosti), pa je izlaz ponovljiv. */
export function izmijesaj(pitanje, sol = 0) {
  if (cuvaRedoslijed(pitanje)) return pitanje
  const kljuc = o => createHash('sha1').update(`${sol}|${pitanje.q}|${o}`).digest('hex')
  const redom = pitanje.opts.map((o, i) => [kljuc(o), o, i]).sort((a, b) => (a[0] < b[0] ? -1 : 1))
  return { ...pitanje, opts: redom.map(r => r[1]), answer: redom.findIndex(r => r[2] === pitanje.answer) }
}

/** CSV sa stupcima ID i Plan (podaci/analiza/<PREDMET>/Katalog.csv). */
export function citajKatalog(tekst) {
  const redci = tekst.replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean)
  const polja = r => [...r.matchAll(/("(?:[^"]|"")*"|[^,]*)(,|$)/g)].map(m => m[1].replace(/^"|"$/g, '').replace(/""/g, '"'))
  const zaglavlje = polja(redci[0])
  const [id, plan] = ['ID', 'Plan'].map(n => zaglavlje.indexOf(n))
  if (id < 0) throw new Error('Katalog nema stupac ID.')
  return new Map(redci.slice(1).map(r => { const p = polja(r); return [p[id], plan < 0 ? '' : p[plan]] }))
}

/** @returns {{greske:string[], upozorenja:string[]}} */
export function provjeriPoglavlje(p, katalog) {
  const greske = [], upozorenja = []
  const tekst = v => typeof v === 'string' && v.trim() !== ''
  const niz = (v, min = 1) => Array.isArray(v) && v.length >= min
  for (const k of Object.keys(p)) if (!POLJA.includes(k)) greske.push(`nepoznato polje: ${k}`)
  for (const k of ['predmet', 'title', 'quickConcept']) if (!tekst(p[k])) greske.push(`nedostaje: ${k}`)
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.slug ?? '')) greske.push('slug mora biti kebab-case')
  if (!/^[a-z]+(-[a-z]+)*$/.test(p.predmet ?? '')) greske.push('predmet: samo mala slova i crtica')
  if (!niz(p.katalog)) greske.push('nedostaje popis stavki kataloga (katalog)')
  if (!niz(p.izvori) || !p.izvori.every(tekst)) greske.push('nedostaju izvori')
  if (!niz(p.theory) || !p.theory.every(t => tekst(t?.heading) && tekst(t?.content))) greske.push('theory: svaka cjelina treba heading i content')
  if (!niz(p.tasks) || !p.tasks.every(t => tekst(t?.q) && niz(t?.steps) && tekst(t?.answer))) greske.push('tasks: treba primjer s q, steps i answer')
  if (!niz(p.mistakes) || !p.mistakes.every(tekst)) greske.push('nedostaje česta pogreška (mistakes)')
  if (!niz(p.quiz, 3)) greske.push('quiz: najmanje 3 pitanja')
  for (const [i, q] of (Array.isArray(p.quiz) ? p.quiz : []).entries()) {
    const g = s => greske.push(`quiz ${i + 1}: ${s}`)
    for (const k of Object.keys(q)) if (!PITANJE.includes(k)) g(`nepoznato polje ${k}`)
    if (!tekst(q.q)) g('nema pitanja')
    if (!niz(q.opts, 2) || !q.opts.every(tekst)) g('treba barem 2 odgovora')
    else {
      if (new Set(q.opts.map(o => o.trim().toLowerCase())).size !== q.opts.length) g('dva ista odgovora')
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.opts.length) g('answer nije indeks ponuđenog odgovora')
    }
    if (!tekst(q.exp)) g('nema obrazloženja')
    else if (SLOVO.test(q.exp)) g('obrazloženje se poziva na slovo, a redoslijed se miješa')
  }
  const html = JSON.stringify(p).match(/<\/?(div|span|p|br|b|i|strong|em|table|tr|td|ul|li|img|svg|script|style|a|h\d)\b[^>]*>/i)
  if (html) greske.push(`HTML u gradivu: ${html[0].slice(0, 30)}`)
  if (katalog && Array.isArray(p.katalog)) {
    for (const s of p.katalog) if (!katalog.has(s)) greske.push(`šifra nije u katalogu: ${s}`)
    if (p.plan) {
      const manjka = [...katalog].filter(([s, plan]) => plan === p.plan && !p.katalog.includes(s)).map(([s]) => s)
      if (manjka.length) upozorenja.push(`${p.plan}: nepokriveno ${manjka.length} stavki (${manjka.slice(0, 5).join(', ')}${manjka.length > 5 ? ', …' : ''})`)
    } else upozorenja.push('bez polja plan ne provjeravam što nedostaje')
  } else if (!katalog) upozorenja.push('katalog nije zadan: šifre nisu provjerene')
  return { greske, upozorenja }
}

export function buildChapterFile(p) {
  let quiz = p.quiz.map(q => izmijesaj(q))
  // Točan odgovor ne smije stalno biti na istom mjestu.
  const isto = k => k.length > 2 && new Set(k.filter(q => !cuvaRedoslijed(q)).map(q => q.answer)).size === 1
  for (let sol = 1; isto(quiz) && sol < 20; sol++) quiz = p.quiz.map((q, i) => izmijesaj(q, sol + i))
  const poglavlje = { ...p, quiz: quiz.map(({ redoslijed, ...q }) => q) }
  return `// Složeno iz JSON-a (scripts/skripta-emit.mjs). Ne uređuj ručno.\nexport default ${JSON.stringify(poglavlje, null, 2)}\n`
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const opcija = ime => { const i = args.indexOf(ime); return i < 0 ? undefined : args.splice(i, 2)[1] }
  const katalogPut = opcija('--katalog'), izlaz = opcija('--izlaz')
  if (args.length !== 1) { console.error('Uporaba: node scripts/skripta-emit.mjs poglavlje.json [--katalog Katalog.csv] [--izlaz mapa]'); process.exit(2) }
  const p = JSON.parse(readFileSync(args[0], 'utf8'))
  const { greske, upozorenja } = provjeriPoglavlje(p, katalogPut && citajKatalog(readFileSync(katalogPut, 'utf8')))
  for (const u of upozorenja) console.log(`Upozorenje: ${u}`)
  if (greske.length) { console.error(greske.slice(0, 25).join('\n') + `\nNije složeno (${greske.length} grešaka).`); process.exit(1) }
  const mapa = resolve(izlaz ?? '.poglavlja', p.predmet)
  mkdirSync(mapa, { recursive: true })
  writeFileSync(resolve(mapa, `${p.slug}.js`), buildChapterFile(p), 'utf8')
  console.log(`Složeno: ${resolve(mapa, `${p.slug}.js`)} (${p.quiz.length} pitanja, ${p.quiz.filter(cuvaRedoslijed).length} bez miješanja)`)
}
