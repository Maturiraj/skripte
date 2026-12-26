'use client'
import { useEffect, useRef, useState } from 'react'
import { SOC_RAZINA, ucitajPoglavlje } from '../../data/sociologija/index'

import { posaljiFontove } from './fontovi'

const COLOR = '#e9b446'
const COLOR_DIM = 'rgba(233,180,70,.10)'
const COLOR_BORDER = 'rgba(233,180,70,.25)'

// Napredak iz poglavlja: rezultati, kartice i kontrolna lista. Drugi se ključevi ne čitaju ni ne spremaju.
const KLJUC = /^soc_s\d\d_[a-z_]{1,30}$/

/** Dodaje spremljeni napredak u poglavlje, jer okvir nema pristup pohrani stranice. */
function sNapretkom(html) {
  const pohrana = {}
  try {
    for (const k of Object.keys(localStorage)) if (KLJUC.test(k)) pohrana[k] = localStorage.getItem(k)
  } catch { /* pohrana nije dostupna */ }
  const json = JSON.stringify(pohrana).replace(/</g, '\\u003c')
  return html.replace('<head>', () => `<head><script>window.__socPohrana=${json}</script>`)
}

function spremi({ kljuc, vrijednost }) {
  if (typeof kljuc !== 'string' || !KLJUC.test(kljuc) || typeof vrijednost !== 'string' || vrijednost.length > 50000) return
  try { localStorage.setItem(kljuc, vrijednost) } catch { /* pohrana je puna ili nije dostupna */ }
}

