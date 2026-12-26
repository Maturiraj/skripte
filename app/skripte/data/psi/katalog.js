/**
 * Ispitni katalog iz Psihologije za državnu maturu 2026./2027. (NCVVO).
 * https://www.ncvvo.hr/wp-content/uploads/2026/09/PSI-2027.pdf
 * sha256 7fc9d159c00d0e033d7cc47baeb7e7a7648c4b723d8db7fddbd7949a440ab8ab
 *
 * Popis razrađenih ishoda (tablice 1–3) služi za provjeru pokrivenosti: svako
 * poglavlje u polju "katalog" navodi oznake ishoda koje obrađuje, a test
 * __tests__/skripte/psihologija.test.jsx pada ako neki ishod ostane bez poglavlja.
 * Oznake (A1, B1, C1…) su naše; katalog ishode navodi redom, bez oznaka.
 */
export const PSI_ISPIT = {
  skolskaGodina: '2026./2027.',
  trajanjeMin: 90,
  zadataka: 44,
  bodova: 54,
  // [višestruki izbor, kratki odgovor, produženi odgovor] — broj zadataka, tablica 4
  potpodrucja: {
    'Znanstveno određenje psihologije': { podrucje: 'A', zadatci: [4, 1, 1], bodovi: 8 },
    'Kognitivni procesi': { podrucje: 'B', zadatci: [6, 2, 1], bodovi: 11 },
    'Afektivni i konativni procesi': { podrucje: 'B', zadatci: [4, 2, 1], bodovi: 9 },
    'Individualne razlike': { podrucje: 'B', zadatci: [7, 4, 1], bodovi: 14 },
    'Socijalna psihologija': { podrucje: 'C', zadatci: [6, 3, 1], bodovi: 12 },
  },
}

export const PSI_ISHODI = {
  // Područje A — znanstveno-istraživački pristup
  A1: 'predmet istraživanja psihologije',
  A2: 'znanstvena i neznanstvena tumačenja ponašanja i doživljavanja',
  A3: 'područja rada psihologa i važnost psihologije',
  A4: 'osnovna obilježja metoda istraživanja',
  A5: 'jednostavni koncept istraživanja i etička načela',
  A6: 'kritički osvrt na psihologijska istraživanja',
  A7: 'nacrt jednostavnoga psihologijskog istraživanja',

  // Područje B — ja: kognitivni procesi
  B1: 'načela perceptivne organizacije, percepcija dubine i gibanja',
  B2: 'nastanak i funkcije percepcije, čimbenici koji na nju utječu',
  B3: 'proces i vrste pamćenja',
  B4: 'proces i uzroci zaboravljanja',
  B5: 'strategije poboljšavanja pamćenja',
  B6: 'načela metoda učenja i njihova primjena',
  // afektivni i konativni procesi
  B7: 'vrste i sastavnice emocija, čimbenici koji na njih utječu',
  B8: 'primjena znanja o emocijama na svakodnevne situacije',
  B9: 'utjecaj emocija na druge psihičke procese i ponašanje',
  B10: 'vrste motiva i motivacije, povezanost s ponašanjem',
  B11: 'stres i frustracija: pojam, fiziološka osnova, uzroci',
  B12: 'primjena znanja o stresu i frustraciji',
  B13: 'načini nošenja sa stresom i frustracijom',
  // individualne razlike
  B14: 'pojam, raspodjela i razlike u inteligenciji',
  B15: 'razvoj fluidne i kristalizirane inteligencije',
  B16: 'biološki, okolinski i kulturalni čimbenici inteligencije',
  B17: 'modeli inteligencije: Spearman, Cattell, Thurstone, Sternberg, Gardner',
  B18: 'pojam ličnosti i činitelji koji je oblikuju',
  B19: 'teorijski pristupi ličnosti',
  B20: 'tehnike za ispitivanje ličnosti',
  B21: 'osnovni psihički poremećaji i načini liječenja',
  B22: 'očuvanje mentalnoga zdravlja i psihička dobrobit',
  B23: 'destigmatizacija osoba s psihičkim oboljenjima',
  B24: 'uloga nasljednih i okolinskih čimbenika u razvoju',
  B25: 'kognitivni, emocionalni i socijalni razvoj u razvojnim razdobljima',
  B26: 'faze kognitivnoga razvoja prema Piagetu',
  B27: 'razvoj pojma o sebi i njegove sastavnice',
  B28: 'stilovi roditeljstva i teorije učenja u odgoju',

  // Područje C — ja i drugi
  C1: 'socijalna percepcija: neverbalna komunikacija, dojam, atribucija, implicitne teorije',
  C2: 'uloga socijalne percepcije u ponašanju prema drugima',
  C3: 'nastanak stavova, stereotipa, predrasuda i diskriminacije',
  C4: 'sastavnice stava i predrasude',
  C5: 'utjecaj stavova na selektivnost percepcije, pamćenja i rasuđivanja',
  C6: 'stavovi i ponašanje, samoispunjavajuće proročanstvo',
  C7: 'smanjenje stereotipa, predrasuda i diskriminacije',
  C8: 'nastanak sukoba na individualnoj i grupnoj razini',
  C9: 'skladniji odnosi i suradnja',
  C10: 'socijalna i emocionalna inteligencija',
  C11: 'obilježja grupe',
  C12: 'učinci socijalnih utjecaja na ponašanje',
  C13: 'marketinške, medijske i političke poruke',
  C14: 'čimbenici otpornosti na pritisak',
  C15: 'primjena istraživanja o otpornosti na pritisak',
  C16: 'prosocijalno ponašanje',
  C17: 'čimbenici prosocijalnoga ponašanja',
  C18: 'važnost prosocijalnoga ponašanja za solidarnost',
  C19: 'primjeri prosocijalnoga ponašanja prema drugima i drugačijima',
}
