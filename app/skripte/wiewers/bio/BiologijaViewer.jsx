'use client'
import Skripta from '../lekcija/Skripta'
import { PREDMET } from '../../data/bio/meta'
import { UCITAJ } from '../../data/bio/poglavlja'

const RAZINE = [{ predmet: PREDMET, ucitaj: UCITAJ }]

export default function BiologijaViewer(props) {
  return <Skripta {...props} razine={RAZINE} />
}
