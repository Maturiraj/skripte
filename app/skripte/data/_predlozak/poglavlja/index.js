import { spoji } from '../../../wiewers/lekcija/poglavlje'

// Svako se poglavlje učitava tek kad ga učenik otvori. Crteži su drugi, neobvezan argument.
export const UCITAJ = {
  'poglavlje-01': () => spoji(import('./p01')),
}
