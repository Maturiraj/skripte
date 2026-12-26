'use client'
import DopunaPredmeta from '../shared/DopunaPredmeta'
import { PREDMET } from '../../data/kem-dopune/meta'
import { UCITAJ } from '../../data/kem-dopune/poglavlja'
import KemijaViewer from './KemijaViewer'

const dopuna = { PREDMET, UCITAJ }

export default function KemijaPredmet(props) {
  return <DopunaPredmeta {...props} Osnova={KemijaViewer} dopuna={dopuna} />
}
