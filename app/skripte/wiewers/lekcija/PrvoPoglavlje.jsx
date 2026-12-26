'use client'
import { useEffect, useState } from 'react'
import Lekcija from './Lekcija'
import Okvir from './Okvir'

/** Prvo poglavlje za gosta. Tekst stiže s poslužitelja, a crteži se učitavaju u pregledniku. */
export default function PrvoPoglavlje({ predmet, poglavlje }) {
  const [slike, setSlike] = useState({})
  useEffect(() => {
    let vrijedi = true
    import(`../../data/${predmet.id}/poglavlja/index.js`).then(({ UCITAJ }) => UCITAJ[poglavlje.id]())
      .then(p => { if (vrijedi) setSlike(p.slike) }, () => {})
    return () => { vrijedi = false }
  }, [predmet.id, poglavlje.id])
  return <Okvir predmet={predmet}><Lekcija predmet={predmet} p={{ ...poglavlje, slike }} /></Okvir>
}
