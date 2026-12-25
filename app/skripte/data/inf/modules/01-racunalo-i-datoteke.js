/**
 * Informatika · Modul 01: Računalo, datoteke i sažimanje
 * Ishodi kataloga 2026./2027.: INF SŠ A.1.1., A.1.2., A.1.3.
 * Zadaci su autorski, složeni po uzoru na oblik ispitnih zadataka (vidi ../KATALOG.md).
 */

// ─── Poglavlje 1: Građa računala ─────────────────────────────────────────────
const gradaRacunala = {
  slug: 'grada-racunala',
  title: 'Građa računala i memorije',
  subtitle: 'Procesor, vrste memorije, sabirnice te ulazni i izlazni uređaji',
  duration: '18 min',
  difficulty: 'lako',
  maturaRelevance: 'visoka',
  order: 1,
  catalogOutcomes: ['A.1.1.'],

  mustKnow: [
    'Procesor (CPU) = upravljačka jedinica + aritmetičko-logička jedinica (ALU) + registri; današnji sadrže i priručnu memoriju (cache)',
    'RAM je radna memorija: brza, ali gubi sadržaj kad nestane napajanja',
    'ROM, SSD, HDD i USB ključić pamte podatke i bez napajanja',
    'Brzina: registar > cache > RAM > SSD > HDD. Kapacitet raste obrnutim redom',
    'Matična ploča povezuje sve dijelove, a podatci među njima putuju sabirnicama',
    'BIOS/UEFI pokreće se prvi i učitava operacijski sustav',
  ],

  quickConcept:
    'Zamisli kuhinju: procesor je kuhar, registri su ono što drži u rukama, cache je radna ploča, RAM je kuhinjski stol, a disk je smočnica. Što je mjesto bliže kuharu, to je brže, ali na njega stane manje. Kad se ugasi struja, stol (RAM) se isprazni, a smočnica (disk) ostane puna.',

  theory: [
    {
      heading: 'Procesor i put podatka',
      content:
        'Procesor izvodi programske instrukcije. Upravljačka jedinica vodi cijeli sustav, ALU računa i uspoređuje, a registri čuvaju podatke s kojima se upravo radi. Frekvencija procesora mjeri se u GHz. Program se prije izvođenja učita s diska u RAM, a odatle procesor uzima instrukcije preko priručne memorije. Grafičke podatke obrađuje grafički procesor (GPU).',
      table: null,
    },
    {
      heading: 'Usporedba memorija',
      content:
        'Na ispitu se najčešće traži jedno od tri svojstva: gubi li se sadržaj bez napajanja, je li memorija poluvodička ili magnetska te što je brže, odnosno veće.',
      table: {
        headers: ['Memorija', 'Vrsta', 'Pamti bez napajanja?', 'Uloga'],
        rows: [
          ['Registar', 'poluvodička', 'ne', 'podatci koje procesor upravo obrađuje'],
          ['Cache', 'poluvodička', 'ne', 'ubrzava pristup podatcima iz RAM-a'],
          ['RAM', 'poluvodička', 'ne', 'pokrenuti programi i njihovi podatci'],
          ['ROM', 'poluvodička', 'da', 'program za pokretanje računala'],
          ['SSD', 'poluvodička', 'da', 'trajna pohrana, brža od HDD-a'],
          ['HDD', 'magnetska', 'da', 'trajna pohrana velikoga kapaciteta'],
          ['DVD', 'optička', 'da', 'prijenosni medij'],
        ],
      },
    },
    {
      heading: 'Uređaji i priključci',
      content:
        'Ulazni uređaj šalje podatke u računalo, a izlazni ih prikazuje korisniku. Zaslon osjetljiv na dodir je i jedno i drugo. Frekvencija osvježavanja monitora (Hz) govori koliko se puta u sekundi iscrta cijela slika.',
      table: {
        headers: ['Skupina', 'Primjeri'],
        rows: [
          ['Ulazni', 'tipkovnica, miš, skener, mikrofon, web-kamera, senzor'],
          ['Izlazni', 'monitor, pisač, 3D pisač, zvučnik, slušalice, projektor'],
          ['Žični priključci', 'USB (uređaji), HDMI (slika i zvuk), Ethernet (mreža)'],
          ['Bežične veze', 'Bluetooth (miš, slušalice), Wi-Fi (mreža)'],
        ],
      },
    },
  ],

  maturaPattern:
    'Prvih nekoliko zadataka višestrukoga izbora gotovo uvijek ispituje sklopovlje: uloga procesora, RAM-a, cachea i matične ploče ili skupina „samo izlaznih” uređaja. Svaki nosi 1 bod i rješava se prepoznavanjem, bez računanja.',

  taskPatterns: [
    {
      pattern: 'Koja skupina sadrži samo izlazne (ili samo ulazne) uređaje?',
      howToSolve: 'Traži uljeza. U svakoj skupini redom pitaj „šalje li ovo podatke u računalo?”. Čim nađeš jedan pogrešan uređaj, precrtaj cijelu skupinu.',
    },
    {
      pattern: 'Opisana je memorija, treba je imenovati',
      howToSolve: 'Podvuci ključnu riječ. „Privremeno” i „dok je uključeno” znači RAM. „Unutar procesora” znači registar ili cache. „Trajno” znači SSD ili HDD.',
    },
  ],

  shortcuts: [
    '⚡ RAM = Radi dok ima struje. ROM = Read Only, ostaje zapisan',
    '🧲 HDD je magnetski, SSD je poluvodički, a oba pamte trajno',
    '🖥️ GPU za grafiku, CPU za sve ostalo',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Poredaj od najbrže prema najsporijoj: SSD, registar, RAM, HDD, cache.',
      steps: [
        'Najbrže je ono što je u samome procesoru: registar, zatim cache',
        'Slijedi radna memorija: RAM',
        'Na kraju je trajna pohrana: SSD je brži od HDD-a jer nema pokretnih dijelova',
      ],
      answer: 'registar, cache, RAM, SSD, HDD',
    },
    {
      q: 'Lana je pisala referat, a dokument još nije spremila. Nestalo je struje na stolnome računalu. Što se dogodilo s tekstom i zašto?',
      steps: [
        'Nespremljeni dokument nalazi se samo u RAM-u',
        'RAM bez napajanja gubi sadržaj',
        'Na disku postoji samo zadnja spremljena (ili automatski spremljena) inačica',
      ],
      answer: 'Nespremljene izmjene su izgubljene jer su bile samo u RAM-u.',
    },
  ],

  mistakes: [
    '❌ Matična ploča „upravlja” računalom: ona samo povezuje dijelove, a upravlja procesor',
    '❌ RAM je dio procesora: u procesoru su registri i cache, a RAM je zasebna komponenta',
    '❌ SSD je magnetska memorija: SSD je poluvodički, magnetski je HDD',
    '❌ Skener je izlazni uređaj: skener šalje sliku u računalo, pa je ulazni',
  ],

  quiz: [
    {
      q: 'Koji je od navedenih dijelova sastavni dio procesora?',
      opts: ['RAM', 'SSD', 'aritmetičko-logička jedinica', 'ROM'],
      answer: 2,
      exp: 'Procesor čine upravljačka jedinica, ALU i registri (uz cache). RAM, ROM i SSD su izvan njega.',
    },
    {
      q: 'Koja skupina sadrži samo ulazne uređaje?',
      opts: ['skener, mikrofon, tipkovnica', 'miš, zvučnik, skener', 'monitor, pisač, projektor', 'web-kamera, slušalice, miš'],
      answer: 0,
      exp: 'Zvučnik, monitor, pisač, projektor i slušalice su izlazni uređaji.',
    },
    {
      q: 'Što vrijedi za cache memoriju?',
      opts: ['veća je i sporija od RAM-a', 'trajno čuva datoteke', 'nalazi se na tvrdome disku', 'manja je i brža od RAM-a'],
      answer: 3,
      exp: 'Cache je mala i brza memorija u procesoru koja ubrzava pristup podatcima iz RAM-a.',
    },
  ],

  ultraSummary: [
    'CPU = upravljačka jedinica + ALU + registri, uz cache',
    'RAM se briše bez napajanja; ROM, SSD i HDD pamte',
    'Brzina: registar > cache > RAM > SSD > HDD',
    'Matična ploča povezuje, sabirnice prenose, BIOS/UEFI pokreće',
    'Ulazni šalje u računalo, izlazni prikazuje korisniku',
  ],

  connections: [
    { topic: 'Memorija, adresiranje i zapis teksta', why: 'Kapacitet RAM-a određuje koliko je bitova potrebno za adresu' },
    { topic: 'Operacijski sustav, mape i datoteke', why: 'Operacijski sustav upravlja memorijom i diskom' },
  ],
}

