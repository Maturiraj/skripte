import { spoji } from '../../../wiewers/lekcija/poglavlje'

// Svako se poglavlje učitava tek kad ga učenik otvori. Crteži su drugi argument: import('../../../wiewers/pig/slike/p01')
export const UCITAJ = {
  'poglavlje-01': () => spoji(import('./p01')),
  'poglavlje-02': () => spoji(import('./p02')),
  'poglavlje-03': () => spoji(import('./p03')),
  'poglavlje-04': () => spoji(import('./p04')),
  'poglavlje-05': () => spoji(import('./p05')),
  'poglavlje-06': () => spoji(import('./p06')),
  'poglavlje-07': () => spoji(import('./p07')),
  'poglavlje-08': () => spoji(import('./p08')),
  'poglavlje-09': () => spoji(import('./p09')),
  'poglavlje-10': () => spoji(import('./p10')),
  'poglavlje-11': () => spoji(import('./p11')),
  'poglavlje-12': () => spoji(import('./p12')),
  'poglavlje-13': () => spoji(import('./p13')),
  'poglavlje-14': () => spoji(import('./p14')),
  'poglavlje-15': () => spoji(import('./p15')),
  'poglavlje-16': () => spoji(import('./p16')),
  'poglavlje-17': () => spoji(import('./p17')),
  'poglavlje-18': () => spoji(import('./p18')),
  'poglavlje-19': () => spoji(import('./p19')),
  'poglavlje-20': () => spoji(import('./p20')),
  'poglavlje-21': () => spoji(import('./p21')),
  'poglavlje-22': () => spoji(import('./p22')),
  'poglavlje-23': () => spoji(import('./p23')),
}
