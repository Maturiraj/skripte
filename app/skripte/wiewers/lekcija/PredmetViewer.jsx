'use client'
import { useEffect, useState } from 'react'
import Lekcija from './Lekcija'
import Okvir from './Okvir'
import { temaPredmeta } from './tema'
import Znak from './Znak'
import s from './lekcija.module.css'

/**
 * Popis poglavlja i čitanje odabranog.
 * `predmet` je PREDMET iz meta.js predmeta, a `ucitaj` funkcije iz poglavlja/index.js.
 */
export default function PredmetViewer(props) {
  return <Okvir predmet={props.predmet}><Sadrzaj {...props} /></Okvir>
}

function Sadrzaj({ predmet, ucitaj, subject, onBack, chapter }) {
  const { uvod, izvor, cjeline, poglavlja } = predmet
  const [odabrano, setOdabrano] = useState(chapter || null)
  const [ucitano, setUcitano] = useState({})
  const [pokusaj, setPokusaj] = useState(0)
  const gotova = poglavlja.filter(m => m.implemented)
  const m = gotova.find(x => x.id === odabrano)
  const p = m && ucitano[m.id]

  useEffect(() => {
    if (!m || (p && p !== 'greska')) return
    let vrijedi = true
    ucitaj[m.id]().then(
      sadrzaj => { if (vrijedi) setUcitano(u => ({ ...u, [m.id]: { ...sadrzaj, id: m.id } })) },
      () => { if (vrijedi) setUcitano(u => ({ ...u, [m.id]: 'greska' })) })
    return () => { vrijedi = false }
    // p namjerno nije ovisnost: pogreška se ponavlja samo na zahtjev.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m?.id, pokusaj, ucitaj])

  const otvori = id => { setOdabrano(id); window.scrollTo?.(0, 0) }

  if (m) {
    if (p === 'greska') return <div className={s.poruka} role="alert"><p>Poglavlje se nije učitalo. Provjeri vezu i pokušaj ponovno.</p>
      <button type="button" className={s.glavni} onClick={() => setPokusaj(pokusaj + 1)}>Učitaj ponovno</button></div>
    if (!p) return <p className={s.poruka} role="status">Učitavam poglavlje…</p>
    const i = gotova.indexOf(m)
    return <Lekcija key={m.id} predmet={predmet} p={p} onBack={() => otvori(null)}
      prev={gotova[i - 1]} next={gotova[i + 1]} onOtvori={otvori} />
  }

  return (
    <div className={s.lekcija}>
      <header className={s.naslovnica}>
        <div>
          <button type="button" className={s.natrag} onClick={onBack}>← Sve skripte</button>
          <p className={s.oznaka}>Matura 2026./2027.</p>
          <h1>{subject.name}</h1>
          <p className={s.uvod}>{uvod}</p>
          <a className={s.izvor} href={izvor.url} target="_blank" rel="noopener noreferrer">{izvor.naziv}</a>
        </div>
        <Znak svg={temaPredmeta(predmet).znak} />
      </header>
      {cjeline.map(c => <section key={c.id} className={s.cjelina}>
        <h2>{c.naslov}</h2>
        <ol>{poglavlja.filter(x => x.cjelina === c.id).map(x => <li key={x.id}>
          {x.implemented
            ? <button type="button" onClick={() => otvori(x.id)}><i>{x.broj}</i><span><strong>{x.naslov}</strong><small>{x.opis}</small></span></button>
            : <div><i>{x.broj}</i><span><strong>{x.naslov}</strong><small>U pripremi · {x.opis}</small></span></div>}
        </li>)}</ol>
      </section>)}
    </div>
  )
}
