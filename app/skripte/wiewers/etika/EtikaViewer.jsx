'use client'
import { useEffect, useState } from 'react'
import { ETIKA_POGLAVLJA, ETIKA_PRVI_ROK } from '../../data/etika/meta'
import { ETIKA_UCITAJ } from '../../data/etika/index'

const gumb = { background: 'none', border: 'none', padding: '6px 0', cursor: 'pointer', color: 'var(--muted)', fontSize: 14 }
const oznaka = (broj) => (broj === 0 ? 'Vodič' : `E${String(broj).padStart(2, '0')}`)

export default function EtikaViewer({ subject, onBack, chapter }) {
  const [otvoreno, setOtvoreno] = useState(chapter ? { id: chapter } : null) // { id, html, greska }
  const boja = subject?.color || '#86efac'

  async function otvori(id) {
    setOtvoreno({ id })
    let novo
    try {
      novo = { id, html: (await ETIKA_UCITAJ[id]()).html }
    } catch {
      novo = { id, greska: true }
    }
    // odgovor za poglavlje koje je korisnik u međuvremenu napustio se odbacuje
    setOtvoreno((trenutno) => (trenutno?.id === id ? novo : trenutno))
  }

  // Poglavlje iz poveznice.
  useEffect(() => {
    if (chapter) otvori(chapter)
  }, [chapter])

  if (otvoreno) {
    const meta = ETIKA_POGLAVLJA.find((p) => p.id === otvoreno.id)
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100dvh - 58px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '4px 16px', borderBottom: `1px solid ${boja}44` }}>
          <button type="button" style={{ ...gumb, flexShrink: 0 }} onClick={() => setOtvoreno(null)}>
            ← lista poglavlja
          </button>
          <span style={{ fontSize: 12, color: 'var(--muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {oznaka(meta.broj)} · {meta.naslov}
          </span>
        </div>
        {otvoreno.html ? (
          <iframe
            key={otvoreno.id}
            srcDoc={otvoreno.html}
            sandbox="allow-scripts allow-forms allow-modals"
            title={`Etika · ${meta.naslov}`}
            style={{ flex: 1, width: '100%', border: 'none', display: 'block' }}
          />
        ) : (
          <p role="status" style={{ padding: 24 }}>
            {otvoreno.greska ? 'Poglavlje se nije učitalo. Vrati se na popis i pokušaj ponovno.' : 'Učitavanje…'}
          </p>
        )}
      </div>
    )
  }

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '32px 16px 80px', color: 'var(--text)' }}>
      <button type="button" style={gumb} onClick={onBack}>← Natrag na sve predmete</button>
      <h1 style={{ fontSize: 'clamp(28px,6vw,42px)', margin: '16px 0 8px' }}>
        <span aria-hidden="true" style={{ color: boja, marginRight: 12 }}>{subject?.sym || '◈'}</span>
        Etika
      </h1>
      <p style={{ color: 'var(--muted)', margin: '0 0 24px', lineHeight: 1.6 }}>
        Prvi rok državne mature: <strong>{ETIKA_PRVI_ROK}</strong>
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {ETIKA_POGLAVLJA.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => otvori(p.id)}
            style={{ display: 'flex', alignItems: 'center', gap: 14, width: '100%', textAlign: 'left', cursor: 'pointer', color: 'var(--text)', background: 'var(--surface)', border: `1px solid ${boja}44`, borderRadius: 12, padding: '14px 16px' }}
          >
            <span style={{ minWidth: 44, fontSize: 12, fontWeight: 700, color: boja, fontFamily: 'monospace' }}>{oznaka(p.broj)}</span>
            <span style={{ flex: 1, minWidth: 0 }}>
              <span style={{ display: 'block', fontSize: 11, color: boja, fontWeight: 700 }}>{p.kategorija}</span>
              <span style={{ display: 'block', fontSize: 14, fontWeight: 700 }}>{p.naslov}</span>
              <span style={{ display: 'block', fontSize: 12, color: 'var(--muted)' }}>{p.opis}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
