/**
 * Informatika · Modul 07: Digitalna pismenost i e-društvo
 * Ishodi kataloga 2026./2027.: INF SŠ C.1.1., C.1.2., C.1.3., D.1.1., D.1.2.
 */

// ─── Poglavlje 1: Uredski alati ──────────────────────────────────────────────
const uredskiAlati = {
  slug: 'uredski-alati',
  title: 'Tekst, tablice i grafikoni',
  subtitle: 'Oblikovanje odlomka, priprema tablice i izbor grafikona',
  duration: '18 min',
  difficulty: 'lako',
  maturaRelevance: 'ključna',
  order: 1,
  catalogOutcomes: ['C.1.1.'],

  mustKnow: [
    'Poravnanje, prored i uvlaka djeluju na cijeli odlomak u kojemu je točka umetanja',
    'Enter započinje novi odlomak (¶), a Shift + Enter novi redak u istome odlomku (↵)',
    'Označena tablica u Wordu: Delete briše samo sadržaj, Backspace briše cijelu tablicu',
    'Tablica za grafikon ima nazive stupaca i redaka te samo podatke koji se prikazuju',
    'Linijski grafikon prikazuje promjenu u vremenu, stupčasti uspoređuje, a kružni pokazuje udjele cjeline',
    'Mjerna jedinica pripada naslovu ili zaglavlju, ne svakoj ćeliji',
  ],

  quickConcept:
    'Grafikon je dobar koliko i tablica iz koje nastaje. Iz priče izvuci samo ono što se traži, u stupce stavi jednu veličinu, u retke drugu i sve označi. Ako čitatelj iz slike ne može pročitati što je na osima, oznake nedostaju.',

  theory: [
    {
      heading: 'Od teksta do tablice',
      content:
        'Zadatak namjerno sadrži suvišne podatke. Najprije podvuci što se prikazuje, zatim odredi dvije skupine oznaka. Primjer: „Klub je 2024. imao 40 igrača i 25 igračica, a 2025. 38 igrača i 31 igračicu. Dvorana ima 200 mjesta.” Broj mjesta ne pripada tablici.',
      table: {
        headers: ['Broj članova', 'Igrači', 'Igračice'],
        rows: [
          ['2024.', '40', '25'],
          ['2025.', '38', '31'],
        ],
      },
    },
    {
      heading: 'Koji grafikon odabrati',
      content: 'Isti podatci mogu biti ispravno nacrtani, a ipak neprikladni. Kružni grafikon nema smisla ako dijelovi zajedno ne čine cjelinu, npr. za gustoće tvari.',
      table: {
        headers: ['Grafikon', 'Kada', 'Primjer'],
        rows: [
          ['Stupčasti', 'usporedba vrijednosti', 'broj posjetitelja po gradovima'],
          ['Linijski', 'promjena kroz vrijeme', 'temperatura po mjesecima'],
          ['Kružni', 'udjeli u cjelini (100 %)', 'raspodjela proračuna'],
          ['Složeni stupčasti', 'ukupno i dijelovi', 'odrasli i djeca po mjestima'],
        ],
      },
    },
    {
      heading: 'Lijepljenje i oblikovanje',
      content: 'Pri lijepljenju teksta postoje tri mogućnosti: zadrži izvorno oblikovanje, spoji oblikovanje (preuzima izgled odredišta uz zadržana isticanja) i zadrži samo tekst.',
      table: null,
    },
  ],

  maturaPattern:
    'Tablice i grafikoni pojavili su se u svih deset ispita od 2022. do 2026. Ili se bira ispravan grafikon odnosno tvrdnja o njemu, ili se iz teksta popunjava tablica s najmanjim mogućim brojem ćelija. Pitanje o Wordu obično je o tome na što naredba djeluje.',

  taskPatterns: [
    {
      pattern: 'Zapiši podatke iz teksta u tablicu',
      howToSolve: 'Podvuci samo tražene podatke. Prvi redak i prvi stupac rezerviraj za oznake. Upiši jedinicu u zaglavlje. Godine poredaj po redu, iako u tekstu nisu.',
    },
    {
      pattern: 'Na što će djelovati naredba?',
      howToSolve: 'Je li naredba za odlomak (poravnanje, prored)? Tada djeluje na cijeli odlomak, i bez označavanja. Je li za znakove (podebljano)? Tada na označeni tekst.',
    },
  ],

  shortcuts: [
    '¶ Enter = novi odlomak; ↵ Shift + Enter = novi redak',
    '📈 Vrijeme → linijski, usporedba → stupčasti, udio → kružni',
    '🧹 Suvišan podatak u priči ne ide u tablicu',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Tekst: „Kino ima 5 dvorana. U travnju je prodano 3200 ulaznica za filmove i 400 za koncerte, a u svibnju 2900 za filmove i 650 za koncerte. Ulaznica stoji 7 €.” Pripremi tablicu za grafikon broja prodanih ulaznica po mjesecima.',
      steps: ['Suvišno: broj dvorana i cijena', 'Reci: travanj, svibanj', 'Stupci: filmovi, koncerti', 'Naslov: broj prodanih ulaznica'],
      answer: 'Zaglavlje: (prazno), Filmovi, Koncerti; travanj: 3200, 400; svibanj: 2900, 650',
    },
    {
      q: 'Koji je grafikon najprikladniji: a) razredni prosjek kroz četiri godine, b) udio e-otpada po vrstama, c) broj medalja triju klubova?',
      steps: ['a) promjena kroz vrijeme', 'b) dijelovi cjeline', 'c) usporedba'],
      answer: 'a) linijski, b) kružni, c) stupčasti',
    },
  ],

  mistakes: [
    '❌ Poravnanje „samo jednoga retka”: naredba djeluje na cijeli odlomak',
    '❌ Tablica bez oznaka: grafikon tada nema legendu ni nazive na osi',
    '❌ Jedinica uz svaki broj (40 kom): program ćeliju tada čita kao tekst',
    '❌ Čitanje točne vrijednosti iz grafikona bez oznaka: može se samo procijeniti',
  ],

  quiz: [
    {
      q: 'Točka umetanja je u sredini odlomka i kliknemo Centriraj. Što se centrira?',
      opts: ['samo taj redak', 'cijela stranica', 'ništa jer tekst nije označen', 'cijeli odlomak'],
      answer: 3,
      exp: 'Poravnanje je svojstvo odlomka.',
    },
    {
      q: 'Koji grafikon najbolje prikazuje promjenu broja stanovnika od 1950. do 2020.?',
      opts: ['kružni', 'tablica bez grafikona', 'linijski', 'raspršeni bez oznaka'],
      answer: 2,
      exp: 'Promjena kroz vrijeme najbolje se vidi na linijskome grafikonu.',
    },
    {
      q: 'Tablica u Wordu je označena. Što briše tipka Delete?',
      opts: ['cijelu tablicu', 'samo sadržaj ćelija', 'samo obrub', 'prvi redak'],
      answer: 1,
      exp: 'Delete prazni ćelije, a tablica ostaje.',
    },
  ],

  ultraSummary: [
    'Poravnanje i prored vrijede za cijeli odlomak',
    'Enter ¶, Shift + Enter ↵',
    'Tablica: oznake + samo traženi podatci',
    'Linijski = vrijeme, stupčasti = usporedba, kružni = udio',
    'Delete briše sadržaj tablice, Backspace tablicu',
  ],

  connections: [
    { topic: 'Internet, suradnja i e-pošta', why: 'Dokumenti se često uređuju zajednički u oblaku' },
    { topic: 'Operacijski sustav, mape i datoteke', why: 'Svaki alat ima svoj format: .docx, .xlsx, .pptx' },
  ],
}

