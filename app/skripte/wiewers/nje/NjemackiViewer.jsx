'use client'
import PredmetViewer from '../lekcija/PredmetViewer'
import { PREDMET } from '../../data/nje/meta'
import { UCITAJ } from '../../data/nje/poglavlja'

export default function NjemackiViewer(props) {
  return <PredmetViewer {...props} predmet={PREDMET} ucitaj={UCITAJ} />
}
