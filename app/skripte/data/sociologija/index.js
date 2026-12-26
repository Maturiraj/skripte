const POGLAVLJA = [
  ['Sociološka imaginacija', 'Sociološka imaginacija', 'Mills · Durkheim · Weber · Marx · tri perspektive'],
  ['Sociološka imaginacija', 'Metode istraživanja', 'Anketa · eksperiment · promatranje · pouzdanost i valjanost'],
  ['Pojedinac i društvo', 'Razvoj društava', 'Tönnies · Bell · Castells · demografska tranzicija · urbanizacija'],
  ['Pojedinac i društvo', 'Kultura i devijantnost', 'Simboli · norme · supkulture · Merton · Becker · Lemert'],
  ['Pojedinac i društvo', 'Socijalizacija i identitet', 'Cooley · Mead · Goffman · status i uloge'],
  ['Stratifikacija', 'Stratifikacija i pokretljivost', 'Ropstvo · kaste · staleži · klase · Marx · Weber · Wright'],
  ['Stratifikacija', 'Siromaštvo i isključenost', 'Apsolutno i relativno siromaštvo · Townsend · Gans · socijalna država'],
  ['Institucije', 'Obitelj i brak', 'Nuklearna i proširena obitelj · Parsons · Engels · Giddens'],
  ['Institucije', 'Obrazovanje i školstvo', 'Skriveni kurikulum · etiketiranje · Bernstein · Bourdieu'],
  ['Institucije', 'Religija i ideologija', 'Sveto i profano · protestantska etika · sekularizacija · ideologije'],
  ['Analiza društva', 'Rad i ekonomija', 'Tejlorizam · fordizam · otuđenost · postindustrijsko društvo · globalizacija'],
  ['Analiza društva', 'Društvene promjene', 'Teorije promjena · modernizacija · urbanizacija · održivi razvoj'],
]

export const SOC_POGLAVLJA_META = POGLAVLJA.map(([kategorija, naslov, opis], i) => ({
  id: 'poglavlje-' + String(i + 1).padStart(2, '0'),
  broj: i + 1,
  kategorija,
  naslov,
  opis,
  implemented: true,
}))

// Jedno poglavlje ima oko 230 KB, pa se učitava tek kad ga učenik otvori.
const UCITAJ = {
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

/** Vraća cijeli HTML poglavlja. */
export async function ucitajPoglavlje(id) {
  return (await UCITAJ[id]()).default
}

export const SOC_RAZINA = {
  id: 'soc',
  label: 'Sociologija',
  poglavlja: SOC_POGLAVLJA_META,
}
