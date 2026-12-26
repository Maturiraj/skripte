// Popis poglavlja bez teksta: tekst se učitava tek kad se poglavlje otvori.

// Prvi rok 2027. Ovo je jedino mjesto s datumom ispita.
export const SOC_PRVI_ROK = { datum: '2027-06-04', tekst: '4. 6. 2027.' }

export const SOC_NCVVO_KATALOG = 'https://www.ncvvo.hr/wp-content/uploads/2025/09/SOC-2026.pdf'

const p = (broj, kategorija, naslov, opis) => ({
  id: `poglavlje-${String(broj).padStart(2, '0')}`, broj, kategorija, naslov, opis, implemented: true,
})

export const SOC_POGLAVLJA_META = [
  p(1, 'Sociološka imaginacija', 'Sociološka imaginacija', 'Mills · Durkheim · Weber · perspektive · pojmovnik'),
  p(2, 'Sociološka imaginacija', 'Metode istraživanja', 'Anketa · eksperiment · promatranje · Kuhn · Merton'),
  p(3, 'Pojedinac i društvo', 'Razvoj društava', 'Tönnies · Bell · Castells · fordizam · demografska tranzicija'),
  p(4, 'Pojedinac i društvo', 'Kultura i devijantnost', 'Norme · subkulture · Merton · Becker · Lemert'),
  p(5, 'Pojedinac i društvo', 'Socijalizacija i identitet', 'Cooley · Mead · Goffman · status i uloge'),
  p(6, 'Stratifikacija', 'Stratifikacija i pokretljivost', 'Kaste i klase · Marx · Weber · Wright · mobilnost'),
  p(7, 'Stratifikacija', 'Siromaštvo i isključenost', 'Apsolutno i relativno siromaštvo · Townsend · Gans · Murray'),
  p(8, 'Institucije', 'Obitelj i brak', 'Parsons · Engels · Giddens · promjene obitelji'),
  p(9, 'Institucije', 'Obrazovanje i školstvo', 'Skriveni kurikulum · Bernstein · Bourdieu · etiketiranje'),
  p(10, 'Institucije', 'Religija i ideologija', 'Durkheim · Marx · Weber · sekularizacija · ideologije'),
  p(11, 'Analiza društva', 'Rad i ekonomija', 'Fordizam · otuđenost · Bell · Castells · Beck'),
  p(12, 'Analiza društva', 'Društvene promjene', 'Teorije promjena · modernizacija · urbanizacija'),
]
