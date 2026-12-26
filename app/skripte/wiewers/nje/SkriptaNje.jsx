'use client'
import Skripta from '../lekcija/Skripta'
import { PREDMET as NJEA } from '../../data/nje-a/meta'
import { UCITAJ as NJEA_UCITAJ } from '../../data/nje-a/poglavlja'

const RAZINE = [{ predmet: NJEA, ucitaj: NJEA_UCITAJ }]

export default function Prikaz(props) {
  return <Skripta {...props} razine={RAZINE} />
}
