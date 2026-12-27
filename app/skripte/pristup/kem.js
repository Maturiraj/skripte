import { chemistryModules } from '../data/kem/modules'
import { KEM_POGLAVLJA_META } from '../data/kem/skripta/meta'
import { loadPoglavlje } from '../data/kem/skripta/load'
import { strukturirano } from './strukturirano'

// Na popisu su najprije K01–K20, zatim starija poglavlja iz modula, kao i u KemijaVieweru.
export const poglavlja = [...KEM_POGLAVLJA_META, ...strukturirano(chemistryModules).poglavlja]
export const prvo = poglavlja[0]
export const ucitajPrvo = async () => ({ html: await loadPoglavlje(prvo.id) })
