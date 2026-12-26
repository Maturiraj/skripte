import { spoji } from '../../../wiewers/lekcija/poglavlje'

// Svako se poglavlje, zajedno sa svojim crtežima, učitava tek kad ga učenik otvori.
export const UCITAJ = {
  'poglavlje-01': () => spoji(import('./b01'), import('../../../wiewers/bio/slike/b01')),
}
