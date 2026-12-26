'use client'
import PredmetViewer from '../lekcija/PredmetViewer'
import { PREDMET } from '../../data/bio/meta'
import { UCITAJ } from '../../data/bio/poglavlja'

export default function BiologijaViewer(props) {
  return <PredmetViewer {...props} predmet={PREDMET} ucitaj={UCITAJ} />
}
