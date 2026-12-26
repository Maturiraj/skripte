'use client'
import { useState } from 'react'
import { Koraci, T } from './Tekst'
import { Pitanje } from './Zadaci'
import s from './lekcija.module.css'

export function Tablica({ t, usporedba }) {
  return <div className={s.tablica} data-usporedba={usporedba || undefined} tabIndex={0} role="region" aria-label={t.naslov || t.zaglavlje.filter(Boolean).join(', ')}>
    <table>
      {t.naslov && <caption>{t.naslov}</caption>}
      <thead><tr>{t.zaglavlje.map((z, i) => <th key={i} scope="col">{z}</th>)}</tr></thead>
      <tbody>{t.redci.map((r, i) => <tr key={i}>{r.map((c, j) => j ? <td key={j} data-stupac={t.zaglavlje[j]}><T>{c}</T></td> : <th key={j} scope="row"><T>{c}</T></th>)}</tr>)}</tbody>
    </table>
  </div>
}

function Otkrij({ gumb, children }) {
  const [otvoren, setOtvoren] = useState(false)
  return otvoren ? children : <button type="button" className={s.tihi} onClick={() => setOtvoren(true)}>{gumb}</button>
}

const Primjer = ({ p }) => <section className={s.primjer} id={p.id}>
  <h4>Riješeni primjer</h4><p><T>{p.q}</T></p>
  <Otkrij gumb="Pokaži postupak"><Koraci koraci={p.koraci} odgovor={p.odgovor} /></Otkrij>
</section>

export const Formula = ({ f }) => <section className={s.formula}>
  <h4>{f.naziv}</h4>
  <p className={s.izraz}>{f.izraz}</p>
  {f.velicine?.length > 0 && <dl>{f.velicine.map(([znak, opis, jedinica]) => <div key={znak}><dt>{znak}</dt><dd><T>{opis}</T>{jedinica && <span> [{jedinica}]</span>}</dd></div>)}</dl>}
  {f.uvjet && <p className={s.uvjet}><b>Vrijedi:</b> <T>{f.uvjet}</T></p>}
</section>

const POKUS = [['cilj', 'Cilj'], ['hipoteza', 'Hipoteza'], ['nezavisna', 'Mijenjamo'], ['zavisna', 'Mjerimo'], ['kontrola', 'Kontrola'], ['stalno', 'Držimo stalnim']]
const Pokus = ({ p }) => <section className={s.pokus}>
  <h4>Pokus: {p.naslov}</h4>
  <dl className={s.popis}>{POKUS.filter(([k]) => p[k]).map(([k, ime]) => <div key={k}><dt>{ime}</dt><dd><T>{p[k]}</T></dd></div>)}</dl>
  <ol className={s.koraci}>{p.postupak.map(k => <li key={k}><T>{k}</T></li>)}</ol>
  <Otkrij gumb="Pokaži rezultat i zaključak"><p><b>Rezultat:</b> <T>{p.rezultat}</T></p><p><b>Zaključak:</b> <T>{p.zakljucak}</T></p></Otkrij>
</section>

const Vrijeme = ({ v }) => <ol className={s.vrijeme}>{v.map(([godina, naslov, tekst]) =>
  <li key={godina + naslov}><small>{godina}</small><b><T>{naslov}</T></b><p><T>{tekst}</T></p></li>)}</ol>

const Autor = ({ a }) => <section className={s.osoba}>
  <h4>{a.ime}{a.razdoblje && <small>{a.razdoblje}</small>}</h4>
  <p><T>{a.teza}</T></p>
  <dl className={s.popis}>
    {a.djelo && <div><dt>Djelo</dt><dd><T>{a.djelo}</T></dd></div>}
    {a.pojmovi?.length > 0 && <div><dt>Pojmovi</dt><dd>{a.pojmovi.join(', ')}</dd></div>}
    {a.prigovor && <div><dt>Prigovor</dt><dd><T>{a.prigovor}</T></dd></div>}
  </dl>
