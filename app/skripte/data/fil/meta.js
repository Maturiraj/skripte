// Identitet i popis poglavlja Filozofije. Raspored kataloških stavki po poglavljima je u katalog.json.
// `implemented` je true tek kad poglavlje pokriva sve svoje stavke (vidi __tests__/skripte/filozofija.test.jsx).
const P = (broj, cjelina, naslov, opis, implemented = false) => ({
  id: 'poglavlje-' + String(broj).padStart(2, '0'), broj, cjelina, naslov, opis, implemented,
})

export const FIL_PREDMET = {
  predmet: 'fil',
  boja: '#94a3b8',
  znak: 'φ',
  uvod: 'Od pitanja o bitku do eseja: pojmovi, autori i argumenti s riješenim primjerima i vježbama prema katalogu.',
  izvor: ['Ispitni katalog iz Filozofije, NCVVO', 'https://www.ncvvo.hr/wp-content/uploads/2026/09/FIL-2027.pdf'],
}

export const FIL_CJELINE = [
  { id: 'A', naslov: 'Postojanje i svijet' },
  { id: 'B', naslov: 'Spoznaja i znanje' },
  { id: 'C', naslov: 'Djelovanje i orijentacija' },
  { id: 'D', naslov: 'Društvo i politika (izborno područje 2027.)' },
  { id: 'E', naslov: 'Esej' },
]

export const FIL_POGLAVLJA_META = [
  P(1, 'A', 'Filozofsko pitanje i pojam', 'Svijet, priroda i čovjek, imanentno i transcendentno, problem univerzalija', true),
  P(2, 'A', 'Bitak, biće i postajanje', 'Bit, kretanje, mogućnost i zbiljnost, predsokratovci, dijalektika', true),
  P(3, 'A', 'Zbilja i pojava', 'Ideje i materija, idealizam i materijalizam, monizam, dualizam, pluralizam', true),
  P(4, 'A', 'Supstancija i uzročnost', 'Kategorije, četiri uzroka, svrha, Bog, Spinoza i Bošković', true),
  P(5, 'A', 'Sloboda i nužnost', 'Determinizam, volja i egzistencija od Hegela do Sartrea', true),
  P(6, 'B', 'Mišljenje, vjerovanje i opravdanje', 'Subjekt i objekt, znanje, dokaz, fundacionizam i koherentizam', true),
  P(7, 'B', 'Osjetila i razum', 'Empirizam i racionalizam, a priori i a posteriori, kvalitete'),
  P(8, 'B', 'Skepticizam i granice spoznaje', 'Skeptici, Berkeley, Hume i Kantov obrat'),
  P(9, 'B', 'Istina i mjerila istinitosti', 'Tri teorije istine, znanost, pozitivizam i Popper'),
  P(10, 'B', 'Od problema do usporedbe autora', 'Kako raščlaniti spoznajni problem i usporediti odgovore'),
  P(11, 'C', 'Dobro i smisao djelovanja', 'Vrijednosti, moral i etika, ljudska narav, grane etike'),
  P(12, 'C', 'Vrlina i dobar život', 'Sokrat, Platon, Aristotel i helenističke škole'),
  P(13, 'C', 'Dužnost i autonomija', 'Kant, maksime i imperativi, savjest, Rousseau'),
  P(14, 'C', 'Posljedice i odgovornost', 'Bentham i Mill, korist, egoizam i altruizam'),
  P(15, 'C', 'Relativizam i univerzalnost', 'Nietzsche, diskurzivna etika i Rawls'),
  P(16, 'D', 'Čovjek i politička zajednica', 'Pojedinac i društvo, solidarnost, Platon i Aristotel'),
  P(17, 'D', 'Država i društveni ugovor', 'Hobbes, Locke i Rousseau'),
  P(18, 'D', 'Moć, vlast i legitimnost', 'Machiavelli, Arendt, vladavina prava, poretci i anarhizam'),
  P(19, 'D', 'Pravednost i jednakost', 'Rawls, Marx, ljudska prava i feminizam'),
  P(20, 'D', 'Sloboda i zajedničko dobro', 'Liberalizam, konzervativizam, tolerancija, patriotizam'),
  P(21, 'E', 'Rekonstrukcija argumenta', 'Premise, zaključak i skrivene pretpostavke u tekstu'),
  P(22, 'E', 'Usporedba dvaju tekstova', 'Isti problem iz dviju teorija i izvor njihova neslaganja'),
  P(23, 'E', 'Teza, protuargument i odgovor', 'Vrednovanje teorije, obrazlaganje i rješenje problema'),
  P(24, 'E', 'Probni esej', 'Cijeli esej i samoprocjena po sastavnicama vrednovanja'),
]
