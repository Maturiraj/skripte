import { ETIKA_POGLAVLJA } from '../data/etika/meta'
import { ETIKA_UCITAJ } from '../data/etika/index'

export const poglavlja = ETIKA_POGLAVLJA
// Vodič (broj 0) samo opisuje kako učiti; prvo poglavlje s gradivom je broj 1.
export const prvo = poglavlja.find((p) => p.broj === 1)
export const ucitajPrvo = async () => ({ html: (await ETIKA_UCITAJ[prvo.id]()).html })
