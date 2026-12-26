// Izradila skripta wiewers/lekcija/napravi.mjs iz plana LOG. Smije se mijenjati.
// implemented postavi na true tek kad poglavlje prođe provjeri.mjs. Opis je jedna rečenica za učenika.
const P = (broj, cjelina, naslov, opis, implemented = false, ostalo = {}) => ({
  id: 'poglavlje-' + String(broj).padStart(2, '0'), broj, cjelina, naslov, opis, implemented, ...ostalo,
})

export const PREDMET = {
  id: 'log',
  obitelj: 'racunski',
  boja: '#7dd3fc',
  znak: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="84" fill="#0e1220" stroke="#7dd3fc" stroke-width="8"/><text x="100" y="134" text-anchor="middle" font-family="Georgia,serif" font-size="96" fill="#7dd3fc">∴</text></svg>',
  uvod: 'Gradivo, riješeni primjeri i vježbe prema ispitnom katalogu za Logika.',
  izvor: { naziv: 'Ispitni katalog, NCVVO', url: 'https://www.ncvvo.hr/wp-content/uploads/2026/09/LOG-2027.pdf' },
  cjeline: [
    { id: 'A', naslov: 'Običan jezik i jezici logike' },
    { id: 'B', naslov: 'Misao, svijet i znanstvena spoznaja' },
    { id: 'C', naslov: 'Logička svojstva i odnosi' },
    { id: 'D', naslov: 'Argumentacija i kritičko mišljenje' },
  ],
  poglavlja: [
    P(1, 'A', 'Rečenice, sudovi i iskazi', ''),
    P(2, 'A', 'Atomarni iskazi i negacija', ''),
    P(3, 'A', 'Konjunkcija i disjunkcija', ''),
    P(4, 'A', 'Pogodba i dvopogodba', ''),
    P(5, 'A', 'Doseg veznika i prijevod složenih rečenica', ''),
    P(6, 'A', 'Predikati i kvantifikatori', ''),
    P(7, 'B', 'Sadržaj i opseg pojma', ''),
    P(8, 'B', 'Odnosi pojmova i dijagrami', ''),
    P(9, 'B', 'Definicija i dioba', ''),
    P(10, 'B', 'Hipoteza, objašnjenje i provjera', ''),
    P(11, 'B', 'Indukcija, analogija i dedukcija', ''),
    P(12, 'C', 'Tablice istinitosti', ''),
    P(13, 'C', 'Tautologija, protuslovlje i zadovoljivost', ''),
    P(14, 'C', 'Ekvivalentnost i međusobna dosljednost', '', false, { bezZahtjeva: true }),
    P(15, 'C', 'Posljedica, valjanost i protuprimjer', ''),
    P(16, 'C', 'Kategorički sudovi i odnosi', ''),
    P(17, 'C', 'Dokazivanje i pobijanje zaključaka', ''),
    P(18, 'D', 'Premise, zaključak i skrivene pretpostavke', ''),
    P(19, 'D', 'Struktura argumenta u tekstu', ''),
    P(20, 'D', 'Pogreške u zaključivanju', ''),
    P(21, 'D', 'Probni ispit s obrazloženjem postupka', '', false, { bezZahtjeva: true }),
  ],
}
