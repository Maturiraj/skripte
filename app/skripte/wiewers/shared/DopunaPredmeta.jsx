'use client'
import { useState } from 'react'
import PredmetViewer from '../lekcija/PredmetViewer'

/** Osnovna skripta predmeta i ulaz u dopunska poglavlja s podacima iz `dopuna`. */
export default function DopunaPredmeta({ Osnova, dopuna, ...props }) {
  const izravno = String(props.chapter || '').startsWith('dopuna-')
  const [otvoreno, setOtvoreno] = useState(izravno)
  const { PREDMET, UCITAJ } = dopuna
  const BOJA = PREDMET.boja
  if (otvoreno) return <PredmetViewer {...props} chapter={izravno ? props.chapter : undefined} predmet={PREDMET} ucitaj={UCITAJ} />
  return <>
    <div style={{ padding: '12px 16px', borderBottom: `1px solid ${BOJA}44`, background: 'var(--bg)' }}>
      <button type="button" onClick={() => { setOtvoreno(true); window.scrollTo?.(0, 0) }}
        style={{ display: 'block', width: '100%', maxWidth: 900, margin: '0 auto', padding: '10px 14px', textAlign: 'left', background: 'var(--surface)', color: 'var(--text)', border: `1px solid ${BOJA}`, borderRadius: 10, cursor: 'pointer', fontSize: 14 }}>
        <strong style={{ color: BOJA }}>Dopunska poglavlja za maturu 2027.</strong> Otvori →
      </button>
    </div>
    <Osnova {...props} />
  </>
}
