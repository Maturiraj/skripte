'use client'
import { useRef, useState } from 'react'
import Blok, { Formula } from './Blokovi'
import { PRIKAZ } from './Segmenti'
import { T } from './Tekst'
import { Kartice, Kviz, Pitanje, Vjezba } from './Zadaci'
import { temaPredmeta, urediKartice } from './tema'
import Znak from './Znak'
import { formule, karticePoglavlja, SEGMENTI } from './obitelji'
import { kljucPoglavlja, postotak, useNapredak } from './napredak'
import s from './lekcija.module.css'

const ISPIS = '@media print{body *{visibility:hidden}[data-ispis],[data-ispis] *{visibility:visible;color:#111!important;background:#fff!important}[data-ispis]{position:absolute;inset:0 0 auto}}'

export function Dijagnostika({ pitanja, onLekcija, lekcije, onKraj }) {
  const [krenuo, setKrenuo] = useState(false)
  const [n, setN] = useState(0)
  const [slabe, setSlabe] = useState([])
  if (!krenuo) return <section className={s.dijagnostika}>
    <div><h2>Što već znaš?</h2><p>Nekoliko pitanja koja pokazuju odakle krenuti.</p></div>
    <button type="button" className={s.glavni} onClick={() => setKrenuo(true)}>Započni</button>
  </section>
  if (n >= pitanja.length) return <section className={s.dijagnostika}>
    <div>
      <h2>{pitanja.length - slabe.length} od {pitanja.length} točno</h2>
      {slabe.length ? <><p>Najprije pročitaj:</p><div className={s.zetoni}>{[...new Set(slabe)].map(id =>
        <button key={id} type="button" className={s.zeton} onClick={() => onLekcija(id)}>{lekcije.find(l => l.id === id).naslov}</button>)}</div></>
        : <p>Dobar početak. Prođi riješene primjere, pa kreni na vježbe.</p>}
    </div>
  </section>
  const p = pitanja[n]
  return <section className={s.dijagnostika} data-otvorena>
    <p className={s.brojac}>{n + 1} od {pitanja.length}</p>
    <Pitanje key={n} p={p} onOdgovor={t => { if (!t) setSlabe([...slabe, p.lekcija]) }}>
      <button type="button" className={s.glavni} onClick={() => { if (n + 1 === pitanja.length) onKraj?.(); setN(n + 1) }}>
        {n + 1 === pitanja.length ? 'Pogledaj rezultat' : 'Dalje'}</button>
    </Pitanje>
  </section>
}

