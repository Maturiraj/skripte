'use client'
import Skripta from '../lekcija/Skripta'
import { PREDMET as PIG } from '../../data/pig/meta'
import { UCITAJ as PIG_UCITAJ } from '../../data/pig/poglavlja'

const RAZINE = [{ predmet: PIG, ucitaj: PIG_UCITAJ }]

export default function Prikaz(props) {
  return <Skripta {...props} razine={RAZINE} />
}
