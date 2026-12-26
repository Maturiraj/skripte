'use client'
import { useEffect, useState } from 'react'
import StructuredSkriptaViewer from '../shared/StructuredSkriptaViewer'
import { chemistryModules } from '../../data/kem/modules'
import { KEM_POGLAVLJA_META, PRVI_ROK_2027 } from '../../data/kem/skripta/meta'
import { loadPoglavlje } from '../../data/kem/skripta/load'

// Moduli se uvoze ovdje, a ne u ../../data.js, da se puni sadržaj učita tek kad
// učenik otvori kemiju (isti obrazac kao MatematikaViewer i EngleskiViewer).

const COLOR = '#34d399'
const KATALOG_2027 = 'https://www.ncvvo.hr/wp-content/uploads/2026/09/KEM-2027.pdf'
const linkButton = { background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: 14, padding: 0 }

// Poglavlje je samostalan HTML dokument; bez allow-same-origin ne vidi aplikaciju.
function Poglavlje({ meta, onBack }) {
  const [state, setState] = useState({ html: null, failed: false })

  useEffect(() => {
    let active = true
    loadPoglavlje(meta.id).then(
      (html) => active && setState({ html, failed: false }),
      () => active && setState({ html: null, failed: true }),
    )
    return () => { active = false }
  }, [meta.id])

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100dvh - 58px)', background: 'var(--bg)', color: 'var(--text)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 16px', borderBottom: '1px solid var(--border)', flexShrink: 0, minWidth: 0 }}>
        <button type="button" onClick={onBack} style={{ ...linkButton, flexShrink: 0 }}>← popis poglavlja</button>
        <span style={{ fontSize: 13, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{meta.oznaka} · {meta.naslov}</span>
      </div>
      {state.html
        ? <iframe title={`Kemija · ${meta.naslov}`} srcDoc={state.html} sandbox="allow-scripts allow-forms allow-modals" style={{ flex: 1, width: '100%', border: 'none', display: 'block' }} />
        : <p role="status" style={{ padding: 24 }}>{state.failed ? 'Poglavlje se nije učitalo. Vrati se na popis i pokušaj ponovno.' : 'Učitavanje…'}</p>}
    </div>
  )
}

// Stoji u `tagline` mjestu dijeljenog prikaza (unutar <p>), pa koristi samo span i button.
function SkriptaPoPoglavljima({ onOpen }) {
  const grupe = [...new Set(KEM_POGLAVLJA_META.map((p) => p.grupa))]
  return (
    <span style={{ display: 'block', width: 'min(1032px, calc(100vw - 48px))', color: 'var(--text)' }}>
      <span role="heading" aria-level={2} style={{ display: 'block', fontSize: 22, fontWeight: 800, marginBottom: 4 }}>Skripta po poglavljima</span>
      <span style={{ display: 'block', fontSize: 13, color: 'var(--muted)', marginBottom: 16 }}>
        Matura 2027., prvi rok: {PRVI_ROK_2027} · <a href={KATALOG_2027} target="_blank" rel="noreferrer" style={{ color: COLOR }}>Ispitni katalog 2027. (NCVVO)</a>
      </span>
      {grupe.map((grupa) => (
        <span key={grupa} style={{ display: 'block', marginBottom: 20 }}>
          <span role="heading" aria-level={3} style={{ display: 'block', fontSize: 11, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', color: COLOR, marginBottom: 10 }}>{grupa}</span>
          <span style={{ display: 'grid', gap: 10, gridTemplateColumns: 'repeat(auto-fill, minmax(min(300px, 100%), 1fr))' }}>
            {KEM_POGLAVLJA_META.filter((p) => p.grupa === grupa).map((p) => (
              <button key={p.id} type="button" onClick={() => onOpen(p)}
                style={{ display: 'flex', gap: 12, alignItems: 'flex-start', minWidth: 0, padding: '14px 16px', background: 'var(--surface)', border: `1px solid ${COLOR}44`, borderRadius: 12, cursor: 'pointer', textAlign: 'left', color: 'var(--text)' }}>
                <span style={{ fontFamily: 'monospace', fontSize: 12, fontWeight: 700, color: COLOR, flexShrink: 0 }}>{p.oznaka}</span>
                <span style={{ display: 'block', minWidth: 0, overflowWrap: 'anywhere' }}>
                  <span style={{ display: 'block', fontSize: 14, fontWeight: 700, lineHeight: 1.35, marginBottom: 3 }}>{p.naslov}</span>
                  <span style={{ display: 'block', fontSize: 12, color: 'var(--muted)', lineHeight: 1.5 }}>{p.opis}</span>
                </span>
              </button>
            ))}
          </span>
        </span>
      ))}
    </span>
  )
}

// Prikaz modula je u ../shared/StructuredSkriptaViewer.jsx; K01–K20 su zasebna cjelina iznad modula.
export default function KemijaViewer({ subject, onBack, chapter }) {
  const [poglavlje, setPoglavlje] = useState(() => KEM_POGLAVLJA_META.find((p) => p.id === chapter) || null)

  if (poglavlje) return <Poglavlje key={poglavlje.id} meta={poglavlje} onBack={() => setPoglavlje(null)} />

  return (
    <StructuredSkriptaViewer
      subject={{ ...subject, modules: chemistryModules }}
      onBack={onBack}
      kicker="Prirodoslovno"
      tagline={<SkriptaPoPoglavljima onOpen={setPoglavlje} />}
    />
  )
}
