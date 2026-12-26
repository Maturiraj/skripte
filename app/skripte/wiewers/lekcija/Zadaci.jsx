'use client'
import { useId, useState } from 'react'
import { Koraci, Objasnjenje, T } from './Tekst'
import s from './lekcija.module.css'

const SLOVA = 'ABCD'

/** Pitanje s jednim točnim odgovorom. Objašnjenje ostaje dok čitatelj ne nastavi. */
export function Pitanje({ p, onOdgovor, children }) {
  const [izbor, setIzbor] = useState(null)
  const id = useId()
  return (
    <div className={s.pitanje} role="group" aria-labelledby={id}>
      <p className={s.q} id={id}><T>{p.q}</T></p>
      <div className={s.opcije}>
        {p.o.map((o, i) => (
          <button key={o} type="button" className={s.opcija} disabled={izbor !== null}
            data-stanje={izbor === null ? undefined : i === p.t ? 'tocno' : i === izbor ? 'netocno' : 'ostalo'}
            onClick={() => { setIzbor(i); onOdgovor?.(i === p.t) }}>
            <span className={s.slovo} aria-hidden="true">{SLOVA[i]}</span><span><T>{o}</T></span>
          </button>
        ))}
      </div>
      {izbor !== null && <>
        <Objasnjenje tocno={izbor === p.t}><T>{p.exp}</T></Objasnjenje>
        {children}
      </>}
    </div>
  )
}

function Rezultat({ n, od, onPonovi }) {
  return <div className={s.red}>
    <b>{n} od {od}</b>
    <button type="button" className={s.tihi} onClick={onPonovi}>Pokušaj ponovno</button>
  </div>
}

// Isti raspored pri svakom otvaranju, ali različit od rješenja.
function izmijesaj(niz) {
  const n = niz.length
  let k = Math.floor(n * 0.6)
  const nzd = (a, b) => b ? nzd(b, a % b) : a
  while (k > 1 && nzd(n, k) !== 1) k--
  if (k < 2) return [...niz].reverse()
  return niz.map((_, i) => niz[(i * k + 2) % n])
}

function Poredaj({ v, onGotovo }) {
  const [red, setRed] = useState([])
  const [kraj, setKraj] = useState(false)
  const tocnih = red.filter((x, i) => x === v.niz[i]).length
  return <>
    <ol className={s.niz}>
      {red.map((x, i) => <li key={x} data-stanje={kraj ? (x === v.niz[i] ? 'tocno' : 'netocno') : undefined}>
        <span><T>{x}</T></span>
        {!kraj && <button type="button" className={s.tihi} aria-label={'Ukloni ' + x} onClick={() => setRed(red.filter(y => y !== x))}>×</button>}
      </li>)}
    </ol>
    <div className={s.zetoni}>
      {izmijesaj(v.niz).filter(x => !red.includes(x)).map(x =>
        <button key={x} type="button" className={s.zeton} onClick={() => setRed([...red, x])}><T>{x}</T></button>)}
    </div>
    {!kraj && <button type="button" className={s.glavni} disabled={red.length !== v.niz.length}
      onClick={() => { setKraj(true); onGotovo(tocnih, v.niz.length) }}>Provjeri</button>}
    {kraj && <>
      <Objasnjenje tocno={tocnih === v.niz.length}>
        <span className={s.lanac}><T>{v.niz.join(' → ')}</T></span><br /><T>{v.exp}</T>
      </Objasnjenje>
      <Rezultat n={tocnih} od={v.niz.length} onPonovi={() => { setRed([]); setKraj(false) }} />
    </>}
  </>
}

function Razvrstaj({ v, onGotovo }) {
  const [izbor, setIzbor] = useState({})
  const [kraj, setKraj] = useState(false)
  const tocnih = v.stavke.filter((x, i) => izbor[i] === x[1]).length
  return <>
    {v.stavke.map(([opis, t, exp], i) => (
      <fieldset key={opis} className={s.stavka} disabled={kraj}>
        <legend><T>{opis}</T></legend>
        <div className={s.zetoni}>
          {v.skupine.map((g, j) => <button key={g} type="button" className={s.zeton} aria-pressed={izbor[i] === j}
            data-stanje={kraj ? (j === t ? 'tocno' : izbor[i] === j ? 'netocno' : undefined) : undefined}
            onClick={() => setIzbor({ ...izbor, [i]: j })}><T>{g}</T></button>)}
        </div>
        {kraj && <Objasnjenje tocno={izbor[i] === t}><T>{exp}</T></Objasnjenje>}
      </fieldset>
    ))}
    {kraj ? <Rezultat n={tocnih} od={v.stavke.length} onPonovi={() => { setIzbor({}); setKraj(false) }} />
      : <button type="button" className={s.glavni} disabled={Object.keys(izbor).length !== v.stavke.length}
        onClick={() => { setKraj(true); onGotovo(tocnih, v.stavke.length) }}>Provjeri</button>}
  </>
}

