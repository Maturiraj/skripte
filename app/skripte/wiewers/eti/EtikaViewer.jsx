'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { useAuth } from '@/lib/hooks/useAuth'
import { PLANS } from '@/lib/billing/plans'
import { ETIKA_POGLAVLJA } from '../../data/etika/chapters'
import { etikaLoaders } from '../../data/etika/loaders'
import {
  ETIKA_CATALOG_URL,
  ETIKA_EXAM_DATE,
  ETIKA_MESSAGE,
  ETIKA_STORAGE_KEY,
  ETIKA_STORAGE_LIMIT,
  prepareEtikaDocument,
} from './document'

const CHAPTERS = new Map(ETIKA_POGLAVLJA.map((chapter) => [chapter.id, chapter]))
const EXAM_DATE = new Intl.DateTimeFormat('hr-HR', {
  dateStyle: 'long',
  timeZone: 'Europe/Zagreb',
}).format(new Date(ETIKA_EXAM_DATE))

function loadProgress(namespace) {
  try {
    const raw = window.localStorage.getItem(namespace)
    if (!raw || raw.length > ETIKA_STORAGE_LIMIT) return {}
    return Object.fromEntries(Object.entries(JSON.parse(raw)).filter(
      ([key, value]) => ETIKA_STORAGE_KEY.test(key) && typeof value === 'string',
    ))
  } catch {
    return {}
  }
}

export default function EtikaViewer({ onBack }) {
  const { user, userTier, isPaid, planResolved, planError } = useAuth()
  const [chapterId, setChapterId] = useState(null)
  const [document, setDocument] = useState(null)
  const frame = useRef(null)
  const memory = useRef(new Map())
  const chapter = CHAPTERS.get(chapterId)
  const namespace = `maturiraj:etika:${user?.id ?? 'guest'}:${chapterId}`

  useEffect(() => {
    if (!chapterId) return
    let cancelled = false
    etikaLoaders[chapterId]().then(({ default: html }) => {
      if (cancelled) return
      const progress = memory.current.get(namespace) ?? loadProgress(namespace)
      setDocument({ namespace, source: html, html: prepareEtikaDocument(html, progress), revision: 0 })
    }).catch(() => {
      if (!cancelled) setDocument({ namespace, error: true })
    })
    return () => { cancelled = true }
  }, [chapterId, namespace])

  useEffect(() => {
    if (!chapterId) return
    function handleMessage(event) {
      if (event.origin !== 'null' || event.source !== frame.current?.contentWindow) return
      const data = event.data
      if (data?.type !== ETIKA_MESSAGE) return
      if (data.action === 'chapter' && CHAPTERS.has(data.id)) {
        setChapterId(data.id)
      }
      if (data.action === 'reload') {
        const progress = memory.current.get(namespace) ?? loadProgress(namespace)
        setDocument((current) => current?.namespace === namespace && current.source ? {
          ...current,
          html: prepareEtikaDocument(current.source, progress),
          revision: current.revision + 1,
        } : current)
      }
      if (data.action === 'save' && typeof data.key === 'string' && ETIKA_STORAGE_KEY.test(data.key)
          && (data.value === null || (typeof data.value === 'string' && data.value.length <= ETIKA_STORAGE_LIMIT))) {
        const progress = { ...(memory.current.get(namespace) ?? loadProgress(namespace)) }
        if (data.value === null) delete progress[data.key]
        else progress[data.key] = data.value
        const serialized = JSON.stringify(progress)
        if (serialized.length > ETIKA_STORAGE_LIMIT) return
        memory.current.set(namespace, progress)
        try {
          window.localStorage.setItem(namespace, serialized)
        } catch {
          // Čitanje i vježbe rade i kad trajna pohrana nije dostupna.
        }
      }
    }
    window.addEventListener('message', handleMessage)
    return () => window.removeEventListener('message', handleMessage)
  }, [chapterId, namespace])

  if (chapter) {
    const activeDocument = document?.namespace === namespace ? document : null
    return (
      <div className="etika-frame-layout">
        <nav className="etika-toolbar" aria-label="Navigacija kroz poglavlja">
          <button type="button" className="etika-link" onClick={() => setChapterId(null)}>← Poglavlja</button>
          <span>{chapter.id.toUpperCase()} · {chapter.naslov}</span>
          {ETIKA_POGLAVLJA[chapter.broj + 1] && (
            <button type="button" className="etika-link" onClick={() => setChapterId(ETIKA_POGLAVLJA[chapter.broj + 1].id)}>
              Sljedeće →
            </button>
          )}
        </nav>
        {activeDocument?.error ? (
          <p role="alert" className="etika-frame-note">Poglavlje se nije učitalo. Vrati se na popis i pokušaj ponovno.</p>
        ) : activeDocument ? (
          <iframe
            key={`${namespace}:${activeDocument.revision}`}
            ref={frame}
            srcDoc={activeDocument.html}
            sandbox="allow-scripts allow-downloads"
            referrerPolicy="no-referrer"
            className="etika-frame"
            title={`Etika · ${chapter.naslov}`}
          />
        ) : <p role="status" className="etika-frame-note">Učitavanje poglavlja…</p>}
        <EtikaStyles />
      </div>
    )
  }

  return (
    <section className="etika-catalog" aria-labelledby="etika-title">
      <button type="button" className="etika-link" onClick={onBack}>← Svi predmeti</button>
      <h1 id="etika-title">Etika</h1>
      <p>Prvi rok <time dateTime={ETIKA_EXAM_DATE.slice(0, 10)}>{EXAM_DATE}</time></p>
      <p>Arhivske skripte i vježbe. Za aktualne ishode i pravila ispita posluži se <a href={ETIKA_CATALOG_URL} target="_blank" rel="noopener noreferrer">katalogom NCVVO-a</a>.</p>
      {planResolved && !planError && (
        <p>
          {isPaid
            ? <Link href="/discere">Otvori Discere ({PLANS[userTier]?.name})</Link>
            : <Link href="/pretplata">Planovi za Discere od {PLANS.starter.priceLabel}</Link>}
        </p>
      )}
      <h2>Poglavlja</h2>
      <ol className="etika-chapters">
        {ETIKA_POGLAVLJA.map((item) => (
          <li key={item.id}>
            <button type="button" onClick={() => setChapterId(item.id)}>
              <span className="etika-chapter-id">{item.id.toUpperCase()}</span>
              <span>{item.naslov}</span>
              <span aria-hidden="true">→</span>
            </button>
          </li>
        ))}
      </ol>
      <EtikaStyles />
    </section>
  )
}

