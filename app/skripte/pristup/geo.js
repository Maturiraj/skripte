import { GEO_POGLAVLJA_META, geoPoglavljeHtml } from '../data/geo/index'

export const poglavlja = GEO_POGLAVLJA_META
export const prvo = poglavlja[0]
export const ucitajPrvo = async () => ({ html: geoPoglavljeHtml(prvo.id) })