function Oznaci({ v, onGotovo, slike }) {
  const [izbor, setIzbor] = useState({})
  const [kraj, setKraj] = useState(false)
  const Slika = slike[v.slika]
  const brojevi = Object.keys(v.rjesenje)
  const tocnih = brojevi.filter(b => izbor[b] === v.rjesenje[b]).length
  return <>
    <div className={s.slika}>{Slika ? <Slika bezNaziva /> : <p className={s.brojac}>Učitavam crtež…</p>}</div>
    <div className={s.oznake}>
      {brojevi.map(b => <label key={b} data-stanje={kraj ? (izbor[b] === v.rjesenje[b] ? 'tocno' : 'netocno') : undefined}>
        <b>{b}</b>
        <select value={izbor[b] || ''} disabled={kraj} aria-label={'Dio ' + b} onChange={e => setIzbor({ ...izbor, [b]: e.target.value })}>
          <option value="" disabled>odaberi naziv</option>
          {v.ponuda.map(x => <option key={x}>{x}</option>)}
        </select>
        {kraj && izbor[b] !== v.rjesenje[b] && <span>{v.rjesenje[b]}</span>}
      </label>)}
    </div>
    {kraj ? <>
      <Objasnjenje tocno={tocnih === brojevi.length}><T>{v.exp}</T></Objasnjenje>
      <Rezultat n={tocnih} od={brojevi.length} onPonovi={() => { setIzbor({}); setKraj(false) }} />
    </> : <button type="button" className={s.glavni} disabled={brojevi.some(b => !izbor[b])}
      onClick={() => { setKraj(true); onGotovo(tocnih, brojevi.length) }}>Provjeri</button>}
  </>
}

// "1 200", "1.200,5" i "0,75" čita kao broj; jednu točku uz tri znamenke ne pogađa.
export function broj(tekst) {
  const t = String(tekst).replace(/\s/g, '')
  const x = t.includes(',') ? t.replace(/\./g, '').replace(',', '.') : t
  return /^-?\d+(\.\d+)?$/.test(x) ? Number(x) : NaN
}
const jednako = (a, b, d = 0.01) => Math.abs(a - b) <= Math.max(Math.abs(b) * d, 1e-9)

function Racun({ v, onGotovo }) {
  const [unos, setUnos] = useState({})
  const [kraj, setKraj] = useState(false)
  const dobro = ([ime, t, , d]) => jednako(broj(unos[ime] ?? ''), t, d)
  const tocnih = v.polja.filter(dobro).length
  return <form onSubmit={e => { e.preventDefault(); if (kraj) return; setKraj(true); onGotovo(tocnih, v.polja.length) }}>
    <div className={s.oznake}>
      {v.polja.map(f => <label key={f[0]} data-stanje={kraj ? (dobro(f) ? 'tocno' : 'netocno') : undefined}>
        <b>{f[0]}</b>
        <input inputMode="decimal" autoComplete="off" disabled={kraj} value={unos[f[0]] || ''} aria-label={f[0]}
          onChange={e => setUnos({ ...unos, [f[0]]: e.target.value })} />
        <span>{f[2]}</span>
      </label>)}
    </div>
    {kraj ? <>
      <Objasnjenje tocno={tocnih === v.polja.length}><Koraci koraci={v.koraci} /><T>{v.exp}</T></Objasnjenje>
      <Rezultat n={tocnih} od={v.polja.length} onPonovi={() => { setUnos({}); setKraj(false) }} />
    </> : <button className={s.glavni} disabled={v.polja.some(f => !unos[f[0]]?.trim())}>Provjeri</button>}
  </form>
}

function Otvoreni({ v, onGotovo }) {
  const [tekst, setTekst] = useState('')
  const [kraj, setKraj] = useState(false)
  const [bodovi, setBodovi] = useState([])
  const id = useId()
  return <>
    <label className={s.polje} htmlFor={id}>Tvoj odgovor</label>
    <textarea id={id} rows={4} value={tekst} readOnly={kraj} onChange={e => setTekst(e.target.value)} />
    {!kraj ? <button type="button" className={s.glavni} disabled={tekst.trim().length < 10} onClick={() => setKraj(true)}>Usporedi s kriterijima</button> : <>
      <fieldset className={s.kriteriji}>
        <legend>Označi ono što si stvarno napisao ili napisala</legend>
        {v.kriteriji.map((k, i) => <label key={k}>
          <input type="checkbox" checked={bodovi.includes(i)}
            onChange={e => setBodovi(e.target.checked ? [...bodovi, i] : bodovi.filter(x => x !== i))} />
          <span><T>{k}</T></span>
        </label>)}
      </fieldset>
      <Objasnjenje><b>Primjer odgovora: </b><T>{v.ogledni}</T></Objasnjenje>
      <div className={s.red}>
        <button type="button" className={s.glavni} onClick={() => onGotovo(bodovi.length, v.kriteriji.length)}>Zapiši {bodovi.length} od {v.kriteriji.length}</button>
        <button type="button" className={s.tihi} onClick={() => { setKraj(false); setBodovi([]) }}>Doradi odgovor</button>
      </div>
    </>}
  </>
}

