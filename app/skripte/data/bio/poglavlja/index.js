import { spoji } from '../../../wiewers/lekcija/poglavlje'

// Svako se poglavlje, zajedno sa svojim crtežima, učitava tek kad ga učenik otvori.
export const UCITAJ = {
  'poglavlje-01': () => spoji(import('./b01'), import('../../../wiewers/bio/slike/b01')),
  'poglavlje-02': () => spoji(import('./b02'), import('../../../wiewers/bio/slike/b02')),
  'poglavlje-03': () => spoji(import('./b03'), import('../../../wiewers/bio/slike/b03')),
  'poglavlje-04': () => spoji(import('./b04'), import('../../../wiewers/bio/slike/b04')),
  'poglavlje-05': () => spoji(import('./b05'), import('../../../wiewers/bio/slike/b05')),
  'poglavlje-06': () => spoji(import('./b06'), import('../../../wiewers/bio/slike/b06')),
  'poglavlje-07': () => spoji(import('./b07'), import('../../../wiewers/bio/slike/b07')),
  'poglavlje-08': () => spoji(import('./b08'), import('../../../wiewers/bio/slike/b08')),
  'poglavlje-09': () => spoji(import('./b09'), import('../../../wiewers/bio/slike/b09')),
  'poglavlje-10': () => spoji(import('./b10'), import('../../../wiewers/bio/slike/b10')),
}
