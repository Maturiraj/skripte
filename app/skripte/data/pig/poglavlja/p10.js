// PIG-10 · Tržište, ponuda i potražnja. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski. Brojevi u primjerima su izmišljeni radi vježbe.
const poglavlje = {
  broj: 10,
  oznaka: 'PIG-10',
  naslov: 'Tržište, ponuda i potražnja',
  uvod: 'U lipnju su na tržnici jagode skupe, a kad ih stigne puno odjednom, cijena pada. Nitko to nije naredio. U ovom poglavlju učiš kako kućanstva i poduzeća povezuje tržište, zašto se cijena mijenja i što se događa kad je država ograniči.',
  trajanje: '45 min',

  dijagnostika: [
    { q: 'Što se u kružnom toku gospodarstva događa na tržištu faktora proizvodnje?', o: ['Poduzeća prodaju gotove proizvode kućanstvima.', 'Kućanstva nude rad, a poduzeća ga plaćaju.', 'Država kućanstvima prodaje javne dionice.', 'Kućanstva kupuju hranu i odjeću od trgovaca.'], t: 1, exp: 'Na tržištu faktora kućanstva nude rad, zemlju i kapital, a od poduzeća dobivaju dohodak.', lekcija: 'procesi' },
    { q: 'Cijena kino-ulaznica raste, a sve ostalo ostaje isto. Što očekuješ prema zakonu potražnje?', o: ['Tražena količina ulaznica će se smanjiti.', 'Tražena količina ulaznica će porasti.', 'Cijela krivulja potražnje pomaknut će se udesno.', 'Ponuđena količina ulaznica će se smanjiti.'], t: 0, exp: 'Viša cijena, uz ostalo nepromijenjeno, znači manju traženu količinu. To je kretanje po krivulji.', lekcija: 'zakoni' },
    { q: 'Pri nekoj cijeni ponuđena je količina veća od tražene. Kako se to zove?', o: ['manjak na tržištu', 'tržišna ravnoteža', 'višak na tržištu', 'oportunitetni trošak'], t: 2, exp: 'Kad prodavači nude više nego što kupci žele kupiti, ostaje neprodana roba, to jest višak.', lekcija: 'ravnoteza' },
    { q: 'Što će najvjerojatnije pomaknuti cijelu krivulju potražnje za sladoledom udesno?', o: ['niža cijena sladoleda', 'skuplje mlijeko za proizvođače', 'novi stroj u tvornici sladoleda', 'dugotrajan toplinski val'], t: 3, exp: 'Vrućine povećavaju želju za sladoledom pri svakoj cijeni. Cijena samog sladoleda ne pomiče krivulju.', lekcija: 'pomaci' },
    { q: 'Država odredi najvišu cijenu proizvoda, i to nižu od ravnotežne. Što se tada obično događa?', o: ['Nastaje višak jer prodavači nude više.', 'Nastaje manjak jer kupci traže više nego što se nudi.', 'Tržište ostaje u istoj ravnoteži kao prije.', 'Potražnja nestaje jer je proizvod postao jeftin.'], t: 1, exp: 'Niska cijena povećava traženu i smanjuje ponuđenu količinu, pa nastaje manjak.', lekcija: 'drzava' },
  ],

  lekcije: [
    {
      id: 'procesi',
      naslov: 'Ekonomski procesi i kružni tok',
      pokriva: ['PIG-10-003'],
      blokovi: [
        { p: 'Gospodarstvo nije skup nepovezanih kupnji. U njemu se stalno ponavljaju četiri **ekonomska procesa**: proizvodnja, raspodjela, razmjena i potrošnja. Pekar proizvodi kruh. Prihod se dijeli na plaće, dobit i ostale isplate. Kruh se razmjenjuje za novac, a obitelj ga potroši.' },
        { p: '**Ekonomski sustav** je način na koji društvo odlučuje što, kako i za koga proizvoditi. U tržišnom sustavu to uglavnom određuju cijene, to jest odluke kupaca i prodavača. U planskom sustavu glavne odluke donosi država planom. U mješovitom sustavu tržište radi, a država postavlja pravila i ispravlja neke ishode. Sustave potanko uspoređuje deveto poglavlje.' },
        { p: '**Tržište** je svaki oblik susreta ponude i potražnje: štand na tržnici, internetska trgovina ili burza. Ne mora biti mjesto. Prema Ustavu su poduzetnička i tržišna sloboda temelj gospodarskog ustroja Hrvatske. Država pritom svim poduzetnicima osigurava jednak pravni položaj, a zabranjena je zlouporaba monopolskog položaja.' },
        { tablica: { naslov: 'Kružni tok: dva tržišta', zaglavlje: ['Tržište', 'Tko nudi', 'Tko traži', 'Stvarni tok', 'Novčani tok'], redci: [
          ['dobara i usluga', 'poduzeća', 'kućanstva', 'proizvodi i usluge idu kućanstvima', 'potrošnja ide poduzećima'],
          ['faktora proizvodnje', 'kućanstva', 'poduzeća', 'rad, zemlja i kapital idu poduzećima', 'plaće, najamnine, kamate i dobit idu kućanstvima'],
        ] } },
        { p: 'Faktori proizvodnje isto su što i resursi iz devetog poglavlja. **Kružni tok** pokazuje da je potrošnja jednoga prihod drugoga. Stvarni i novčani tok teku u suprotnim smjerovima. Stvarni svijet ima i više sudionika. **Država** uzima poreze, a vraća javne usluge, plaće i socijalne naknade. **Inozemstvo** kupuje naš izvoz i prodaje nam uvoz. Banke štednju usmjeravaju u ulaganja.' },
        { kljuc: ['Obrazac za objašnjenje procesa', 'Reci **tko** sudjeluje, **što** daje, **što** dobiva i **kamo** zatim ide novac.'] },
        { primjer: {
          id: 'pr-tok', pokriva: ['PIG-10-003'],
          q: 'Lana radi u hotelu u Poreču i plaćom kupuje namirnice. Objasni njezino mjesto u kružnom toku.',
          koraci: ['Na tržištu rada Lana nudi rad, a hotel ga traži.', 'Hotel joj isplaćuje plaću. To je novčani tok od poduzeća prema kućanstvu.', 'Na tržištu dobara Lana je kupac: trgovini daje novac i dobiva namirnice.', 'Trgovina tim prihodom plaća radnike i dobavljače, pa se tok nastavlja.'],
          odgovor: 'Lana je na tržištu rada na strani ponude, a na tržištu namirnica na strani potražnje. Novac koji potroši postaje tuđi prihod.',
        } },
        { provjera: { q: 'Turist iz Austrije plati noćenje u Zadru. Što je to za hrvatsko gospodarstvo?', o: ['uvoz usluge', 'porez državi', 'izvoz usluge', 'štednja kućanstva'], t: 2, exp: 'Strani kupac plaća hrvatsku uslugu i donosi novac iz inozemstva, pa je to izvoz.' } },
      ],
    },
    {
      id: 'zakoni',
      naslov: 'Zakon potražnje i zakon ponude',
      pokriva: ['PIG-10-007'],
      blokovi: [
        { p: '**Ekonomski zakoni** opisuju pravilnosti u ponašanju ljudi i poduzeća. To nisu propisi koje donosi Sabor, nego ni prirodni zakoni koji vrijede bez iznimke. Pokazuju što se obično događa **ako se ostali uvjeti ne mijenjaju**.' },
        { p: '**Zakon potražnje:** što je cijena viša, tražena količina je manja, i obratno. Razlog je jednostavan: skuplji proizvod teže stane u budžet, a kupci traže zamjene. **Zakon ponude:** što je cijena viša, ponuđena količina je veća. Proizvodnja se tada više isplati.' },
        { tablica: { naslov: 'Tržište jagoda na jednoj tržnici (tjedno)', zaglavlje: ['Cijena (eura po kg)', 'Tražena količina (kg)', 'Ponuđena količina (kg)'], redci: [
          ['2', '900', '300'], ['3', '750', '450'], ['4', '600', '600'], ['5', '450', '750'], ['6', '300', '900'],
        ] } },
        { p: 'Te parove možeš ucrtati u graf: cijenu na okomitu os, a količinu na vodoravnu. **Krivulja potražnje** pada, a **krivulja ponude** raste. Potražnja je cijeli popis parova cijene i količine. Tražena količina je samo jedan broj, pri jednoj cijeni.' },
        { primjer: {
          id: 'pr-zakoni', pokriva: ['PIG-10-007'],
          q: 'Analiziraj što se u tablici događa kad cijena jagoda poraste s 3 na 5 eura po kilogramu.',
          koraci: ['Potražnja: tražena količina pada sa 750 na 450 kg, dakle za 300 kg.', 'Ponuda: ponuđena količina raste sa 450 na 750 kg, dakle za 300 kg.', 'Usporedi ih: pri 3 eura traži se više nego što se nudi, a pri 5 eura nudi se više nego što se traži.'],
          odgovor: 'Ista promjena cijene kupce potiče da kupuju manje, a prodavače da nude više. Obje su promjene kretanje po krivuljama.',
        } },
        { greske: ['„Kad cijena raste, pada potražnja.” Preciznije: smanjuje se **tražena količina**, a krivulja ostaje ista.', '„Ekonomski zakon vrijedi uvijek i u svakom slučaju.” Vrijedi uz pretpostavku da se ostalo ne mijenja.'] },
        { provjera: { q: 'Zašto prodavači prema zakonu ponude nude više kad je cijena viša?', o: ['Prodaja i proizvodnja tada se više isplate.', 'Kupci tada imaju veće plaće.', 'Država ih na to obvezuje propisom.', 'Troškovi proizvodnje tada uvijek padaju.'], t: 0, exp: 'Uz iste troškove viša cijena donosi veću zaradu po jedinici, pa se isplati nuditi više.' } },
      ],
    },
    {
      id: 'ravnoteza',
      naslov: 'Ravnoteža, višak i manjak',
      pokriva: ['PIG-10-003', 'PIG-10-007'],
      blokovi: [
        { p: '**Tržišna ravnoteža** nastaje pri cijeni za koju je tražena količina jednaka ponuđenoj. To je **ravnotežna cijena**, a pripadna količina je **ravnotežna količina**. U tablici jagoda to su 4 eura i 600 kg.' },
        { tablica: { zaglavlje: ['Stanje', 'Odnos količina', 'Pritisak na cijenu'], redci: [
          ['višak', 'ponuđena veća od tražene', 'cijena pada'],
          ['manjak', 'tražena veća od ponuđene', 'cijena raste'],
          ['ravnoteža', 'jednake', 'nema razloga za promjenu'],
        ] } },
        { p: 'Ovo je **tržišni proces**. Prodavač kojem ostaju jagode spušta cijenu. Kupci tada uzimaju više, a ponuđena je količina manja. Kad robe nema dovoljno, cijena raste i vrijedi obrnuto. Cijena tako djeluje kao **signal**: javlja proizvođačima i kupcima što je oskudno.' },
        { primjer: {
          id: 'pr-visak', pokriva: ['PIG-10-007', 'PIG-10-003'],
          q: 'Na tržnici jagode koštaju 5 eura. Koristi tablicu, odredi stanje na tržištu i objasni što slijedi.',
          koraci: ['Pri 5 eura traži se 450 kg, a nudi 750 kg.', 'Razlika je 750 − 450 = 300 kg. To je višak.', 'Jagode se kvare, pa prodavači snižavaju cijenu da ih prodaju.', 'S nižom cijenom tražena količina raste, a ponuđena pada, sve do 4 eura.'],
          odgovor: 'Postoji višak od 300 kg. Očekuje se pad cijene prema ravnotežnoj od 4 eura.',
        } },
        { savjet: ['Ne zbrajaj, nego oduzmi', 'Višak i manjak su **razlika** tražene i ponuđene količine pri istoj cijeni.'] },
        { provjera: { q: 'Koliki je manjak jagoda pri cijeni od 3 eura po kilogramu?', o: ['150 kg', '450 kg', '750 kg', '300 kg'], t: 3, exp: 'Traži se 750 kg, a nudi 450 kg, pa je manjak 300 kg.' } },
      ],
    },
    {
      id: 'pomaci',
      naslov: 'Pomaci krivulja i elastičnost',
      pokriva: ['PIG-10-007'],
      blokovi: [
        { p: 'Promjena **cijene samog proizvoda** pomiče nas **po krivulji**. Promjena nečega drugoga pomiče **cijelu krivulju**. Udesno znači više pri svakoj cijeni, a ulijevo manje.' },
        { tablica: { zaglavlje: ['Pomiče potražnju', 'Pomiče ponudu'], redci: [
          ['dohodak kupaca', 'cijene sirovina, energije i rada'],
          ['ukusi, moda, godišnje doba', 'tehnologija'],
          ['cijene zamjenskih i dopunskih dobara', 'broj proizvođača'],
          ['broj kupaca i očekivanja', 'vremenske prilike, porezi i potpore'],
        ] } },
        { tablica: { naslov: 'Što se događa s ravnotežom (mijenja se samo jedna krivulja)', zaglavlje: ['Pomak', 'Ravnotežna cijena', 'Ravnotežna količina'], redci: [
          ['potražnja udesno', 'raste', 'raste'],
          ['potražnja ulijevo', 'pada', 'pada'],
          ['ponuda udesno', 'pada', 'raste'],
          ['ponuda ulijevo', 'raste', 'pada'],
        ] } },
        { p: '**Zamjenska dobra** mogu zamijeniti jedno drugo, primjerice maslac i margarin. **Dopunska dobra** troše se zajedno, primjerice automobil i gorivo. Kad poskupi maslac, potražnja za margarinom raste. Kad poskupi gorivo, potražnja za velikim automobilima obično slabi.' },
        { p: '**Cjenovna elastičnost potražnje** pokazuje koliko snažno kupci reagiraju na cijenu. Računa se tako da se postotna promjena tražene količine podijeli s postotnom promjenom cijene, pri čemu gledamo iznos bez predznaka. Ako je rezultat veći od 1, potražnja je **elastična**. Ako je manji od 1, **neelastična** je, što je često kod nužnih dobara s malo zamjena.' },
        { primjer: {
          id: 'pr-pomak', pokriva: ['PIG-10-007'],
          q: 'Mraz u proljeće uništi dio uroda jabuka u Hrvatskoj. Analiziraj učinak na tržište domaćih jabuka, uz ostalo nepromijenjeno.',
          koraci: ['Mraz je vremenska prilika, pa djeluje na ponudu.', 'Jabuka ima manje pri svakoj cijeni: ponuda se pomiče ulijevo.', 'Pri staroj cijeni nastaje manjak, pa cijena raste.', 'Uz višu cijenu kupci uzimaju manje. To je kretanje po krivulji potražnje.'],
          odgovor: 'Ravnotežna cijena raste, a ravnotežna količina pada.',
        } },
        { primjer: {
          id: 'pr-elast', pokriva: ['PIG-10-007'],
          q: 'Cijena ulaznice za klub poraste 10 %, a broj posjetitelja padne 25 %. Kakva je potražnja i što se događa s prihodom?',
          koraci: ['Elastičnost: 25 % : 10 % = 2,5.', 'Broj je veći od 1, pa je potražnja elastična.', 'Prihod je cijena puta količina: 1,10 · 0,75 = 0,825 prijašnjeg prihoda.'],
          odgovor: 'Potražnja je elastična. Prihod pada za 17,5 %.',
        } },
        { provjera: { q: 'Novi stroj pojeftini proizvodnju jogurta. Što se događa uz ostalo nepromijenjeno?', o: ['Ponuda se pomiče ulijevo, a cijena raste.', 'Potražnja se pomiče udesno, a cijena raste.', 'Ponuda se pomiče udesno, a cijena pada.', 'Potražnja se pomiče ulijevo, a cijena pada.'], t: 2, exp: 'Niži trošak povećava ponudu. Veća ponuda snižava ravnotežnu cijenu i povećava količinu.' } },
      ],
    },
    {
      id: 'drzava',
      naslov: 'Kad država ograniči cijenu',
      pokriva: ['PIG-10-003', 'PIG-10-007'],
      blokovi: [
        { p: 'U mješovitom sustavu država ponekad zahvaća u cijene. U Hrvatskoj Zakon o iznimnim mjerama kontrole cijena dopušta Vladi da **iznimno** odredi, među ostalim, najvišu maloprodajnu cijenu. Iznad nje se ne smije prodavati, a ispod nje smije. Popis proizvoda i iznosi mijenjaju se odlukama.' },
        { p: '**Najviša cijena** djeluje samo ako je **niža od ravnotežne**. Kupci tada traže više, prodavači nude manje i nastaje **manjak**. Mogu se pojaviti redovi, ograničenja po kupcu, slabiji izbor ili preprodaja po višoj cijeni. **Najniža cijena** djeluje ako je **viša od ravnotežne**, pa nastaje **višak**.' },
        { tablica: { naslov: 'Analiza s dviju strana', zaglavlje: ['Mjera', 'Moguća korist', 'Mogući trošak'], redci: [
          ['najviša cijena', 'kupci koji nađu proizvod plaćaju manje', 'manjak i slabiji poticaj na proizvodnju'],
          ['najniža cijena', 'proizvođači dobivaju više po prodanoj jedinici', 'višak i skuplji proizvod za kupce'],
        ] } },
        { p: 'Opis posljedica nije isto što i sud je li mjera dobra. Netko će više cijeniti dostupnost nužnih proizvoda siromašnijim kućanstvima, a netko slobodu tržišta i dovoljnu ponudu. Ishod ovisi i o tome koliko mjera traje, koliko je proizvoda obuhvaćeno i koliko se lako ponuda prilagođava.' },
        { primjer: {
          id: 'pr-strop', pokriva: ['PIG-10-007', 'PIG-10-003'],
          q: 'Na tržištu jagoda iz tablice uvede se najviša cijena od 3 eura. Analiziraj posljedice.',
          koraci: ['Ravnotežna cijena je 4 eura, pa ograničenje od 3 eura djeluje.', 'Pri 3 eura traži se 750 kg, a nudi 450 kg.', 'Manjak je 300 kg. Proda se najviše 450 kg, manje nego prije (600 kg).', 'Korist imaju kupci koji dođu do jagoda, a gube oni koji ostanu bez njih i prodavači.'],
          odgovor: 'Cijena je niža, ali nastaje manjak od 300 kg i prodaje se 150 kg manje nego u ravnoteži.',
        } },
        { provjera: { q: 'Kada najviša dopuštena cijena od 8 eura neće imati izravan učinak?', o: ['Kad je ravnotežna cijena 6 eura.', 'Kad je ravnotežna cijena 10 eura.', 'Kad je ravnotežna cijena 12 eura.', 'Kad je ravnotežna cijena 9 eura.'], t: 0, exp: 'Tržište se tada samo smirilo na 6 eura, ispod dopuštene granice, pa ograničenje ne veže.' } },
        { savjet: ['Provjereno 26. 12. 2026.', 'Izvori: Ustav Republike Hrvatske, članak 49.; Zakon o iznimnim mjerama kontrole cijena (NN 40/25). Prije ispita provjeri je li bilo izmjena.'] },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-tok', vrsta: 'razvrstaj', naslov: 'Koji je to tok', pokriva: ['PIG-10-003'],
      q: 'Razvrstaj svaku pojavu u dio kružnog toka i pročitaj objašnjenje.',
      skupine: ['Tržište dobara i usluga', 'Tržište faktora proizvodnje', 'Država'],
      stavke: [
        ['Obitelj kupuje perilicu rublja.', 0, 'Kućanstvo traži gotov proizvod, a trgovac ga nudi i prima novac.'],
        ['Programerka prima plaću od tvrtke.', 1, 'Plaća je naknada za rad, koji je faktor proizvodnje.'],
        ['Vlasnik iznajmljuje poslovni prostor pekarnici.', 1, 'Prostor služi proizvodnji, a najamnina je dohodak vlasnika.'],
        ['Frizer naplati šišanje.', 0, 'Šišanje je usluga koju kućanstvo kupuje za novac.'],
        ['Poduzeće uplaćuje porez na dobit.', 2, 'Porez je tok prema državi, a ne kupnja na tržištu.'],
        ['Umirovljenik prima mirovinu iz javnog sustava.', 2, 'To je isplata iz javnog sustava, a ne naknada za sadašnji rad.'],
      ],
    },
    {
      id: 'v-proces', vrsta: 'poredaj', naslov: 'Od vrućine do nove cijene', pokriva: ['PIG-10-003', 'PIG-10-007'],
      q: 'Poredaj korake tržišnog procesa kad vrućine povećaju potražnju za lubenicama.',
      niz: ['Vrućine povećaju želju kupaca za lubenicama.', 'Pri staroj cijeni traži se više nego što se nudi.', 'Prodavači podižu cijenu jer roba brzo nestaje.', 'Viša cijena potiče veću ponuđenu i manju traženu količinu.', 'Uspostavi se nova ravnoteža s višom cijenom i većom količinom.'],
      exp: 'Najprije se pomakne potražnja, zatim nastane manjak, a cijena ga uklanja. Pretpostavljamo da prodavači mogu dopremiti više lubenica.',
    },
    {
      id: 'v-ravnoteza', vrsta: 'racun', naslov: 'Izračunaj ravnotežu', pokriva: ['PIG-10-007'],
      q: 'Na tržištu je tražena količina Qd = 500 − 40 · P, a ponuđena Qs = 100 + 60 · P (P je cijena u eurima, Q broj komada). Odredi ravnotežu, zatim manjak pri cijeni 3 eura i višak pri cijeni 6 eura.',
      polja: [['Ravnotežna cijena', 4, 'eura'], ['Ravnotežna količina', 340, 'komada'], ['Manjak pri 3 eura', 100, 'komada'], ['Višak pri 6 eura', 200, 'komada']],
      koraci: ['Izjednači: 500 − 40P = 100 + 60P, pa je 400 = 100P i P = 4.', 'Količina: 500 − 40 · 4 = 340.', 'Pri 3 eura: Qd = 380, Qs = 280, manjak je 100.', 'Pri 6 eura: Qd = 260, Qs = 460, višak je 200.'],
      exp: 'Ispod ravnotežne cijene nastaje manjak, a iznad nje višak.',
    },
    {
      id: 'v-pomaci', vrsta: 'razvrstaj', naslov: 'Što se pomiče', pokriva: ['PIG-10-007'],
      q: 'Analiziraj svaki događaj na navedenom tržištu i odredi što se mijenja, uz ostalo nepromijenjeno.',
      skupine: ['Pomak potražnje', 'Pomak ponude', 'Kretanje po krivulji'],
      stavke: [
        ['Tržište kruha: poskupi brašno.', 1, 'Brašno je sirovina, pa raste trošak i ponuda se pomiče ulijevo.'],
        ['Tržište bicikala: kupcima porastu dohoci.', 0, 'Uz veći dohodak kupci pri svakoj cijeni žele više bicikala.'],
        ['Tržište kave u kafiću: cijena kave raste i gosti je naručuju rjeđe.', 2, 'Mijenja se cijena samog proizvoda, pa se mijenja samo tražena količina.'],
        ['Tržište margarina: maslac znatno poskupi.', 0, 'Margarin zamjenjuje maslac, pa potražnja za njim raste.'],
        ['Tržište meda: loša godina za pčele.', 1, 'Manje se meda može ponuditi pri svakoj cijeni.'],
      ],
    },
    {
      id: 'v-elast', vrsta: 'racun', naslov: 'Koliko kupci reagiraju', pokriva: ['PIG-10-007'],
      q: 'Pekarnica podigne cijenu peciva s 0,50 na 0,60 eura. Dnevna prodaja padne s 400 na 360 komada. Izračunaj elastičnost (bez predznaka) i novi dnevni prihod.',
      polja: [['Porast cijene', 20, '%'], ['Pad količine', 10, '%'], ['Elastičnost', 0.5, ''], ['Novi prihod', 216, 'eura']],
      koraci: ['Cijena: 0,10 : 0,50 = 20 %.', 'Količina: 40 : 400 = 10 %.', 'Elastičnost: 10 : 20 = 0,5.', 'Prihod: 0,60 · 360 = 216 eura, a prije je bio 0,50 · 400 = 200 eura.'],
      exp: 'Elastičnost je manja od 1, pa je potražnja neelastična i prihod je porastao. Prihod nije isto što i dobit.',
    },
    {
      id: 'v-strop', vrsta: 'otvoreni', naslov: 'Analiziraj najvišu cijenu', pokriva: ['PIG-10-007', 'PIG-10-003'],
      q: 'Zamisli da država odredi najvišu cijenu najma stana u jednom gradu, nižu od ravnotežne. Analiziraj posljedice za ponudu i potražnju i objasni kakvu ulogu država tu ima u mješovitom sustavu.',
      kriteriji: ['navodi da tražena količina stanova raste, a ponuđena pada ili se ne povećava', 'zaključuje da nastaje ili raste manjak i opisuje jednu posljedicu', 'navodi i moguću korist i onoga tko gubi', 'objašnjava da država time zamjenjuje dio odluka koje bi inače donijelo tržište'],
      ogledni: 'Uz nižu najamninu više ljudi traži stan, a dio vlasnika radije ga ne iznajmljuje, pa nastaje **manjak**. Korist imaju najmoprimci koji stan dobiju po nižoj cijeni, a gube oni koji ga ne nađu i vlasnici. Kratkoročno se broj stanova teško mijenja, a dugoročno ponuda može jače reagirati. Država ovdje ograničava cijenu koju bi inače oblikovali ponuda i potražnja.',
    },
  ],

  kviz: [
    { q: 'Koji niz sadrži samo ekonomske procese?', o: ['oporezivanje, proračun, glasanje, donošenje zakona', 'proizvodnja, raspodjela, razmjena, potrošnja', 'Sabor, Vlada, sudovi, banke', 'rad, zemlja, kapital, poduzetnik'], t: 1, pokriva: ['PIG-10-003'], exp: 'To su četiri procesa koja se stalno ponavljaju. Rad, zemlja i kapital faktori su proizvodnje.' },
    { q: 'Kako u pravilu teku novčani i stvarni tok u kružnom toku?', o: ['u istom smjeru između istih sudionika', 'samo od države prema kućanstvima', 'u suprotnim smjerovima', 'neovisno i bez ikakve veze'], t: 2, pokriva: ['PIG-10-003'], exp: 'Proizvodi idu kućanstvu, a novac zauzvrat poduzeću. Slično je s radom i plaćom.' },
    { q: 'Tko u tržišnom sustavu uglavnom usmjerava što će se proizvoditi?', o: ['cijene koje nastaju iz odluka kupaca i prodavača', 'državni plan koji svakom poduzeću propisuje količine', 'isključivo najveći proizvođač', 'odluka udruge potrošača'], t: 0, pokriva: ['PIG-10-003'], exp: 'Cijene javljaju što kupci traže i što se isplati nuditi.' },
    { q: 'Što opisuje zakon potražnje, uz ostale uvjete nepromijenjene?', o: ['Viša cijena povećava traženu količinu.', 'Viši dohodak uvijek snižava cijenu.', 'Veća ponuda povećava cijenu.', 'Viša cijena smanjuje traženu količinu.'], t: 3, pokriva: ['PIG-10-007'], exp: 'Cijena i tražena količina kreću se u suprotnim smjerovima.' },
    { q: 'Traži se 80 ulaznica, a nudi ih se 120. Kako to tumačiš?', o: ['manjak od 40 ulaznica i pritisak na rast cijene ulaznica', 'višak od 40 ulaznica i pritisak na pad cijene', 'ravnoteža pri 100 ulaznica', 'višak od 200 ulaznica i pad ponude'], t: 1, pokriva: ['PIG-10-007'], exp: 'Ponuđena količina premašuje traženu za 120 − 80 = 40.' },
    { q: 'Što se događa na tržištu pri ravnotežnoj cijeni?', o: ['Svi koji nešto žele to dobiju besplatno.', 'Ponuđena količina premašuje traženu.', 'Tražena i ponuđena količina jednake su.', 'Cijena se više nikada ne može promijeniti.'], t: 2, pokriva: ['PIG-10-007'], exp: 'Ravnoteža traje dok se ne pomakne ponuda ili potražnja.' },
    { q: 'Koji događaj pomiče krivulju ponude rajčica udesno?', o: ['bolja tehnologija uzgoja u plastenicima', 'veće plaće kupaca koji rajčice kupuju na tržnicama', 'poskupljenje gnojiva', 'niža cijena rajčica na tržnici'], t: 0, pokriva: ['PIG-10-007'], exp: 'Bolja tehnologija omogućuje veću ponudu pri svakoj cijeni.' },
    { q: 'Poskupe pisači za kućnu uporabu. Što je s potražnjom za njihovim spremnicima tinte, kao dopunskim dobrom?', o: ['Pomiče se udesno.', 'Ostaje sigurno ista.', 'Pretvara se u ponudu.', 'Pomiče se ulijevo.'], t: 3, pokriva: ['PIG-10-007'], exp: 'Manje prodanih pisača znači manju potrebu za tintom.' },
    { q: 'Potražnja se pomakne udesno, a ponuda ostane ista. Što slijedi za ravnotežu?', o: ['Cijena pada, a količina raste.', 'Cijena i količina rastu.', 'Cijena raste, a količina pada.', 'Cijena i količina padaju.'], t: 1, pokriva: ['PIG-10-007'], exp: 'Veća potražnja pri staroj cijeni stvara manjak, pa raste cijena, a s njom i ponuđena količina.' },
    { q: 'Cijena lijeka koji nema zamjenu poraste 10 %, a tražena količina padne 1 %. Kakva je potražnja?', o: ['elastična jer je cijena porasla više nego što je pala količina', 'savršeno elastična', 'neelastična jer kupci slabo reagiraju', 'jedinično elastična'], t: 2, pokriva: ['PIG-10-007'], exp: 'Elastičnost je 1 : 10 = 0,1, dakle znatno manja od 1.' },
    { q: 'Što obično izaziva najniža otkupna cijena određena iznad ravnotežne?', o: ['manjak proizvoda', 'višak proizvoda', 'nestanak ponude', 'veću traženu količinu'], t: 1, pokriva: ['PIG-10-007'], exp: 'Viša cijena povećava ponuđenu, a smanjuje traženu količinu.' },
    { q: 'Što vrijedi za najvišu maloprodajnu cijenu koju Vlada odredi po zakonu?', o: ['Trgovac mora naplatiti točno taj iznos.', 'Trgovac je smije premašiti uz objašnjenje.', 'Vrijedi samo za kupce s niskim dohotkom.', 'Trgovac smije prodavati i jeftinije od nje.'], t: 3, pokriva: ['PIG-10-007', 'PIG-10-003'], exp: 'To je gornja granica: iznad nje se ne smije, a ispod nje smije.' },
  ],

  kartice: [
    ['Tržište', 'Svaki oblik susreta ponude i potražnje.'],
    ['Ekonomski sustav', 'Način na koji društvo odlučuje što, kako i za koga proizvoditi.'],
    ['Kružni tok', 'Prikaz stvarnih i novčanih tokova među sudionicima gospodarstva.'],
    ['Zakon potražnje', 'Uz ostalo isto, viša cijena smanjuje traženu količinu.'],
    ['Zakon ponude', 'Uz ostalo isto, viša cijena povećava ponuđenu količinu.'],
    ['Ravnotežna cijena', 'Cijena pri kojoj su tražena i ponuđena količina jednake.'],
    ['Višak', 'Ponuđena količina veća je od tražene.'],
    ['Manjak', 'Tražena količina veća je od ponuđene.'],
    ['Pomak krivulje', 'Promjena zbog čimbenika koji nije cijena samog proizvoda.'],
    ['Zamjenska i dopunska dobra', 'Zamjenska se koriste umjesto drugoga, a dopunska zajedno s njim.'],
    ['Elastičnost potražnje', 'Postotna promjena tražene količine podijeljena s postotnom promjenom cijene, bez predznaka.'],
    ['Najviša cijena', 'Gornja dopuštena cijena; ispod ravnotežne stvara manjak.'],
  ],

  sazetak: [
    ['Procesi i kružni tok', 'Proizvodnja, raspodjela, razmjena, potrošnja. Kućanstva nude faktore i kupuju dobra, a poduzeća obratno. Uključuju se i država i inozemstvo.'],
    ['Zakoni', 'Uz ostalo nepromijenjeno: viša cijena znači **manju traženu** i **veću ponuđenu** količinu.'],
    ['Ravnoteža', 'Qd = Qs. Višak tlači cijenu prema dolje, a manjak prema gore.'],
    ['Pomaci', 'Cijena proizvoda: kretanje po krivulji. Drugi čimbenik: pomak krivulje.'],
    ['Elastičnost', '% promjene količine : % promjene cijene. Veće od 1 elastično, manje od 1 neelastično.'],
    ['Ograničavanje cijena', 'Najviša cijena ispod ravnotežne: manjak. Najniža iznad ravnotežne: višak.'],
  ],

  ciljevi: [
    ['Objašnjavam ekonomske procese, ulogu tržišta u ekonomskim sustavima i kružni tok.', ['PIG-10-003']],
    ['Analiziram ponudu, potražnju, ravnotežu, višak i manjak.', ['PIG-10-007']],
    ['Analiziram pomake krivulja, elastičnost i ograničavanje cijena.', ['PIG-10-007']],
  ],

  provjera: {
    datum: '2026-12-26',
    izvori: [
      ['Ustav Republike Hrvatske (zakon.hr)', 'https://www.zakon.hr/z/94/ustav-republike-hrvatske'],
      ['Zakon o iznimnim mjerama kontrole cijena, NN 40/25', 'https://narodne-novine.nn.hr/clanci/sluzbeni/2025_03_40_540.html'],
    ],
  },
}

export default poglavlje
