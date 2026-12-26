'use client'
import { useCallback, useSyncExternalStore } from 'react'
import { zadatci } from './obitelji'

// Napredak čitatelja čuva se samo u njegovu pregledniku.
const slusatelji = new Set()
const memorija = new Map()
const PRAZNO = Object.freeze({})

function citaj(kljuc) {
  let tekst = null
  try { tekst = localStorage.getItem(kljuc) } catch { /* pohrana nije dostupna */ }
  const staro = memorija.get(kljuc)
  if (staro && (staro.tekst === tekst || tekst === null && staro.bezPohrane)) return staro.stanje
  let stanje = PRAZNO
  try { const p = JSON.parse(tekst); if (p && typeof p === 'object' && !Array.isArray(p)) stanje = p } catch { /* neispravan zapis */ }
  memorija.set(kljuc, { tekst, stanje })
  return stanje
}

function pretplati(f) {
  slusatelji.add(f)
  window.addEventListener('storage', f)
  return () => { slusatelji.delete(f); window.removeEventListener('storage', f) }
}

export const kljucPoglavlja = (predmet, id) => `skr_${predmet}_${id}`

export function useNapredak(kljuc) {
  const stanje = useSyncExternalStore(pretplati, () => citaj(kljuc), () => PRAZNO)
  const spremi = useCallback((dio, vrijednost) => {
    const novo = { ...citaj(kljuc), [dio]: vrijednost }
    const tekst = JSON.stringify(novo)
    let bezPohrane = false
    try { localStorage.setItem(kljuc, tekst) } catch { bezPohrane = true }
    memorija.set(kljuc, { tekst, stanje: novo, bezPohrane })
    slusatelji.forEach(f => f())
  }, [kljuc])
  return [stanje, spremi]
}

// Udio obavljenih dijelova: lekcije, vježbe, segmenti obitelji i kviz.
export function postotak(p, stanje) {
  const kljucevi = [...p.lekcije.map(l => 'l:' + l.id), ...p.vjezbe.map(v => 'v:' + v.id), ...zadatci(p).map(([k]) => k), ...(p.kviz.length ? ['kviz'] : [])]
  return kljucevi.length ? Math.round(100 * kljucevi.filter(k => stanje[k]).length / kljucevi.length) : 0
}
