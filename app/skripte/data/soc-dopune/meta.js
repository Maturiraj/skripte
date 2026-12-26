// Dopunska poglavlja: zahtjevi ispitnog kataloga 2026./2027. koje osnovna skripta ne pokriva u cijelosti.
// Raspored zahtjeva po poglavljima je u katalog.json.
const P = (broj, cjelina, naslov, opis, implemented = false) => ({
  id: 'dopuna-' + String(broj).padStart(2, '0'), broj, cjelina, naslov, opis, implemented,
})

export const PREDMET = {
  id: 'soc-dopune',
  obitelj: 'drustveni',
  boja: '#f59e0b',
  znak: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none" stroke="#f59e0b" stroke-width="7"><path d="M100 55 52 140h96z"/><circle cx="100" cy="50" r="20" fill="#f59e0b"/><circle cx="50" cy="142" r="20"/><circle cx="150" cy="142" r="20"/></svg>',
  uvod: 'Poglavlja koja nadopunjuju osnovnu skriptu: lekcije, riješeni primjeri i vježbe za preostale zahtjeve ispitnog kataloga.',
  izvor: { naziv: 'Ispitni katalog iz Sociologije, NCVVO', url: 'https://www.ncvvo.hr/wp-content/uploads/2026/09/SOC-2027.pdf' },
  cjeline: [
    { id: 'A', naslov: "Pristup i društvo" },
    { id: 'B', naslov: "Identitet, nejednakost i obitelj" },
    { id: 'C', naslov: "Djelovanje i socijalizacija" },
    { id: 'D', naslov: "Institucije i promjene" },
  ],
  poglavlja: [
    P(1, 'A', "Znanstveni pristup i etape istraživanja", "2 zahtjeva ispitnog kataloga", true),
    P(2, 'A', "Razine analize i razvoj društava", "4 zahtjeva ispitnog kataloga", true),
    P(3, 'A', "Norme, vrijednosti, simboli, rituali i supkulture", "4 zahtjeva ispitnog kataloga", true),
    P(4, 'B', "Identitet u tradicionalnom i suvremenom društvu", "3 zahtjeva ispitnog kataloga", true),
    P(5, 'B', "Nejednakost, identitet i izbor bračnog partnera", "3 zahtjeva ispitnog kataloga", true),
    P(6, 'B', "Obitelj kao institucija, njezine funkcije i promjene", "3 zahtjeva ispitnog kataloga", true),
    P(7, 'C', "Djelovanje, interakcija, mreže i grupe", "3 zahtjeva ispitnog kataloga", true),
    P(8, 'C', "Kolektivno ponašanje i društveni pokreti", "3 zahtjeva ispitnog kataloga", true),
    P(9, 'C', "Čimbenici socijalizacije i njihov utjecaj", "2 zahtjeva ispitnog kataloga", true),
    P(10, 'C', "Društvena struktura, položaji i uloge", "4 zahtjeva ispitnog kataloga", true),
    P(11, 'D', "Temeljne institucije, njihove promjene i devijantnost", "4 zahtjeva ispitnog kataloga", true),
    P(12, 'D', "Globalizacija, kultura, tehnologija i zdravlje", "3 zahtjeva ispitnog kataloga", true)
  ],
}
