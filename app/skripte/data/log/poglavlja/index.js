import { spoji } from '../../../wiewers/lekcija/poglavlje'

// Svako se poglavlje učitava tek kad ga učenik otvori. Crteži su drugi argument: import('../../../wiewers/log/slike/l01')
export const UCITAJ = {
  'poglavlje-01': () => spoji(import('./l01')),
  'poglavlje-02': () => spoji(import('./l02')),
  'poglavlje-03': () => spoji(import('./l03')),
  'poglavlje-04': () => spoji(import('./l04')),
  'poglavlje-05': () => spoji(import('./l05')),
  'poglavlje-06': () => spoji(import('./l06')),
  'poglavlje-07': () => spoji(import('./l07')),
  'poglavlje-08': () => spoji(import('./l08')),
  'poglavlje-09': () => spoji(import('./l09')),
  'poglavlje-10': () => spoji(import('./l10')),
  'poglavlje-11': () => spoji(import('./l11')),
  'poglavlje-12': () => spoji(import('./l12')),
  'poglavlje-13': () => spoji(import('./l13')),
  'poglavlje-14': () => spoji(import('./l14')),
  'poglavlje-15': () => spoji(import('./l15')),
  'poglavlje-16': () => spoji(import('./l16')),
  'poglavlje-17': () => spoji(import('./l17')),
  'poglavlje-18': () => spoji(import('./l18')),
  'poglavlje-19': () => spoji(import('./l19')),
  'poglavlje-20': () => spoji(import('./l20')),
  'poglavlje-21': () => spoji(import('./l21')),
}
