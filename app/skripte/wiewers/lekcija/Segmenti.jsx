'use client'
import { useEffect, useId, useState } from 'react'
import { Objasnjenje, T } from './Tekst'
import { Pitanje } from './Zadaci'
import s from './lekcija.module.css'

const Okvir = ({ x, rezultat, children }) => <section className={s.vjezba} aria-labelledby={x.id}>
  <header><h3 id={x.id}>{x.naslov}</h3>{rezultat && <span className={s.znacka}>{rezultat[0]}/{rezultat[1]}</span>}</header>
  {children}
</section>

/** Pitanja uz tekst ili snimku. Rezultat se zapisuje kad su sva odgovorena. */
function Pitanja({ pitanja, onGotovo, onSva }) {
  const [ishodi, setIshodi] = useState({})
  const [krug, setKrug] = useState(0)
  const n = Object.keys(ishodi).length, tocnih = Object.values(ishodi).filter(Boolean).length
  const odgovori = (i, t) => {
    const novo = { ...ishodi, [i]: t }
    setIshodi(novo)
    if (Object.keys(novo).length === pitanja.length) { onGotovo([Object.values(novo).filter(Boolean).length, pitanja.length]); onSva?.() }
  }
  return <>
    {pitanja.map((p, i) => <Pitanje key={krug + '-' + i} p={{ ...p, q: `${i + 1}. ${p.q}` }} onOdgovor={t => odgovori(i, t)} />)}
    {n === pitanja.length && <div className={s.red}><b>{tocnih} od {n}</b>
      <button type="button" className={s.tihi} onClick={() => { setIshodi({}); setKrug(krug + 1) }}>Pokušaj ponovno</button></div>}
  </>
}

export function Citanje({ x, rezultat, onGotovo }) {
  return <Okvir x={x} rezultat={rezultat}>
    <div className={s.tekst} lang={x.jezik}>{x.odlomci.map((o, i) => <p key={i}><T>{o}</T></p>)}</div>
    <p className={s.brojac}>{x.podrijetlo}</p>
    <Pitanja pitanja={x.pitanja} onGotovo={onGotovo} />
  </Okvir>
}

export function Slusanje({ x, rezultat, onGotovo }) {
  const [svira, setSvira] = useState(false)
  const [prijepis, setPrijepis] = useState(false)
  const [greska, setGreska] = useState(false)
  useEffect(() => () => { if (typeof window !== 'undefined') window.speechSynthesis?.cancel() }, [])
  // Bez snimke tekst čita glas preglednika, kao u postojećoj skripti iz engleskoga.
  const citaj = () => {
    const glas = window.speechSynthesis
    if (!glas) { setGreska(true); return }
    glas.cancel()
    if (svira) { setSvira(false); return }
    setSvira(true)
    x.prijepis.forEach(([, tekst], i) => {
      const r = new SpeechSynthesisUtterance(tekst)
      r.lang = x.jezik; r.rate = x.brzina || .95
      if (i === x.prijepis.length - 1) r.onend = () => setSvira(false)
      r.onerror = e => { setSvira(false); if (!['canceled', 'interrupted'].includes(e.error)) setGreska(true) }
      glas.speak(r)
    })
  }
  return <Okvir x={x} rezultat={rezultat}>
    <p><T>{x.opis}</T></p>
    {x.snimka ? <audio controls preload="none" src={x.snimka} onError={() => setGreska(true)} />
      : <button type="button" className={s.glavni} aria-pressed={svira} onClick={citaj}>{svira ? 'Zaustavi' : 'Poslušaj'}</button>}
    {greska && <p role="alert">Zvuk nije dostupan u ovom pregledniku. Otvori prijepis i odgovori prema tekstu.</p>}
    <Pitanja pitanja={x.pitanja} onGotovo={onGotovo} onSva={() => setPrijepis(true)} />
    {prijepis ? <div className={s.tekst} lang={x.jezik}>{x.prijepis.map(([tko, tekst], i) => <p key={i}>{tko && <b>{tko}: </b>}{tekst}</p>)}</div>
      : <button type="button" className={s.tihi} onClick={() => setPrijepis(true)}>Pokaži prijepis</button>}
  </Okvir>
}

