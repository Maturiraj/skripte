// Izradila skripta wiewers/lekcija/napravi.mjs iz plana PIG. Smije se mijenjati.
// implemented postavi na true tek kad poglavlje prođe provjeri.mjs. Opis je jedna rečenica za učenika.
const P = (broj, cjelina, naslov, opis, implemented = false, ostalo = {}) => ({
  id: 'poglavlje-' + String(broj).padStart(2, '0'), broj, cjelina, naslov, opis, implemented, ...ostalo,
})

export const PREDMET = {
  id: 'pig',
  obitelj: 'drustveni',
  boja: '#fda4af',
  znak: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="84" fill="#0e1220" stroke="#fda4af" stroke-width="8"/><text x="100" y="134" text-anchor="middle" font-family="Georgia,serif" font-size="96" fill="#fda4af">🏛</text></svg>',
  uvod: 'Institucije, izbori, tržište i građanska prava, s riješenim primjerima i vježbama prema katalogu. Propisi i podaci imaju naveden datum provjere.',
  izvor: { naziv: 'Ispitni katalog, NCVVO', url: 'https://www.ncvvo.hr/wp-content/uploads/2026/09/PIG-2027.pdf' },
  cjeline: [
    { id: 'A', naslov: 'Politička pismenost' },
    { id: 'B', naslov: 'Ekonomska pismenost' },
    { id: 'C', naslov: 'Civilno društvo' },
    { id: 'D', naslov: 'Primjena' },
  ],
  poglavlja: [
    P(1, 'A', 'Politika, moć i legitimnost', 'Politika kao uređenje zajednice, političko djelovanje, moć, vlast i autoritet.', true),
    P(2, 'A', 'Država, suverenitet i ustav', 'Obilježja države, Ustav i put Hrvatske do samostalnosti.', true),
    P(3, 'A', 'Politički sustavi i oblici države', 'Demokracija i nedemokratski poretci, monarhija i republika, unitarne i složene države.', true),
    P(4, 'A', 'Stranke, ideologije i politički subjekti', 'Stranke, udruge, građani, referendum i peticija.', true),
    P(5, 'A', 'Izbori i izborni sustavi', 'Biračko pravo, izborni sustavi i izbori u Hrvatskoj.', true),
    P(6, 'A', 'Vlast u Hrvatskoj', 'Trodioba vlasti, institucije, nadležnosti i parlamentarni sustav.', true),
    P(7, 'A', 'Lokalna samouprava i javne politike', 'Općine, gradovi i županije te prednosti, nedostaci i alternative javnih politika.', true),
    P(8, 'A', 'Europska unija i međunarodni odnosi', 'Institucije Europske unije i međunarodne organizacije.', false, { bezZahtjeva: true }),
    P(9, 'B', 'Oskudnost, izbor i ekonomski sustavi', 'Ograničeni resursi, ekonomski sustavi i ekonomske organizacije.', true),
    P(10, 'B', 'Tržište, ponuda i potražnja', 'Ekonomski sustavi i zakoni ponude i potražnje.', true),
    P(11, 'B', 'Poduzetništvo i konkurencija', 'Poduzetnički pothvat, marketing, rizik i oblici tržišta.', true),
    P(12, 'B', 'Rad, dohodak i nezaposlenost', 'Tržište rada, plaća i vrste nezaposlenosti.', false, { bezZahtjeva: true }),
    P(13, 'B', 'Novac, banke i inflacija', 'Financijske institucije, kamata i kretanje cijena.', true),
    P(14, 'B', 'Država, proračun i porezi', 'Uloga države u gospodarstvu i društveno odgovorno poslovanje.', true),
    P(15, 'B', 'Gospodarstvo Hrvatske i svijeta', 'BDP, gospodarske djelatnosti, globalizacija i tranzicija.', true),
    P(16, 'C', 'Ljudska prava i vladavina prava', 'Razvoj i zaštita prava, odgovornost vlasti i građana.', true),
    P(17, 'C', 'Jednakost, diskriminacija i manjine', 'Stereotipi, predrasude i razine odgovornosti.', true),
    P(18, 'C', 'Civilno društvo i sudjelovanje', 'Udruge i sudjelovanje u demokratskom odlučivanju.', true),
    P(19, 'C', 'Mediji i javno mnijenje', 'Propaganda, kampanje i pravo na pristup informacijama.'),
    P(20, 'C', 'Politička kultura i odgovornost vlasti', 'Tipovi političke kulture i nadzor nad vlašću.', false, { bezZahtjeva: true }),
    P(21, 'C', 'Potrošači i financijske odluke', 'Zaštita socijalnih i ekonomskih prava, proračun kućanstva.'),
    P(22, 'C', 'Solidarnost i održivi razvoj', 'Okoliš, rast i upravljanje hrvatskim resursima.'),
    P(23, 'D', 'Izvori, propisi i probni ispit', 'Čitanje dokumenata i podataka te ponavljanje.', false, { bezZahtjeva: true }),
  ],
}
