'use client'
import PredmetViewer from '../lekcija/PredmetViewer'
import { FIL_CJELINE, FIL_POGLAVLJA_META, FIL_PREDMET } from '../../data/fil/meta'
import { FIL_UCITAJ } from '../../data/fil/poglavlja'

const Znak = () => <svg viewBox="0 0 100 100" width="100%" height="100%"><text x="50" y="72" textAnchor="middle" fontSize="80" fill="currentColor">{FIL_PREDMET.znak}</text></svg>

export default function FilozofijaViewer(props) {
  return <PredmetViewer {...props} {...FIL_PREDMET} Znak={Znak} meta={FIL_POGLAVLJA_META} cjeline={FIL_CJELINE} ucitaj={FIL_UCITAJ} />
}