// ─── Poglavlje 2: Internet i suradnja ────────────────────────────────────────
const internetISuradnja = {
  slug: 'internet-i-suradnja',
  title: 'Internet, suradnja i e-pošta',
  subtitle: 'Usluge interneta, oblak, zajednički rad i polja Prima, Kopija i Skrivena kopija',
  duration: '15 min',
  difficulty: 'lako',
  maturaRelevance: 'visoka',
  order: 2,
  catalogOutcomes: ['C.1.1.', 'C.1.2.', 'C.1.3.'],

  mustKnow: [
    'Preglednik (Chrome, Firefox, Edge) otvara stranice, a tražilica (Google, Bing) ih pronalazi',
    'Pohrana u oblaku čuva datoteke na poslužitelju davatelja usluge, npr. OneDrive i Google Drive',
    'Sinkronizacija automatski usklađuje iste datoteke na više uređaja',
    'Prima (To) i Kopija (CC) vide svi, a Skrivenu kopiju (BCC) ne vide drugi primatelji',
    'Zajednički dokument može imati ovlasti za pregled, komentiranje ili uređivanje',
    'Izvor procijeni prema autoru, datumu, svrsi i potvrdi u drugome izvoru',
  ],

  quickConcept:
    'Poslati dokument e-poštom znači napraviti kopiju, a podijeliti ga u oblaku znači dati ključ istoga dokumenta. Zato pri suradnji ne nastaje pet inačica: svi mijenjaju istu, a povijest inačica pokazuje tko je što promijenio.',

  theory: [
    {
      heading: 'Tko koga vidi u e-pošti',
      content: 'Ana šalje poruku: Prima = Boris, Kopija = Ciril, Skrivena kopija = Dora.',
      table: {
        headers: ['Tko', 'Koga vidi kao primatelja'],
        rows: [
          ['Boris', 'sebe i Cirila'],
          ['Ciril', 'Borisa i sebe'],
          ['Dora', 'Borisa i Cirila'],
          ['Ana (pošiljateljica)', 'sve'],
        ],
      },
    },
    {
      heading: 'Alati za suradnju',
      content: 'Važno je razlikovati namjenu, jer se pogrešni odgovori slažu od alata koji ne služe suradnji (npr. VLC za reprodukciju videa).',
      table: {
        headers: ['Namjena', 'Primjeri'],
        rows: [
          ['Sastanci i razgovor', 'Microsoft Teams, Google Meet, Zoom'],
          ['Zajedničko pisanje', 'Google dokumenti, Word na webu'],
          ['Pohrana i dijeljenje', 'OneDrive, Google Drive, Dropbox'],
          ['E-usluge', 'e-Građani, e-Dnevnik, internetsko bankarstvo'],
        ],
      },
    },
  ],

  maturaPattern:
    'Pitanja su kratka i životna: tko vidi primatelje poruke, čemu služi sinkronizacija, koji su alati za timsku komunikaciju, što nije preglednik. Nose po 1 bod i rješavaju se bez računanja.',

  taskPatterns: [
    {
      pattern: 'Slika poruke s poljima Prima, Kopija i Skrivena kopija',
      howToSolve: 'Zapiši što svaka osoba vidi: sve iz To i CC te sebe. Osoba iz BCC-a vidi To i CC, a nju ne vidi nitko osim pošiljatelja.',
    },
    {
      pattern: 'Koji alati omogućuju…? (skupine po dva)',
      howToSolve: 'Provjeri oba alata u skupini. Jedan pogrešan ruši odgovor.',
    },
  ],

  shortcuts: [
    '🙈 BCC = B kao „bez znanja drugih”',
    '☁️ Dijeljenje poveznice = jedan dokument, privitak = kopija',
    '🔁 Sinkronizacija nije sigurnosna kopija: i brisanje se sinkronizira',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Profesorica šalje obavijest roditeljima koji se međusobno ne poznaju. U koje polje treba upisati adrese i zašto?',
      steps: ['Adrese su osobni podatci', 'U poljima Prima i Kopija vide ih svi', 'Skrivena kopija ih skriva od ostalih primatelja'],
      answer: 'U Skrivenu kopiju (BCC), radi zaštite privatnosti.',
    },
    {
      q: 'Tri učenika pišu zajednički referat. Usporedi slanje datoteke e-poštom i zajednički dokument u oblaku.',
      steps: ['E-pošta: svatko mijenja svoju kopiju, izmjene treba ručno spajati', 'Oblak: svi istodobno rade na jednome dokumentu', 'Povijest inačica omogućuje povratak na staro stanje'],
      answer: 'Prikladniji je zajednički dokument: jedna inačica, istodobni rad i povijest izmjena.',
    },
  ],

  mistakes: [
    '❌ Google Chrome kao tražilica: to je preglednik',
    '❌ Mozilla Thunderbird kao preglednik: to je program za e-poštu',
    '❌ Uvjerenje da osoba iz BCC-a ne vidi ostale: ona vidi polja Prima i Kopija',
    '❌ Sinkronizacija kao zamjena za sigurnosnu kopiju',
  ],

  quiz: [
    {
      q: 'Prima = Ivo, Kopija = Lea, Skrivena kopija = Tin i Nika. Koga vidi Tin?',
      opts: ['nikoga', 'Ivu, Leu i Niku', 'Ivu i Leu', 'samo Niku'],
      answer: 2,
      exp: 'Tin vidi polja Prima i Kopija. Ostale primatelje skrivene kopije ne vidi.',
    },
    {
      q: 'Što je sinkronizacija datoteka?',
      opts: ['automatsko usklađivanje datoteka na više uređaja', 'sažimanje datoteka', 'šifriranje datoteka', 'brisanje dvostrukih datoteka'],
      answer: 0,
      exp: 'Promjena na jednome uređaju prenosi se na ostale.',
    },
    {
      q: 'Koja ovlast dopušta ostavljanje primjedaba, ali ne i izmjenu teksta?',
      opts: ['pregled', 'uređivanje', 'vlasništvo', 'komentiranje'],
      answer: 3,
      exp: 'Komentator dodaje primjedbe, a tekst ostaje nepromijenjen.',
    },
  ],

  ultraSummary: [
    'Preglednik otvara, tražilica pronalazi',
    'To i CC vide svi, BCC ne vide drugi primatelji',
    'Oblak: jedan dokument, više suradnika',
    'Sinkronizacija usklađuje, ne čuva povijest sama po sebi',
    'Izvor: autor, datum, svrha, potvrda',
  ],

  connections: [
    { topic: 'Autorska prava i licence', why: 'Pronađeni sadržaj ne smije se koristiti bez provjere dopuštenja' },
    { topic: 'Prijenos podataka', why: 'Koliko traje slanje datoteke u oblak' },
  ],
}

