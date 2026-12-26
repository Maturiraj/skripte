'use client'
import { useEffect, useState } from 'react'
import Lekcija from './Lekcija'
import Okvir from './Okvir'

/** Prvo poglavlje za gosta. Tekst stiže s poslužitelja, a crteži se učitavaju u pregledniku.
 * Izravan uvoz po predmetu (wiewers/<predmet>/Prvo<Predmet>.jsx) zadaje `ucitaj`; putanja složena od varijable ruši produkcijski build. */
export default function PrvoPoglavlje({ predmet, poglavlje, ucitaj }) {
  const [slike, setSlike] = useState({})
  useEffect(() => {
    let vrijedi = true
    ucitaj[poglavlje.id]().then(p => { if (vrijedi) setSlike(p.slike) }, () => {})
    return () => { vrijedi = false }
  }, [ucitaj, poglavlje.id])
  return <Okvir predmet={predmet}><Lekcija predmet={predmet} p={{ ...poglavlje, slike }} /></Okvir>
}
