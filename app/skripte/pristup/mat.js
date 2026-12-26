import { MAT_VISA_POGLAVLJA_META } from '../data/mat/visa/meta'
import { MAT_NIZA_POGLAVLJA_META } from '../data/mat/niza/meta'

export const poglavlja = [
  ...MAT_VISA_POGLAVLJA_META.map((p) => ({ ...p, level: 'visa', razina: 'A' })),
  ...MAT_NIZA_POGLAVLJA_META.map((p) => ({ ...p, level: 'niza', razina: 'B' })),
].filter((p) => p.implemented)
export const prvo = poglavlja.find((p) => p.broj === 1)
export const ucitajPrvo = async () => ({ html: (await import('../data/mat/visa/p01')).html })