</section>

function Izvor({ i, slike }) {
  const Slika = i.slika && slike[i.slika]
  return <figure className={s.izvornik}>
    <h4>{i.naslov}</h4>
    {i.tekst && <blockquote lang={i.jezik}><T>{i.tekst}</T></blockquote>}
    {Slika && <Slika />}
    {i.tablica && <Tablica t={i.tablica} />}
    <figcaption>{i.podrijetlo}</figcaption>
    {i.pitanja?.map(([q, odgovor]) => <div key={q} className={s.uzIzvor}><p><b><T>{q}</T></b></p><Otkrij gumb="Pokaži odgovor"><p><T>{odgovor}</T></p></Otkrij></div>)}
  </figure>
}

const Obrazac = ({ o }) => <section className={s.formula}>
  <h4>{o.naziv}</h4>
  <p className={s.izraz} lang={o.jezik}>{o.oblik}</p>
  <p><T>{o.uporaba}</T></p>
  <ul className={s.primjeri}>{o.primjeri.map(([r, prijevod]) => <li key={r}><span lang={o.jezik}><T>{r}</T></span><small>{prijevod}</small></li>)}</ul>
  {o.pazi && <p className={s.uvjet}><b>Pazi:</b> <T>{o.pazi}</T></p>}
</section>

const DJELO = [['razdoblje', 'Razdoblje'], ['vrsta', 'Vrsta'], ['tema', 'Tema'], ['mjesto', 'Mjesto i vrijeme'], ['pripovjedac', 'Pripovjedač'], ['kompozicija', 'Kompozicija']]
const Djelo = ({ d }) => <section className={s.osoba}>
  <h4><em>{d.naslov}</em><small>{d.autor}{d.godina && ', ' + d.godina}</small></h4>
  <dl className={s.popis}>{DJELO.filter(([k]) => d[k]).map(([k, ime]) => <div key={k}><dt>{ime}</dt><dd><T>{d[k]}</T></dd></div>)}
    {d.likovi?.map(([ime, opis]) => <div key={ime}><dt>{ime}</dt><dd><T>{opis}</T></dd></div>)}</dl>
</section>

export default function Blok({ b, slike }) {
  const [[vrsta, v]] = Object.entries(b)
  switch (vrsta) {
    case 'p': return <p><T>{v}</T></p>
    case 'slika': { const Slika = slike[v]; return <figure className={s.slika}>{Slika ? <Slika /> : <p className={s.brojac}>Učitavam crtež…</p>}<figcaption><T>{b.opis}</T></figcaption></figure> }
    case 'kljuc': return <aside className={s.kljuc}><b>{v[0]}</b><p><T>{v[1]}</T></p></aside>
    case 'savjet': return <aside className={s.savjet}><b>{v[0]}</b><p><T>{v[1]}</T></p></aside>
    case 'greske': return <aside className={s.greske}><b>Česte zabune</b><ul>{v.map(g => <li key={g}><T>{g}</T></li>)}</ul></aside>
    case 'tablica': return <Tablica t={v} />
    case 'usporedba': return <Tablica t={v} usporedba />
    case 'stil': return <Tablica t={{ zaglavlje: ['Sredstvo', 'Primjer', 'Učinak'], redci: v }} usporedba />
    case 'primjer': return <Primjer p={v} />
    case 'provjera': return <section className={s.provjera}><h4>Provjeri se</h4><Pitanje p={v} /></section>
    case 'formula': return <Formula f={v} />
    case 'pokus': return <Pokus p={v} />
    case 'vrijeme': return <Vrijeme v={v} />
    case 'autor': return <Autor a={v} />
    case 'izvor': return <Izvor i={v} slike={slike} />
    case 'obrazac': return <Obrazac o={v} />
    case 'djelo': return <Djelo d={v} />
    default: throw new Error('Nepoznat blok: ' + vrsta)
  }
}
