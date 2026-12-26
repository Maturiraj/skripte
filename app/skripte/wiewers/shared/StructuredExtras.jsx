'use client'
import { useState } from 'react'

// Neobavezne sekcije za StructuredSkriptaViewer: lenta vremena, pojmovnik, zadatci
// uz izvor, kronologija i produženi odgovor. Prikazuju se samo ako ih poglavlje
// ima, pa ih mogu koristiti i drugi predmeti (prvi ih koristi Povijest).

const TEXT = 'rgba(228,237,255,.85)'
const btn = { padding: '9px 16px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface-2)', color: 'var(--text)', cursor: 'pointer', fontSize: 13, fontWeight: 700 }
const quote = { margin: '0 0 16px', padding: '14px 16px', borderLeft: '3px solid #e9b446', background: 'var(--surface-2)', borderRadius: '0 10px 10px 0', fontSize: 14, lineHeight: 1.7, color: TEXT }

function Section({ accent, label, title, children }) {
  return (
    <section style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '22px 24px' }}>
      <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: '.12em', textTransform: 'uppercase', marginBottom: 8, color: accent }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: '-.02em', marginBottom: 16 }}>{title}</div>
      {children}
    </section>
  )
}

// Pitanje s četirima odgovorima; rješenje se pokaže nakon odabira.
function Choice({ q, opts, answer, exp }) {
  const [picked, setPicked] = useState(null)
  const done = picked !== null

  return (
    <div role="group" aria-label={q}>
      <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.6, marginBottom: 10 }}>{q}</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {opts.map((opt, i) => {
          const color = done && i === answer ? '#34d399' : done && i === picked ? '#f87171' : 'var(--text)'
          const mark = done && i === answer ? ' ✓' : done && i === picked ? ' ✗' : ''
          return (
            <button key={opt} type="button" disabled={done} onClick={() => setPicked(i)}
              style={{ ...btn, fontWeight: 500, textAlign: 'left', lineHeight: 1.55, color, borderColor: done && (i === answer || i === picked) ? color : 'var(--border)', cursor: done ? 'default' : 'pointer' }}>
              <strong>{'ABCD'[i]}.</strong> {opt}{mark}
            </button>
          )
        })}
      </div>
      {done && (
        <div role="status" style={{ marginTop: 10, fontSize: 13, lineHeight: 1.65, color: TEXT }}>
          💡 {exp}{' '}
          <button type="button" onClick={() => setPicked(null)} style={{ background: 'none', border: 'none', padding: 0, color: '#60a5fa', cursor: 'pointer', fontSize: 13 }}>Pokušaj ponovno</button>
        </div>
      )}
    </div>
  )
}

