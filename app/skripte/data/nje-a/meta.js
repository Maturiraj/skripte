// Izradila skripta wiewers/lekcija/napravi.mjs iz plana NJEM-A. Smije se mijenjati.
// implemented postavi na true tek kad poglavlje prođe provjeri.mjs. Opis je jedna rečenica za učenika.
const P = (broj, cjelina, naslov, opis, implemented = false, ostalo = {}) => ({
  id: 'poglavlje-' + String(broj).padStart(2, '0'), broj, cjelina, naslov, opis, implemented, ...ostalo,
})

export const PREDMET = {
  id: 'nje-a',
  razina: 'A',
  obitelj: 'jezici',
  boja: '#a78bfa',
  znak: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="84" fill="#0e1220" stroke="#a78bfa" stroke-width="8"/><text x="100" y="134" text-anchor="middle" font-family="Georgia,serif" font-size="96" fill="#a78bfa">De</text></svg>',
  uvod: 'Gradivo, riješeni primjeri i vježbe prema ispitnom katalogu za Njemački jezik.',
  izvor: { naziv: 'Ispitni katalog, NCVVO', url: 'https://www.ncvvo.hr/wp-content/uploads/2026/09/NJEM-2027.pdf' },
  cjeline: [
    { id: 'A', naslov: 'Jezična preciznost' },
    { id: 'B', naslov: 'Čitanje' },
    { id: 'C', naslov: 'Slušanje' },
    { id: 'D', naslov: 'Pisanje' },
  ],
  poglavlja: [
    P(1, 'A', 'Deklinacija pridjeva', 'Nastavci uz član i bez njega, stupnjevanje i participi kao pridjevi', true),
    P(2, 'A', 'Glagolska rekcija', 'Glagoli i pridjevi s prijedlozima, padež uz prijedlog', true),
    P(3, 'A', 'Prijedložne zamjenice', 'da(r)- i wo(r)-, zamjenice i hin/her', true),
    P(4, 'A', 'Prošla vremena u pripovijedanju', 'Perfekt, preterit, pluskvamperfekt, futur i vremenske rečenice', true),
    P(5, 'A', 'Pasiv i vršitelj radnje', 'Vorgangspassiv, von i durch, načinske rečenice', true),
    P(6, 'A', 'Konjunktiv II i uvjet', 'Nestvarni uvjet, želja, uljudna molba i pretpostavka', true),
    P(7, 'A', 'Odnosne rečenice', 'Odnosne zamjenice, usporedbe i prilozi', true),
    P(8, 'A', 'Infinitivne konstrukcije', 'zu + infinitiv, um ... zu, ohne ... zu i skraćivanje rečenica', true),
    P(9, 'A', 'Red riječi i višestruko složene rečenice', 'Položaj glagola, veznici i neupravni govor', true),
    P(10, 'A', 'Složenice, tvorba i kolokacije', 'Rod složenica, član, brojevi i ustaljeni spojevi', true),
    P(11, 'B', 'Stav autora i argumenti', 'Glavna misao, stav i argumentacija', true),
    P(12, 'B', 'Umetanje rečenica', 'Kako zamjenice i veznici određuju mjesto rečenice', true),
    P(13, 'B', 'Leksičke i gramatičke praznine', 'Izbor riječi i oblika prema kontekstu', true),
    P(14, 'B', 'Parafraza i zaključivanje', 'Isto značenje drugim riječima i ono što nije izrečeno', true),
    P(15, 'C', 'Kratke izjave i namjera', 'Tko govori, kome i s kojom namjerom', true),
    P(16, 'C', 'Intervju i razlike govornika', 'Stavovi, razlozi i neslaganje'),
    P(17, 'C', 'Bilježenje podataka iz duljeg izlaganja', 'Brojke, nazivi i kratke bilješke'),
    P(18, 'D', 'Plan eseja i odrednice', 'Od zadatka do nacrta po odlomcima'),
    P(19, 'D', 'Argumenti i suprotna stajališta', 'Za i protiv, primjer i vlastiti stav'),
    P(20, 'D', 'Kohezija i neutralni stil', 'Povezivanje odlomaka i primjeren registar'),
    P(21, 'D', 'Revizija eseja od 200–250 riječi', 'Provjera sadržaja, riječi i gramatike'),
    P(22, 'D', 'Probni ispit A', 'Čitanje, slušanje i pisanje zajedno', false, { bezZahtjeva: true }),
  ],
}
