'use client'
import PredmetViewer from '../lekcija/PredmetViewer'
import { PREDMET } from '../../data/fil/meta'
import { UCITAJ } from '../../data/fil/poglavlja'

export default function FilozofijaViewer(props) {
  return <PredmetViewer {...props} predmet={PREDMET} ucitaj={UCITAJ} />
}