// ─── Poglavlje 2: OS, mape i datoteke ────────────────────────────────────────
const mapeIDatoteke = {
  slug: 'mape-i-datoteke',
  title: 'Operacijski sustav, mape i datoteke',
  subtitle: 'Uloga OS-a, putanje i datotečni nastavci',
  duration: '15 min',
  difficulty: 'lako',
  maturaRelevance: 'visoka',
  order: 2,
  catalogOutcomes: ['A.1.2.'],

  mustKnow: [
    'Operacijski sustav upravlja memorijom, uređajima, datotekama i pokretanjem programa',
    'Windows, Linux, macOS, Android i iOS su operacijski sustavi; Word, Chrome i Kalkulator su primjenski programi',
    'Apsolutna putanja počinje oznakom diska: D:\\Skola\\Inf\\zadatak.py',
    'Relativna putanja počinje od mape u kojoj se trenutačno nalaziš; „..” znači mapa iznad',
    'Nastavak (ekstenzija) označava vrstu i format datoteke',
    'Promjena nastavka ne mijenja sadržaj datoteke niti je pretvara u drugi format',
  ],

  quickConcept:
    'Mape čine stablo: disk je korijen, mape su grane, a datoteke listovi. Putanja je popis grana kojima moraš proći od korijena do lista, redom i bez preskakanja. Nastavak na kraju imena govori koji program zna otvoriti datoteku.',

  theory: [
    {
      heading: 'Kako se čita putanja',
      content:
        'U sustavu Windows mape se odvajaju obrnutom kosom crtom (\\). U putanji D:\\Projekti\\Robot\\Slike\\ruka.png disk je D, zatim slijede mape Projekti, Robot i Slike, a ruka.png je datoteka. Na ispitu je stablo zadano tekstom ili slikom, a pogrešni odgovori preskaču jednu mapu ili ubacuju susjednu.',
      table: null,
    },
    {
      heading: 'Nastavci koje treba prepoznati',
      content: 'Nauči ih po skupinama jer se u zadatku obično traži skupina u kojoj su svi iste vrste.',
      table: {
        headers: ['Vrsta', 'Nastavci'],
        rows: [
          ['Slika', '.jpg, .jpeg, .png, .gif, .bmp, .raw, .psd'],
          ['Zvuk', '.wav, .mp3, .wma'],
          ['Video', '.mp4, .avi, .mov'],
          ['Dokument', '.docx, .odt, .rtf, .pdf, .txt'],
          ['Tablica / prezentacija', '.xlsx / .pptx'],
          ['Sažeta (arhiva)', '.zip, .rar, .7z'],
          ['Izvršna', '.exe'],
          ['Web-stranica', '.htm, .html'],
        ],
      },
    },
  ],

  maturaPattern:
    'Često dolaze jedan zadatak o ulozi operacijskoga sustava i jedan o putanji ili nastavcima (1 bod svaki). Ponekad treba na slici Eksplorera zaokružiti mjesto na koje kliknemo, npr. za novu mapu ili prikaz pojedinosti.',

  taskPatterns: [
    {
      pattern: 'Tekstom je opisana struktura mapa, traži se apsolutna putanja',
      howToSolve: 'Nacrtaj stablo. Kreni od datoteke prema gore i zapisuj „unutar čega je”. Na kraju okreni redoslijed i dodaj oznaku diska.',
    },
    {
      pattern: 'Koji se nastavak ne odnosi na… / koja je skupina samo…',
      howToSolve: 'Provjeri svaki nastavak zasebno. Jedan pogrešan dovoljan je da odbaciš cijelu skupinu.',
    },
  ],

  shortcuts: [
    '🌳 Putanja = disk → mapa → podmapa → datoteka, bez preskakanja',
    '🗜️ .raw NIJE arhiva (to je .rar): raw je neobrađena fotografija',
    '🎬 .mp3 je zvuk, .mp4 je video',
  ],

  formulas: [],

  tasks: [
    {
      q: 'Na disku C u mapi Matura nalaze se mape Hrvatski i Informatika. Mapa Informatika sadrži podmape Teorija i Programi, a u mapi Programi je mapa Petlje s datotekom zbroj.py. Zapiši apsolutnu putanju do datoteke.',
      steps: [
        'zbroj.py je u mapi Petlje',
        'Petlje je u mapi Programi, a Programi u mapi Informatika',
        'Informatika je u mapi Matura na disku C',
        'Okreni redoslijed: C → Matura → Informatika → Programi → Petlje → zbroj.py',
      ],
      answer: 'C:\\Matura\\Informatika\\Programi\\Petlje\\zbroj.py',
    },
    {
      q: 'Marko je datoteku slika.bmp preimenovao u slika.jpg da bi zauzimala manje mjesta. Je li uspio?',
      steps: [
        'Nastavak je samo dio imena datoteke',
        'Sadržaj je i dalje zapisan u formatu BMP, jednake veličine',
        'Za stvarnu promjenu sliku treba otvoriti u programu i spremiti u formatu JPG',
      ],
      answer: 'Nije. Promijenio je samo ime, a veličina i format ostali su isti.',
    },
  ],

  mistakes: [
    '❌ Preskakanje mape u putanji: svaka razina mora biti navedena',
    '❌ Ubacivanje susjedne mape: Teorija i Programi su na istoj razini, pa ne mogu biti jedna u drugoj',
    '❌ Google Chrome kao operacijski sustav: to je preglednik, dakle primjenski program',
  ],

  quiz: [
    {
      q: 'Koja skupina sadrži samo videodatoteke?',
      opts: ['.mp3, .mp4, .wav', '.mp4, .avi, .mov', '.avi, .odt, .mov', '.gif, .zip, .mp4'],
      answer: 1,
      exp: '.mp3 i .wav su zvuk, .odt je dokument, .gif slika, a .zip arhiva.',
    },
    {
      q: 'Što je od navedenoga zadaća operacijskoga sustava?',
      opts: ['upravljanje radnom memorijom', 'izrada prezentacija', 'uređivanje fotografija', 'pisanje e-pošte'],
      answer: 0,
      exp: 'OS upravlja memorijom, datotekama i uređajima. Ostalo rade primjenski programi.',
    },
    {
      q: 'Nalaziš se u mapi D:\\Foto\\Ljeto. Kamo vodi relativna putanja ..\\Zima\\snijeg.png?',
      opts: ['D:\\Foto\\Ljeto\\Zima\\snijeg.png', 'D:\\Zima\\snijeg.png', 'C:\\Zima\\snijeg.png', 'D:\\Foto\\Zima\\snijeg.png'],
      answer: 3,
      exp: '„..” vodi u mapu iznad (D:\\Foto), a odatle u Zima\\snijeg.png.',
    },
  ],

  ultraSummary: [
    'OS upravlja memorijom, uređajima, datotekama i programima',
    'Apsolutna putanja kreće od diska, relativna od trenutačne mape',
    '„..” je mapa iznad',
    'Nastavak označava vrstu datoteke, ali njegova promjena ne pretvara format',
    '.zip, .rar i .7z su arhive; .raw je slika',
  ],

  connections: [
    { topic: 'Sažimanje podataka', why: 'Arhive .zip i .rar nastaju sažimanjem' },
    { topic: 'Slika i boje', why: 'Format slike određuje koliko memorije zauzima' },
  ],
}

