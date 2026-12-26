import { parse } from 'node-html-parser'
import { notFound, redirect } from 'next/navigation'
import { objavljeniPredmeti, pristupPredmetu } from './pristup'
import { ChapterView } from './wiewers/shared/StructuredSkriptaViewer'
import { signedIn, Register } from './access'
import Reader from './Reader'
import GuestChapter from './GuestChapter'
import PrvoPoglavlje from './wiewers/lekcija/PrvoPoglavlje'

const back = { color:'#efb04a', textDecoration:'none' }
const card = { display:'block', padding:'16px 18px', margin:'10px 0', border:'1px solid #8885', borderRadius:14, color:'inherit', textDecoration:'none' }
const shell = { maxWidth:880, margin:'32px auto', padding:'0 18px', lineHeight:1.6 }
const one = value => Array.isArray(value) ? value[0] : value

export default async function Page({ searchParams }) {
  const query = await searchParams
  const sub = one(query.sub), level = one(query.level), chapter = one(query.chapter)
  if (sub === 'hrv') redirect('/skripte/hrv')
  const subjects = await objavljeniPredmeti()
  const subject = subjects.find(s => s.id === sub)
  if (!subject) return <main style={shell}>
    <h1>Skripte za maturu</h1>
    <p>Prvo poglavlje svakog predmeta možeš čitati odmah. Uz besplatan račun dobivaš sva poglavlja.</p>
    {subjects.map(s => <a style={card} key={s.id} href={s.route || '/skripte?sub='+s.id}>
      <strong style={{color:s.color}}>{s.sym}　{s.name}</strong>　→
    </a>)}
  </main>

  const { poglavlja, prvo, ucitajPrvo } = await pristupPredmetu(sub)
  const path = c => '/skripte?'+new URLSearchParams({ sub, ...(c.level && { level:c.level }), chapter:c.id })
  const selected = poglavlja.find(c => c.id === chapter && (!c.level || c.level === (level || prvo.level)))
  if (chapter && !selected) notFound()
  const member = await signedIn()
  if (member) return <Reader initialSubject={sub} level={selected?.level} chapter={selected?.id} />
  if (!selected) return <main style={shell}>
    <a style={back} href="/skripte">← Sve skripte</a><h1>{subject.name}</h1>
    {poglavlja.map(c => <a key={path(c)} href={path(c)} style={card}>
      {c.razina && c.razina + ' · '}<strong>{c.naslov}</strong>{c === prvo ? ' · Bez prijave' : ' · Uz besplatan račun'}
    </a>)}
  </main>
  // Poglavlja s vlastitim izbornikom trebaju širi okvir na računalu.
  return <main style={selected === prvo ? { ...shell, maxWidth:1180 } : shell}>
    <a style={back} href={'/skripte?sub='+sub}>← {subject.name}</a>
    {selected === prvo
      ? <Content subject={subject} meta={prvo} {...await ucitajPrvo()} />
      : <><h1>{selected.naslov}</h1><p>{selected.opis}</p></>}
    <Register path={path(selected)} />
  </main>
}

function Content({ subject, meta, html, modul, poglavlje, lekcija, predmet }) {
  if (lekcija) return <PrvoPoglavlje predmet={predmet} poglavlje={lekcija} />
  if (poglavlje) return <ChapterView subject={subject} module_={modul} chapter={poglavlje} allChapters={[poglavlje]} />
  const body = parse(html).querySelector('body')
  body?.querySelectorAll('script,style,noscript').forEach(el => el.remove())
  return <>
    <h1>{meta.naslov}</h1><p>{meta.opis}</p>
    <GuestChapter title={subject.name} html={html} />
    <details><summary>Tekst poglavlja</summary><article style={{whiteSpace:'pre-line',overflowWrap:'anywhere'}}>{body?.structuredText}</article></details>
  </>
}
