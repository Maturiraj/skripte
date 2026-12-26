import { SOC_POGLAVLJA_META } from './meta'
export * from './meta'

const loaders = {
  'poglavlje-01': () => import('./poglavlje01'),
  'poglavlje-02': () => import('./poglavlje02'),
  'poglavlje-03': () => import('./poglavlje03'),
  'poglavlje-04': () => import('./poglavlje04'),
  'poglavlje-05': () => import('./poglavlje05'),
  'poglavlje-06': () => import('./poglavlje06'),
  'poglavlje-07': () => import('./poglavlje07'),
  'poglavlje-08': () => import('./poglavlje08'),
  'poglavlje-09': () => import('./poglavlje09'),
  'poglavlje-10': () => import('./poglavlje10'),
  'poglavlje-11': () => import('./poglavlje11'),
  'poglavlje-12': () => import('./poglavlje12'),
}

// chapters[id] vraća Promise s HTML-om i učitava datoteku tek pri prvom čitanju, pa
// `await SOC_RAZINA.chapters[id]` radi i na poslužitelju. Postojanje provjeravaj s
// Object.hasOwn, jer samo čitanje vrijednosti već pokreće učitavanje.
const chapters = Object.defineProperties({}, Object.fromEntries(
  Object.entries(loaders).map(([id, load]) => [id, { get: () => load().then((m) => m.html) }]),
))

export const SOC_RAZINA = {
  id: 'soc',
  label: 'Sociologija',
  poglavlja: SOC_POGLAVLJA_META,
  chapters,
}