// ─── Poglavlje 3: Sažimanje ──────────────────────────────────────────────────
const sazimanje = {
  slug: 'sazimanje-podataka',
  title: 'Sažimanje podataka',
  subtitle: 'Sažimanje s gubitkom i bez gubitka te algoritam RLE',
  duration: '15 min',
  difficulty: 'lako',
  maturaRelevance: 'visoka',
  order: 3,
  catalogOutcomes: ['A.1.3.'],

  mustKnow: [
    'Sažimanje (kompresija) smanjuje broj bajtova potrebnih za isti podatak',
    'Bez gubitka: original se može potpuno vratiti (ZIP, RAR, PNG, RLE)',
    'S gubitkom: dio podataka trajno se odbacuje (JPG, MP3, MP4)',
    'RLE (Run-Length Encoding) uzastopno ponavljanje zapisuje kao znak i broj ponavljanja',
    'RLE se isplati samo ako ima dugih nizova istih znakova',
    'Više datoteka često se pakira u jednu arhivu da bi se poslale kao jedan privitak',
  ],

  quickConcept:
    'Umjesto „crvena, crvena, crvena, crvena, plava” kažeš „4 crvene, 1 plava”. To je RLE. Ništa se ne gubi jer iz kratkoga zapisa možeš točno obnoviti dugi. JPG radi drukčije: odbacuje pojedinosti koje oko teško primjećuje, pa se original više ne može vratiti.',

  theory: [
    {
      heading: 'RLE korak po korak',
      content:
        'Čitaj niz slijeva nadesno i broji koliko se puta isti znak pojavljuje zaredom. Kad se znak promijeni, zapiši znak i broj, pa kreni brojiti ispočetka. Niz AAAABBCCCCC postaje A4B2C5: 11 znakova zamijenjeno je sa 6. Pozorno pročitaj pravilo u zadatku: ponekad se pojedinačni znak zapisuje bez broja, a ponekad je redoslijed obrnut (4A2B5C).',
      table: {
        headers: ['Izvorni niz', 'RLE', 'Znakova prije → poslije'],
        rows: [
          ['AAAABBCCCCC', 'A4B2C5', '11 → 6'],
          ['KKKKKKKK', 'K8', '8 → 2'],
          ['ABAB', 'A1B1A1B1', '4 → 8 (niz je narastao!)'],
        ],
      },
    },
    {
      heading: 'S gubitkom ili bez gubitka?',
      content: 'Tekst, programi i tablice moraju se sažimati bez gubitka jer bi i jedan promijenjen bajt bio pogreška. Za fotografije, glazbu i video gubitak se često prihvaća jer je datoteka znatno manja.',
      table: {
        headers: ['', 'Bez gubitka', 'S gubitkom'],
        rows: [
          ['Vraća se original?', 'da, u potpunosti', 'ne'],
          ['Smanjenje veličine', 'umjereno', 'veliko'],
          ['Primjeri', 'ZIP, RAR, 7z, PNG', 'JPG, MP3, MP4'],
        ],
      },
    },
  ],

  maturaPattern:
    'Pojavljuje se kao pitanje o pojmu („koji postupak prikazuje sažimanje”) ili kao zadatak s nizom znakova na koji treba primijeniti RLE. Kod duljega niza ponuđeni se odgovori razlikuju za samo jedan broj, pa odlučuje pažljivo brojenje.',

  taskPatterns: [
    {
      pattern: 'Zadan je niz slova, traži se RLE zapis',
      howToSolve: 'Olovkom odvoji skupine istih slova crtom, iznad svake zapiši broj, pa tek onda usporedi s ponuđenim odgovorima. Pazi na niz koji se nastavlja u sljedećemu retku.',
    },
    {
      pattern: 'Zadan je RLE zapis, traži se duljina izvornoga niza',
      howToSolve: 'Zbroji sve brojeve ponavljanja. Duljina sažetoga zapisa jednaka je broju napisanih znakova.',
    },
  ],

  shortcuts: [
    '🔢 Kontrola: zbroj svih brojeva u RLE zapisu mora biti jednak duljini niza',
    '🗜️ ZIP vraća sve, JPG ne vraća',
  ],

  formulas: [
    { label: 'Ušteda', formula: '(1 − sažeto / izvorno) · 100 %', desc: 'Npr. s 200 KiB na 50 KiB: (1 − 50/200) · 100 % = 75 % uštede' },
  ],

  tasks: [
    {
      q: 'Primijeni RLE na niz: PPPPPRRSSSSSSSPP',
      steps: [
        'Odvoji skupine: PPPPP | RR | SSSSSSS | PP',
        'Prebroji: 5, 2, 7, 2',
        'Kontrola: 5 + 2 + 7 + 2 = 16, koliko ima i niz',
      ],
      answer: 'P5R2S7P2',
    },
    {
      q: 'Sažeti zapis glasi M12N3M1K9. Svaki je znak zapisan jednim bajtom. Koliko je bajtova ušteđeno?',
      steps: [
        'Izvorna duljina: 12 + 3 + 1 + 9 = 25 znakova, dakle 25 B',
        'Sažeti zapis ima znakove M,1,2,N,3,M,1,K,9, dakle 9 B',
        'Ušteda: 25 − 9 = 16 B',
      ],
      answer: '16 B',
    },
  ],

  mistakes: [
    '❌ Spajanje odvojenih skupina istoga slova: AABAA je A2B1A2, a ne A4B1',
    '❌ Uvjerenje da sažimanje uvijek smanjuje datoteku: kod niza bez ponavljanja RLE je dulji',
    '❌ Premještanje datoteka u jednu mapu nije sažimanje jer se veličina ne mijenja',
  ],

  quiz: [
    {
      q: 'Kako glasi RLE zapis niza XXXYXXZZZZ?',
      opts: ['X5Y1Z4', 'X3Y1X2Z3', 'X3Y1X2Z4', 'X3YX2Z5'],
      answer: 2,
      exp: 'Skupine su XXX, Y, XX, ZZZZ. Dvije skupine slova X ne smiju se spojiti.',
    },
    {
      q: 'Koji format sažima sliku uz gubitak podataka?',
      opts: ['PNG', 'JPG', 'BMP', 'ZIP'],
      answer: 1,
      exp: 'JPG odbacuje dio podataka. PNG sažima bez gubitka, a BMP je u pravilu nesažet.',
    },
    {
      q: 'Zašto se programski kôd ne sažima s gubitkom?',
      opts: ['jer je prekratak', 'jer se tekst ne može sažeti', 'jer bi se izgubio dio kôda i program ne bi radio', 'jer bi datoteka postala veća'],
      answer: 2,
      exp: 'Kod teksta i programa mora se vratiti svaki bajt, pa dolazi u obzir samo sažimanje bez gubitka.',
    },
  ],

  ultraSummary: [
    'Sažimanje = isti podatak u manje bajtova',
    'Bez gubitka (ZIP, PNG, RLE) vraća original, s gubitkom (JPG, MP3) ne vraća',
    'RLE: znak + broj uzastopnih ponavljanja',
    'Zbroj brojeva u RLE zapisu = duljina izvornoga niza',
    'Odvojene skupine istoga znaka zapisuju se odvojeno',
  ],

  connections: [
    { topic: 'Slika i boje', why: 'Veličina nesažete slike računa se iz dimenzija i broja bitova po pikselu' },
    { topic: 'Prijenos podataka', why: 'Manja datoteka brže se prenosi' },
  ],
}

export const module01RacunaloIDatoteke = {
  slug: 'racunalo-i-datoteke',
  title: 'Računalo, datoteke i sažimanje',
  subtitle: 'Sklopovlje, operacijski sustav, putanje, nastavci i RLE',
  icon: '🖥️',
  color: '#818cf8',
  colorDim: 'rgba(129,140,248,.08)',
  order: 1,
  chapters: [gradaRacunala, mapeIDatoteke, sazimanje],
}
