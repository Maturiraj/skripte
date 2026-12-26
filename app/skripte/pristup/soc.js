import { SOC_RAZINA, ucitajPoglavlje } from '../data/sociologija'

export const poglavlja = SOC_RAZINA.poglavlja.filter((p) => p.implemented)
export const prvo = poglavlja[0]
export const ucitajPrvo = async () => ({ html: await ucitajPoglavlje(prvo.id) })
