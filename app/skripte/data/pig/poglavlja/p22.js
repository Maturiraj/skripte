// PIG-22 · Solidarnost i održivi razvoj. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski. Brojke u primjerima i zadatcima su izmišljene.
const poglavlje = {
  broj: 22,
  oznaka: 'PIG-22',
  naslov: 'Solidarnost i održivi razvoj',
  uvod: 'Nova tvornica donosi plaće, ali i otpadne vode. Turizam puni proračun, ali opterećuje obalu. U ovom poglavlju učiš povezati ljudsko djelovanje i gospodarski razvoj s okolišem te objasniti kako se političkim odlukama upravlja hrvatskim vodama, šumama, morem i energijom.',
  trajanje: '45 min',

  dijagnostika: [
    { q: 'Što najbolje opisuje održivi razvoj?', o: ['rast proizvodnje bez obzira na posljedice', 'zabrana svake gradnje u prirodi', 'razvoj koji čuva mogućnosti budućih naraštaja', 'razvoj koji se oslanja samo na uvoz sirovina'], t: 2, exp: 'Održivi razvoj zadovoljava današnje potrebe, a budućim naraštajima ne oduzima mogućnost da zadovolje svoje.', lekcija: 'odrzivost' },
    { q: 'Tvrtka ispušta otpadnu vodu u rijeku, a štetu trpe ribari nizvodno. To je primjer', o: ['negativnog vanjskog učinka.', 'pozitivnog vanjskog učinka.', 'savršene tržišne konkurencije.', 'javnog duga države.'], t: 0, exp: 'Trošak pada na one koji nisu sudjelovali u odluci i za to nisu dobili naknadu.', lekcija: 'veza' },
    { q: 'Koji akt određuje da more, vode i šume koji su od interesa za Republiku imaju osobitu zaštitu?', o: ['državni proračun', 'statut škole', 'program političke stranke', 'Ustav Republike Hrvatske'], t: 3, exp: 'To određuje članak 52. Ustava, a način korištenja uređuju zakoni.', lekcija: 'dobra' },
    { q: 'Koncesija je', o: ['trajni prijenos vlasništva nad prirodnim dobrom.', 'ugovorom stečeno pravo korištenja na određeno vrijeme.', 'porez koji plaćaju svi građani jednako.', 'kazna za onečišćenje okoliša.'], t: 1, exp: 'Koncesionar dobiva pravo korištenja prema ugovoru i plaća naknadu, a ne postaje vlasnik dobra.', lekcija: 'odluke' },
    { q: 'Tko donosi zakone kojima se uređuje korištenje prirodnih bogatstava?', o: ['Hrvatski sabor', 'Ustavni sud', 'pučki pravobranitelj', 'Državni zavod za statistiku'], t: 0, exp: 'Sabor je nositelj zakonodavne vlasti.', lekcija: 'odluke' },
  ],

  lekcije: [
    {
      id: 'veza',
      naslov: 'Čovjek, gospodarstvo i okoliš',
      pokriva: ['PIG-11-003'],
      blokovi: [
        { p: 'Svako gospodarstvo uzima nešto iz prirode i nešto joj vraća. Uzima vodu, drvo, kamen, energiju i prostor. Vraća otpad, otpadne vode i ispušne plinove. Zato **ljudsko djelovanje**, **gospodarski razvoj** i **očuvanje okoliša** ne možemo promatrati odvojeno.' },
        { p: '**Gospodarski rast** je povećanje količine proizvedenih dobara i usluga, najčešće mjereno realnim BDP-om. **Gospodarski razvoj** širi je pojam: uključuje i kvalitetu života, obrazovanje, zdravlje i stanje okoliša. Rast može postojati i kad se okoliš pogoršava.' },
        { tablica: { zaglavlje: ['Djelovanje', 'Gospodarska korist', 'Mogući pritisak na okoliš', 'Kako ga smanjiti'], redci: [
          ['turizam na obali', 'radna mjesta i prihodi', 'više otpada, veća potrošnja vode, betonizacija', 'prostorni planovi, pročišćavanje voda, ograničenja gradnje'],
          ['poljoprivreda', 'hrana i zaposlenost na selu', 'gnojiva i pesticidi u tlu i vodi', 'precizno doziranje, zaštitni pojasevi uz vodotoke'],
          ['sječa šuma', 'drvo za industriju i grijanje', 'erozija i gubitak staništa', 'sječa prema planu i obnova šume'],
          ['cestovni promet', 'prijevoz ljudi i robe', 'onečišćenje zraka i buka', 'željeznica, javni prijevoz, čišća vozila'],
        ] } },
        { p: 'Veza djeluje u oba smjera. Uništen okoliš koči gospodarstvo: suša smanjuje urod, a onečišćeno more tjera goste. Čist okoliš može biti izvor prihoda, primjerice u ekološkoj poljoprivredi ili obnovljivoj energiji.' },
        { p: 'Kad netko svojim djelovanjem nanese štetu drugima, a ne plati je, govorimo o **negativnom vanjskom učinku**. Tada je proizvod na tržištu jeftiniji nego što stvarno stoji društvo. Država to ispravlja propisima, naknadama, porezima i poticajima. Načelo **onečišćivač plaća** znači da trošak onečišćenja snosi onaj tko ga je prouzročio.' },
        { kljuc: ['Kako povezati pojmove', '**Djelovanje → korist za gospodarstvo → učinak na okoliš → povratni učinak na gospodarstvo → mjera.** Dobar odgovor ne staje na „to zagađuje”.'] },
        { primjer: {
          id: 'pr-laguna', pokriva: ['PIG-11-003'],
          q: 'Mali otok udvostručio je broj noćenja. Prihodi rastu, ali ljeti nedostaje pitke vode i gomila se otpad. Poveži ljudsko djelovanje, razvoj i okoliš te predloži mjeru.',
          koraci: ['Djelovanje: više gostiju i nova gradnja. Korist: veći prihodi i više radnih mjesta.', 'Učinak na okoliš: veća potrošnja vode i više otpada nego što sustavi mogu podnijeti.', 'Povratni učinak: nestašice i nered odbijaju goste, pa ugrožavaju budući rast.', 'Mjera: dio prihoda uložiti u vodoopskrbu i odvajanje otpada te ograničiti novu gradnju prema mogućnostima otoka.'],
          odgovor: 'Turizam potiče rast, ali bez ulaganja i ograničenja troši resurse o kojima i sam ovisi.',
        } },
        { greske: ['„Rast i razvoj isto su.” Rast je veća proizvodnja, a razvoj uključuje i kvalitetu života.', '„Zaštita okoliša uvijek je samo trošak.” Ona čuva resurse i može otvoriti nove poslove.'] },
        { provjera: { q: 'Koja mjera primjenjuje načelo da onečišćivač plaća?', o: ['Svi građani jednako plaćaju čišćenje tvorničke mrlje.', 'Tvornica snosi trošak sanacije štete koju je prouzročila.', 'Država briše podatke o onečišćenju rijeke.', 'Ribari sami čiste rijeku o svom trošku.'], t: 1, exp: 'Trošak se prebacuje na onoga tko je štetu prouzročio, a ne na građane ili oštećene.' } },
      ],
    },
    {
      id: 'odrzivost',
      naslov: 'Održivi razvoj i solidarnost',
      pokriva: ['PIG-11-003'],
      blokovi: [
        { p: '**Održivi razvoj** zadovoljava potrebe današnjih ljudi, a budućima ne oduzima mogućnost da zadovolje svoje. Oslanja se na tri povezana stupa: **gospodarski**, **društveni** i **okolišni**. Ako jedan zanemariš, razvoj dugoročno ne traje.' },
        { p: '**Solidarnost** znači da brinemo i za posljedice koje pogađaju druge. Solidarnost **među naraštajima** čuva resurse za djecu i unuke. Solidarnost **među ljudima i krajevima** traži da koristi i tereti budu pravedno raspoređeni. Solidarnost **među državama** važna je jer zrak, rijeke i klima ne staju na granici.' },
        { tablica: { zaglavlje: ['Načelo', 'Što traži', 'Primjer'], redci: [
          ['onečišćivač plaća', 'trošak snosi onaj tko onečišćuje', 'tvrtka plaća sanaciju izlivenog ulja'],
          ['predostrožnost', 'kad prijeti ozbiljna šteta, zaštita se ne odgađa ni bez potpune znanstvene sigurnosti', 'zahvat se zaustavlja dok se rizik za izvor pitke vode ne istraži'],
          ['sudjelovanje javnosti', 'građani mogu iznijeti primjedbe prije odluke', 'javna rasprava o utjecaju novog odlagališta'],
          ['kružno gospodarstvo', 'stvari što dulje ostaju u uporabi', 'popravak, ponovna uporaba i recikliranje'],
        ] } },
        { p: 'Države se oko održivosti dogovaraju i međunarodno. Ujedinjeni narodi prihvatili su 2015. godine program do 2030. sa 17 **ciljeva održivog razvoja**. Ti ciljevi uz okoliš obuhvaćaju siromaštvo, obrazovanje, zdravlje i dostojan rad.' },
        { savjet: ['Pojedinac i sustav', 'Odvajanje otpada i štednja vode pomažu, ali nisu dovoljni. Potrebna su i javna ulaganja, propisi i odgovorno poslovanje.'] },
        { primjer: {
          id: 'pr-kamenolom', pokriva: ['PIG-11-003'],
          q: 'Investitor želi otvoriti kamenolom blizu sela. Donio bi 40 radnih mjesta, a mještani se boje prašine i oštećenja izvora. Procijeni prijedlog s tri stupa održivosti.',
          koraci: ['Gospodarski stup: nova radna mjesta, prihodi i građevinski materijal.', 'Društveni stup: zdravlje mještana, buka, promet i pravedna raspodjela koristi.', 'Okolišni stup: izvor vode, prašina, krajolik i obnova terena nakon iskopa.', 'Zaključak donijeti tek nakon procjene utjecaja na okoliš i javne rasprave, s jasnim uvjetima.'],
          odgovor: 'Projekt je održiv samo ako korist ne nastaje na štetu zdravlja i izvora te ako su uvjeti zaštite provedivi i nadzirani.',
        } },
        { provjera: { q: 'Koji je primjer solidarnosti među naraštajima?', o: ['Potrošiti cijelu zalihu podzemne vode u jednom desetljeću.', 'Odgoditi sanaciju otpada da je plate unuci.', 'Koristiti šumu tako da se može obnoviti i za buduće ljude.', 'Sniziti cijenu goriva samo za jednu sezonu.'], t: 2, exp: 'Obnovljivo gospodarenje ostavlja budućim naraštajima šumu i koristi koje ona daje.' } },
      ],
    },
    {
      id: 'dobra',
      naslov: 'Ustav i prirodna bogatstva',
      pokriva: ['PIG-12-007'],
      blokovi: [
        { p: 'Hrvatska ne prepušta svoje resurse samo tržištu. **Ustav** među najviše vrednote ubraja očuvanje prirode i čovjekova okoliša (članak 3.). Jamči pravo na zdrav život i traži da država osigura uvjete za zdrav okoliš (članak 69.).' },
        { p: 'Prema **članku 52.**, more, morska obala i otoci, vode, zračni prostor, rudno blago i druga prirodna bogatstva, ali i zemljište, šume te druge stvari za koje zakon odredi da su od interesa za Republiku, imaju **osobitu zaštitu**. Zakon određuje kako ih vlasnici i korisnici smiju upotrebljavati.' },
        { p: 'Poduzetnička sloboda i vlasnička prava mogu se iznimno ograničiti zakonom radi zaštite, među ostalim, prirode, okoliša i zdravlja ljudi (članak 50.).' },
        { tablica: { zaglavlje: ['Resurs', 'Ključno pravilo', 'Tko ima važnu ulogu'], redci: [
          ['vode', 'opće dobro; vode u rijekama, jezerima i podzemlju ne mogu biti ničije vlasništvo (Zakon o vodama)', 'Sabor donosi strategiju upravljanja vodama; Hrvatske vode upravljaju javnim vodnim dobrom'],
          ['šume', 'dobro od interesa za Republiku; gospodari se održivo (Zakon o šumama)', 'državnim šumama u pravilu gospodare Hrvatske šume d.o.o.'],
          ['pomorsko dobro', 'opće dobro; na njemu se ne može steći vlasništvo, a javnost ima pravo na opću uporabu', 'koncesije daju Vlada, županije ili ovlaštene općine i gradovi'],
        ] } },
        { kljuc: ['Osobita zaštita nije isto što i državno vlasništvo', 'Šuma može biti privatna, a ipak pod osobitom zaštitom. Zato i privatni vlasnik mora poštovati zakonska pravila.'] },
        { primjer: {
          id: 'pr-plaza', pokriva: ['PIG-12-007'],
          q: 'Poduzetnik s koncesijom za uređenje javne plaže postavi ogradu i počne naplaćivati ulaz. Objasni problem.',
          koraci: ['Plaža je dio pomorskog dobra, a to je opće dobro od interesa za Republiku.', 'Zakon o pomorskom dobru i morskim lukama jamči opću uporabu i slobodan pristup moru.', 'Koncesija za javnu plažu ne smije dopustiti ograđivanje ni naplatu ulaza.'],
          odgovor: 'Koncesija ne čini poduzetnika vlasnikom plaže; ograda i ulaznica na javnoj plaži protive se zakonu.',
        } },
        { greske: ['„Koncesionar postaje vlasnik mora ispred hotela.” Na pomorskom dobru ne može se steći vlasništvo.', '„Članak 52. kaže da je sve prirodno bogatstvo državno.” Članak govori o osobitoj zaštiti i zakonskim uvjetima korištenja.'] },
        { provjera: { q: 'Zašto država smije zakonom ograničiti gradnju na privatnom šumskom zemljištu?', o: ['Jer privatno vlasništvo u Hrvatskoj ne postoji.', 'Jer šume uživaju osobitu zaštitu zbog općeg interesa.', 'Jer svaku odluku o zemljištu donosi Ustavni sud.', 'Jer je svaka šuma automatski pomorsko dobro.'], t: 1, exp: 'Ustav predviđa osobitu zaštitu i zakonske uvjete korištenja, pa vlasnik nema neograničenu slobodu.' } },
      ],
    },
    {
      id: 'odluke',
      naslov: 'Od strategije do koncesije',
      pokriva: ['PIG-12-007'],
      blokovi: [
        { p: 'Upravljanje resursima niz je **političkih odluka**. **Sabor** donosi zakone i temeljne strategije. **Vlada** predlaže zakone, donosi uredbe i programe te provodi politiku. **Županije, gradovi i općine** odlučuju o pitanjima od područnog i lokalnog značenja. Inspekcije i sudovi nadziru poštuju li se pravila.' },
        { p: '**Strategija** je dugoročni dokument koji određuje ciljeve i smjer. **Nacionalna razvojna strategija do 2030.** krovni je razvojni dokument. **Strategija energetskog razvoja do 2030. s pogledom na 2050.** usmjerava energetiku, među ostalim prema obnovljivim izvorima, energetskoj učinkovitosti i sigurnoj opskrbi. Uz nju postoje strategije i planovi za vode i šume.' },
        { p: 'Energetske odluke imaju više ciljeva koji se mogu sukobiti: sigurnu opskrbu, prihvatljivu cijenu i manji utjecaj na okoliš. Vjetroelektrana smanjuje ispuštanje plinova, ali joj treba prostor i može utjecati na ptice. Zato se procjenjuje **gdje** i **pod kojim uvjetima** graditi.' },
        { p: '**Koncesija** je pravo koje se stječe ugovorom, na određeno vrijeme i pod određenim uvjetima. Koncesionar obično plaća **koncesijsku naknadu**. Davatelj koncesije, ovisno o posebnom zakonu, može biti Sabor, Vlada, tijelo državne uprave, lokalna ili područna jedinica ili druga ovlaštena pravna osoba. Opći postupak uređuje Zakon o koncesijama, a pojedinosti posebni zakoni.' },
        { kljuc: ['Pet pitanja za svaku odluku o resursu', '1. Koji je resurs? 2. Koji propis ili strategija vrijedi? 3. Tko odlučuje? 4. Tko ima korist, a tko snosi trošak? 5. Tko nadzire provedbu?'] },
        { savjet: ['Uloga građana', 'Prijedloge propisa možeš komentirati u javnom savjetovanju, primjerice na portalu e-Savjetovanja. Možeš tražiti informacije, sudjelovati u javnim raspravama i obratiti se predstavnicima ili inspekciji.'] },
        { primjer: {
          id: 'pr-izvor', pokriva: ['PIG-12-007'],
          q: 'Tvrtka želi puniti vodu s izvora i prodavati je. Objasni kako se o takvom korištenju resursa politički odlučuje.',
          koraci: ['Voda je opće dobro, pa tvrtka ne može kupiti izvor vode i njime raspolagati po volji.', 'Zakoni koje donosi Sabor određuju uvjete, a za gospodarsko korištenje vode potrebna je koncesija.', 'Nadležni davatelj provodi postupak i ugovorom određuje količinu, rok, naknadu i uvjete zaštite.', 'Nadzor provjerava poštuju li se uvjeti; opskrba stanovništva pitkom vodom ima prednost.'],
          odgovor: 'Korištenje je moguće samo prema zakonu i koncesiji, uz ograničenu količinu, naknadu i nadzor.',
        } },
        { provjera: { q: 'Čemu ponajprije služi strategija energetskog razvoja?', o: ['dodjeli ocjena učenicima', 'presuđivanju u pojedinom sporu', 'određivanju dugoročnih ciljeva i smjera energetike', 'izboru gradonačelnika'], t: 2, exp: 'Strategija daje dugoročni okvir prema kojem se donose kasniji programi, propisi i ulaganja.' } },
        { savjet: ['Provjereno 26. 12. 2026.', 'Izvori: Ustav Republike Hrvatske (pročišćeni tekst, NN 85/10 i 5/14); Zakon o vodama (NN 66/19, 84/21, 47/23); Zakon o šumama (NN 68/18, 115/18, 98/19, 32/20, 145/20, 101/23, 36/24); Zakon o pomorskom dobru i morskim lukama (NN 83/23); Zakon o koncesijama (NN 69/17, 107/20, 69/26); Zakon o zaštiti okoliša (NN 80/13, 153/13, 78/15, 12/18, 118/18); Strategija energetskog razvoja (NN 25/20); Nacionalna razvojna strategija do 2030. (NN 13/21). Prije ispita provjeri je li bilo izmjena.'] },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-ucinci', vrsta: 'razvrstaj', naslov: 'Održivo ili neodrživo?', pokriva: ['PIG-11-003'],
      q: 'Prepoznaj povezuje li svaki primjer gospodarsku korist s očuvanjem okoliša ili je postiže na njegov račun.',
      skupine: ['čuva okoliš uz gospodarsku korist', 'korist na račun okoliša'],
      stavke: [
        ['Pogon smanjuje potrošnju energije i tako snižava troškove.', 0, 'Manja potrošnja štedi novac i resurse.'],
        ['Tvrtka jeftino odlaže otpad u šumi.', 1, 'Trošak se prebacuje na prirodu i druge ljude.'],
        ['Poljoprivrednik navodnjava kap po kap.', 0, 'Urod se čuva uz manju potrošnju vode.'],
        ['Šljunak se vadi iz korita bez dozvole.', 1, 'Zarada nastaje uz oštećenje vodotoka i kršenje pravila.'],
        ['Radionica popravlja i ponovno prodaje uređaje.', 0, 'Nastaje posao, a smanjuje se otpad.'],
      ],
    },
    {
      id: 'v-intenzitet', vrsta: 'racun', naslov: 'Rast i potrošnja vode', pokriva: ['PIG-11-003'],
      q: 'Izmišljeni podatci: tvornica je prošle godine proizvela 2000 proizvoda i potrošila 10 000 litara vode. Ove godine proizvela je 2500 proizvoda i potrošila 11 000 litara. Izračunaj potrošnju po proizvodu u obje godine i postotnu promjenu ukupne potrošnje.',
      polja: [['voda po proizvodu prošle godine', 5, 'l'], ['voda po proizvodu ove godine', 4.4, 'l'], ['porast ukupne potrošnje', 10, '%']],
      koraci: ['Prošle godine: 10 000 : 2000 = 5 litara po proizvodu.', 'Ove godine: 11 000 : 2500 = 4,4 litre po proizvodu.', 'Ukupna potrošnja: (11 000 − 10 000) : 10 000 · 100 = 10 %.'],
      exp: 'Tvornica vodu koristi učinkovitije, ali ukupno je troši više. Učinkovitost zato sama ne jamči manji pritisak na okoliš.',
    },
    {
      id: 'v-koncesija', vrsta: 'poredaj', naslov: 'Put do koncesije', pokriva: ['PIG-12-007'],
      q: 'Poredaj pojednostavnjene korake dodjele koncesije javnim nadmetanjem.',
      niz: ['Davatelj objavljuje obavijest s uvjetima.', 'Zainteresirani predaju ponude.', 'Stručno povjerenstvo ocjenjuje ponude.', 'Davatelj donosi odluku o odabiru.', 'Sklapa se ugovor o koncesiji.', 'Koncesionar koristi dobro, plaća naknadu i podliježe nadzoru.'],
      exp: 'Uvjeti moraju biti poznati prije ponuda. Ugovor slijedi nakon odluke, a korištenje tek na temelju ugovora.',
    },
    {
      id: 'v-tko', vrsta: 'razvrstaj', naslov: 'Koja vrsta odluke?', pokriva: ['PIG-12-007'],
      q: 'Svrstaj primjere kako bi objasnio ili objasnila koja odluka čemu služi u upravljanju resursima.',
      skupine: ['zakon', 'strategija', 'koncesija'],
      stavke: [
        ['Opće pravilo da se na pomorskom dobru ne može steći vlasništvo.', 0, 'Obvezujuće opće pravilo donosi Sabor zakonom.'],
        ['Dugoročni ciljevi razvoja energetike do 2030. godine.', 1, 'Strategija određuje smjer i ciljeve.'],
        ['Pravo jedne tvrtke na korištenje određene lokacije na deset godina.', 2, 'Riječ je o vremenski ograničenom ugovornom pravu pojedinog korisnika.'],
        ['Obveza svih korisnika šuma da poštuju pravila održivog gospodarenja.', 0, 'Pravilo vrijedi općenito i ima pravnu snagu.'],
      ],
    },
    {
      id: 'v-brana', vrsta: 'otvoreni', naslov: 'Farma uz rijeku', pokriva: ['PIG-11-003'],
      q: 'Velika farma otvorena uz rijeku povećala je zaposlenost, ali nizvodno raste onečišćenje. Objasni vezu djelovanja, gospodarstva i okoliša te predloži jednu mjeru.',
      kriteriji: ['navodi gospodarsku korist farme', 'povezuje djelovanje farme s onečišćenjem i posljedicom za druge', 'predlaže provedivu mjeru i objašnjava komu donosi korist'],
      ogledni: 'Farma donosi posao i proizvodnju hrane, ali otpadne tvari mogu dospjeti u rijeku i štetiti ribarstvu, turizmu i zdravlju. Farma treba izgraditi i plaćati sustav za zbrinjavanje gnojovke, uz redoviti nadzor vode. Tako se posao zadržava, a trošak štete ne pada na susjede.',
    },
    {
      id: 'v-suma', vrsta: 'otvoreni', naslov: 'Odluka o vjetroparku', pokriva: ['PIG-12-007'],
      q: 'Predložen je vjetropark na brdu s državnom šumom. Objasni kako se ovdje političkim odlukama upravlja resursima: navedi okvir, odlučivanje, sukob interesa i nadzor.',
      kriteriji: ['spominje ustavnu zaštitu ili zakon koji uređuje resurs', 'spominje strategiju i nadležna tijela', 'uspoređuje korist s mogućom štetom', 'navodi sudjelovanje javnosti ili nadzor'],
      ogledni: 'Šuma ima osobitu zaštitu, a njezino korištenje uređuje zakon. Energetska strategija podupire obnovljive izvore, no ne znači da je svaka lokacija prikladna. Nadležna tijela moraju procijeniti utjecaj na staništa i krajolik te saslušati javnost. Ako se projekt odobri, uvjete i obnovu terena treba nadzirati.',
    },
  ],

  kviz: [
    { q: 'Koja tvrdnja točno razlikuje gospodarski rast i razvoj?', o: ['Rast mjeri zdravlje i obrazovanje, a razvoj samo količinu proizvodnje.', 'Rast je veća proizvodnja, a razvoj obuhvaća i kvalitetu života.', 'Rast i razvoj dva su naziva za državni proračun.', 'Razvoj je moguć samo bez ikakve proizvodnje.'], t: 1, pokriva: ['PIG-11-003'], exp: 'Rast je kvantitativno povećanje, a razvoj uz njega gleda obrazovanje, zdravlje i okoliš.' },
    { q: 'Dugotrajna suša smanjila je urod i prihode sela. Što taj primjer pokazuje?', o: ['Stanje okoliša utječe na gospodarstvo.', 'Gospodarstvo ne ovisi o prirodnim resursima.', 'Manji urod uvijek znači da gospodarstvo raste.', 'Okoliš je važan samo stanovnicima gradova.'], t: 0, pokriva: ['PIG-11-003'], exp: 'Voda je uvjet proizvodnje, pa njezin nedostatak smanjuje urod i dohodak.' },
    { q: 'Koji su stupovi održivog razvoja?', o: ['zakonodavni, izvršni i sudbeni', 'proizvodni, trgovački i bankovni', 'državni, županijski i općinski', 'gospodarski, društveni i okolišni'], t: 3, pokriva: ['PIG-11-003'], exp: 'Održivost traži ravnotežu gospodarstva, društva i okoliša.' },
    { q: 'Grad uvodi naplatu otpada prema predanoj količini miješanog otpada. Koji je očekivani poticaj?', o: ['bacati sav otpad zajedno', 'kupovati što više ambalaže', 'više odvajati otpad', 'odvoziti otpad izvan grada'], t: 2, pokriva: ['PIG-11-003'], exp: 'Manja količina znači manji trošak, iako je potreban i nadzor protiv nezakonitog odlaganja.' },
    { q: 'Što traži načelo predostrožnosti?', o: ['Čekati da šteta nastane pa tek onda reagirati.', 'Štititi okoliš čim zaprijeti velika šteta.', 'Zabraniti svaku gospodarsku djelatnost.', 'Prepustiti procjenu rizika samo investitoru.'], t: 1, pokriva: ['PIG-11-003'], exp: 'Nedostatak potpune znanstvene sigurnosti nije razlog za odgodu zaštitnih mjera.' },
    { q: 'Kako recikliranje i popravak povezuju okoliš i gospodarstvo?', o: ['Štede sirovine i otvaraju poslove.', 'Povećavaju otpad kako bi rasla potrošnja.', 'Uklanjaju svaku potrebu za energijom.', 'Zamjenjuju sve propise o zaštiti okoliša.'], t: 0, pokriva: ['PIG-11-003'], exp: 'Dulja uporaba materijala smanjuje pritisak na prirodu i stvara posao u popravcima i preradi.' },
    { q: 'Što o dobrima od interesa za Republiku određuje članak 52. Ustava?', o: ['Sva su u isključivom vlasništvu države.', 'Njima slobodno raspolaže tko prvi dođe.', 'O njima odlučuju isključivo strane tvrtke.', 'Zakonski su posebno zaštićena.'], t: 3, pokriva: ['PIG-12-007'], exp: 'Ustav jamči osobitu zaštitu i zakonu prepušta uvjete korištenja.' },
    { q: 'Tko donosi strategiju upravljanja vodama?', o: ['ravnatelj škole', 'Ustavni sud', 'Hrvatski sabor', 'koncesionar'], t: 2, pokriva: ['PIG-12-007'], exp: 'Prema Zakonu o vodama to je dugoročni strateški dokument koji donosi Sabor.' },
    { q: 'Tko u pravilu gospodari šumama u vlasništvu Republike Hrvatske?', o: ['Hrvatska narodna banka', 'Hrvatske šume d.o.o.', 'Hrvatske vode', 'Državno izborno povjerenstvo'], t: 1, pokriva: ['PIG-12-007'], exp: 'Zakon o šumama povjerava ih javnom šumoposjedniku Hrvatske šume, uz određene iznimke.' },
    { q: 'Što koncesionar dobiva ugovorom o koncesiji?', o: ['privremeno i uvjetovano pravo korištenja', 'trajno vlasništvo nad morem ili izvorom', 'ovlast da sam mijenja zakone o resursu', 'oslobođenje od svakog nadzora i naknade'], t: 0, pokriva: ['PIG-12-007'], exp: 'Koncesija je vremenski ograničeno pravo s obvezama, a ne prijenos vlasništva nad općim dobrom.' },
    { q: 'Vlada želi više obnovljive energije, a općina brine za krajolik. Koji je primjeren način rješavanja?', o: ['odluka bez ikakvih podataka', 'skrivanje plana od mještana', 'prepuštanje lokacije samo investitoru', 'procjena utjecaja i javna rasprava'], t: 3, pokriva: ['PIG-12-007'], exp: 'Procjena i sudjelovanje javnosti otkrivaju koristi, štete i uvjete prije odluke.' },
    { q: 'Koji niz povezuje opći okvir s pojedinačnim korištenjem resursa?', o: ['ugovor o koncesiji, Ustav, izbor korisnika', 'izbor korisnika, strategija, Ustav', 'Ustav, zakon, koncesija', 'koncesija, zakon, Ustav'], t: 2, pokriva: ['PIG-12-007'], exp: 'Ustav daje temelj, zakon razrađuje uvjete, a koncesija dodjeljuje pravo određenom korisniku.' },
  ],

  kartice: [
    ['gospodarski rast', 'povećanje proizvodnje dobara i usluga, najčešće mjereno realnim BDP-om'],
    ['gospodarski razvoj', 'napredak koji uz proizvodnju obuhvaća i kvalitetu života'],
    ['održivi razvoj', 'razvoj koji ne ugrožava mogućnosti budućih naraštaja'],
    ['solidarnost među naraštajima', 'briga da i budući ljudi imaju resurse i zdrav okoliš'],
    ['negativni vanjski učinak', 'šteta za druge koju njezin uzročnik ne plaća'],
    ['onečišćivač plaća', 'trošak onečišćenja snosi onaj tko ga je prouzročio'],
    ['predostrožnost', 'zaštita se ne odgađa kad prijeti ozbiljna šteta'],
    ['kružno gospodarstvo', 'ponovna uporaba, popravak i recikliranje radi manje otpada'],
    ['opće dobro', 'dobro namijenjeno svima, pod posebnim zakonskim režimom'],
    ['osobita zaštita', 'ustavom predviđena zaštita dobara od interesa za Republiku'],
    ['strategija', 'dugoročni dokument s ciljevima i smjerom javne politike'],
    ['koncesija', 'ugovorom stečeno, vremenski ograničeno pravo pod propisanim uvjetima'],
  ],

  sazetak: [
    ['Veza', 'Gospodarstvo koristi prirodu i mijenja je, a stanje okoliša povratno utječe na rast.'],
    ['Održivost', 'Tri stupa: **gospodarski, društveni i okolišni**. Solidarnost vrijedi prema ljudima danas i sutra.'],
    ['Alati', 'Propisi, naknade, poticaji, procjena utjecaja i sudjelovanje javnosti.'],
    ['Ustav', 'Članak 52.: dobra od interesa za Republiku imaju **osobitu zaštitu**, a zakon uređuje korištenje.'],
    ['Odluke', 'Sabor donosi zakone i temeljne strategije, Vlada predlaže i provodi, a lokalne razine odlučuju u svom djelokrugu.'],
    ['Koncesija', 'Pravo korištenja na određeno vrijeme, uz uvjete, naknadu i nadzor. Ne daje vlasništvo nad općim dobrom.'],
  ],

  ciljevi: [
    ['Prepoznajem kako su ljudsko djelovanje i gospodarski razvoj povezani s okolišem i rastom.', ['PIG-11-003']],
    ['Procjenjujem primjer s pomoću tri stupa održivosti i solidarnosti.', ['PIG-11-003']],
    ['Objašnjavam ustavni i zakonski okvir upravljanja prirodnim bogatstvima.', ['PIG-12-007']],
    ['Objašnjavam ulogu strategija, koncesija i političkih tijela na primjeru.', ['PIG-12-007']],
  ],

  provjera: {
    datum: '2026-12-26',
    izvori: [
      ['Ustav Republike Hrvatske', 'https://www.zakon.hr/z/94/Ustav-Republike-Hrvatske'],
      ['Zakon o vodama', 'https://www.zakon.hr/z/124/zakon-o-vodama'],
      ['Zakon o šumama', 'https://www.zakon.hr/z/4025/zakon-o-sumama'],
      ['Zakon o pomorskom dobru i morskim lukama', 'https://www.zakon.hr/z/505/zakon-o-pomorskom-dobru-i-morskim-lukama'],
      ['Zakon o koncesijama', 'https://www.zakon.hr/z/157/zakon-o-koncesijama'],
      ['Zakon o zaštiti okoliša', 'https://www.zakon.hr/z/194/zakon-o-zastiti-okolisa'],
      ['Strategija energetskog razvoja', 'https://www.sabor.hr/sites/default/files/uploads/sabor/2019-10-31/111602/STRATEGIJA_ENERG_RAZVOJ_2030.pdf'],
    ],
  },
}

export default poglavlje
