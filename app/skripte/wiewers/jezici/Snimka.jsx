'use client'
import { useEffect, useState } from 'react'
import s from '../lekcija/lekcija.module.css'

/**
 * Zadatak slušanja bez zvučne datoteke: izvorni tekst čita preglednik.
 * `replike` je niz [govornik, tekst]; prijepis se otvara tek na zahtjev.
 */
export default function Snimka({ jezik, replike }) {
  const [svira, setSvira] = useState(false)
  const [prijepis, setPrijepis] = useState(false)
  const [bezGlasa, setBezGlasa] = useState(false)
  const stani = () => { window.speechSynthesis?.cancel(); setSvira(false) }
  useEffect(() => () => window.speechSynthesis?.cancel(), [])

  const slusaj = () => {
    const synth = window.speechSynthesis
    if (!synth || typeof window.SpeechSynthesisUtterance !== 'function') { setBezGlasa(true); setPrijepis(true); return }
    synth.cancel()
    const glasovi = synth.getVoices().filter(g => g.lang?.toLowerCase().startsWith(jezik.slice(0, 2)))
    const govornici = [...new Set(replike.map(r => r[0]))]
    replike.forEach(([tko, tekst], i) => {
      const u = new window.SpeechSynthesisUtterance(tekst)
      const n = govornici.indexOf(tko)
      u.lang = jezik
      u.rate = 0.95
      u.pitch = n % 2 ? 0.8 : 1.1
      if (glasovi.length) u.voice = glasovi[n % glasovi.length]
      if (i === replike.length - 1) u.onend = () => setSvira(false)
      synth.speak(u)
    })
    setSvira(true)
  }

  return <div>
    <div className={s.red}>
      <button type="button" className={s.glavni} onClick={svira ? stani : slusaj}>{svira ? 'Zaustavi' : 'Slušaj'}</button>
      <button type="button" className={s.tihi} aria-expanded={prijepis} onClick={() => setPrijepis(!prijepis)}>{prijepis ? 'Sakrij prijepis' : 'Prikaži prijepis'}</button>
    </div>
    {bezGlasa && <p role="status">Ovaj preglednik ne može čitati naglas. Neka ti netko pročita prijepis.</p>}
    {prijepis && <div lang={jezik}>{replike.map(([tko, tekst], i) => <p key={i}><strong>{tko}:</strong> {tekst}</p>)}</div>}
  </div>
}
