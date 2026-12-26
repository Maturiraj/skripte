'use client'
import DopunaPredmeta from '../shared/DopunaPredmeta'
import { PREDMET } from '../../data/soc-dopune/meta'
import { UCITAJ } from '../../data/soc-dopune/poglavlja'
import SociologijaViewer from './SociologijaViewer'

const dopuna = { PREDMET, UCITAJ }

export default function SociologijaPredmet(props) {
  return <DopunaPredmeta {...props} Osnova={SociologijaViewer} dopuna={dopuna} />
}
