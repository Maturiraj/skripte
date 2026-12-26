// Identitet i popis poglavlja Filozofije. Raspored kataloških stavki po poglavljima je u katalog.json.
// `implemented` je true tek kad poglavlje pokriva sve svoje stavke.
const P = (broj, cjelina, naslov, opis, implemented = false) => ({
  id: 'poglavlje-' + String(broj).padStart(2, '0'), broj, cjelina, naslov, opis, implemented,
})

export const PREDMET = {
  id: 'fil',
  obitelj: 'drustveni',
  boja: '#94a3b8',
  znak: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="88" fill="#151b24" stroke="#94a3b8" stroke-width="6"/><ellipse cx="100" cy="102" rx="38" ry="42" fill="none" stroke="#94a3b8" stroke-width="12"/><path d="M100 36v132" stroke="#94a3b8" stroke-width="12" stroke-linecap="round"/></svg>',
  uvod: 'Od pitanja o bitku do eseja: pojmovi, autori i argumenti s riješenim primjerima i vježbama prema katalogu.',
  izvor: { naziv: 'Ispitni katalog iz Filozofije, NCVVO', url: 'https://www.ncvvo.hr/wp-content/uploads/2026/09/FIL-2027.pdf' },
  cjeline: [
    { id: 'A', naslov: 'Postojanje i svijet' },
    { id: 'B', naslov: 'Spoznaja i znanje' },
    { id: 'C', naslov: 'Djelovanje i orijentacija' },
    { id: 'D', naslov: 'Društvo i politika (izborno područje 2027.)' },
    { id: 'E', naslov: 'Esej' },
  ],
  poglavlja: [
    P(1, 'A', 'Filozofsko pitanje i pojam', 'Svijet, priroda i čovjek, imanentno i transcendentno, problem univerzalija', true),
    P(2, 'A', 'Bitak, biće i postajanje', 'Bit, kretanje, mogućnost i zbiljnost, predsokratovci, dijalektika', true),
    P(3, 'A', 'Zbilja i pojava', 'Ideje i materija, idealizam i materijalizam, monizam, dualizam, pluralizam', true),
    P(4, 'A', 'Supstancija i uzročnost', 'Kategorije, četiri uzroka, svrha, Bog, Spinoza i Bošković', true),
    P(5, 'A', 'Sloboda i nužnost', 'Determinizam, volja i egzistencija od Hegela do Sartrea', true),
    P(6, 'B', 'Mišljenje, vjerovanje i opravdanje', 'Subjekt i objekt, znanje, dokaz, fundacionizam i koherentizam', true),
    P(7, 'B', 'Osjetila i razum', 'Empirizam i racionalizam, a priori i a posteriori, kvalitete', true),
    P(8, 'B', 'Skepticizam i granice spoznaje', 'Skeptici, Berkeley, Hume i Kantov obrat', true),
    P(9, 'B', 'Istina i mjerila istinitosti', 'Tri teorije istine, znanost, pozitivizam i Popper', true),
    P(10, 'B', 'Od problema do usporedbe autora', 'Kako raščlaniti spoznajni problem i usporediti odgovore', true),
    P(11, 'C', 'Dobro i smisao djelovanja', 'Vrijednosti, moral i etika, ljudska narav, grane etike', true),
    P(12, 'C', 'Vrlina i dobar život', 'Sokrat, Platon, Aristotel i helenističke škole', true),
    P(13, 'C', 'Dužnost i autonomija', 'Kant, maksime i imperativi, savjest, Rousseau', true),
    P(14, 'C', 'Posljedice i odgovornost', 'Bentham i Mill, korist, egoizam i altruizam', true),
    P(15, 'C', 'Relativizam i univerzalnost', 'Nietzsche, diskurzivna etika i Rawls', true),
    P(16, 'D', 'Čovjek i politička zajednica', 'Pojedinac i društvo, solidarnost, Platon i Aristotel', true),
    P(17, 'D', 'Država i društveni ugovor', 'Hobbes, Locke i Rousseau', true),
    P(18, 'D', 'Moć, vlast i legitimnost', 'Machiavelli, Arendt, vladavina prava, poretci i anarhizam', true),
    P(19, 'D', 'Pravednost i jednakost', 'Rawls, Marx, ljudska prava i feminizam'),
    P(20, 'D', 'Sloboda i zajedničko dobro', 'Liberalizam, konzervativizam, tolerancija, patriotizam'),
    P(21, 'E', 'Rekonstrukcija argumenta', 'Premise, zaključak i skrivene pretpostavke u tekstu'),
    P(22, 'E', 'Usporedba dvaju tekstova', 'Isti problem iz dviju teorija i izvor njihova neslaganja'),
    P(23, 'E', 'Teza, protuargument i odgovor', 'Vrednovanje teorije, obrazlaganje i rješenje problema'),
    P(24, 'E', 'Probni esej', 'Cijeli esej i samoprocjena po sastavnicama vrednovanja'),
  ],
}