/** Jedno poglavlje. Radi samostalno, pa ga može prikazati i stranica za goste. */
export default function Lekcija({ predmet, p, onBack, prev, next, onOtvori }) {
  const slike = p.slike || {}
  const tema = temaPredmeta(predmet)
  const TABOVI = urediKartice(karticePoglavlja(predmet.obitelj, p), tema)
  const [tab, setTab] = useState(TABOVI[0][0])
  const [stanje, spremi] = useNapredak(kljucPoglavlja(predmet.id, p.id))
  const vrh = useRef(null)
  const otvoriTab = (t, sidro) => {
    setTab(t)
    requestAnimationFrame(() => (sidro ? document.getElementById(sidro) : vrh.current)?.scrollIntoView?.({ block: 'start' }))
  }
  const post = postotak(p, stanje)
  const strelice = e => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!d) return
    e.preventDefault()
    const i = (TABOVI.findIndex(([t]) => t === tab) + d + TABOVI.length) % TABOVI.length
    setTab(TABOVI[i][0])
    document.getElementById('tab-' + TABOVI[i][0])?.focus()
  }

  return (
    <article className={s.lekcija}>
      <header className={s.naslovnica}>
        <div>
          {onBack && <button type="button" className={s.natrag} onClick={onBack}>← Sva poglavlja</button>}
          <p className={s.oznaka}>{p.oznaka} · oko {p.trajanje}</p>
          <h1>{p.naslov}</h1>
          <p className={s.uvod}>{p.uvod}</p>
          <div className={s.napredak}><div className={s.traka} role="progressbar" aria-label="Napredak u poglavlju" aria-valuenow={post} aria-valuemin={0} aria-valuemax={100}><i style={{ width: post + '%' }} /></div><span>{post} %</span></div>
        </div>
        <Znak svg={tema.znak} />
      </header>

      <div className={s.tabovi} role="tablist" aria-label="Dijelovi poglavlja" ref={vrh} onKeyDown={strelice}>
        {TABOVI.map(([t, ime]) => <button key={t} type="button" role="tab" id={'tab-' + t} aria-controls={'ploca-' + t}
          aria-selected={tab === t} tabIndex={tab === t ? 0 : -1} onClick={() => otvoriTab(t)}>
          {ime}{['vjezbe', 'kviz', ...SEGMENTI].includes(t) && <small>{p[t].length}</small>}
        </button>)}
      </div>

      {/* Tabovi ostaju u stablu, pa se započeti odgovor ne gubi pri prijelazu. */}
      <div role="tabpanel" id="ploca-gradivo" aria-labelledby="tab-gradivo" hidden={tab !== 'gradivo'} className={s.gradivo}>
        <nav className={s.kazalo} aria-label="Lekcije">
          <ol>{p.lekcije.map(l => <li key={l.id} data-gotovo={Boolean(stanje['l:' + l.id])}><a href={'#' + l.id}>{l.naslov}</a></li>)}</ol>
        </nav>
        <div className={s.stupac}>
          {p.dijagnostika.length > 0 && <Dijagnostika pitanja={p.dijagnostika} lekcije={p.lekcije} onLekcija={id => otvoriTab('gradivo', id)} />}
          {p.lekcije.map((l, i) => <section key={l.id} id={l.id} className={s.dio}>
            <h2><span>{i + 1}</span>{l.naslov}</h2>
            {l.blokovi.map((b, j) => <Blok key={j} b={b} slike={slike} />)}
            <button type="button" className={s.procitano} aria-pressed={Boolean(stanje['l:' + l.id])}
              onClick={() => spremi('l:' + l.id, !stanje['l:' + l.id])}>{stanje['l:' + l.id] ? '✓ Lekcija je gotova' : 'Označi lekciju gotovom'}</button>
          </section>)}
          {p.vjezbe.length > 0 && <button type="button" className={s.glavni} onClick={() => otvoriTab('vjezbe')}>Prijeđi na vježbe</button>}
        </div>
      </div>

      {SEGMENTI.filter(k => p[k]?.length).map(k => { const Prikaz = PRIKAZ[k]; return <div key={k} role="tabpanel" id={'ploca-' + k} aria-labelledby={'tab-' + k} hidden={tab !== k} className={s.uski}>
        {p[k].map(x => <Prikaz key={x.id} x={x} rezultat={stanje['s:' + x.id]} onGotovo={r => spremi('s:' + x.id, r)} />)}
      </div> })}

      {formule(p).length > 0 && TABOVI.some(([t]) => t === 'formule') && <div role="tabpanel" id="ploca-formule" aria-labelledby="tab-formule" hidden={tab !== 'formule'} className={s.uski}>
        {formule(p).map(f => <Formula key={f.naziv} f={f} />)}
      </div>}

      <div role="tabpanel" id="ploca-vjezbe" aria-labelledby="tab-vjezbe" hidden={tab !== 'vjezbe'} className={s.uski}>
        <p>U zadatcima s dužim odgovorom prvo napiši svoj, a zatim ga usporedi s kriterijima. Svaki kriterij vrijedi jedan bod.</p>
        {p.vjezbe.map((v, i) => <Vjezba key={v.id} v={v} broj={i + 1} slike={slike} rezultat={stanje['v:' + v.id]} onGotovo={r => spremi('v:' + v.id, r)} />)}
      </div>

      <div role="tabpanel" id="ploca-kviz" aria-labelledby="tab-kviz" hidden={tab !== 'kviz'} className={s.uski}>
        {stanje.kviz && <p className={s.znacka}>Zadnji cijeli pokušaj: {stanje.kviz[0]}/{stanje.kviz[1]}</p>}
        {p.kviz.length > 0 && <Kviz pitanja={p.kviz} onKraj={r => spremi('kviz', r)} />}
      </div>

      <div role="tabpanel" id="ploca-kartice" aria-labelledby="tab-kartice" hidden={tab !== 'kartice'} className={s.uski}>
        <Kartice kartice={p.kartice} />
      </div>

      <div role="tabpanel" id="ploca-sazetak" aria-labelledby="tab-sazetak" hidden={tab !== 'sazetak'} className={s.uski}>
        {tab === 'sazetak' && <style>{ISPIS}</style>}
        <div data-ispis="">
          <h2>{p.naslov}: sažetak</h2>
          <dl className={s.sazetak}>{p.sazetak.map(([n, t]) => <div key={n}><dt>{n}</dt><dd><T>{t}</T></dd></div>)}</dl>
        </div>
        <button type="button" className={s.tihi} onClick={() => window.print()}>Ispiši sažetak</button>
        <fieldset className={s.kriteriji}>
          <legend>Mogu li ovo bez bilješki?</legend>
          {p.ciljevi.map(([c], i) => <label key={c}><input type="checkbox" checked={Boolean(stanje['c:' + i])} onChange={e => spremi('c:' + i, e.target.checked)} /><span><T>{c}</T></span></label>)}
        </fieldset>
      </div>

      {(prev || next) && <nav className={s.susjedi} aria-label="Susjedna poglavlja">
        {prev ? <button type="button" onClick={() => onOtvori(prev.id)}><small>Prethodno</small>{prev.naslov}</button> : <span />}
        {next && <button type="button" onClick={() => onOtvori(next.id)}><small>Sljedeće</small>{next.naslov}</button>}
      </nav>}
    </article>
  )
}