/** Pisani odgovor: vlastiti tekst, zatim bodovanje prema kriterijima i ogledni primjer. */
function Procjena({ kriteriji, najmanje, opseg, onGotovo, children }) {
  const [tekst, setTekst] = useState('')
  const [kraj, setKraj] = useState(false)
  const [bodovi, setBodovi] = useState({})
  const id = useId()
  const rijeci = tekst.trim() ? tekst.trim().split(/\s+/).length : 0
  const zbroj = Object.values(bodovi).reduce((a, b) => a + b, 0), ukupno = kriteriji.reduce((a, k) => a + k[2], 0)
  return <>
    <label className={s.polje} htmlFor={id}>Tvoj tekst</label>
    <textarea id={id} rows={najmanje > 30 ? 12 : 5} value={tekst} readOnly={kraj} onChange={e => setTekst(e.target.value)} />
    <p className={s.brojac} aria-live="off">{rijeci} riječi{opseg && `, traži se ${opseg[0]} do ${opseg[1]}`}</p>
    {!kraj ? <button type="button" className={s.glavni} disabled={rijeci < najmanje} onClick={() => setKraj(true)}>Usporedi s kriterijima</button> : <>
      <fieldset className={s.bodovanje}><legend>Procijeni svoj tekst</legend>
        {kriteriji.map(([ime, opis, max]) => <label key={ime}><span><b>{ime}</b> <T>{opis}</T></span>
          <select value={bodovi[ime] ?? 0} onChange={e => setBodovi({ ...bodovi, [ime]: +e.target.value })}>{Array.from({ length: max + 1 }, (_, i) => <option key={i} value={i}>{i} / {max}</option>)}</select></label>)}
      </fieldset>
      <Objasnjenje>{children}</Objasnjenje>
      <div className={s.red}><button type="button" className={s.glavni} onClick={() => onGotovo([zbroj, ukupno])}>Zapiši {zbroj} od {ukupno}</button>
        <button type="button" className={s.tihi} onClick={() => setKraj(false)}>Doradi tekst</button></div>
    </>}
  </>
}

export function Pisanje({ x, rezultat, onGotovo }) {
  return <Okvir x={x} rezultat={rezultat}>
    <p className={s.q}><T>{x.zadatak}</T></p>
    {x.plan?.length > 0 && <details className={s.plan}><summary>Pomoć pri planu</summary><ol className={s.koraci}>{x.plan.map(k => <li key={k}><T>{k}</T></li>)}</ol></details>}
    <Procjena kriteriji={x.kriteriji} opseg={x.opseg} najmanje={Math.min(20, Math.ceil(x.opseg[0] / 4))} onGotovo={onGotovo}>
      <b>Ogledni primjer</b>{x.ogledni.split('\n\n').map((o, i) => <p key={i} lang={x.jezik}><T>{o}</T></p>)}
    </Procjena>
  </Okvir>
}

export function Prijevod({ x, rezultat, onGotovo }) {
  const [rijec, setRijec] = useState(null)
  const r = x.rijeci[rijec]
  return <Okvir x={x} rezultat={rezultat}>
    <blockquote className={s.tekst} lang={x.jezik}>{x.izvornik}</blockquote>
    <p className={s.brojac}>{x.podrijetlo}</p>
    <div className={s.zetoni} role="group" aria-label="Riječi u rečenici">{x.rijeci.map(([oblik], i) => <button key={i} type="button" className={s.zeton} lang={x.jezik} aria-pressed={rijec === i} onClick={() => setRijec(i)}>{oblik}</button>)}</div>
    <p aria-live="polite">{r ? <><b lang={x.jezik}>{r[1]}</b>, {r[2]}: {r[3]}</> : 'Dodirni riječ za osnovni oblik i analizu.'}</p>
    <Procjena kriteriji={x.kriteriji} najmanje={3} onGotovo={onGotovo}><b>Prijevod: </b><T>{x.prijevod}</T>{x.napomena && <p><T>{x.napomena}</T></p>}</Procjena>
  </Okvir>
}

export const PRIKAZ = { citanje: Citanje, slusanje: Slusanje, pisanje: Pisanje, prijevod: Prijevod }
