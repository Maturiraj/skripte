'use client'
import { useState } from 'react'
import PredmetViewer from './PredmetViewer'
import Okvir from './Okvir'
import s from './lekcija.module.css'

/** Ulaz u predmet. `razine` je popis { predmet, ucitaj }; izbor razine prikazuje se samo kad ih je više. */
export default function Skripta({ razine, level, ...props }) {
  const pocetna = razine.find(r => r.predmet.razina === level) || (razine.length === 1 ? razine[0] : null)
  const [odabrana, setOdabrana] = useState(pocetna)
  if (odabrana) return <PredmetViewer key={odabrana.predmet.id} {...props} {...odabrana} onBack={razine.length > 1 ? () => setOdabrana(null) : props.onBack} />
  return <Okvir predmet={razine[0].predmet}><div className={s.lekcija}>
    <button type="button" className={s.natrag} onClick={props.onBack}>← Sve skripte</button>
    <h1>{props.subject.name}</h1><p>Odaberi razinu.</p>
    <div className={s.red}>{razine.map(r => <button key={r.predmet.id} type="button" className={s.glavni} onClick={() => setOdabrana(r)}>{r.predmet.razina} razina</button>)}</div>
  </div></Okvir>
}
