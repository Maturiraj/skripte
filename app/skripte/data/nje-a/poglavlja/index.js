import { spoji } from '../../../wiewers/lekcija/poglavlje'

// Svako se poglavlje učitava tek kad ga učenik otvori. Crteži su drugi argument: import('../../../wiewers/nje-a/slike/n01')
export const UCITAJ = {
  'poglavlje-01': () => spoji(import('./n01')),
  'poglavlje-02': () => spoji(import('./n02')),
  'poglavlje-03': () => spoji(import('./n03')),
  'poglavlje-04': () => spoji(import('./n04')),
  'poglavlje-05': () => spoji(import('./n05')),
  'poglavlje-06': () => spoji(import('./n06')),
  'poglavlje-07': () => spoji(import('./n07')),
  'poglavlje-08': () => spoji(import('./n08')),
  'poglavlje-09': () => spoji(import('./n09')),
  'poglavlje-10': () => spoji(import('./n10')),
  'poglavlje-11': () => spoji(import('./n11')),
  'poglavlje-12': () => spoji(import('./n12')),
  'poglavlje-13': () => spoji(import('./n13')),
  'poglavlje-14': () => spoji(import('./n14')),
  'poglavlje-15': () => spoji(import('./n15')),
  'poglavlje-16': () => spoji(import('./n16')),
  'poglavlje-17': () => spoji(import('./n17')),
  'poglavlje-18': () => spoji(import('./n18')),
  'poglavlje-19': () => spoji(import('./n19')),
  'poglavlje-20': () => spoji(import('./n20')),
  'poglavlje-21': () => spoji(import('./n21')),
  'poglavlje-22': () => spoji(import('./n22')),
}