function EtikaStyles() {
  return (
    <style jsx global>{`
      .etika-catalog { max-width: 760px; margin: auto; padding: 32px 18px 56px; color: var(--text); }
      .etika-catalog h1 { margin: 20px 0 8px; font-size: clamp(32px, 5vw, 46px); }
      .etika-catalog h2 { margin: 28px 0 10px; font-size: 19px; }
      .etika-catalog p { margin: 8px 0; line-height: 1.65; color: var(--muted); }
      .etika-catalog a, .etika-link { color: #86efac; }
      .etika-link { padding: 5px 0; border: 0; background: transparent; cursor: pointer; font: inherit; }
      .etika-chapters { display: grid; gap: 8px; padding: 0; margin: 0; list-style: none; }
      .etika-chapters button {
        display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 12px; align-items: center;
        width: 100%; padding: 12px; border: 1px solid var(--border); border-radius: 9px;
        background: var(--surface); color: var(--text); text-align: left; cursor: pointer; font: inherit;
      }
      .etika-chapters button:hover, .etika-chapters button:focus-visible { border-color: #86efac; }
      .etika-chapter-id { color: #86efac; font-family: var(--font-mono, monospace); }
      .etika-frame-layout { height: calc(100dvh - 58px); display: flex; flex-direction: column; min-width: 0; }
      .etika-toolbar { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; padding: 8px 14px; border-bottom: 1px solid var(--border); }
      .etika-toolbar span, .etika-frame-note { color: var(--muted); }
      .etika-frame-note { margin: 16px; }
      .etika-frame { display: block; flex: 1; width: 100%; min-height: 0; border: 0; }
    `}</style>
  )
}