export function Timeline({ items }) {
  return (
    <Section accent="#fb923c" label="Lenta vremena" title="Ključni događaji">
      <ol style={{ listStyle: 'none', margin: 0, padding: '0 0 0 16px', borderLeft: '2px solid rgba(251,146,60,.35)', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {items.map((it) => (
          <li key={it.year + it.event} style={{ fontSize: 13.5, lineHeight: 1.6 }}>
            <strong style={{ color: '#fb923c' }}>{it.year}</strong>
            {it.hr && <span style={{ marginLeft: 8, fontSize: 10, fontWeight: 800, padding: '1px 6px', borderRadius: 6, border: '1px solid rgba(96,165,250,.4)', color: '#60a5fa' }}>Hrvatska</span>}
            <div style={{ color: TEXT }}>{it.event}</div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Terms({ items }) {
  return (
    <Section accent="#a78bfa" label="Pojmovnik" title="Pojmovi koje moraš znati objasniti">
      <dl style={{ margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map((t) => (
          <div key={t.term} style={{ fontSize: 13.5, lineHeight: 1.6 }}>
            <dt style={{ fontWeight: 700 }}>{t.term}</dt>
            <dd style={{ margin: 0, color: TEXT }}>{t.def}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}

export function SourceTasks({ items }) {
  return (
    <Section accent="#e9b446" label="Rad s izvorom" title="Zadatak uz polazni sadržaj">
      {items.map((s) => (
        <div key={s.title}>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 8 }}>{s.title}</div>
          <blockquote style={quote}>{s.text}</blockquote>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {s.questions.map((q) => <Choice key={q.q} {...q} />)}
          </div>
        </div>
      ))}
    </Section>
  )
}

// Četiri niza kao na ispitu: točan i tri s jednom ili više zamjena. Raspored je
// stalan za isti zadatak, da se poslužitelj i preglednik ne razilaze.
const WRONG_ORDERS = [[1, 0, 2, 3], [0, 2, 1, 3], [3, 0, 1, 2]]
export function chronologyOptions(items) {
  const join = (order) => order.map((i) => items[i].event).join(' → ')
  const answer = items.reduce((sum, it) => sum + it.event.length, 0) % 4
  const opts = WRONG_ORDERS.map(join)
  opts.splice(answer, 0, join([0, 1, 2, 3]))
  return { opts, answer }
}

export function Chronology({ items }) {
  return (
    <Section accent="#60a5fa" label="Kronologija" title="Koji je niz točan?">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {items.map((c) => (
          <Choice key={c.items[0].event} q={c.q} {...chronologyOptions(c.items)}
            exp={c.items.map((it) => it.event + ' (' + it.year + ')').join(' → ')} />
        ))}
      </div>
    </Section>
  )
}

function ExtendedPart({ part, number }) {
  const [open, setOpen] = useState(false)
  const [got, setGot] = useState({})
  const score = Object.values(got).filter(Boolean).length

  return (
    <div style={{ marginTop: 20 }}>
      <label style={{ display: 'block', fontSize: 14, fontWeight: 600, lineHeight: 1.6 }}>
        47.{number}. {part.q} <span style={{ color: 'var(--muted)' }}>({part.criteria.length} b.)</span>
        {number === 1 && (
          <ul style={{ margin: '8px 0 0', paddingLeft: 20, fontWeight: 400 }}>
            {part.criteria.map((c) => <li key={c}>{c}</li>)}
          </ul>
        )}
        <textarea rows={number === 1 ? 9 : 4} placeholder="Napiši svoj odgovor prije nego što otvoriš model. Tekst se ne sprema."
          style={{ width: '100%', boxSizing: 'border-box', marginTop: 10, padding: 12, borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface-2)', color: 'var(--text)', font: 'inherit', fontWeight: 400, resize: 'vertical' }} />
      </label>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} style={{ ...btn, marginTop: 8 }}>
        {open ? 'Sakrij model odgovora' : 'Prikaži model odgovora'}
      </button>
      {open && (
        <div style={{ marginTop: 12 }}>
          <p style={{ ...quote, borderLeftColor: '#34d399' }}>{part.model}</p>
          <fieldset style={{ border: 'none', margin: 0, padding: 0, fontSize: 13, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <legend style={{ fontWeight: 700, marginBottom: 6 }}>Ocijeni se: {score}/{part.criteria.length}</legend>
            {part.criteria.map((c) => (
              <label key={c}>
                <input type="checkbox" checked={!!got[c]} onChange={(e) => setGot({ ...got, [c]: e.target.checked })} /> {c}
              </label>
            ))}
          </fieldset>
        </div>
      )}
    </div>
  )
}

export function ExtendedAnswer({ items }) {
  return items.map((task) => (
    <Section key={task.title} accent="#f87171" label="Zadatak 47 · 12 bodova" title={task.title}>
      <blockquote style={quote}>{task.source}</blockquote>
      {task.parts.map((p, i) => <ExtendedPart key={p.q} part={p} number={i + 1} />)}
    </Section>
  ))
}

// Sheme: tijek (koraci redom), razine (od vrha prema dnu) i usporedba (stupci).
// Obične HTML liste, pa se na mobitelu prelamaju i čitač zaslona čita ih redom.
export function Diagrams({ items }) {
  const card = { padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface-2)', fontSize: 13.5, lineHeight: 1.55 }
  const list = { listStyle: 'none', margin: 0, padding: 0 }

  return (
    <Section accent="#2dd4bf" label="Sheme" title="Odnosi na jednome mjestu">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {items.map((d) => (
          <figure key={d.title} style={{ margin: 0 }}>
            <figcaption style={{ fontSize: 14, fontWeight: 700, marginBottom: 10 }}>{d.title}</figcaption>
            {d.columns ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 10 }}>
                {d.columns.map(([head, points]) => (
                  <div key={head} style={card}>
                    <strong>{head}</strong>
                    <ul style={{ margin: '8px 0 0', paddingLeft: 18, color: TEXT }}>{points.map((t) => <li key={t}>{t}</li>)}</ul>
                  </div>
                ))}
              </div>
            ) : (
              <ol style={{ ...list, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                {(d.steps || d.levels).map(([head, text], i, all) => (
                  <li key={head} style={{ width: d.levels ? `${70 + (30 * i) / Math.max(1, all.length - 1)}%` : '100%', textAlign: 'center' }}>
                    <div style={card}>
                      <strong>{head}</strong>
                      <div style={{ color: TEXT }}>{text}</div>
                    </div>
                    {d.steps && i < all.length - 1 && <div aria-hidden="true" style={{ color: '#2dd4bf', lineHeight: 1.2 }}>↓</div>}
                  </li>
                ))}
              </ol>
            )}
            {d.note && <p style={{ margin: '10px 0 0', fontSize: 13, lineHeight: 1.6, color: TEXT }}>{d.note}</p>}
          </figure>
        ))}
      </div>
    </Section>
  )
}
