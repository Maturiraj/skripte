import { sociologijaS01Html } from './poglavlje01'
import { sociologijaS02Html } from './poglavlje02'
import { sociologijaS03Html } from './poglavlje03'
import { sociologijaS04Html } from './poglavlje04'
import { sociologijaS05Html } from './poglavlje05'
import { sociologijaS06Html } from './poglavlje06'
import { sociologijaS07Html } from './poglavlje07'
import { sociologijaS08Html } from './poglavlje08'
import { sociologijaS09Html } from './poglavlje09'
import { sociologijaS10Html } from './poglavlje10'
import { sociologijaS11Html } from './poglavlje11'
import { sociologijaS12Html } from './poglavlje12'

export const SOC_POGLAVLJA_META = [
  {
    "id": "poglavlje-01",
    "broj": 1,
    "kategorija": "Temelji sociologije",
    "naslov": "Sociološka imaginacija",
    "opis": "Mills · Durkheim · Weber · Marx · metode istraživanja",
    "implemented": true
  },
  {
    "id": "poglavlje-02",
    "broj": 2,
    "kategorija": "Temelji sociologije",
    "naslov": "Metode istraživanja",
    "opis": "Uzorak · anketa · eksperiment · etika",
    "implemented": true
  },
  {
    "id": "poglavlje-03",
    "broj": 3,
    "kategorija": "Pojedinac i društvo",
    "naslov": "Razvoj društava",
    "opis": "Tradicionalna i moderna društva · urbanizacija",
    "implemented": true
  },
  {
    "id": "poglavlje-04",
    "broj": 4,
    "kategorija": "Pojedinac i društvo",
    "naslov": "Kultura i devijantnost",
    "opis": "Norme · vrijednosti · društvena kontrola",
    "implemented": true
  },
  {
    "id": "poglavlje-05",
    "broj": 5,
    "kategorija": "Pojedinac i društvo",
    "naslov": "Socijalizacija i identitet",
    "opis": "Uloge · identitet · agensi socijalizacije",
    "implemented": true
  },
  {
    "id": "poglavlje-06",
    "broj": 6,
    "kategorija": "Stratifikacija",
    "naslov": "Stratifikacija i pokretljivost",
    "opis": "Klase · slojevi · mobilnost",
    "implemented": true
  },
  {
    "id": "poglavlje-07",
    "broj": 7,
    "kategorija": "Stratifikacija",
    "naslov": "Siromaštvo i isključenost",
    "opis": "Nejednakost · životni standard · marginalizacija",
    "implemented": true
  },
  {
    "id": "poglavlje-08",
    "broj": 8,
    "kategorija": "Institucije",
    "naslov": "Obitelj i brak",
    "opis": "Srodstvo · brak · obiteljske promjene",
    "implemented": true
  },
  {
    "id": "poglavlje-09",
    "broj": 9,
    "kategorija": "Institucije",
    "naslov": "Obrazovanje i školstvo",
    "opis": "Funkcije škole · nejednakost prilika",
    "implemented": true
  },
  {
    "id": "poglavlje-10",
    "broj": 10,
    "kategorija": "Institucije",
    "naslov": "Religija i ideologija",
    "opis": "Vjerovanja · sekularizacija · ideologija",
    "implemented": true
  },
  {
    "id": "poglavlje-11",
    "broj": 11,
    "kategorija": "Analiza društva",
    "naslov": "Rad i ekonomija",
    "opis": "Podjela rada · tržište rada · nezaposlenost",
    "implemented": true
  },
  {
    "id": "poglavlje-12",
    "broj": 12,
    "kategorija": "Analiza društva",
    "naslov": "Društvene promjene",
    "opis": "Globalizacija · društveni pokreti · modernizacija",
    "implemented": true
  }
]

export const SOC_RAZINA = {
  id: 'soc',
  label: 'Sociologija',
  poglavlja: SOC_POGLAVLJA_META,
  chapters: {
    'poglavlje-01': sociologijaS01Html,
    'poglavlje-02': sociologijaS02Html,
    'poglavlje-03': sociologijaS03Html,
    'poglavlje-04': sociologijaS04Html,
    'poglavlje-05': sociologijaS05Html,
    'poglavlje-06': sociologijaS06Html,
    'poglavlje-07': sociologijaS07Html,
    'poglavlje-08': sociologijaS08Html,
    'poglavlje-09': sociologijaS09Html,
    'poglavlje-10': sociologijaS10Html,
    'poglavlje-11': sociologijaS11Html,
    'poglavlje-12': sociologijaS12Html,
  },
}

export { sociologijaS01Html as SOC_CH01_HTML }