// ─── Poglavlje 3: Autorska prava ─────────────────────────────────────────────
const autorskaPrava = {
  slug: 'autorska-prava-i-licence',
  title: 'Autorska prava i licence',
  subtitle: 'Creative Commons, vrste softvera i etička pitanja',
  duration: '16 min',
  difficulty: 'lako',
  maturaRelevance: 'ključna',
  order: 3,
  catalogOutcomes: ['D.1.1.'],

  mustKnow: [
    'BY = navedi autora; nalazi se u svih šest CC licenca',
    'SA (ShareAlike) = prerade dijeli pod istim uvjetima',
    'ND (NoDerivatives) = bez prerada',
    'NC (NonCommercial) = samo u nekomercijalne svrhe',
    'Javno dobro (Public Domain): djelo se koristi slobodno, bez ograničenja',
    'Otvoreni kôd (open source) smije se proučavati, mijenjati i dijeliti; freeware je samo besplatan',
  ],

  quickConcept:
    'Licenca je poruka autora: „evo što smiješ”. Kod Creative Commonsa kreni od BY, pa dodaj ono što autor zabranjuje ili traži: ne želi zaradu → NC, ne želi izmjene → ND, želi iste uvjete → SA. Oznaka se složi sama.',

  theory: [
    {
      heading: 'Šest Creative Commons licenca',
      content: 'SA i ND ne mogu biti zajedno: SA govori kako dijeliti prerade, a ND prerade zabranjuje.',
      table: {
        headers: ['Oznaka', 'Zarada?', 'Prerada?', 'Uvjet'],
        rows: [
          ['CC BY', 'da', 'da', 'navesti autora'],
          ['CC BY-SA', 'da', 'da', 'navesti autora, ista licenca'],
          ['CC BY-ND', 'da', 'ne', 'navesti autora'],
          ['CC BY-NC', 'ne', 'da', 'navesti autora'],
          ['CC BY-NC-SA', 'ne', 'da', 'navesti autora, ista licenca'],
          ['CC BY-NC-ND', 'ne', 'ne', 'navesti autora'],
        ],
      },
    },
    {
      heading: 'Softverske licence',
      content: 'Besplatno ne znači i otvoreno. Kod freewarea program ne plaćaš, ali izvorni kôd u pravilu ne dobivaš.',
      table: {
        headers: ['Vrsta', 'Što dopušta'],
        rows: [
          ['Vlasnička (komercijalna)', 'korištenje prema plaćenoj licenci'],
          ['Probna (trial / shareware)', 'besplatno na ograničeno vrijeme ili s manje mogućnosti'],
          ['Freeware', 'besplatno korištenje, bez prava na izmjene'],
          ['Otvoreni kôd', 'korištenje, proučavanje, mijenjanje i dijeljenje kôda'],
        ],
      },
    },
    {
      heading: 'Etička pitanja',
      content:
        'Autorsko pravo nastaje samim stvaranjem djela, i bez oznake ©. U Hrvatskoj traje za života autora i 70 godina nakon smrti, a zatim djelo postaje javno dobro. Plagijat je predstavljanje tuđega rada kao svojega. Za objavu tuđe fotografije ili osobnih podataka potreban je pristanak.',
      table: null,
    },
  ],

  maturaPattern:
    'Licence ili autorska prava pojavili su se u svih deset ispita od 2022. do 2026. Do 2025. pitalo se o oznaci Creative Commons, ponekad kao kratki odgovor koji treba sam napisati. U 2026. pitanja su bila o javnome dobru i otvorenome kôdu.',

  taskPatterns: [
    {
      pattern: 'Priča o autoru, traži se puna oznaka licence',
      howToSolve: 'Kreni od CC BY. Podvuci uvjete: „ne smije se mijenjati” → ND, „pod istim uvjetima” → SA, „ne u komercijalne svrhe” → NC. Ako je zarada izričito dopuštena, NC ne dodaješ.',
    },
    {
      pattern: 'Opisana je vrsta softvera',
      howToSolve: 'Ključne riječi: „mijenjanje kôda” → otvoreni kôd, „bez ograničenja za svakoga” → javno dobro, „30 dana” → probna inačica.',
    },
  ],

  shortcuts: [
    '✋ ND = No Derivatives = „ne diraj”',
    '🔁 SA = Share Alike = „dijeli jednako”',
    '💰 NC = No Commercial = „nema zarade”',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Petra objavljuje ilustracije. Dopušta korištenje i preradu uz navođenje imena, ali ne želi da itko na njima zarađuje i traži da prerade imaju istu licencu. Koja je puna oznaka?',
      steps: ['Navođenje imena → BY', 'Bez zarade → NC', 'Ista licenca za prerade → SA'],
      answer: 'CC BY-NC-SA',
    },
    {
      q: 'Smije li se fotografija s oznakom CC BY-ND izrezati i staviti na plakat koji se prodaje?',
      steps: ['Oznaka nema NC, pa je komercijalna uporaba dopuštena', 'ND zabranjuje dijeljenje prerađene inačice', 'Izrezivanje kojim nastaje izmijenjena fotografija prerada je'],
      answer: 'Ne smije se izrezati. Neizmijenjena se smije koristiti, i komercijalno, uz navođenje autora.',
    },
  ],

  mistakes: [
    '❌ Freeware = otvoreni kôd: besplatno ne znači da kôd smiješ mijenjati',
    '❌ „S interneta je, pa je slobodno”: djelo je zaštićeno i bez oznake',
    '❌ CC BY-SA-ND: takva licenca ne postoji',
    '❌ Dodavanje NC kad autor dopušta komercijalnu uporabu',
  ],

  quiz: [
    {
      q: 'Autor dopušta sve, i zaradu i prerade, samo traži da ga se navede. Koja je licenca?',
      opts: ['CC BY-SA', 'CC BY', 'CC BY-NC', 'CC BY-ND'],
      answer: 1,
      exp: 'Nema dodatnih uvjeta osim navođenja autora.',
    },
    {
      q: 'Koji pojam označava besplatan program čiji se kôd ne smije mijenjati?',
      opts: ['freeware', 'otvoreni kôd', 'javno dobro', 'probna inačica'],
      answer: 0,
      exp: 'Freeware je besplatan za korištenje, ali autor zadržava prava nad kôdom.',
    },
    {
      q: 'Što znači oznaka SA?',
      opts: ['samo za škole', 'nije dopuštena prerada', 'zabranjena je zarada', 'prerade se dijele pod istim uvjetima'],
      answer: 3,
      exp: 'ShareAlike: dijeli pod istim uvjetima.',
    },
  ],

  ultraSummary: [
    'BY autor, SA isto, ND bez prerada, NC bez zarade',
    'SA i ND ne idu zajedno',
    'Javno dobro = bez ograničenja',
    'Freeware je besplatan, otvoreni kôd smije se mijenjati',
    'Autorsko pravo vrijedi i bez oznake ©',
  ],

  connections: [
    { topic: 'Internet, suradnja i e-pošta', why: 'Privatnost primatelja i dijeljenje tuđega sadržaja' },
    { topic: 'Sigurnost na internetu', why: 'Zaštita osobnih podataka' },
  ],
}

