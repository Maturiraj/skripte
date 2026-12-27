'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { GEO_POGLAVLJA_META, geoPoglavljeHtml } from '../../data/geo/index'
import { dodajStilUskogZaslona } from '../../../../components/skripte/uskiZaslon'

// Isti obrazac kao SociologijaViewer: popis poglavlja, a lekcija u iframeu.
const COLOR = '#38bdf8'
const COLOR_DIM = 'rgba(56,189,248,.10)'
const COLOR_BORDER = 'rgba(56,189,248,.25)'
const oznaka = (p) => `G${String(p.broj).padStart(2, '0')}`

const ISPIT = [
  ['Prostorni identitet', '4 zadatka', '6 bodova'],
  ['Prostorne organizacije i procesi', '28 zadataka', '32 boda'],
  ['Održivost', '10 zadataka', '12 bodova'],
]
const IZVORI = [
  ['Vremenik prvog roka', 'https://www.ncvvo.hr/wp-content/uploads/2026/11/Kalendar-i-vremenik-provedbe-ispita-prvi-rok-2026_2027_-NOVO.pdf'],
  ['Ispitni katalog 2026./2027.', 'https://www.ncvvo.hr/wp-content/uploads/2026/09/GEO-2027.pdf'],
  ['Provedeni ispiti i ključevi', 'https://www.ncvvo.hr/kategorija/drzavna-matura/provedeni-ispiti/'],
  ['Ispit 2025./26., 1. rok (zip)', 'https://www.ncvvo.hr/wp-content/uploads/2026/06/GEOGRAFIJA_1_ROK_2025_2026.zip'],
  ['Ispit 2025./26., 2. rok (zip)', 'https://www.ncvvo.hr/wp-content/uploads/2026/09/Geografija_2_rok_2025_2026.zip'],
]

const nadnaslov = { fontSize: 11, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase' }
const natrag = { background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6 }

export default function GeografijaViewer({ onBack, chapter }) {
  const [odabrano, setOdabrano] = useState(chapter || null)
  const okvir = useRef(null)
  const meta = GEO_POGLAVLJA_META.find((p) => p.id === odabrano)
  const html = useMemo(() => (odabrano ? geoPoglavljeHtml(odabrano) : null), [odabrano])

  // Bočna traka u lekciji traži prijelaz na drugo poglavlje.
  useEffect(() => {
    function naPoruku(e) {
      if (!okvir.current || e.source !== okvir.current.contentWindow) return
      if (e.data?.tip === 'geo-poglavlje' && GEO_POGLAVLJA_META.some((p) => p.id === e.data.id)) setOdabrano(e.data.id)
    }
    window.addEventListener('message', naPoruku)
    return () => window.removeEventListener('message', naPoruku)
  }, [])

  if (html) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 58px)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '7px 20px', background: 'rgba(5,11,17,0.97)', borderBottom: `1px solid ${COLOR_BORDER}`, flexShrink: 0 }}>
          <button type="button" onClick={() => setOdabrano(null)} style={{ ...natrag, color: '#A3C1D1', fontSize: 12, fontFamily: 'monospace', padding: '3px 0' }}>
            ← lista poglavlja
          </button>
          <span style={{ fontSize: 12, color: '#A3C1D1', fontFamily: 'monospace' }}>{oznaka(meta)} · {meta.naslov}</span>
        </div>
        <iframe
          key={odabrano}
          ref={okvir}
          srcDoc={dodajStilUskogZaslona(html)}
          style={{ flex: 1, width: '100%', border: 'none', display: 'block' }}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
          title={`Geografija · ${meta.naslov}`}
        />
      </div>
    )
  }

  const kategorije = [...new Set(GEO_POGLAVLJA_META.map((p) => p.kategorija))]

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--text)', fontFamily: 'var(--font-sans, sans-serif)' }}>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: '40px 24px 80px' }}>
        <button type="button" onClick={onBack} style={{ ...natrag, color: 'var(--muted)', fontSize: 14, marginBottom: 24, padding: 0 }}>
          ← Natrag na sve predmete
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 16 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: COLOR_DIM, border: `1px solid ${COLOR_BORDER}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26 }}>🌍</div>
          <div>
            <div style={{ ...nadnaslov, color: COLOR, marginBottom: 4 }}>Društveno-humanističko</div>
            <h1 style={{ fontSize: 'clamp(28px,4vw,42px)', fontWeight: 800, letterSpacing: '-.03em', lineHeight: 1.05, margin: 0 }}>Geografija</h1>
          </div>
        </div>
        <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7, maxWidth: 560, margin: '0 0 24px' }}>
          Skripta prati ispitni katalog za 2026./2027. Svako poglavlje ima gradivo, grafove, kartice, vježbe i kviz.
        </p>

        <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 14, padding: '18px 20px', marginBottom: 32 }}>
          <div style={{ ...nadnaslov, color: COLOR, marginBottom: 10 }}>Što te čeka na ispitu</div>
          <p style={{ fontSize: 13.5, lineHeight: 1.7, margin: '0 0 12px' }}>
            90 minuta, 42 zadatka i 50 bodova: 21 zadatak višestrukoga izbora, 17 kratkih i 4 produžena odgovora (do 3 boda). Dopuštena je samo kemijska olovka.
          </p>
          <p style={{ fontSize: 13.5, margin: '0 0 12px' }}>Prvi rok je 14. lipnja 2027. u 14:00.</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <tbody>
              {ISPIT.map((red) => (
                <tr key={red[0]} style={{ borderTop: '1px solid var(--border)' }}>
                  {red.map((c) => <td key={c} style={{ padding: '7px 8px 7px 0' }}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 16px', marginTop: 12, fontSize: 12.5 }}>
            {IZVORI.map(([naziv, url]) => (
              <a key={url} href={url} target="_blank" rel="noopener noreferrer" style={{ color: COLOR }}>{naziv} ↗</a>
            ))}
          </div>
        </section>

        {kategorije.map((k) => (
          <section key={k} style={{ marginBottom: 28 }}>
            <h2 style={{ ...nadnaslov, color: 'var(--muted)', margin: '0 0 12px' }}>{k}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {GEO_POGLAVLJA_META.filter((p) => p.kategorija === k).map((p) => (
                <button key={p.id} type="button" onClick={() => setOdabrano(p.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: 16, width: '100%', background: 'var(--surface)', border: `1px solid ${COLOR}44`, borderRadius: 12, padding: '16px 20px', cursor: 'pointer', textAlign: 'left', color: 'var(--text)' }}>
                  <span style={{ width: 36, height: 36, borderRadius: 10, background: COLOR_DIM, border: `1px solid ${COLOR_BORDER}`, color: COLOR, fontSize: 12, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{oznaka(p)}</span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span style={{ display: 'block', fontSize: 14.5, fontWeight: 700, marginBottom: 3 }}>{p.naslov}</span>
                    <span style={{ display: 'block', fontSize: 12.5, color: 'var(--muted)' }}>{p.opis}</span>
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--muted)', flexShrink: 0 }}>⏱ {p.trajanje} min</span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
