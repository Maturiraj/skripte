'use client'
import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/hooks/useAuth'
import { ENG_NIZA_RAZINA } from '../../data/eng/niza'
import { ENG_VISA_RAZINA } from '../../data/eng/visa'
import { omoguciTipkovnicu } from '../../data/eng/tipkovnica'

const RAZINE_DATA = { niza: ENG_NIZA_RAZINA, visa: ENG_VISA_RAZINA }
const idPoglavlja = (broj) => 'poglavlje-' + String(broj).padStart(2, '0')

// ─── Design tokens (mirroring HTML source — scoped entirely to this viewer) ──
const C = {
  lime: '#9BF73A', limeDim: 'rgba(155,247,58,0.10)', limeBorder: 'rgba(155,247,58,0.22)', limeGlow: 'rgba(155,247,58,0.04)',
  sky: '#38BDF8', skyDim: 'rgba(56,189,248,0.10)', skyBorder: 'rgba(56,189,248,0.22)',
  violet: '#A78BFA', violetDim: 'rgba(167,139,250,0.10)', violetBorder: 'rgba(167,139,250,0.22)',
  amber: '#FBB724', amberDim: 'rgba(251,183,36,0.10)', amberBorder: 'rgba(251,183,36,0.22)',
  red: '#F87171', redDim: 'rgba(248,113,113,0.10)', redBorder: 'rgba(248,113,113,0.22)',
  green: '#4ADE80', greenDim: 'rgba(74,222,128,0.10)', greenBorder: 'rgba(74,222,128,0.22)',
  blue: '#3B82F6', blueDim: 'rgba(59,130,246,0.10)', blueBorder: 'rgba(59,130,246,0.22)', blueGlow: 'rgba(59,130,246,0.04)',
  t1: '#E8EDF5', t2: '#8A95A8', t3: '#4A5568',
  bg: '#080B10', bgSurface: '#0D1117', bgCard: '#161D27', bgInput: '#111620', bgHover: '#1C2535', bgElevated: '#131820',
  bd: 'rgba(255,255,255,0.06)', bdMid: 'rgba(255,255,255,0.10)', bdLight: 'rgba(255,255,255,0.16)',
  mono: "'DM Mono','Fira Code',monospace",
}

// ─── Chapter List + Razina Selection ─────────────────────────────────────────

