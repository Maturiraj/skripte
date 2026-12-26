import { parse } from 'node-html-parser'
import { notFound, redirect } from 'next/navigation'
import { SKRIPTE } from './data'
import { ENG_VISA_POGLAVLJA_META as engA } from './data/eng/visa/meta'
import { ENG_NIZA_POGLAVLJA_META as engB } from './data/eng/niza/meta'
import { MAT_VISA_POGLAVLJA_META as matA } from './data/mat/visa/meta'
import { MAT_NIZA_POGLAVLJA_META as matB } from './data/mat/niza/meta'
import { SOC_RAZINA } from './data/sociologija'
import { chemistryModules } from './data/kem/modules'
import { ChapterView } from './wiewers/shared/StructuredSkriptaViewer'
import { signedIn, Register } from './access'
import Reader from './Reader'

// Novi predmet objavljujemo tek nakon pregleda sadržaja.
const levels = {
  eng: { visa: engA, niza: engB },
  mat: { visa: matA, niza: matB },
  soc: { single: SOC_RAZINA.poglavlja },
  kem: { single: chemistryModules.filter(m => m._chapters?.length).flatMap(m => m.chapterMetas.map(c =>
    ({ id: c.slug, naslov: c.title, opis: c.subtitle, implemented: true }))) },
}
const first = {
  eng: async () => (await import('./data/eng/visa/poglavlje01')).html,
  mat: async () => (await import('./data/mat/visa/p01')).html,
  soc: async () => SOC_RAZINA.chapters['poglavlje-01'],
}
const back = { color:'#efb04a', textDecoration:'none' }
const card = { display:'block', padding:'16px 18px', margin:'10px 0', border:'1px solid #8885', borderRadius:14, color:'inherit', textDecoration:'none' }
const shell = { maxWidth:880, margin:'32px auto', padding:'0 18px', lineHeight:1.6 }

export default async function Page({ searchParams }) {
  const { sub, level = 'visa', chapter } = await searchParams
  if (sub === 'hrv') redirect('/skripte/hrv')
  const subject = SKRIPTE.find(s => s.id === sub)
  if (!subject || !Object.hasOwn(levels, sub)) return <main style={shell}>
    <h1>Skripte za maturu</h1>
    <p>Prvo poglavlje možeš čitati odmah. Uz besplatan račun dobivaš sva poglavlja.</p>
    {SKRIPTE.filter(s => s.id === 'hrv' || Object.hasOwn(levels,s.id)).map(s =>
      <a style={card} key={s.id} href={s.route || '/skripte?sub='+s.id}>
        <strong style={{color:s.color}}>{s.sym}　{s.name}</strong>　→
      </a>)}
  </main>
  const available = levels[sub]
  const entries = Object.entries(available).flatMap(([key, list]) =>
    list.filter(c => c.implemented).map(c => ({ ...c, level:key })))
  const open = sub === 'kem' ? entries[0] : entries.find(c => c.broj === 1 && c.level !== 'niza')
  const path = c => '/skripte?'+new URLSearchParams({sub,level:c.level,chapter:c.id})
  const member = await signedIn()
  const selected = entries.find(c => c.id === chapter && c.level === level)
  if (chapter && !selected) notFound()
  if (member && sub !== 'kem') return <Reader initialSubject={sub} level={selected?.level} chapter={selected?.id} />
  if (!chapter) return <main style={shell}>
    <a style={back} href="/skripte">← Sve skripte</a><h1>{subject.name}</h1>
    {entries.map(c => <a key={path(c)} href={path(c)} style={card}>
      {c.level !== 'single' && (c.level === 'visa' ? 'A · ' : 'B · ')}
      <strong>{c.naslov}</strong>{!member && c !== open && ' · Uz besplatan račun'}
    </a>)}
  </main>
  const locked = !member && selected !== open
  return <main style={shell}>
    <a style={back} href={'/skripte?sub='+sub}>← {subject.name}</a>
    {(sub !== 'kem' || locked) && <><h1>{selected.naslov}</h1><p>{selected.opis}</p></>}
    {!locked && <Content sub={sub} subject={subject} id={chapter} />}
    {!member && <Register path={path(selected)} />}
  </main>
}

async function Content({ sub, subject, id }) {
  if (sub === 'kem') {
    const module = chemistryModules.find(m => m._chapters?.some(c => c.slug === id))
    const chapter = module?._chapters.find(c => c.slug === id)
    if (!chapter) notFound()
    const { _chapters, ...meta } = module
    return <ChapterView subject={subject} module_={meta} chapter={chapter} allChapters={[chapter]} />
  }
  const html = await first[sub]()
  const body = parse(html).querySelector('body')
  body?.querySelectorAll('script,style,noscript').forEach(el => el.remove())
  return <>
    <iframe title={subject.name} srcDoc={html} sandbox="allow-scripts allow-forms allow-modals"
      style={{width:'100%',height:'78dvh',border:0,borderRadius:14}} />
    <details><summary>Tekst poglavlja</summary><article style={{whiteSpace:'pre-line',overflowWrap:'anywhere'}}>{body?.structuredText}</article></details>
  </>
}
