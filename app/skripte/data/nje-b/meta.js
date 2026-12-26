// Izradila skripta wiewers/lekcija/napravi.mjs iz plana NJEM-B. Smije se mijenjati.
// implemented postavi na true tek kad poglavlje prođe provjeri.mjs. Opis je jedna rečenica za učenika.
const P = (broj, cjelina, naslov, opis, implemented = false, ostalo = {}) => ({
  id: 'poglavlje-' + String(broj).padStart(2, '0'), broj, cjelina, naslov, opis, implemented, ...ostalo,
})

export const PREDMET = {
  id: 'nje-b',
  razina: 'B',
  obitelj: 'jezici',
  boja: '#a78bfa',
  znak: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="84" fill="#0e1220" stroke="#a78bfa" stroke-width="8"/><text x="100" y="134" text-anchor="middle" font-family="Georgia,serif" font-size="96" fill="#a78bfa">De</text></svg>',
  uvod: 'Gradivo, riješeni primjeri i vježbe prema ispitnom katalogu za Njemački jezik.',
  izvor: { naziv: 'Ispitni katalog, NCVVO', url: 'https://www.ncvvo.hr/wp-content/uploads/2026/09/NJEM-2027.pdf' },
  cjeline: [
    { id: 'A', naslov: 'Jezik svakodnevice' },
    { id: 'B', naslov: 'Jezični obrasci' },
    { id: 'C', naslov: 'Razumijevanje' },
    { id: 'D', naslov: 'Pisanje i priprema' },
  ],
  poglavlja: [
    P(1, 'A', 'Predstavljanje i obitelj', 'Osobni podatci, dom i ljudi oko tebe'),
    P(2, 'A', 'Vrijeme, brojevi i dogovori', 'Sat, datum, cijene i dogovaranje'),
    P(3, 'A', 'Škola, posao i slobodno vrijeme', 'Svakodnevica, planovi i mišljenje'),
    P(4, 'A', 'Putovanja i snalaženje', 'Prijevoz, smjerovi, kupnja i usluge'),
    P(5, 'B', 'Članovi i padeži', 'der, die, das i četiri padeža'),
    P(6, 'B', 'Prijedlozi mjesta i kretanja', 'Gdje i kamo, padež uz prijedlog'),
    P(7, 'B', 'Prezent i modalni glagoli', 'Sprezanje, zapovijed i uljudna molba'),
    P(8, 'B', 'Perfekt i česti oblici preterita', 'Prošlost, budućnost i prezent pasiva'),
    P(9, 'B', 'Odvojivi glagoli i red riječi', 'Glagolski okvir, povratni glagoli i pitanja'),
    P(10, 'B', 'Razlozi i zavisne rečenice', 'weil, dass, wenn, als, odnosne i namjerne rečenice'),
    P(11, 'C', 'Oglasi i obavijesti', 'Brzo pronalaženje bitnoga podatka'),
    P(12, 'C', 'Poruke i povezivanje informacija', 'Tko što treba i koji tekst tome odgovara'),
    P(13, 'C', 'Dopunjavanje teksta', 'Riječ koja pristaje po značenju i obliku'),
    P(14, 'C', 'Slušanje najava i promjena termina', 'Vrijeme, mjesto i ono što se promijenilo'),
    P(15, 'C', 'Razgovori i namjera govornika', 'Što sugovornik želi i kako to znamo'),
    P(16, 'D', 'Odgovor na sve točke poruke', 'Elektronička pošta prema odrednicama'),
    P(17, 'D', 'Uređivanje 80–100 riječi', 'Povezivanje, pravopis i brojanje riječi'),
    P(18, 'D', 'Probni ispit B', 'Čitanje, slušanje i pisanje zajedno', false, { bezZahtjeva: true }),
  ],
}