function ChapterList({ razina, onOpenChapter, onBack }) {
  const kategorije = [...new Set(razina.poglavlja.map(p => p.kategorija))]
  const groups = kategorije.map((k) => ({ k, items: razina.poglavlja.filter((p) => p.kategorija === k) })).filter((g) => g.items.length > 0)
  const isVisa = razina.id === 'visa'
  const acc = isVisa ? C.blue : C.lime
  const accDim = isVisa ? C.blueDim : C.limeDim
  const accBorder = isVisa ? C.blueBorder : C.limeBorder

  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 24px 80px' }}>
      <button type="button" onClick={onBack}
        style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: C.t2, fontSize: 13, fontWeight: 600, fontFamily: C.mono, marginBottom: 32, background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}>
        ← Natrag na predmete
      </button>

      <div style={{ marginBottom: 36 }}>
        <div style={{ fontFamily: C.mono, fontSize: 10, color: acc, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 10 }}>Engleski jezik · {razina.label}</div>
        <h1 style={{ fontSize: 28, fontWeight: 700, color: C.t1, letterSpacing: -0.8, marginBottom: 8 }}>Skripte — {razina.poglavlja.length} poglavlja</h1>
        <p style={{ fontSize: 14, color: C.t2, fontFamily: C.mono }}>Kompletan pregled gradiva za državnu maturu {razina.label.toLowerCase()}.</p>
      </div>

      {groups.map(({ k, items }) => (
        <div key={k} style={{ marginBottom: 32 }}>
          <div style={{ fontFamily: C.mono, fontSize: 9.5, fontWeight: 700, letterSpacing: 1.8, textTransform: 'uppercase', color: C.t3, marginBottom: 12, paddingBottom: 8, borderBottom: `1px solid ${C.bd}` }}>// {k.toLowerCase()}</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {items.map((p) => (
              <button key={p.id} type="button" disabled={!p.implemented}
                onClick={() => p.implemented && onOpenChapter(p.id)}
                style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '14px 18px', background: C.bgCard, border: `1px solid ${p.implemented ? C.bdMid : C.bd}`, borderRadius: 12, cursor: p.implemented ? 'pointer' : 'default', transition: 'all .15s', textAlign: 'left', opacity: p.implemented ? 1 : 0.5 }}
                onMouseEnter={(e) => p.implemented && (e.currentTarget.style.borderColor = acc)}
                onMouseLeave={(e) => p.implemented && (e.currentTarget.style.borderColor = C.bdMid)}
              >
                <div style={{ width: 36, height: 36, borderRadius: 8, background: p.implemented ? accDim : C.bgElevated, border: `1px solid ${p.implemented ? accBorder : C.bd}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: C.mono, fontSize: 11, fontWeight: 700, color: p.implemented ? acc : C.t3, flexShrink: 0 }}>
                  {String(p.broj).padStart(2, '0')}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: p.implemented ? C.t1 : C.t2, marginBottom: 3 }}>{p.naslov}</div>
                  <div style={{ fontSize: 12, color: C.t3, fontFamily: C.mono }}>{p.opis}</div>
                </div>
                <div style={{ flexShrink: 0, fontSize: 12, color: p.implemented ? acc : C.t3, fontFamily: C.mono }}>
                  {p.implemented ? '→' : 'Uskoro'}
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function RazinaSelect({ subject, onSelectRazina, onBack }) {
  const razineInfo = [
    { id: 'niza', label: 'Niža razina', opis: '15 poglavlja · Gramatika, vještine, prošireno gradivo', boja: C.lime, borderColor: C.limeBorder, bg: C.limeDim, dostupno: true },
    { id: 'visa', label: 'Viša razina', opis: '20 poglavlja · Gramatika, esej, čitanje, slušanje', boja: C.violet, borderColor: C.violetBorder, bg: C.violetDim, dostupno: true },
  ]
  return (
    <div style={{ maxWidth: 860, margin: '0 auto', padding: '48px 24px 80px' }}>
      <button type="button" onClick={onBack}
        style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: C.t2, fontSize: 13, fontWeight: 600, fontFamily: C.mono, marginBottom: 32, background: 'transparent', border: 'none', padding: 0, cursor: 'pointer' }}>
        ← Natrag na predmete
      </button>
      <div style={{ fontFamily: C.mono, fontSize: 10, color: C.lime, letterSpacing: 1.5, textTransform: 'uppercase', marginBottom: 12 }}>Engleski jezik</div>
      <h1 style={{ fontSize: 28, fontWeight: 700, color: C.t1, letterSpacing: -0.8, marginBottom: 8 }}>Odaberi razinu</h1>
      <p style={{ fontSize: 14, color: C.t2, fontFamily: C.mono, marginBottom: 36 }}>Državna matura nudi dvije razine. Odaberi onu za kojom se pripremaš.</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {razineInfo.map((r) => (
          <button key={r.id} type="button" disabled={!r.dostupno}
            onClick={() => r.dostupno && onSelectRazina(r.id)}
            style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '24px 22px', background: C.bgCard, border: `1px solid ${r.dostupno ? r.borderColor : C.bd}`, borderRadius: 16, cursor: r.dostupno ? 'pointer' : 'default', textAlign: 'left', transition: 'all .18s', opacity: r.dostupno ? 1 : 0.5 }}>
            <div style={{ fontFamily: C.mono, fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', padding: '4px 10px', borderRadius: 4, background: r.bg, color: r.boja, border: `1px solid ${r.borderColor}`, display: 'inline-flex', alignSelf: 'flex-start' }}>{r.label}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: r.dostupno ? C.t1 : C.t2 }}>{r.label}</div>
            <div style={{ fontSize: 13, color: C.t2, fontFamily: C.mono, lineHeight: 1.5 }}>{r.opis}</div>
            {r.dostupno && <div style={{ fontFamily: C.mono, fontSize: 12, color: r.boja, marginTop: 4 }}>Otvori →</div>}
          </button>
        ))}
      </div>

      {/* ── Hero animacija ─────────────────────────────── */}
      <div style={{ marginTop: 48, borderRadius: 18, overflow: 'hidden', border: `1px solid ${C.bd}`, background: C.bgCard }}>
        <div style={{ fontFamily: C.mono, fontSize: 10, color: C.t3, letterSpacing: 1.5, textTransform: 'uppercase', padding: '10px 18px 0' }}>
          pregled gradiva · animacija
        </div>
        <div style={{ position: 'relative', width: '100%', paddingBottom: '56.25%' }}>
          <iframe
            src="/engleski-hero/index.html"
            title="Engleski jezik matura — pregled gradiva"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 'none', display: 'block' }}
            loading="lazy"
            allow="autoplay"
          />
        </div>
      </div>
    </div>
  )
}

// ─── Main export ──────────────────────────────────────────────────────────────

export default function EngleskiViewer({ subject, onBack, level, chapter }) {
  const [selectedRazina, setSelectedRazina] = useState(level || null)
  const [selectedChapterId, setSelectedChapterId] = useState(chapter || null)
  const router = useRouter()
  const { isPaid } = useAuth()

  const handleDiscere = () => {
    router.push(isPaid ? '/discere' : '/pro')
  }

  // Poglavlja šalju poruke: viša razina iz iframea, niža iz istog prozora.
  const iframeRef = useRef(null)
  useEffect(() => {
    const handler = (e) => {
      const izPoglavlja = e.source !== null
        && (e.source === iframeRef.current?.contentWindow || (e.source === window && e.origin === window.location.origin))
      if (!izPoglavlja || !e.data?.type) return

      switch (e.data.type) {
        case 'maturiraj:openDiscere':
          router.push(isPaid ? '/discere' : '/pro')
          break
        case 'maturiraj:navigateUrl': {
          const { url } = e.data
          // Samo putanje unutar aplikacije.
          if (typeof url === 'string' && /^\/(?![/\\])/.test(url)) router.push(url)
          break
        }
        case 'maturiraj:navigateChapter':
          if (Number.isInteger(e.data.chapter)) setSelectedChapterId(idPoglavlja(e.data.chapter))
          break
        case 'maturiraj:backToList':
          setSelectedChapterId(null)
          break
        default:
          break
      }
    }
    window.addEventListener('message', handler)
    return () => window.removeEventListener('message', handler)
  }, [isPaid, router])

  const razina = selectedRazina ? RAZINE_DATA[selectedRazina] : null
  const poglavlje = selectedChapterId && razina ? razina.chapters?.[selectedChapterId] : null

  if (poglavlje) {
    // HTML string chapters (viša razina) — render in full-height iframe
    if (typeof poglavlje === 'string') {
      const currentMeta = razina.poglavlja.find(p => p.id === selectedChapterId)
      const broj = currentMeta?.broj
      const prevMeta = broj != null ? razina.poglavlja.find(p => p.broj === broj - 1 && razina.chapters?.[p.id]) : null
      const nextMeta = broj != null ? razina.poglavlja.find(p => p.broj === broj + 1 && razina.chapters?.[p.id]) : null

      return (
        <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 58px)' }}>
          {/* Back bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '7px 20px', background: `rgba(8,11,16,0.97)`, borderBottom: `1px solid ${C.blueBorder}`, flexShrink: 0, zIndex: 10 }}>
            <button
              type="button"
              onClick={() => setSelectedChapterId(null)}
              style={{ background: 'none', border: 'none', color: C.sky, cursor: 'pointer', fontSize: 12, fontFamily: C.mono, padding: '3px 0', display: 'flex', alignItems: 'center', gap: 6 }}
            >
              ← lista poglavlja
            </button>
            <span style={{ color: `rgba(56,189,248,.25)`, fontSize: 11 }}>|</span>
            <span style={{ fontSize: 12, color: C.sky, fontFamily: C.mono }}>
              P{String(broj).padStart(2, '0')} · {currentMeta?.naslov}
            </span>
            {prevMeta && (
              <>
                <span style={{ marginLeft: 'auto', color: `rgba(56,189,248,.25)`, fontSize: 11 }}>|</span>
                <button type="button" onClick={() => setSelectedChapterId(prevMeta.id)}
                  style={{ background: 'none', border: 'none', color: C.t3, cursor: 'pointer', fontSize: 12, fontFamily: C.mono, padding: '3px 0' }}>
                  ← P{String(prevMeta.broj).padStart(2,'0')}
                </button>
              </>
            )}
            {nextMeta && (
              <>
                {!prevMeta && <span style={{ marginLeft: 'auto' }} />}
                <button type="button" onClick={() => setSelectedChapterId(nextMeta.id)}
                  style={{ background: 'none', border: 'none', color: C.t3, cursor: 'pointer', fontSize: 12, fontFamily: C.mono, padding: '3px 0' }}>
                  P{String(nextMeta.broj).padStart(2,'0')} →
                </button>
              </>
            )}
          </div>
          <iframe
            ref={iframeRef}
            srcDoc={poglavlje}
            onLoad={(e) => omoguciTipkovnicu(e.currentTarget.contentDocument)}
            style={{ flex: 1, width: '100%', border: 'none', display: 'block' }}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            title={`Engleski viša · ${currentMeta?.naslov}`}
          />
        </div>
      )
    }

    // Viša razina chapters are standalone React components — render directly
    if (typeof poglavlje === 'function') {
      const PoglavljeComponent = poglavlje
      const currentMeta = razina.poglavlja.find(p => p.id === selectedChapterId)
      const currentBroj = currentMeta?.broj
      const nextMeta = currentBroj != null ? razina.poglavlja.find(p => p.broj === currentBroj + 1) : null
      const prevMeta = currentBroj != null ? razina.poglavlja.find(p => p.broj === currentBroj - 1) : null
      const nextChapter = nextMeta && razina.chapters?.[nextMeta.id]
      const prevChapter = prevMeta && razina.chapters?.[prevMeta.id]
      return (
        <PoglavljeComponent
          onBack={() => setSelectedChapterId(null)}
          onNext={nextChapter ? () => setSelectedChapterId(nextMeta.id) : undefined}
          onPrev={prevChapter ? () => setSelectedChapterId(prevMeta.id) : undefined}
          onDiscere={handleDiscere}
          onNavigate={(num) => {
            if (typeof num === 'string') { router.push(num); return }
            const targetMeta = razina.poglavlja.find(p => p.broj === num)
            if (targetMeta && razina.chapters?.[targetMeta.id]) {
              setSelectedChapterId(targetMeta.id)
            } else {
              setSelectedChapterId(null)
            }
          }}
        />
      )
    }
  }

  if (razina) {
    return (
      <ChapterList
        razina={razina}
        onOpenChapter={setSelectedChapterId}
        onBack={() => setSelectedRazina(null)}
      />
    )
  }

  return (
    <RazinaSelect
      subject={subject}
      onSelectRazina={setSelectedRazina}
      onBack={onBack}
    />
  )
}
