// @autorski: zadatci i obrazloženja izvorni su i nisu službeni ispitni zadatci ni ključevi.
const poglavlje = {
  broj: 2,
  oznaka: 'A02',
  naslov: 'Glagolska rekcija',
  uvod: 'Mnogi njemački glagoli i pridjevi traže točno određen prijedlog, a svaki prijedlog traži određen padež. Hrvatski prijedlog tu često vara, pa se sveze uče kao cjelina: riječ, prijedlog i padež. U ovom poglavlju ponavljaš prijedloge po padežima i najvažnije rekcije glagola i pridjeva.',
  trajanje: '55 min',
  dijagnostika: [
    { q: 'Er fährt ohne ___ Bruder in den Urlaub.', o: ['seinem', 'seinen', 'seiner', 'seines'], t: 1, exp: 'Prijedlog **ohne** uvijek traži akuzativ, a imenica Bruder je muškog roda: seinen Bruder.', lekcija: 'l-padezi' },
    { q: 'Das Bild hängt jetzt an ___ Wand.', o: ['die', 'den', 'der', 'das'], t: 2, exp: 'Slika već visi, pa je pitanje **Wo?** i slijedi dativ. Wand je ženskog roda: an der Wand.', lekcija: 'l-dvojni' },
    { q: 'Wir warten seit einer Stunde ___ den Bus.', o: ['für', 'an', 'zu', 'auf'], t: 3, exp: 'Čekati nekoga ili nešto kaže se **warten auf** i akuzativ. Hrvatska rečenica nema prijedlog, pa ga treba zapamtiti.', lekcija: 'l-glagoli' },
    { q: 'Meine Eltern sind stolz ___ mich.', o: ['auf', 'über', 'mit', 'von'], t: 0, exp: 'Pridjev **stolz** veže se s prijedlogom auf i akuzativom: stolz auf mich.', lekcija: 'l-pridjevi' },
    { q: '___ des schlechten Wetters gingen wir spazieren.', o: ['Obwohl', 'Trotz', 'Trotzdem', 'Außer'], t: 1, exp: 'Ispred imenske skupine u genitivu sa značenjem „unatoč” stoji prijedlog **trotz**. Obwohl je veznik, a trotzdem prilog.', lekcija: 'l-padezi' }
  ],
  lekcije: [
    {
      id: 'l-padezi', naslov: 'Prijedlozi s dativom, akuzativom i genitivom', pokriva: ['NJEM-A-G08'],
      blokovi: [
        { p: 'Ovi prijedlozi uvijek traže isti padež, bez obzira na to izražava li rečenica kretanje ili mirovanje.' },
        { tablica: { zaglavlje: ['Padež', 'Prijedlozi', 'Primjer'], redci: [
          ['dativ', 'aus, bei, mit, nach, seit, von, zu, gegenüber, außer', 'Ich wohne bei meiner Tante.'],
          ['akuzativ', 'durch, für, gegen, ohne, um, bis', 'Wir gehen durch den Park.'],
          ['genitiv', 'während, wegen, trotz, statt, innerhalb, außerhalb', 'Während der Pause lese ich.']
        ] } },
        { kljuc: ['Oblici člana', '**Akuzativ:** den, die, das, die. **Dativ:** dem, der, dem, den (+ -n na imenici). **Genitiv:** des (+ -s/-es), der, des (+ -s/-es), der.'] },
        { tablica: { naslov: 'Značenja koja se lako zamijene', zaglavlje: ['Prijedlog', 'Značenje', 'Primjer'], redci: [
          ['nach + D', 'poslije; prema mjestu bez člana', 'Nach der Schule fahre ich nach Wien.'],
          ['zu + D', 'k osobi ili ustanovi', 'Ich gehe zum Arzt.'],
          ['bei + D', 'kod nekoga, u firmi', 'Sie arbeitet bei einer Bank.'],
          ['um + A', 'oko; točno vrijeme', 'Der Kurs beginnt um acht Uhr.'],
          ['bis', 'do', 'Ich bleibe bis nächsten Montag.']
        ] } },
        { p: 'Česta su stapanja: **beim** (bei dem), **vom** (von dem), **zum** (zu dem), **zur** (zu der). Prijedlog **gegenüber** može stajati i iza zamjenice: mir gegenüber.' },
        { greske: ['Ne piši „mit meine Freunde”: mit traži dativ, dakle **mit meinen Freunden**.', 'Uz **seit** radnja koja još traje stoji u prezentu, ne u perfektu: Ich lerne seit zwei Jahren Deutsch.', 'U razgovoru se čuje „wegen dem Regen”, ali u pisanom standardu piši **wegen des Regens**.'] },
        { primjer: { id: 'pr-padezi', pokriva: ['NJEM-A-G08'], q: 'Dopuni: Nach ___ Unterricht gehe ich mit ___ Schwester (meine) durch ___ Stadtpark (der).', koraci: ['**nach** traži dativ, a Unterricht je muškog roda: dem.', '**mit** traži dativ ženskog roda: meiner.', '**durch** traži akuzativ muškog roda: den.'], odgovor: 'Nach dem Unterricht gehe ich mit meiner Schwester durch den Stadtpark.' } },
        { provjera: { q: 'Statt ___ Autos nimmt Herr Kolb das Fahrrad.', o: ['des', 'die', 'das', 'dem'], t: 0, exp: 'Prijedlog **statt** u standardnom jeziku traži genitiv. Auto je srednjeg roda: statt des Autos.' } }
      ]
    },
    {
      id: 'l-dvojni', naslov: 'Prijedlozi s dativom ili akuzativom', pokriva: ['NJEM-A-G08'],
      blokovi: [
        { p: 'Devet prijedloga mijenja padež prema značenju: **an, auf, hinter, in, neben, über, unter, vor, zwischen**.' },
        { kljuc: ['Wo? ili Wohin?', '**Wohin?** (promjena mjesta, cilj) traži akuzativ. **Wo?** (mjesto na kojem se nešto nalazi ili događa) traži dativ.'] },
        { tablica: { naslov: 'Parovi glagola', zaglavlje: ['Wohin? + akuzativ', 'Wo? + dativ'], redci: [
          ['stellen: Ich stelle die Vase auf den Tisch.', 'stehen: Die Vase steht auf dem Tisch.'],
          ['legen: Er legt das Heft in die Tasche.', 'liegen: Das Heft liegt in der Tasche.'],
          ['setzen: Sie setzt das Kind auf den Stuhl.', 'sitzen: Das Kind sitzt auf dem Stuhl.'],
          ['hängen: Ich hänge die Uhr an die Wand.', 'hängen: Die Uhr hängt an der Wand.']
        ] } },
        { savjet: ['Kretanje nije uvijek akuzativ', 'U rečenici „Die Kinder laufen im Garten herum” djeca se kreću, ali ne mijenjaju prostor. Pitanje je **Wo?**, pa stoji dativ.'] },
        { p: 'Vremenski se **an, in, vor** i **zwischen** slažu s dativom: am Montag, in einer Woche, vor dem Essen, zwischen den Prüfungen.' },
        { greske: ['„Ich gehe in die Schule” (Wohin?) i „Ich bin in der Schule” (Wo?) razlikuju se samo padežom i glagolom.', 'Stapanja **im** (in dem) i **am** (an dem) su dativ, a **ins** (in das) i **ans** (an das) akuzativ.'] },
        { p: 'Pročitaj tekst i u svakoj rečenici odredi zašto stoji dativ ili akuzativ.' },
        { p: 'Am Samstag zieht Lukas in **eine** neue Wohnung. Zuerst stellt er das Sofa an **die** Wand und legt den Teppich vor **das** Sofa. Dann hängt er eine Lampe über **den** Tisch. Am Abend liegt seine Katze schon auf **dem** Teppich, und Lukas sitzt zufrieden auf **dem** Balkon.' },
        { primjer: { id: 'pr-dvojni', pokriva: ['NJEM-A-G08'], q: 'Dopuni: Lea hängt das Poster über ___ Bett (das). Jetzt hängt es über ___ Bett.', koraci: ['Prva rečenica opisuje radnju s ciljem: Wohin? Zato akuzativ.', 'Druga opisuje stanje: Wo? Zato dativ.'], odgovor: 'Lea hängt das Poster über das Bett. Jetzt hängt es über dem Bett.' } },
        { provjera: { q: 'Schnell legt Paul den Zettel unter ___ Teller (der).', o: ['dem', 'der', 'den', 'des'], t: 2, exp: 'Listić dolazi na novo mjesto: **Wohin?** Slijedi akuzativ muškog roda, unter den Teller.' } }
      ]
    },
    {
      id: 'l-glagoli', naslov: 'Rekcija glagola', pokriva: ['NJEM-A-G06'],
      blokovi: [
        { p: 'Glagol s ustaljenim prijedlogom tvori cjelinu. Tu pitanje Wo?/Wohin? ne pomaže: padež se uči zajedno s prijedlogom.' },
        { tablica: { naslov: 'S akuzativom', zaglavlje: ['Glagol', 'Značenje', 'Primjer'], redci: [
          ['warten auf', 'čekati', 'Ich warte auf den Zug.'],
          ['sich freuen auf', 'veseliti se budućem', 'Wir freuen uns auf die Ferien.'],
          ['sich freuen über', 'radovati se onome što jest ili je bilo', 'Er freut sich über das Geschenk.'],
          ['sich interessieren für', 'zanimati se za', 'Sie interessiert sich für Kunst.'],
          ['denken an', 'misliti na', 'Ich denke oft an meine Oma.'],
          ['sich kümmern um', 'brinuti se o', 'Er kümmert sich um seinen Bruder.'],
          ['sich ärgern über', 'ljutiti se zbog', 'Sie ärgert sich über den Lärm.']
        ] } },
        { tablica: { naslov: 'S dativom', zaglavlje: ['Glagol', 'Značenje', 'Primjer'], redci: [
          ['teilnehmen an', 'sudjelovati u', 'Ich nehme an einem Kurs teil.'],
          ['träumen von', 'sanjati o', 'Er träumt von einer Weltreise.'],
          ['abhängen von', 'ovisiti o', 'Das hängt vom Wetter ab.'],
          ['fragen nach', 'pitati za', 'Sie fragt nach dem Weg.'],
          ['sich fürchten vor', 'bojati se', 'Das Kind fürchtet sich vor dem Hund.'],
          ['gehören zu', 'spadati među', 'Er gehört zu den besten Spielern.'],
          ['bestehen aus', 'sastojati se od', 'Die Prüfung besteht aus drei Teilen.']
        ] } },
        { kljuc: ['Isti glagol, drugi prijedlog', '**sich freuen auf** (ono što tek dolazi) i **sich freuen über** (ono što već jest). **bestehen aus** (sastojati se od), ali **bestehen auf** + dativ (ustrajati na).'] },
        { p: 'Neki glagoli imaju dva dopunska prijedloga: **sich bei** jemandem **für** etwas **bedanken**, **mit** jemandem **über** etwas **sprechen**.' },
        { greske: ['**bitten um**, ne „bitten für”: Ich bitte dich um Hilfe.', '**teilnehmen an** + dativ, ne „teilnehmen in”.', 'Uz **anrufen** stoji izravni objekt u akuzativu, bez prijedloga: Ich rufe meinen Freund an.'] },
        { primjer: { id: 'pr-glagoli', pokriva: ['NJEM-A-G06'], q: 'Prevedi: Zahvaljujem učiteljici na pomoći.', koraci: ['Glagol je **sich bedanken**: osoba dolazi s bei + dativ.', 'Ono na čemu zahvaljujemo dolazi s für + akuzativ.'], odgovor: 'Ich bedanke mich bei der Lehrerin für die Hilfe.' } },
        { primjer: { id: 'pr-freuen', pokriva: ['NJEM-A-G06'], q: 'Dopuni: Morgen fährt Nele los. Sie freut sich ___ die Reise. Gestern bekam sie einen Koffer und freute sich sehr ___ das Geschenk.', koraci: ['Putovanje tek počinje: **sich freuen auf** + akuzativ.', 'Kovčeg je već dobila: **sich freuen über** + akuzativ.'], odgovor: 'Sie freut sich auf die Reise. Sie freute sich sehr über das Geschenk.' } },
        { provjera: { q: 'Viele Schüler nehmen ___ dem Austauschprogramm teil.', o: ['in', 'bei', 'mit', 'an'], t: 3, exp: 'Sveza glasi **teilnehmen an** i dativ. Hrvatsko „sudjelovati u” ne prenosi se doslovno.' } }
      ]
    },
    {
      id: 'l-pridjevi', naslov: 'Rekcija pridjeva', pokriva: ['NJEM-A-G07'],
      blokovi: [
        { p: 'I pridjevi mogu tražiti stalan prijedlog. Dopuna često stoji ispred pridjeva ili na kraju rečenice: Ich bin **mit** meiner Note **zufrieden**.' },
        { tablica: { zaglavlje: ['Pridjev', 'Padež', 'Primjer'], redci: [
          ['stolz auf', 'akuzativ', 'Er ist stolz auf seine Tochter.'],
          ['neidisch auf', 'akuzativ', 'Sie ist neidisch auf ihre Schwester.'],
          ['verliebt in', 'akuzativ', 'Tim ist in seine Nachbarin verliebt.'],
          ['gewöhnt an', 'akuzativ', 'Ich bin an den Lärm gewöhnt.'],
          ['verantwortlich für', 'akuzativ', 'Du bist für das Projekt verantwortlich.'],
          ['zufrieden mit', 'dativ', 'Wir sind mit dem Ergebnis zufrieden.'],
          ['abhängig von', 'dativ', 'Er ist von seinen Eltern abhängig.'],
          ['interessiert an', 'dativ', 'Die Firma ist an jungen Leuten interessiert.'],
          ['reich an', 'dativ', 'Obst ist reich an Vitaminen.'],
          ['beliebt bei', 'dativ', 'Der Trainer ist bei den Kindern beliebt.']
        ] } },
        { p: 'Uz neke pridjeve dopuna stoji bez prijedloga, samo u padežu: Er sieht seinem Vater **ähnlich** (dativ). Sie ist ihrer Freundin **dankbar** (dativ). Ono na čemu je zahvalna dodaje se s **für**.' },
        { savjet: ['Usporedi glagol i pridjev', '**sich interessieren für** + akuzativ, ali **interessiert sein an** + dativ. Slično značenje, a drugi prijedlog i padež.'] },
        { greske: ['„Ponosan na” jest stolz **auf**, ali „zadovoljan nečim” jest zufrieden **mit** + dativ, nikad akuzativ.', '**verheiratet mit**, ne „verheiratet für” ni „verheiratet an”.'] },
        { primjer: { id: 'pr-pridjevi', pokriva: ['NJEM-A-G07'], q: 'Preoblikuj pridjevom: Jana interessiert sich für das Praktikum.', koraci: ['Pridjevska sveza glasi **interessiert sein an**.', '**an** ovdje traži dativ: das Praktikum postaje dem Praktikum.'], odgovor: 'Jana ist an dem Praktikum interessiert.' } },
        { primjer: { id: 'pr-dankbar', pokriva: ['NJEM-A-G07'], q: 'Dopuni: Wir sind ___ Nachbarn (unser, množina) ___ die Hilfe dankbar.', koraci: ['Osoba kojoj smo zahvalni stoji u dativu bez prijedloga: unseren Nachbarn.', 'Razlog zahvalnosti dolazi s **für** + akuzativ.'], odgovor: 'Wir sind unseren Nachbarn für die Hilfe dankbar.' } },
        { provjera: { q: 'Nach einem Jahr war er ___ das frühe Aufstehen gewöhnt.', o: ['mit', 'an', 'zu', 'für'], t: 1, exp: 'Naviknut na nešto kaže se **gewöhnt an** i akuzativ: an das frühe Aufstehen.' } }
      ]
    }
  ],
  kartice: [
    ['aus, bei, mit, nach, seit, von, zu', 'uvijek dativ'],
    ['durch, für, gegen, ohne, um', 'uvijek akuzativ'],
    ['während, wegen, trotz, statt', 'genitiv u pisanom standardu'],
    ['an, auf, hinter, in, neben, über, unter, vor, zwischen', 'Wo? dativ, Wohin? akuzativ'],
    ['warten auf + A', 'čekati'],
    ['denken an + A', 'misliti na'],
    ['sich kümmern um + A', 'brinuti se o'],
    ['bitten um + A', 'moliti za'],
    ['teilnehmen an + D', 'sudjelovati u'],
    ['abhängen von + D', 'ovisiti o'],
    ['sich fürchten vor + D', 'bojati se'],
    ['bestehen aus + D', 'sastojati se od'],
    ['stolz auf + A', 'ponosan na'],
    ['zufrieden mit + D', 'zadovoljan nečim'],
    ['reich an + D', 'bogat nečim'],
    ['verantwortlich für + A', 'odgovoran za'],
    ['sich freuen auf + A', 'veseliti se budućem'],
    ['dankbar + D + für + A', 'zahvalan nekome za nešto']
  ],
  vjezbe: [
    { id: 'v-padezi', vrsta: 'razvrstaj', naslov: 'Koji padež traži prijedlog?', pokriva: ['NJEM-A-G08'], q: 'Razvrstaj prijedloge prema padežu koji traže u standardnom jeziku.', skupine: ['dativ', 'akuzativ', 'genitiv'], stavke: [
      ['seit', 0, 'Seit uvijek traži dativ: seit einem Monat.'],
      ['ohne', 1, 'Ohne uvijek traži akuzativ: ohne den Schlüssel.'],
      ['während', 2, 'Während u standardu traži genitiv: während des Films.'],
      ['aus', 0, 'Aus uvijek traži dativ: aus der Schule.'],
      ['gegen', 1, 'Gegen uvijek traži akuzativ: gegen den Baum.'],
      ['innerhalb', 2, 'Innerhalb traži genitiv: innerhalb einer Woche.']
    ] },
    { id: 'v-wo', vrsta: 'razvrstaj', naslov: 'Wo ili wohin?', pokriva: ['NJEM-A-G08'], q: 'Odredi padež koji stoji na mjestu praznine.', skupine: ['dativ (Wo?)', 'akuzativ (Wohin?)'], stavke: [
      ['Die Schuhe stehen unter ___ Bank.', 0, 'Stehen opisuje položaj: unter der Bank.'],
      ['Er stellt die Schuhe unter ___ Bank.', 1, 'Stellen ima cilj: unter die Bank.'],
      ['Wir schwimmen gern in ___ See (der).', 0, 'Plivamo unutar jezera: in dem See.'],
      ['Sie springt vom Steg in ___ See (der).', 1, 'Skok mijenja mjesto: in den See.'],
      ['Das Auto parkt hinter ___ Haus.', 0, 'Parkiran auto na mjestu je: hinter dem Haus.']
    ] },
    { id: 'v-glagoli', vrsta: 'razvrstaj', naslov: 'Pravi prijedlog uz glagol', pokriva: ['NJEM-A-G06'], q: 'Koji prijedlog nedostaje?', skupine: ['auf', 'an', 'um', 'von'], stavke: [
      ['Ich warte ___ eine Antwort.', 0, 'Sveza je warten auf.'],
      ['Denkst du ___ den Termin?', 1, 'Sveza je denken an.'],
      ['Sie bittet ihn ___ einen Rat.', 2, 'Sveza je bitten um.'],
      ['Nachts träumt er ___ der Prüfung.', 3, 'Sveza je träumen von.'],
      ['Wer kümmert sich ___ die Katze?', 2, 'Sveza je sich kümmern um.'],
      ['Alles hängt ___ deiner Entscheidung ab.', 3, 'Sveza je abhängen von.']
    ] },
    { id: 'v-pridjevi', vrsta: 'razvrstaj', naslov: 'Pridjev i njegov prijedlog', pokriva: ['NJEM-A-G07'], q: 'Koji prijedlog nedostaje?', skupine: ['auf', 'mit', 'an', 'für'], stavke: [
      ['Die Mutter ist stolz ___ ihren Sohn.', 0, 'Sveza je stolz auf.'],
      ['Bist du ___ deinem Zimmer zufrieden?', 1, 'Sveza je zufrieden mit.'],
      ['Zitronen sind reich ___ Vitamin C.', 2, 'Sveza je reich an.'],
      ['Wer ist ___ die Musik verantwortlich?', 3, 'Sveza je verantwortlich für.'],
      ['Herr Brandt ist ___ einer Ärztin verheiratet.', 1, 'Sveza je verheiratet mit.'],
      ['Er ist neidisch ___ seinen Kollegen.', 0, 'Sveza je neidisch auf.']
    ] },
    { id: 'v-red', vrsta: 'poredaj', naslov: 'Složi rečenicu s pridjevom', pokriva: ['NJEM-A-G07'], q: 'Složi izjavnu rečenicu. Počni subjektom.', niz: ['Mein Bruder', 'ist', 'sehr stolz auf', 'seine', 'gute', 'Note'], exp: 'Glagol je na drugome mjestu. Iza sveze stolz auf slijedi imenska skupina u akuzativu: seine gute Note.' },
    { id: 'v-prevedi', vrsta: 'otvoreni', naslov: 'Prevedi s rekcijom', pokriva: ['NJEM-A-G06', 'NJEM-A-G07'], q: 'Prevedi na njemački: 1. Veselim se ljetnim praznicima. 2. Zanima se za povijest. 3. Zadovoljni smo hotelom.', kriteriji: ['1. rečenica ima sich freuen auf + akuzativ', '2. rečenica ima sich interessieren für ili interessiert sein an s točnim padežom', '3. rečenica ima zufrieden mit + dativ'], ogledni: 'Ich freue mich auf die Sommerferien. Er interessiert sich für Geschichte. Wir sind mit dem Hotel zufrieden.' },
    { id: 'v-ispravi', vrsta: 'otvoreni', naslov: 'Ispravi pogreške', pokriva: ['NJEM-A-G06', 'NJEM-A-G07', 'NJEM-A-G08'], q: 'Svaka rečenica ima jednu pogrešku. Napiši ispravljene rečenice: 1. Ich nehme in dem Wettbewerb teil. 2. Er ist zufrieden mit seine Arbeit. 3. Wir fahren ohne unserem Hund.', kriteriji: ['1. prijedlog in zamijenjen je s an', '2. iza mit stoji dativ', '3. iza ohne stoji akuzativ'], ogledni: 'Ich nehme an dem Wettbewerb teil. Er ist mit seiner Arbeit zufrieden. Wir fahren ohne unseren Hund.' },
    { id: 'v-pismo', vrsta: 'otvoreni', naslov: 'E-mail o tečaju', pokriva: ['NJEM-A-G06', 'NJEM-A-G07', 'NJEM-A-G08'], q: 'Napiši kratak e-mail (60–80 riječi) prijateljici o tečaju na koji ideš. Upotrijebi dva glagola s prijedlogom, jedan pridjev s prijedlogom i prijedlog s genitivom.', kriteriji: ['dva glagola s točnim prijedlogom i padežom', 'jedan pridjev s točnim prijedlogom i padežom', 'jedan prijedlog s genitivom', '60–80 riječi, s pozdravom na početku i kraju'], ogledni: 'Liebe Mara,\nseit zwei Wochen nehme ich an einem Fotokurs teil. Du weißt ja, dass ich mich schon lange für Fotografie interessiere. Unsere Lehrerin ist sehr nett, und ich bin mit dem Kurs wirklich zufrieden. Während der ersten Stunden haben wir viel über Licht gesprochen. Trotz des Regens waren wir gestern im Park und haben Bäume fotografiert. Jetzt freue ich mich auf die nächste Stunde. Hast du Lust, einmal mitzukommen?\nViele Grüße\nNina' }
  ],
  kviz: [
    { q: 'Seit ___ Monat besuche ich einen Tanzkurs.', o: ['einem', 'einen', 'eines', 'einer'], t: 0, pokriva: ['NJEM-A-G08'], exp: 'Prijedlog **seit** traži dativ, a Monat je muškog roda: seit einem Monat.' },
    { q: 'Wegen ___ Streiks fährt heute kein Zug.', o: ['die', 'des', 'das', 'dem'], t: 1, pokriva: ['NJEM-A-G08'], exp: '**Wegen** traži genitiv. Nastavak -s na imenici Streik pokazuje genitiv muškog roda.' },
    { q: 'Stell die Flaschen bitte in ___ Kühlschrank!', o: ['dem', 'der', 'den', 'des'], t: 2, pokriva: ['NJEM-A-G08'], exp: 'Boce treba premjestiti, pitanje je **Wohin?** i slijedi akuzativ: in den Kühlschrank.' },
    { q: 'Zwischen ___ beiden Häusern steht ein alter Baum.', o: ['die', 'der', 'das', 'den'], t: 3, pokriva: ['NJEM-A-G08'], exp: 'Stablo stoji na mjestu (**Wo?**), pa slijedi dativ množine: zwischen den Häusern.' },
    { q: 'Die Gruppe wartet schon lange ___ den Reiseleiter.', o: ['auf', 'für', 'nach', 'zu'], t: 0, pokriva: ['NJEM-A-G06'], exp: 'Čekati nekoga kaže se **warten auf** i akuzativ.' },
    { q: 'Darf ich Sie ___ einen Gefallen bitten?', o: ['für', 'um', 'nach', 'auf'], t: 1, pokriva: ['NJEM-A-G06'], exp: 'Zamoliti za nešto glasi **bitten um** i akuzativ.' },
    { q: 'Unser Team besteht ___ fünf Personen.', o: ['von', 'in', 'aus', 'mit'], t: 2, pokriva: ['NJEM-A-G06'], exp: 'Sastojati se od nečega kaže se **bestehen aus** i dativ. Bestehen in znači „sastojati se u tome”, što uz sastav skupine ne odgovara.' },
    { q: 'Meine kleine Schwester fürchtet sich ___ Gewittern.', o: ['von', 'für', 'an', 'vor'], t: 3, pokriva: ['NJEM-A-G06'], exp: 'Bojati se nečega glasi **sich fürchten vor** i dativ.' },
    { q: 'Spinat ist reich ___ Eisen und Vitaminen.', o: ['an', 'mit', 'von', 'auf'], t: 0, pokriva: ['NJEM-A-G07'], exp: 'Bogat nečim kaže se **reich an** i dativ.' },
    { q: 'Die Sängerin ist vor allem ___ Jugendlichen beliebt.', o: ['für', 'bei', 'an', 'zu'], t: 1, pokriva: ['NJEM-A-G07'], exp: 'Omiljen među nekim ljudima glasi **beliebt bei** i dativ.' },
    { q: 'Er ist finanziell noch von ___ Eltern abhängig.', o: ['seine', 'seiner', 'seinen', 'seines'], t: 2, pokriva: ['NJEM-A-G07'], exp: 'Sveza **abhängig von** traži dativ, a Eltern je množina: von seinen Eltern.' },
    { q: 'Jonas hat sich ___ verliebt.', o: ['mit seiner Mitschülerin', 'an seine Mitschülerin', 'für seine Mitschülerin', 'in seine Mitschülerin'], t: 3, pokriva: ['NJEM-A-G07'], exp: 'Zaljubiti se u nekoga kaže se **sich verlieben in** i akuzativ, isto kao verliebt sein in.' }
  ],
  sazetak: [
    ['Dativ', 'aus, bei, mit, nach, seit, von, zu, gegenüber, außer.'],
    ['Akuzativ', 'durch, für, gegen, ohne, um, bis.'],
    ['Genitiv', 'während, wegen, trotz, statt, innerhalb, außerhalb.'],
    ['Dativ ili akuzativ', 'an, auf, hinter, in, neben, über, unter, vor, zwischen: Wo? dativ, Wohin? akuzativ.'],
    ['Glagoli', 'Uči glagol, prijedlog i padež zajedno: warten auf + A, teilnehmen an + D.'],
    ['Pridjevi', 'stolz auf + A, zufrieden mit + D, reich an + D, verantwortlich für + A.']
  ],
  ciljevi: [
    ['Znam koji padež traže stalni prijedlozi.', ['NJEM-A-G08']],
    ['Znam izabrati dativ ili akuzativ uz dvojne prijedloge.', ['NJEM-A-G08']],
    ['Znam najvažnije glagole s prijedlozima i njihove padeže.', ['NJEM-A-G06']],
    ['Znam pridjeve s prijedlozima upotrijebiti u rečenici.', ['NJEM-A-G07']]
  ]
}

export default poglavlje
