// Svako se poglavlje učitava tek kad ga učenik otvori.
export const FIL_UCITAJ = {
  'poglavlje-01': () => import('./f01'),
  'poglavlje-02': () => import('./f02'),
  'poglavlje-03': () => import('./f03'),
  'poglavlje-04': () => import('./f04'),
  'poglavlje-05': () => import('./f05'),
  'poglavlje-06': () => import('./f06'),
}
