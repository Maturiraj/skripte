import { spoji } from '../../../wiewers/lekcija/poglavlje'

// Poglavlje se učitava tek kad ga učenik otvori.
export const UCITAJ = {
  'dopuna-01': () => spoji(import('./d01')),
  'dopuna-02': () => spoji(import('./d02')),
  'dopuna-03': () => spoji(import('./d03')),
  'dopuna-04': () => spoji(import('./d04')),
  'dopuna-05': () => spoji(import('./d05')),
  'dopuna-06': () => spoji(import('./d06')),
}