// ─── Poglavlje 4: Sigurnost ──────────────────────────────────────────────────
const sigurnost = {
  slug: 'sigurnost-na-internetu',
  title: 'Sigurnost na internetu',
  subtitle: 'Zlonamjerni programi, krađa identiteta i zaštita',
  duration: '16 min',
  difficulty: 'lako',
  maturaRelevance: 'visoka',
  order: 4,
  catalogOutcomes: ['D.1.2.'],

  mustKnow: [
    'Virus se širi uz pomoć datoteke domaćina, a crv se sam širi mrežom',
    'Trojanski konj predstavlja se kao koristan program',
    'Ransomware šifrira datoteke i traži otkupninu',
    'Phishing je lažno predstavljanje radi krađe podataka',
    'Keylogger bilježi tipke, spyware prikuplja podatke, adware prikazuje oglase',
    'Backdoor otvara skriveni pristup, a rootkit skriva napadača i daje mu kontrolu nad sustavom',
  ],

  quickConcept:
    'Zlonamjerne programe razlikuj prema dvama pitanjima: kako dolazi i što radi. Virus, crv i trojanac opisuju kako ulazi, a ransomware, spyware i keylogger što radi kad uđe. Phishing nije program, nego prijevara čovjeka.',

  theory: [
    {
      heading: 'Prepoznaj prema opisu',
      content: 'Na ispitu je zadan opis, a traži se naziv. Podvuci glagol: on otkriva odgovor.',
      table: {
        headers: ['Ključna riječ u opisu', 'Naziv'],
        rows: [
          ['šifrira datoteke, otkupnina', 'ransomware'],
          ['širi se sam mrežom', 'crv'],
          ['izgleda kao koristan program', 'trojanski konj'],
          ['bilježi pritisnute tipke', 'keylogger'],
          ['prikazuje neželjene oglase', 'adware'],
          ['skriveni daljinski pristup', 'backdoor'],
          ['mijenja operacijski sustav, preuzima kontrolu', 'rootkit'],
          ['lažna poruka banke', 'phishing'],
          ['preopterećuje poslužitelj s mnogo računala', 'DDoS napad'],
        ],
      },
    },
    {
      heading: 'Kako se zaštititi',
      content:
        'Redovito ažuriraj sustav, koristi antivirusni program i vatrozid, ne otvaraj neočekivane privitke. Lozinka neka bude duga i različita za svaku uslugu, uz dvostruku provjeru (drugi korak na mobitelu). Najbolja obrana od ransomwarea je sigurnosna kopija koja nije stalno spojena na računalo. HTTPS znači da je veza šifrirana, ali ne jamči da je stranica poštena.',
      table: null,
    },
  ],

  maturaPattern:
    'U ispitima od 2024. do 2026. redovito dolazi jedno pitanje višestrukoga izbora: opis napada i četiri naziva ili najrizičniji postupak. Do sada su se pojavili ransomware, rootkit, backdoor i phishing.',

  taskPatterns: [
    {
      pattern: 'Kako se naziva program koji…?',
      howToSolve: 'Nađi glagol u opisu (šifrira, bilježi, prikazuje, širi se, omogućuje pristup) i poveži ga s tablicom.',
    },
    {
      pattern: 'Koji je postupak najrizičniji / najsigurniji?',
      howToSolve: 'Rizično je sve što pokreće nepoznatu datoteku ili odaje podatke. Ažuriranje, vatrozid i licencirani programi smanjuju rizik.',
    },
  ],

  shortcuts: [
    '💸 ransom = otkupnina',
    '🎣 phishing zvuči kao fishing: peca tvoje podatke',
    '🚪 backdoor = stražnja vrata',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Stigla je poruka: „Vaš račun bit će ugašen za 24 sata. Prijavite se na banka-provjera.example.” O kojemu je napadu riječ i kako postupiti?',
      steps: ['Hitnost i prijetnja tipični su za prijevaru', 'Adresa ne pripada banci', 'Cilj je krađa korisničkoga imena i lozinke'],
      answer: 'Phishing. Ne otvarati poveznicu, ne upisivati podatke i banku kontaktirati službenim putem.',
    },
    {
      q: 'Nakon otvaranja privitka sve su datoteke zaključane, a na zaslonu piše iznos u kriptovaluti. Što se dogodilo i što bi spriječilo gubitak podataka?',
      steps: ['Datoteke su šifrirane i traži se otkupnina', 'To je ransomware', 'Odvojena sigurnosna kopija omogućuje povrat bez plaćanja'],
      answer: 'Ransomware; gubitak bi spriječila redovita sigurnosna kopija odvojena od računala.',
    },
  ],

  mistakes: [
    '❌ Virus i crv kao isto: crv ne treba datoteku domaćina',
    '❌ HTTPS kao dokaz poštenja: i lažna stranica može imati šifriranu vezu',
    '❌ VPN i proxy kao zlonamjerni programi: to su mrežni alati',
    '❌ Ista lozinka na više mjesta: jedna krađa otvara sve račune',
  ],

  quiz: [
    {
      q: 'Koji program bilježi sve što korisnik tipka?',
      opts: ['adware', 'crv', 'keylogger', 'vatrozid'],
      answer: 2,
      exp: 'Keylogger (key = tipka, log = zapis) bilježi pritisnute tipke.',
    },
    {
      q: 'Što razlikuje crva od virusa?',
      opts: ['crv je bezopasan', 'crv se širi sam, bez datoteke domaćina', 'virus se širi samo mrežom', 'nema razlike'],
      answer: 1,
      exp: 'Virus se veže uz datoteku koju netko mora pokrenuti, a crv se sam širi mrežom.',
    },
    {
      q: 'Što je dvostruka provjera autentičnosti?',
      opts: ['dvaput upisana lozinka', 'dvije različite lozinke', 'lozinka i dodatna potvrda, npr. kôd na mobitelu', 'dva antivirusna programa'],
      answer: 2,
      exp: 'Kombinira nešto što znaš (lozinku) i nešto što imaš (mobitel).',
    },
  ],

  ultraSummary: [
    'Virus treba domaćina, crv se širi sam, trojanac se prerušava',
    'Ransomware = otkupnina, keylogger = tipke, adware = oglasi',
    'Backdoor = skriveni pristup, rootkit = skrivena kontrola',
    'Phishing = prijevara radi podataka',
    'Zaštita: ažuriranje, oprez, dvostruka provjera, sigurnosna kopija',
  ],

  connections: [
    { topic: 'Internet, suradnja i e-pošta', why: 'E-pošta je najčešći put za phishing' },
    { topic: 'Operacijski sustav, mape i datoteke', why: 'Izvršne datoteke (.exe) u privitku posebno su rizične' },
  ],
}

export const module07DigitalnaPismenost = {
  slug: 'digitalna-pismenost',
  title: 'Digitalna pismenost i e-društvo',
  subtitle: 'Tablice i grafikoni, suradnja, licence i sigurnost',
  icon: '🌐',
  color: '#38bdf8',
  colorDim: 'rgba(56,189,248,.08)',
  order: 7,
  chapters: [uredskiAlati, internetISuradnja, autorskaPrava, sigurnost],
}
