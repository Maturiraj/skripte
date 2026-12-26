// Dopunska poglavlja: zahtjevi ispitnog kataloga 2026./2027. koje osnovna skripta ne pokriva u cijelosti.
// Raspored zahtjeva po poglavljima je u katalog.json.
const P = (broj, cjelina, naslov, opis, implemented = false) => ({
  id: 'dopuna-' + String(broj).padStart(2, '0'), broj, cjelina, naslov, opis, implemented,
})

export const PREDMET = {
  id: 'kem-dopune',
  obitelj: 'racunski',
  boja: '#34d399',
  znak: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none" stroke="#34d399" stroke-width="7"><path d="M82 30h36M88 30v52l-44 76q-6 14 10 14h92q16 0 10-14l-44-76V30M62 128h76"/><circle cx="92" cy="150" r="7"/><circle cx="118" cy="142" r="4"/></svg>',
  uvod: 'Poglavlja koja nadopunjuju osnovnu skriptu: lekcije, riješeni primjeri i vježbe za preostale zahtjeve ispitnog kataloga.',
  izvor: { naziv: 'Ispitni katalog iz Kemije, NCVVO', url: 'https://www.ncvvo.hr/wp-content/uploads/2026/09/KEM-2027.pdf' },
  cjeline: [
    { id: 'A', naslov: "Tvari i otopine" },
    { id: 'B', naslov: "Građa tvari" },
    { id: 'C', naslov: "Anorganska kemija" },
    { id: 'D', naslov: "Ravnoteža, brzina i energija" },
    { id: 'E', naslov: "Elektrokemija i organska kemija" },
  ],
  poglavlja: [
    P(1, 'A', "Tvari, smjese i postupci odvajanja", "5 zahtjeva ispitnog kataloga", true),
    P(2, 'A', "Sigurnost, pribor, mjerenja i gustoća", "6 zahtjeva ispitnog kataloga", true),
    P(3, 'A', "Koloidni sustavi", "3 zahtjeva ispitnog kataloga", true),
    P(4, 'A', "Topljivost soli", "4 zahtjeva ispitnog kataloga", true),
    P(5, 'A', "Sastav otopina i koligativna svojstva", "3 zahtjeva ispitnog kataloga", true),
    P(6, 'B', "Empirijske formule i plinski zakoni", "2 zahtjeva ispitnog kataloga", true),
    P(7, 'B', "Periodičnost, reaktivnost i boje plamena", "3 zahtjeva ispitnog kataloga", true),
    P(8, 'B', "Lewisove strukture i VSEPR za ione", "2 zahtjeva ispitnog kataloga", true),
    P(9, 'B', "Agregacijska stanja, fazni dijagrami i kristali", "3 zahtjeva ispitnog kataloga", true),
    P(10, 'B', "Radioaktivni raspad", "2 zahtjeva ispitnog kataloga", true),
    P(11, 'C', "Nomenklatura anorganskih spojeva i sinteza sulfida", "2 zahtjeva ispitnog kataloga"),
    P(12, 'C', "Oksidi i tipične anorganske reakcije", "3 zahtjeva ispitnog kataloga"),
    P(13, 'C', "Kiseline, baze i amfoterne jedinke", "2 zahtjeva ispitnog kataloga"),
    P(14, 'C', "Soli i pH njihovih otopina", "3 zahtjeva ispitnog kataloga"),
    P(15, 'C', "Ionizacija, Kw i puferi", "4 zahtjeva ispitnog kataloga"),
    P(16, 'D', "Kemijska ravnoteža i konstanta", "3 zahtjeva ispitnog kataloga"),
    P(17, 'D', "Le Chatelierovo načelo", "2 zahtjeva ispitnog kataloga"),
    P(18, 'D', "Brzina reakcije i katalizatori", "6 zahtjeva ispitnog kataloga"),
    P(19, 'D', "Entalpija i toplinski učinci", "5 zahtjeva ispitnog kataloga"),
    P(20, 'D', "Energijski dijagrami i entalpije veza", "3 zahtjeva ispitnog kataloga"),
    P(21, 'E', "Elektrokemijski niz metala", "3 zahtjeva ispitnog kataloga"),
    P(22, 'E', "Shema članka i kvantitativna elektroliza", "3 zahtjeva ispitnog kataloga"),
    P(23, 'E', "Amini, amidi i halogenalkani", "3 zahtjeva ispitnog kataloga"),
    P(24, 'E', "Vrste organskih reakcija i kiralnost", "2 zahtjeva ispitnog kataloga"),
    P(25, 'E', "Reakcije i dokazivanje biomolekula", "3 zahtjeva ispitnog kataloga"),
    P(26, 'E', "Kemikalije, okoliš i zdravlje", "3 zahtjeva ispitnog kataloga")
  ],
}