const VRSTE = { poredaj: Poredaj, razvrstaj: Razvrstaj, oznaci: Oznaci, racun: Racun, otvoreni: Otvoreni }

export function Vjezba({ v, broj: n, rezultat, onGotovo, slike }) {
  const Vrsta = VRSTE[v.vrsta]
  const Slika = v.vrsta !== 'oznaci' && v.slika && slike[v.slika]
  return (
    <section className={s.vjezba} aria-labelledby={v.id}>
      <header><span className={s.redni}>{n}</span><h3 id={v.id}>{v.naslov}</h3>
        {rezultat && <span className={s.znacka}>{rezultat[0]}/{rezultat[1]}</span>}</header>
      <p className={s.q}><T>{v.q}</T></p>
      {Slika && <div className={s.slika}><Slika /></div>}
      <Vrsta v={v} slike={slike} onGotovo={(a, b) => onGotovo([a, b])} />
    </section>
  )
}

export function Kviz({ pitanja, onKraj }) {
  const [red, setRed] = useState(() => pitanja.map((_, i) => i))
  const [n, setN] = useState(0)
  const [ishodi, setIshodi] = useState([])
  if (n >= red.length) {
    const krivi = red.filter((_, i) => !ishodi[i])
    const kreni = r => { setRed(r); setN(0); setIshodi([]) }
    return <div className={s.kraj}>
      <p className={s.velik}>{red.length - krivi.length}<small> / {red.length}</small></p>
      <p>{krivi.length ? 'Ponovi pitanja koja nisi točno riješio ili riješila, a zatim otvori pripadnu lekciju.' : 'Sve je točno.'}</p>
      <div className={s.red}>
        {krivi.length > 0 && <button type="button" className={s.glavni} onClick={() => kreni(krivi)}>Ponovi netočna</button>}
        <button type="button" className={s.tihi} onClick={() => kreni(pitanja.map((_, i) => i))}>Cijeli kviz ponovno</button>
      </div>
    </div>
  }
  const dalje = () => {
    if (n + 1 === red.length && red.length === pitanja.length) onKraj?.([ishodi.filter(Boolean).length, red.length])
    setN(n + 1)
  }
  return <div>
    <p className={s.brojac}>Pitanje {n + 1} od {red.length}</p>
    <div className={s.traka}><i style={{ width: `${100 * n / red.length}%` }} /></div>
    <Pitanje key={red.length + '-' + red[n]} p={pitanja[red[n]]} onOdgovor={t => setIshodi([...ishodi, t])}>
      <button type="button" className={s.glavni} onClick={dalje}>{n + 1 === red.length ? 'Pogledaj rezultat' : 'Sljedeće pitanje'}</button>
    </Pitanje>
  </div>
}

export function Kartice({ kartice }) {
  const [red, setRed] = useState(() => kartice.map((_, i) => i))
  const [okrenuta, setOkrenuta] = useState(false)
  if (!red.length) return <div className={s.kraj}>
    <p className={s.velik}>✓</p><p>Prošao ili prošla si sve kartice.</p>
    <button type="button" className={s.glavni} onClick={() => setRed(kartice.map((_, i) => i))}>Kreni ispočetka</button>
  </div>
  const [pojam, znacenje] = kartice[red[0]]
  const idi = zna => { setRed(zna ? red.slice(1) : [...red.slice(1), red[0]]); setOkrenuta(false) }
  return <div>
    <p className={s.brojac}>Još {red.length} od {kartice.length}</p>
    <button type="button" className={s.kartica} data-okrenuta={okrenuta} onClick={() => setOkrenuta(!okrenuta)}>
      {okrenuta ? <span><T>{znacenje}</T></span> : <strong><T>{pojam}</T></strong>}
      <small>{okrenuta ? 'Dodirni za pojam' : 'Reci značenje naglas, pa dodirni'}</small>
    </button>
    {okrenuta && <div className={s.red}>
      <button type="button" className={s.tihi} onClick={() => idi(false)}>Ponovi kasnije</button>
      <button type="button" className={s.glavni} onClick={() => idi(true)}>Znam</button>
    </div>}
  </div>
}
