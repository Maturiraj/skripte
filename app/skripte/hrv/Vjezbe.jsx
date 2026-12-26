'use client'

import { novele } from '../data/hrv-components/matosCitanje'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Primjena from './Primjena'
import { katalogUrl } from '../data/hrv-components/hrvKatalog'
import styles from './Vjezbe.module.css'
import Dokaz from './Dokaz'

function Passage({ text }) {
  const rows = text.split('\n').filter(line => line.includes('|') && !line.startsWith('|---'))
    .map(line => line.replace(/^\||\|$/g, '').split('|').map(cell => cell.trim()))
  const body = text.split('\n').filter(line => !line.includes('|')).join('\n')
  return <div className={styles.passage}>
    <p>{body}</p>
    {rows.length > 0 && <div tabIndex={0} role="region" aria-label="Tablica podataka" className={styles.table}>
      <table>
        <thead><tr>{rows[0].map(cell => <th scope="col" key={cell}>{cell}</th>)}</tr></thead>
        <tbody>{rows.slice(1).map(row => <tr key={row[0]}>
          <th scope="row">{row[0]}</th>{row.slice(1).map((cell,i) => <td key={i}>{cell}</td>)}
        </tr>)}</tbody>
      </table>
    </div>}
  </div>
}

export default function Vjezbe({ slug, chapter }) {
  const { title, intro, tasks, texts, lekcije = [] } = chapter
  const root = '/skripte/hrv'
  const original = Number(slug.slice(1)) <= 28
  const prefix = 'mt.hrv.2027.vjezbe.' + slug + '.'
  const [index, setIndex] = useState(0)
  const [work, setWork] = useState({})
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [show, setShow] = useState(false)
  const heading = useRef(null)
  const task = tasks[index]
  const current = work[task.id] || {}
  const count = tasks.filter(t => work[t.id]?.mark === 'done').length
  const repeat = tasks.findIndex(t => work[t.id]?.mark === 'repeat')
  useEffect(() => {
    const saved = {}
    let last = ''
    try {
      last = localStorage.getItem(prefix + 'last')
      for (const t of tasks) {
        const raw = localStorage.getItem(prefix + t.id)
        if (!raw) continue
        try {
          const value = JSON.parse(raw)
          if (typeof value?.text === 'string') saved[t.id] = value
        } catch { /* Neispravan zapis ne smije sakriti ostale odgovore. */ }
      }
    } catch { setFailed(true) }
    const selected = tasks.findIndex(t => t.id === (location.hash.slice(1) || last))
    setIndex(Math.max(0, selected))
    setWork(saved)
    setShow(false)
    setReady(true)

    function followLink() {
      const next = tasks.findIndex(t => t.id === location.hash.slice(1))
      if (next < 0) return
      setIndex(next)
      setShow(false)
      heading.current?.focus()
      heading.current?.scrollIntoView({ block: 'start' })
    }
    window.addEventListener('hashchange', followLink)
    return () => window.removeEventListener('hashchange', followLink)
  }, [tasks, prefix])

  function go(next) {
    if (next < 0 || next >= tasks.length) return
    setIndex(next)
    setShow(false)
    const id = tasks[next].id
    window.history.replaceState(window.history.state, '', '#' + id)
    try { localStorage.setItem(prefix + 'last', id) } catch { setFailed(true) }
    heading.current?.focus()
    heading.current?.scrollIntoView({ block: 'start' })
  }

  function save(value) {
    setWork(prev => ({ ...prev, [task.id]: value }))
    try {
      localStorage.setItem(prefix + task.id, JSON.stringify(value))
      localStorage.setItem(prefix + 'last', task.id)
    } catch { setFailed(true) }
  }

  return <main className={styles.page} lang="hr">
    <div className={styles.inner}>
      <nav className={styles.nav}>
        <Link href={root}>← Hrvatski jezik</Link>
        {original && <Link href={root + '/' + slug}>Otvori lekciju</Link>}
      </nav>
      <header className={styles.hero}>
        <small>{slug.toUpperCase()} · DRŽAVNA MATURA 2027.</small>
        <h1>{title}</h1>
        <p>{intro}</p>
        {(slug === 'h29' || slug === 'h30') && <p>U svojem izdanju označi prizor ili stih. Zapiši broj stranice i objasni kako odabrani primjer podupire tvoju tvrdnju. <Link href={root + '/h27'}>Pisanje eseja →</Link></p>}
      </header>
      {slug === 'h29' && <section aria-label="Čitanje Matoševih novela" className={styles.exercise}>
        <h2>Od prizora do argumenta</h2>
        <p>Otvori novelu na portalu Književnost.hr. Pronađi prizor i odgovori na pitanje prije nego što otkriješ tumačenje.</p>
        {novele.map(({ naslov, url, trag, pitanje, tumacenje, napomena }) =>
          <div className={styles.passage} key={url}>
            <a href={url} target="_blank" rel="noopener noreferrer">{naslov} · cijela novela ↗</a>
            <p>{trag}</p>
            <details className={styles.hint}>
              <summary>{pitanje}</summary>
              <p>{tumacenje}</p>
              {napomena && <p>{napomena}</p>}
            </details>
          </div>
        )}
      </section>}
      {lekcije.map(({ naslov, odlomci, primjer, izvori = [] }) => <section className={styles.exercise} key={naslov}>
        <h2>{naslov}</h2>
        {odlomci.map(odlomak => <p key={odlomak}>{odlomak}</p>)}
        <div className={styles.passage}>
          <small>KAKO OBLIKOVATI ODGOVOR</small>
          <p>{primjer}</p>
        </div>
        {izvori.length > 0 && <p>{izvori.map(([naziv, url], i) => <span key={url}>{i > 0 && ' · '}<a href={url} target="_blank" rel="noopener noreferrer">{naziv} ↗</a></span>)}</p>}
      </section>)}
      <div className={styles.tools}>
        <label>Zadatak
          <select aria-label="Odaberi zadatak" value={index} disabled={!ready} onChange={e => go(Number(e.target.value))}>
            {tasks.map((t,i) => <option key={t.id} value={i}>
              {work[t.id]?.mark === 'done' ? '✓ ' : work[t.id]?.mark === 'repeat' ? '↺ ' : ''}{i+1}. {t.q.slice(0,62)}{t.q.length>62?'…':''}
            </option>)}
          </select>
        </label>
        <div>Svladano {count} / {tasks.length}
          <progress aria-label="Svladano" value={count} max={tasks.length} />
        </div>
      </div>
      <article className={styles.exercise}>
        <h2 tabIndex={-1} ref={heading}>{index+1}. {task.kind === 'Kataloška stavka' ? 'Primijeni znanje' : task.kind}</h2>
        {task.text != null && <Passage text={texts[task.text]} />}
        <label htmlFor="hrv-odgovor">{task.q}</label>
        {task.hint && <details key={task.id} className={styles.hint}>
          <summary>Kako pristupiti zadatku?</summary>
          <p>{task.hint}</p>
        </details>}
        <textarea id="hrv-odgovor" rows={4} disabled={!ready} placeholder="Napiši svoj odgovor i obrazloži ga…" value={current.text || ''}
          onChange={e => { save({ text:e.target.value, primjena:current.primjena }); setShow(false) }} />
        <div className={styles.status} role="status">{failed ? 'Spremanje nije dostupno. Kopiraj odgovor prije izlaska.' : ready && (current.text != null ? 'Spremljeno u ovom pregledniku' : 'Odgovor se sprema u ovom pregledniku')}</div>
        <button type="button" className={styles.primary} aria-expanded={show} disabled={!ready} onClick={() => setShow(!show)}>{show ? 'Sakrij objašnjenje' : 'Provjeri odgovor'}</button>
        {show && <div className={styles.solution}>
          <small>OGLEDNI ODGOVOR ILI KRITERIJ</small>
          <p>{task.a}</p>
          <Primjena id={task.id} odabir={current.primjena}
            odaberi={primjena => save({ ...current, text: current.text || '', primjena })} />
          <div className={styles.actions}>{[['done','Svladano'],['repeat','Ponovi kasnije']].map(([key,label]) =>
            <button type="button" key={key} aria-pressed={current.mark === key} onClick={() => save({...current,text:current.text || '',mark:current.mark === key ? '' : key})}>{label}</button>
          )}</div>
        </div>}
        <div className={styles.actions}>
          <button type="button" disabled={!ready || index===0} onClick={() => go(index-1)}>← Prethodni</button>
          {index+1 < tasks.length ? <button type="button" disabled={!ready} onClick={() => go(index+1)}>Sljedeći →</button>
            : <Link href={root}>Sva poglavlja →</Link>}
        </div>
        {repeat !== -1 && repeat !== index && <button type="button" onClick={() => go(repeat)}>Ponovi zadatak {repeat+1}</button>}
      </article>
      <Dokaz key={task.id} id={task.id} />
      <a href={katalogUrl} target="_blank" rel="noopener noreferrer">NCVVO · Ispitni katalog 2026./2027.</a>
    </div>
  </main>
}
