'use client'
import PredmetViewer from '../lekcija/PredmetViewer'
import { BIO_CJELINE, BIO_POGLAVLJA_META } from '../../data/bio/meta'
import { BIO_UCITAJ } from '../../data/bio/poglavlja'
import { SLIKE, Znak } from './slike'

export const BOJA = '#2dd4bf'

export default function BiologijaViewer(props) {
  return <PredmetViewer {...props} predmet="bio" meta={BIO_POGLAVLJA_META} cjeline={BIO_CJELINE} ucitaj={BIO_UCITAJ}
    slike={SLIKE} boja={BOJA} Znak={Znak}
    uvod="Od stanice do ekosustava, s crtežima koje možeš istraživati, riješenim primjerima i vježbama prema katalogu."
    izvor={['Ispitni katalog iz Biologije, NCVVO', 'https://www.ncvvo.hr/wp-content/uploads/2026/09/BIO-2027.pdf']} />
}
