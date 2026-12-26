import { spoji } from '../../../wiewers/lekcija/poglavlje'

// Svako se poglavlje, zajedno sa svojim crtežima, učitava tek kad ga učenik otvori.
export const UCITAJ = {
  'poglavlje-01': () => spoji(import('./b01'), import('../../../wiewers/bio/slike/b01')),
  'poglavlje-02': () => spoji(import('./b02'), import('../../../wiewers/bio/slike/b02')),
  'poglavlje-03': () => spoji(import('./b03'), import('../../../wiewers/bio/slike/b03')),
  'poglavlje-04': () => spoji(import('./b04'), import('../../../wiewers/bio/slike/b04')),
  'poglavlje-05': () => spoji(import('./b05'), import('../../../wiewers/bio/slike/b05')),
}
