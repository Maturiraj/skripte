// PIG-05 · Izbori i izborni sustavi. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski; brojke u primjerima su izmišljene.
const poglavlje = {
  broj: 5,
  oznaka: 'PIG-05',
  naslov: 'Izbori i izborni sustavi',
  uvod: 'S 18 godina dobivaš glasački listić. Da bi znao ili znala što tvoj glas čini, treba razumjeti tko smije birati, kako izbori teku i kako se glasovi pretvaraju u mandate. U ovom poglavlju rastavljaš izborni proces na sastavnice, računaš raspodjelu mandata i uspoređuješ izbore u Hrvatskoj.',
  trajanje: '60 min',

  dijagnostika: [
    { q: 'Što znači da je biračko pravo jednako?', o: ['Glas svakoga birača u pravilu vrijedi podjednako.', 'Svaka stranka mora dobiti isti broj mandata.', 'Svi birači moraju glasovati za istu listu.', 'Glasovati mogu samo zaposleni građani.'], t: 0, exp: 'Jednakost se odnosi na težinu glasa birača, a ne na uspjeh stranaka.', lekcija: 'pravo' },
    { q: 'U kojem sustavu stranke mandate dobivaju približno prema udjelu glasova?', o: ['u većinskom', 'u razmjernom', 'u sustavu relativne većine', 'u sustavu dvaju krugova'], t: 1, exp: 'Razmjerni (proporcionalni) sustav nastoji preslikati udjele glasova u udjele mandata.', lekcija: 'sustavi' },
    { q: 'Što je izborni prag?', o: ['najniža dob za glasovanje', 'najmanji odaziv da bi izbori vrijedili', 'najmanji udio glasova potreban za sudjelovanje u diobi mandata', 'najveći broj kandidata na listi'], t: 2, exp: 'Lista ispod praga ne sudjeluje u raspodjeli mandata.', lekcija: 'sustavi' },
    { q: 'Koliko zastupnika bira svaka od deset izbornih jedinica na području Hrvatske?', o: ['10', '12', '8', '14'], t: 3, exp: 'Deset jedinica po 14 zastupnika daje 140 mandata.', lekcija: 'sabor' },
    { q: 'Kako se bira Predsjednik Republike?', o: ['Bira ga Hrvatski sabor.', 'Biraju ga građani neposredno, većinskim sustavom.', 'Imenuje ga Vlada.', 'Biraju ga župani.'], t: 1, exp: 'Predsjednika biraju birači neposredno. Potrebna je većina svih koji su glasovali.', lekcija: 'ostali' },
  ],

  lekcije: [
    {
      id: 'pravo',
      naslov: 'Sastavnice izbornoga procesa',
      pokriva: ['PIG-09-012', 'PIG-09-013'],
      blokovi: [
        { p: '**Izbori** su postupak kojim građani glasovanjem biraju svoje predstavnike i nositelje vlasti. U demokraciji se ponavljaju u pravilnim razmacima. Zato vlast mora računati na to da joj birači mogu uskratiti povjerenje.' },
        { p: '**Biračko pravo** ima dvije strane. **Aktivno** je pravo birati. **Pasivno** je pravo biti biran. U Hrvatskoj se biračko pravo stječe s navršenih 18 godina.' },
        { tablica: { naslov: 'Načela biračkoga prava i glasovanja', zaglavlje: ['Načelo', 'Što znači', 'Primjer kršenja'], redci: [
          ['opće', 'pravo imaju svi punoljetni državljani', 'pravo glasa samo za vlasnike nekretnina'],
          ['jednako', 'glasovi birača imaju podjednaku težinu', 'jedna skupina birača ima po dva glasa, a ostali po jedan'],
          ['neposredno', 'birači biraju sami, bez posrednika', 'građani biraju tijelo koje zatim bira zastupnike'],
          ['tajno', 'nitko ne smije doznati kako si glasovao ili glasovala', 'obveza pokazivanja ispunjenog listića'],
          ['slobodno', 'glasuje se bez prisile i ucjene', 'prijetnja otkazom radi glasa za određenu listu'],
        ] } },
        { p: 'Uz pravo i sustav, izborni proces čine **pravila**, **sudionici** i **tijela za provedbu**. Sudionici su birači, kandidati, stranke i neovisne liste. Izbore provode **Državno izborno povjerenstvo (DIP)**, izborna povjerenstva i birački odbori. Ustavni sud nadzire ustavnost i zakonitost izbora. Na rješenje izbornoga povjerenstva o prigovoru može se podnijeti žalba Ustavnom sudu.' },
        { kljuc: ['Tijek izbora za Sabor', 'raspisivanje → kandidiranje → objava zbirnih lista → izborna promidžba → izborna šutnja → glasovanje → utvrđivanje i objava rezultata → konstituiranje Sabora'] },
        { p: 'Promidžba počinje objavom zbirnih lista. **Izborna šutnja** počinje 24 sata prije dana izbora i traje do zatvaranja birališta. Tada su zabranjeni promidžba te objavljivanje procjena i neslužbenih rezultata.' },
        { primjer: {
          id: 'pr-nacela', pokriva: ['PIG-09-013'],
          q: 'U izmišljenoj državi glasuju samo građani sa završenom srednjom školom, i to javnim dizanjem ruke. Koja su načela prekršena?',
          koraci: ['Pravo ovisi o obrazovanju, pa ga nemaju svi punoljetni državljani: prekršena je općenitost.', 'Dizanjem ruke svi vide tko je kako glasovao: prekršena je tajnost.', 'Kad drugi vide glas, birač se lakše izlaže pritisku, pa je ugrožena i sloboda izbora.'],
          odgovor: 'Prekršeni su opće i tajno biračko pravo, a ugrožena je i sloboda glasovanja.',
        } },
        { primjer: {
          id: 'pr-sutnja', pokriva: ['PIG-09-012'],
          q: 'Dan uoči izbora portal objavi intervju s jednim kandidatom i procjenu tko vodi. Analiziraj postupak.',
          koraci: ['Odredi fazu procesa: 24 sata prije dana izbora traje izborna šutnja.', 'Utvrdi radnje: intervju kandidata i objava procjene rezultata.', 'Procijeni svrhu pravila: birač u miru donosi odluku, a nitko u zadnji čas ne dobiva prednost.'],
          odgovor: 'Portal krši izbornu šutnju. Takva objava može utjecati na birače kada drugi više ne mogu odgovoriti.',
        } },
        { provjera: { q: 'Što je pasivno biračko pravo?', o: ['pravo ne izaći na izbore', 'pravo biti biran', 'pravo pratiti prebrojavanje', 'pravo potpisati peticiju'], t: 1, exp: 'Pasivno biračko pravo znači da se građanin može kandidirati i biti izabran.' } },
      ],
    },
    {
      id: 'sustavi',
      naslov: 'Od glasova do mandata',
      pokriva: ['PIG-09-012', 'PIG-09-013'],
      blokovi: [
        { p: '**Izborni sustav** skup je pravila po kojima se glasovi pretvaraju u mandate. **Mandat** je ovlast predstavnika da obavlja dužnost, a u Saboru to znači jedno zastupničko mjesto.' },
        { tablica: { zaglavlje: ['Sustav', 'Kako se pobjeđuje', 'Moguća prednost', 'Mogući nedostatak'], redci: [
          ['većinski', 'mandat dobiva kandidat s većinom glasova', 'jasna veza birača i zastupnika; lakše nastaje stabilna većina', 'mnogo glasova ne donosi nijedan mandat'],
          ['razmjerni', 'liste dobivaju mandate prema udjelu glasova', 'sastav tijela bolje odražava raznolikost birača', 'češće su potrebne koalicije'],
          ['mješoviti', 'dio mandata dijeli se većinski, a dio razmjerno', 'spaja osobni izbor i razmjernost', 'pravila su složenija'],
        ] } },
        { p: 'U većinskom sustavu razlikujemo **relativnu većinu** (dovoljno je imati više glasova od svakoga drugog) i **apsolutnu većinu** (treba više od polovine). Ako apsolutnu većinu nitko ne dobije, često slijedi drugi krug. Mješoviti sustav ima, primjerice, Litva: 71 zastupnik bira se u jednomandatnim jedinicama, a 70 razmjerno, s lista. Mješovito se 1992. i 1995. birao i hrvatski Zastupnički dom. U Njemačkoj birač također ima dva glasa, ali ukupnu raspodjelu mandata određuju glasovi za liste, pa se njezin sustav obično ubraja u razmjerne.' },
        { p: '**D’Hondtova metoda** često se koristi u razmjernom sustavu. Broj glasova svake liste dijeli se redom s 1, 2, 3 i tako dalje, do broja mandata. Mandate dobivaju **najveći količnici**. Svaka lista osvaja onoliko mandata koliko ima količnika među najvećima.' },
        { kljuc: ['Izborni prag', 'Najmanji udio glasova koji lista mora osvojiti da bi ušla u diobu. Prag smanjuje rascjepkanost, ali glasovi za liste ispod njega ne donose mandate. Najprije primijeni prag, a tek onda dijeli.'] },
        { primjer: {
          id: 'pr-dhondt', pokriva: ['PIG-09-012'],
          q: 'Dijeli se 7 mandata, prag je 5 %. Važeći glasovi: Lipa 9 000, Hrast 6 300, Jela 3 800, Vrba 900. Koliko mandata dobiva svaka lista?',
          koraci: ['Ukupno je 20 000 glasova, a prag je 1 000. Vrba ima 900 (4,5 %) i ispada.', 'Lipa: 9 000, 4 500, 3 000, 2 250. Hrast: 6 300, 3 150, 2 100. Jela: 3 800, 1 900.', 'Sedam najvećih količnika: 9 000, 6 300, 4 500, 3 800, 3 150, 3 000, 2 250.', 'Lipi pripadaju 9 000, 4 500, 3 000 i 2 250, Hrastu 6 300 i 3 150, a Jeli 3 800.'],
          odgovor: 'Lipa 4, Hrast 2, Jela 1, Vrba 0 mandata.',
        } },
        { greske: ['„Mandate dobivaju tri najveće liste, svaka jednako.” Odlučuju najveći količnici.', '„Prag se računa od broja mandata.” Prag je postotak glasova.', '„Tko prijeđe prag, sigurno dobiva mandat.” Ako je mandata malo, lista može prijeći prag i ostati bez njega.'] },
        { provjera: { q: 'Kandidati imaju 40 %, 35 % i 25 % glasova. Tko pobjeđuje po pravilu relativne većine?', o: ['nitko, jer nema više od polovine', 'prvi, jer ima najviše glasova', 'prva dvojica zajedno', 'treći nakon drugoga kruga'], t: 1, exp: 'Za relativnu većinu dovoljno je imati više glasova od svakoga drugog kandidata.' } },
      ],
    },
    {
      id: 'sabor',
      naslov: 'Izbori za Hrvatski sabor',
      pokriva: ['PIG-09-012', 'PIG-09-013'],
      blokovi: [
        { p: 'Po Ustavu Sabor ima od 100 do 160 zastupnika, a mandat traje četiri godine. Izbore za Sabor uređuju **Zakon o izborima zastupnika u Hrvatski sabor** i **Zakon o izbornim jedinicama** iz 2023. godine.' },
        { tablica: { zaglavlje: ['Tko bira', 'Izborna jedinica', 'Zastupnika', 'Način'], redci: [
          ['birači s prebivalištem u Hrvatskoj', 'I.–X.', '10 × 14 = 140', 'razmjerno, s preferencijskim glasom'],
          ['birači bez prebivališta u Hrvatskoj (dijaspora)', 'XI.', '3', 'razmjerno, s preferencijskim glasom'],
          ['pripadnici nacionalnih manjina', 'XII. (cijela Hrvatska)', '8', 'pobjeđuju kandidati s najviše glasova'],
        ] } },
        { p: 'Broj birača u deset jedinica ne smije odstupati od prosjeka za više od 5 %. Tako glas u svakoj jedinici ima podjednaku težinu. Granice jedinica ne poklapaju se uvijek sa županijama: Grad Zagreb podijeljen je na više jedinica.' },
        { p: 'Birač glasuje za **jednu listu**. Može još zaokružiti **jednog kandidata** s te liste: to je **preferencijski glas**. Takvi glasovi mijenjaju poredak ako kandidat dobije najmanje **10 %** glasova svoje liste. Preostali mandati popunjavaju se redom s liste. Prag za sudjelovanje u diobi jest **5 %** važećih glasova u izbornoj jedinici, a mandati se dijele D’Hondtovom metodom. Na listi mora biti najmanje 40 % pripadnika svakoga spola.' },
        { p: 'Manjinski zastupnici: Srbi biraju tri, Mađari jednoga, Talijani jednoga, a Česi i Slovaci zajedno jednoga. Po jednoga biraju i dvije skupine ostalih manjina. Birač pripadnik manjine bira hoće li glasovati za listu u jedinici svoga prebivališta **ili** za manjinske zastupnike.' },
        { p: 'Birači s prebivalištem u Hrvatskoj koji su na dan izbora u inozemstvu mogu, uz prethodnu registraciju ili potvrdu, glasovati u diplomatsko-konzularnom predstavništvu za svoju jedinicu. To nije isto što i glasovanje dijaspore.' },
        { primjer: {
          id: 'pr-preferencije', pokriva: ['PIG-09-012'],
          q: 'Lista je dobila 20 000 glasova i 3 mandata. Preferencijske glasove dobili su: 1. kandidat 5 000, 2. kandidat 800, 3. kandidat 1 500, 7. kandidat 2 600. Tko ulazi u Sabor?',
          koraci: ['Prag za preferencijske glasove je 10 % od 20 000, dakle 2 000.', 'Prag prelaze 1. kandidat (5 000) i 7. kandidat (2 600). Oni ulaze prvi.', 'Treći mandat popunjava se redom s liste. Prvi neizabrani po redu je 2. kandidat.'],
          odgovor: 'Ulaze 1., 7. i 2. kandidat. Treći kandidat ima više preferencijskih glasova od drugoga, ali nije prešao 10 %.',
        } },
        { provjera: { q: 'Gdje glasuje državljanin bez prebivališta u Hrvatskoj i za koliko mjesta?', o: ['u X. jedinici, za 14 mjesta', 'u XI. jedinici, za 3 mjesta', 'u XII. jedinici, za 8 mjesta', 'u I. jedinici, za 3 mjesta'], t: 1, exp: 'Za birače bez prebivališta u Hrvatskoj postoji posebna XI. izborna jedinica s tri zastupnika.' } },
      ],
    },
    {
      id: 'ostali',
      naslov: 'Predsjednik, lokalna vlast i Europski parlament',
      pokriva: ['PIG-09-012', 'PIG-09-013'],
      blokovi: [
        { tablica: { zaglavlje: ['Izbori', 'Sustav', 'Mandat', 'Posebnost'], redci: [
          ['Predsjednik Republike', 'većinski, u dva kruga po potrebi', '5 godina, najviše dva puta ista osoba', 'za kandidaturu treba najmanje 10 000 potpisa'],
          ['općinsko i gradsko vijeće, županijska i Gradska skupština', 'razmjerni, D’Hondt, prag 5 %', '4 godine', 'područje jedinice jedna je izborna jedinica'],
          ['općinski načelnik, gradonačelnik, župan', 'većinski, u dva kruga po potrebi', '4 godine', 'bira se neposredno'],
          ['zastupnici u Europskom parlamentu', 'razmjerni, D’Hondt, prag 5 %, preferencijski glas', '5 godina', 'cijela Hrvatska jedna je izborna jedinica'],
        ] } },
        { p: '**Predsjednik** pobjeđuje ako dobije većinu glasova **svih birača koji su glasovali**. Ako to nitko ne uspije, za 14 dana glasuje se ponovno, između dvoje kandidata s najviše glasova. Za načelnika, gradonačelnika i župana vrijedi slično pravilo: drugi krug održava se četrnaesti dan nakon prvoga. Iznimka: ako su se kandidirale samo jedna ili dvije osobe, već u prvom krugu pobjeđuje ona s najviše glasova.' },
        { p: '**Redovni lokalni izbori** održavaju se treće nedjelje u svibnju svake četvrte godine. **Na europskim izborima** 2024. Hrvatska je birala 12 zastupnika. Preferencijski glas uvažava se uz najmanje 10 % glasova liste. Pod zakonskim uvjetima glasovati i kandidirati se mogu i državljani drugih država članica Europske unije koji borave u Hrvatskoj.' },
        { savjet: ['Kako analizirati izbore', 'Postavi redom pitanja: tko se bira, tko bira, koliko je izbornih jedinica, kako se glasuje, kako se dijele mandati i koliki je odaziv. **Odaziv** je udio birača koji su glasovali među upisanim biračima. Opis rezultata odvoji od svoje procjene.'] },
        { primjer: {
          id: 'pr-gradonacelnik', pokriva: ['PIG-09-012', 'PIG-09-013'],
          q: 'Za gradonačelnika se natječe troje kandidata. Upisano je 8 000 birača, glasovalo ih je 4 400, a 200 listića je nevažeće. Kandidatkinja Ana ima 2 150 glasova. Je li izabrana u prvom krugu?',
          koraci: ['Odaziv je 4 400 : 8 000 = 55 %.', 'Kandidata je više od dvoje, pa se traži većina svih koji su glasovali, dakle više od 2 200 glasova.', 'Ana ima 2 150. To je više od polovine važećih listića (4 200), ali nije više od polovine glasovalih.'],
          odgovor: 'Nije izabrana u prvom krugu, pa slijedi drugi krug.',
        } },
        { provjera: { q: 'Kojim se sustavom biraju članovi gradskoga vijeća?', o: ['razmjernim, na temelju lista', 'većinskim, u dva kruga', 'imenuje ih gradonačelnik', 'većinskim, u jednom krugu'], t: 0, exp: 'Predstavnička tijela biraju se razmjerno, a gradonačelnik većinski.' } },
        { savjet: ['Provjereno 26. 12. 2026.', 'Izvori: Ustav Republike Hrvatske; Zakon o izborima zastupnika u Hrvatski sabor (NN 116/99, s izmjenama do NN 98/19); Zakon o izbornim jedinicama (NN 114/23, 125/23); Zakon o izboru Predsjednika Republike (NN 22/92, s izmjenama do NN 128/14); Zakon o lokalnim izborima (NN 144/12, s izmjenama do NN 37/21); Zakon o izboru članova u Europski parlament (NN 92/10, 23/13, 143/13). Prije ispita provjeri je li bilo izmjena.'] },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-sastavnice', vrsta: 'razvrstaj', naslov: 'Prepoznaj sastavnicu', pokriva: ['PIG-09-013'],
      q: 'Svaki opis svrstaj u odgovarajuću sastavnicu izbornoga procesa.',
      skupine: ['izborno pravo', 'izborni sustav', 'provedba i nadzor'],
      stavke: [
        ['Hrvatski državljanin s 18 godina može se kandidirati za Sabor.', 0, 'Riječ je o pasivnom biračkom pravu.'],
        ['Lista mora dobiti najmanje 5 % glasova za diobu mandata.', 1, 'Prag je pravilo o pretvaranju glasova u mandate.'],
        ['Birački odbor na biračkom mjestu prebrojava listiće.', 2, 'To je tijelo koje provodi glasovanje.'],
        ['Glasovanje je tajno.', 0, 'Tajnost je jedno od načela biračkoga prava.'],
        ['Mandati se dijele D’Hondtovom metodom.', 1, 'Metoda raspodjele dio je izbornoga sustava.'],
        ['Ustavni sud odlučuje o žalbi u izbornom sporu.', 2, 'Time se nadzire zakonitost provedbe izbora.'],
      ],
    },
    {
      id: 'v-tijek', vrsta: 'poredaj', naslov: 'Od raspisivanja do novoga Sabora', pokriva: ['PIG-09-012'],
      q: 'Analiziraj tijek izbora i poredaj faze od prve do posljednje.',
      niz: ['raspisivanje izbora', 'kandidiranje lista', 'objava zbirnih lista', 'izborna promidžba', 'izborna šutnja', 'glasovanje', 'utvrđivanje rezultata', 'konstituiranje Sabora'],
      exp: 'Promidžba može početi tek kad se zna tko se natječe. Šutnja prethodi glasovanju, a Sabor se konstituira nakon izbora.',
    },
    {
      id: 'v-dhondt', vrsta: 'racun', naslov: 'Podijeli osam mandata', pokriva: ['PIG-09-012', 'PIG-09-013'],
      q: 'Dijeli se 8 mandata D’Hondtovom metodom uz prag 5 %. Važeći glasovi: A 12 000, B 8 400, C 5 100, D 3 300, E 1 200. Izračunaj prag u glasovima, mandate lista i najmanji broj preferencijskih glasova kandidata liste A da bi se oni uvažili (pravilo 10 %).',
      polja: [
        ['prag', 1500, 'glasova', 0],
        ['lista A', 4, 'mandata', 0],
        ['lista B', 2, 'mandata', 0],
        ['lista C', 1, 'mandata', 0],
        ['lista D', 1, 'mandata', 0],
        ['lista E', 0, 'mandata', 0],
        ['preferencijski prag liste A', 1200, 'glasova', 0],
      ],
      koraci: ['Ukupno je 30 000 glasova, a 5 % je 1 500. Lista E (1 200) ispada.', 'Osam najvećih količnika: 12 000 (A), 8 400 (B), 6 000 (A), 5 100 (C), 4 200 (B), 4 000 (A), 3 300 (D), 3 000 (A).', 'A ima četiri količnika, B dva, C i D po jedan.', '10 % od 12 000 glasova liste A jest 1 200.'],
      exp: 'Lista D ima 11 % glasova i dobiva jedan mandat, a lista E s 4 % ne sudjeluje u diobi.',
    },
    {
      id: 'v-sustavi', vrsta: 'razvrstaj', naslov: 'Koji je to sustav?', pokriva: ['PIG-09-013'],
      q: 'Prepoznaj izborni sustav prema opisu.',
      skupine: ['većinski', 'razmjerni', 'mješoviti'],
      stavke: [
        ['Izborni okrug ima jedno mjesto, a dobiva ga kandidat s najviše glasova.', 0, 'Jedan pobjednik uzima mandat: to je relativna većina.'],
        ['Lista s trećinom glasova dobiva približno trećinu mandata.', 1, 'Udio mandata prati udio glasova.'],
        ['Polovina mjesta popunjava se u jednomandatnim okruzima, a polovina s lista.', 2, 'Spojene su većinska i razmjerna raspodjela.'],
        ['Hrvatski birači biraju zastupnike u Europski parlament s lista, uz D’Hondtovu metodu.', 1, 'Mandati se listama dijele prema broju glasova.'],
        ['Ako nitko nema većinu glasovalih, dvoje najboljih ide u drugi krug.', 0, 'Pobjednik mora skupiti većinu, što je obilježje većinskog sustava.'],
      ],
    },
    {
      id: 'v-analiza', vrsta: 'otvoreni', naslov: 'Što bi promijenio viši prag?', pokriva: ['PIG-09-012', 'PIG-09-013'],
      q: 'U zamišljenoj državi predlaže se povećanje izbornoga praga s 3 % na 8 %. Analiziraj tko bi mogao dobiti, a tko izgubiti te kako bi se promijenio sastav parlamenta.',
      kriteriji: ['objašnjava da liste s 3 % do manje od 8 % više ne bi sudjelovale u diobi', 'navodi da bi veće liste mogle dobiti više mandata i lakše stvoriti većinu', 'navodi da bi više glasova ostalo bez predstavnika, pa bi sastav slabije odražavao volju birača', 'odvaja opis posljedica od vlastite procjene i uzima u obzir da birači i stranke mogu promijeniti ponašanje'],
      ogledni: 'Manje liste, s potporom od 3 % do 8 %, više ne bi dobivale mandate, a mjesta bi se podijelila među većima. Parlament bi imao manje stranaka i mogao bi lakše stvoriti većinu, ali bi više birača ostalo bez predstavnika. Stranke bi se mogle udruživati u koalicije. Po mojoj procjeni, odluka ovisi o tome koliko vrednujemo stabilnost, a koliko zastupljenost.',
    },
  ],

  kviz: [
    { q: 'Koja tvrdnja opisuje aktivno biračko pravo?', o: ['pravo građanina da bira', 'pravo građanina da bude biran', 'pravo stranke na mandat', 'pravo na izbornu promidžbu'], t: 0, pokriva: ['PIG-09-013'], exp: 'Aktivno biračko pravo je pravo glasovanja, a pasivno pravo biti biran.' },
    { q: 'Poslodavac traži od radnika fotografiju ispunjenog listića. Koje je načelo ponajprije ugroženo?', o: ['neposrednost', 'općenitost', 'tajnost', 'periodičnost'], t: 2, pokriva: ['PIG-09-013'], exp: 'Dokaz o tome kako je tko glasovao ukida tajnost i otvara put pritisku.' },
    { q: 'Koja radnja prva slijedi nakon objave zbirnih lista?', o: ['konstituiranje Sabora', 'izborna promidžba', 'raspisivanje izbora', 'prebrojavanje glasova'], t: 1, pokriva: ['PIG-09-012'], exp: 'Promidžba počinje danom objave zbirnih lista i završava prije izborne šutnje.' },
    { q: 'Lista A ima 6 000, a lista B 2 900 glasova. Dijele se 3 mandata D’Hondtom. Kakav je ishod?', o: ['A 3, B 0', 'A 1, B 2', 'A 0, B 3', 'A 2, B 1'], t: 3, pokriva: ['PIG-09-012'], exp: 'Tri najveća količnika su 6 000, 3 000 (A dijeljeno s 2) i 2 900. Zato A dobiva dva, a B jedan mandat.' },
    { q: 'U okrugu pobjednik dobije 34 % glasova i jedini mandat. O čemu je riječ?', o: ['o relativnoj većini', 'o apsolutnoj većini', 'o razmjernoj raspodjeli', 'o izbornom pragu'], t: 0, pokriva: ['PIG-09-012', 'PIG-09-013'], exp: 'Pobjednik ima više glasova od ostalih, ali manje od polovine.' },
    { q: 'Što je moguća posljedica izbornoga praga?', o: ['Svaki glas sigurno donosi mandat.', 'Broj mandata u tijelu se smanjuje.', 'Dio glasova ostaje bez predstavnika.', 'Male liste dobivaju dodatna mjesta.'], t: 2, pokriva: ['PIG-09-012'], exp: 'Glasovi za liste ispod praga ne donose mandate, a mjesta dijele ostale liste.' },
    { q: 'Koliko ukupno zastupnika daju deset domaćih jedinica, dijaspora i manjine?', o: ['140', '151', '148', '160'], t: 1, pokriva: ['PIG-09-013'], exp: 'Zbroj je 140 + 3 + 8 = 151.' },
    { q: 'Lista ima 12 000 glasova. Kandidat sa sedmoga mjesta dobio je 1 100 preferencijskih. Što vrijedi?', o: ['Automatski prelazi na prvo mjesto.', 'Dobiva mandat izvan kvote liste.', 'Glas za cijelu listu postaje nevažeći.', 'Ne prelazi 10 %, pa ostaje na svom mjestu.'], t: 3, pokriva: ['PIG-09-012'], exp: 'Potrebno je najmanje 1 200 glasova, odnosno 10 % glasova liste.' },
    { q: 'Broj birača u deset izbornih jedinica smije odstupati od prosjeka najviše 5 %. Što se time sprječava?', o: ['nejednaka težina glasova', 'javno glasovanje', 'predugo trajanje mandata', 'prevelik broj kandidata na listi'], t: 0, pokriva: ['PIG-09-013'], exp: 'Kad su jedinice slične veličine, za jedan mandat potreban je podjednak broj birača.' },
    { q: 'Tri kandidata za predsjednika dobiju 46 %, 31 % i 23 % glasova svih glasovalih. Što slijedi?', o: ['Prvi je izabran jer vodi.', 'Izbor obavlja Hrvatski sabor.', 'Drugi krug između dvoje vodećih.', 'Novi izbori s novim kandidatima.'], t: 2, pokriva: ['PIG-09-012'], exp: 'Nitko nema većinu, pa se za 14 dana glasuje o dvoje kandidata s najviše glasova.' },
    { q: 'Na kojim se izborima u Hrvatskoj cijela država promatra kao jedna izborna jedinica za stranačke liste?', o: ['na izborima za Sabor', 'na europskim izborima', 'na izborima za županijske skupštine', 'na izborima za gradska vijeća'], t: 1, pokriva: ['PIG-09-013'], exp: 'Zastupnici u Europskom parlamentu biraju se u jednoj jedinici. Sabor ima više jedinica, a lokalni izbori vrijede za pojedino područje.' },
    { q: 'Za koje se dužnosti u gradu koristi većinski sustav?', o: ['za članove gradskoga vijeća', 'za vijeće i gradske službenike', 'za sva tijela grada', 'za izbor gradonačelnika'], t: 3, pokriva: ['PIG-09-013'], exp: 'Gradonačelnik se bira većinski, a gradsko vijeće razmjerno.' },
  ],

  kartice: [
    ['aktivno biračko pravo', 'pravo birati'],
    ['pasivno biračko pravo', 'pravo biti biran'],
    ['izborni sustav', 'pravila po kojima se glasovi pretvaraju u mandate'],
    ['mandat', 'ovlast predstavnika; zastupničko mjesto'],
    ['većinski sustav', 'pobjeđuje kandidat koji dobije traženu većinu glasova'],
    ['razmjerni sustav', 'liste dobivaju mandate približno prema udjelu glasova'],
    ['mješoviti sustav', 'spoj većinske i razmjerne raspodjele'],
    ['D’Hondtova metoda', 'dijeljenje glasova lista s 1, 2, 3… i izbor najvećih količnika'],
    ['izborni prag', 'najmanji udio glasova za sudjelovanje u diobi mandata'],
    ['preferencijski glas', 'glas za kandidata unutar liste za koju se glasuje'],
    ['izborna šutnja', 'zabrana promidžbe neposredno prije i tijekom glasovanja'],
    ['odaziv', 'udio birača koji su glasovali među upisanim biračima'],
  ],

  sazetak: [
    ['Sastavnice izbora', 'Biračko pravo i njegova načela, izborni sustav, sudionici, postupak te tijela za provedbu i nadzor.'],
    ['Izborni sustavi', 'Većinski daje mandat pobjedniku, razmjerni dijeli mandate prema udjelu glasova, a mješoviti spaja oba načela.'],
    ['D’Hondt i prag', 'Najprije isključi liste ispod praga. Zatim glasove dijeli s 1, 2, 3… i uzmi najveće količnike.'],
    ['Hrvatski sabor', '140 zastupnika u deset jedinica, 3 za dijasporu i 8 za manjine. Prag 5 %, preferencijski glas uz 10 %.'],
    ['Ostali izbori', 'Predsjednik, načelnici, gradonačelnici i župani biraju se većinski; lokalna predstavnička tijela i europski zastupnici razmjerno.'],
  ],

  ciljevi: [
    ['Analizirati tijek izbora i učinak izbornih pravila na raspodjelu mandata.', ['PIG-09-012']],
    ['Prepoznati biračko pravo, izborne sustave i ostale sastavnice izbornoga procesa.', ['PIG-09-013']],
    ['Usporediti izbore za Sabor, Predsjednika Republike, lokalnu vlast i Europski parlament.', ['PIG-09-012', 'PIG-09-013']],
  ],

  provjera: {
    datum: '2026-12-26',
    izvori: [
      ['Ustav Republike Hrvatske', 'https://www.zakon.hr/z/94/ustav-republike-hrvatske'],
      ['Zakon o izborima zastupnika u Hrvatski sabor', 'https://www.zakon.hr/z/355/Zakon-o-izborima-zastupnika-u-Hrvatski-sabor'],
      ['Zakon o izbornim jedinicama, NN 114/23', 'https://narodne-novine.nn.hr/clanci/sluzbeni/2023_10_114_1608.html'],
      ['Zakon o izboru Predsjednika Republike Hrvatske', 'https://www.zakon.hr/z/358/zakon-o-izboru-predsjednika-republike-hrvatske'],
      ['Zakon o lokalnim izborima', 'https://www.zakon.hr/z/559/zakon-o-lokalnim-izborima'],
      ['Zakon o izboru članova u Europski parlament', 'https://www.zakon.hr/z/568/zakon-o-izboru-clanova-u-europski-parlament-iz-republike-hrvatske'],
      ['Odluka o raspisivanju europskih izbora 2024., NN 32/24', 'https://narodne-novine.nn.hr/clanci/sluzbeni/2024_03_32_486.html'],
    ],
  },
}

export default poglavlje
