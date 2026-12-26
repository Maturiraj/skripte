import { ENG_VISA_POGLAVLJA_META } from '../data/eng/visa/meta'
import { ENG_NIZA_POGLAVLJA_META } from '../data/eng/niza/meta'

export const poglavlja = [
  ...ENG_VISA_POGLAVLJA_META.map((p) => ({ ...p, level: 'visa', razina: 'A' })),
  ...ENG_NIZA_POGLAVLJA_META.map((p) => ({ ...p, level: 'niza', razina: 'B' })),
].filter((p) => p.implemented)
export const prvo = poglavlja.find((p) => p.broj === 1)
export const ucitajPrvo = async () => ({ html: (await import('../data/eng/visa/poglavlje01')).html })