export default function SociologijaViewer({ subject, onBack, chapter }) {
  const [selectedChapterId, setSelectedChapterId] = useState(chapter || null)

  const [ucitano, setUcitano] = useState(null) // { id, html } | { id, greska }
  const okvir = useRef(null)
  const otvoriPojmovnik = useRef(false)

  const razina = SOC_RAZINA
  const poglavlje = ucitano?.id === selectedChapterId ? ucitano : null

  useEffect(() => {
    if (!selectedChapterId) return
    let vrijedi = true
    ucitajPoglavlje(selectedChapterId)
      .then((html) => { if (vrijedi) setUcitano({ id: selectedChapterId, html: sNapretkom(html) }) })
      .catch(() => { if (vrijedi) setUcitano({ id: selectedChapterId, greska: true }) })
    return () => { vrijedi = false }
  }, [selectedChapterId])

  // Poglavlje javlja odabir iz izbornika i promjene napretka.
  useEffect(() => {
    const naPoruku = ({ source, data }) => {
      if (!okvir.current || source !== okvir.current.contentWindow) return
      if (data?.tip === 'soc-spremi') return spremi(data)
      if (data?.tip !== 'soc-poglavlje') return
      if (!SOC_RAZINA.poglavlja.some((p) => p.id === data.id)) return
      otvoriPojmovnik.current = data.id === 'poglavlje-01' && data.tab === 8
      setSelectedChapterId(data.id)
    }
    window.addEventListener('message', naPoruku)
    return () => window.removeEventListener('message', naPoruku)
  }, [])

  const chapterMeta = selectedChapterId
    ? razina?.poglavlja?.find((p) => p.id === selectedChapterId)
    : null

  // ─── Chapter view — full-height iframe ───────────────────────────────────
  if (selectedChapterId) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 58px)' }}>
        {/* Thin back-bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            padding: '7px 20px',
            background: 'rgba(12,10,4,0.97)',
            borderBottom: `1px solid ${COLOR_BORDER}`,
            flexShrink: 0,
            zIndex: 10,
          }}
        >
          <button
            type="button"
            onClick={() => setSelectedChapterId(null)}
            style={{
              background: 'none',
              border: 'none',
              color: '#A89860',
              cursor: 'pointer',
              fontSize: 12,
              fontFamily: 'monospace',
              padding: '3px 0',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            ← lista poglavlja
          </button>
          <span style={{ color: 'rgba(218,165,32,.25)', fontSize: 11 }}>|</span>
          <span style={{ fontSize: 12, color: '#A89860', fontFamily: 'monospace' }}>
            S{String(chapterMeta?.broj).padStart(2, '0')} · {chapterMeta?.naslov}
          </span>
        </div>

        {/* Full-doc iframe — srcDoc renders complete HTML including its own CSS/JS/fonts */}
        {/* Bez allow-same-origin poglavlje ne može čitati prijavu ni podatke aplikacije. */}
        {poglavlje?.html ? (
          <iframe
            key={selectedChapterId}
            ref={okvir}
            srcDoc={poglavlje.html}
            onLoad={(event) => {
              posaljiFontove(event.currentTarget)
              if (otvoriPojmovnik.current && selectedChapterId === 'poglavlje-01') {
                otvoriPojmovnik.current = false
                event.currentTarget.contentWindow?.postMessage({ tip: 'soc-pojmovnik' }, '*')
              }
            }}
            style={{ flex: 1, width: '100%', border: 'none', display: 'block' }}
            sandbox="allow-scripts allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox"
            title={`Sociologija · ${chapterMeta?.naslov}`}
          />
        ) : (
          <p role="status" style={{ padding: 24, color: 'var(--muted)' }}>
            {poglavlje?.greska ? 'Poglavlje se nije učitalo. Vrati se na popis i pokušaj ponovo.' : 'Učitavanje poglavlja…'}
          </p>
        )}
      </div>
    )
  }

  // ─── Chapter list view ────────────────────────────────────────────────────
  const poglavlja = razina?.poglavlja || []

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg)',
        color: 'var(--text)',
        fontFamily: 'var(--font-sans, sans-serif)',
      }}
    >
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px 80px' }}>

        {/* Back */}
        <button
          type="button"
          onClick={onBack}
          style={{
            background: 'none',
            border: 'none',
            color: 'var(--muted)',
            cursor: 'pointer',
            fontSize: 14,
            marginBottom: 24,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: 0,
          }}
        >
          ← Natrag na sve predmete
        </button>

        {/* Hero */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: COLOR_DIM,
              border: `1px solid ${COLOR_BORDER}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 26,
            }}
          >
            ⚖
          </div>
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: '.1em',
                textTransform: 'uppercase',
                color: COLOR,
                marginBottom: 4,
              }}
            >
              Društvene znanosti
            </div>
            <h1
              style={{
                fontSize: 'clamp(28px,4vw,42px)',
                fontWeight: 800,
                letterSpacing: '-.03em',
                lineHeight: 1.05,
                margin: 0,
              }}
            >
              Sociologija
            </h1>
          </div>
        </div>

        <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7, maxWidth: 540, margin: '0 0 32px' }}>
          Kompletna priprema za maturu iz sociologije. Klasici, teorije, metode i koncepti — sve što treba znati.
        </p>

        {/* Chapter list */}
        <div
          style={{
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: '.1em',
            textTransform: 'uppercase',
            color: 'var(--muted)',
            marginBottom: 20,
          }}
        >
          Poglavlja
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {poglavlja.map((p) => {
            const available = p.implemented
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => available ? setSelectedChapterId(p.id) : undefined}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  background: 'var(--surface)',
                  border: `1px solid ${available ? COLOR + '44' : 'var(--border)'}`,
                  borderRadius: 12,
                  padding: '16px 20px',
                  opacity: available ? 1 : 0.55,
                  cursor: available ? 'pointer' : 'default',
                  textAlign: 'left',
                  color: 'var(--text)',
                  transition: 'border-color .15s',
                  position: 'relative',
                  width: '100%',
                }}
              >
                {/* Chapter number badge */}
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: COLOR_DIM,
                    border: `1px solid rgba(233,180,70,.20)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 12,
                    fontWeight: 700,
                    color: COLOR,
                    flexShrink: 0,
                    fontFamily: 'monospace',
                  }}
                >
                  S{String(p.broj).padStart(2, '0')}
                </div>

                {/* Meta */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 11, color: COLOR, fontWeight: 700, marginBottom: 3 }}>
                    {p.kategorija}
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 3 }}>{p.naslov}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{p.opis}</div>
                </div>

                {/* Status */}
                {available ? (
                  <span style={{ fontSize: 11, color: COLOR, fontFamily: 'monospace', flexShrink: 0 }}>
                    Čitaj →
                  </span>
                ) : (
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: 99,
                      background: 'var(--surface-2)',
                      border: '1px solid var(--border)',
                      color: 'var(--muted)',
                      letterSpacing: '.06em',
                      flexShrink: 0,
                    }}
                  >
                    USKORO
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
