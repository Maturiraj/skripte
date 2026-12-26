// @autorski: zadatci i obrazloženja izvorni su i nisu službeni ispitni zadatci ni ključevi.
const P = (q, o, t, exp, ostalo) => ({ q, o, t, exp, ...ostalo })
const z = (...n) => n.map(x => 'NJEM-A-' + x)
const L1 = z('10-001', '11-002', '11-003', '11-004', '11-007')
const L2 = z('10-002', '10-003', '10-005', '11-006')
const L3 = z('10-004', '10-006', '11-001', '11-005')

const poglavlje = {
  broj: 11,
  oznaka: 'A11',
  naslov: 'Stav autora i argumenti',
  uvod: 'Dobar čitatelj ne pita samo o čemu tekst govori, nego i što autor o tome misli i čime to potkrepljuje. Naučit ćeš pronaći glavnu misao, razlikovati tvrdnju, argument i primjer, procijeniti uvjerljivost teksta i prepoznati ono što je rečeno samo posredno.',
  trajanje: '60 min',

  dijagnostika: [
    P('Welcher Satz drückt eine Meinung aus und keine Tatsache?', ['Die Bibliothek öffnet um neun Uhr.', 'Die Bibliothek sollte länger öffnen.', 'Die Bibliothek hat drei Stockwerke.', 'Die Bibliothek wurde neu gestrichen.'], 1, 'Riječ „sollte” izražava ono što autor smatra poželjnim. Ostale se rečenice mogu jednostavno provjeriti.', { lekcija: 'l-glavna' }),
    P('Womit kündigt ein Autor meistens ein Gegenargument an?', ['außerdem', 'deshalb', 'zwar … aber', 'zum Beispiel'], 2, '„Zwar … aber” najprije priznaje drugu stranu, a zatim joj suprotstavlja autorov stav.', { lekcija: 'l-argumenti' }),
    P('„Herrlich, mein Zug hat schon wieder Verspätung.“ Wie ist das gemeint?', ['als echtes Lob', 'als neutrale Meldung', 'als höfliche Bitte', 'als ironische Klage'], 3, '„Herrlich” uz neugodnu vijest znači suprotno od pohvale: govornik se ironično žali.', { lekcija: 'l-implicitno' }),
    P('Wo steht in einem Kommentar oft die Position des Autors?', ['am Anfang oder am Ende', 'nur in den Zahlen', 'nur in den Zitaten anderer', 'ausschließlich im Bildtext'], 0, 'Komentar obično najavljuje stav u uvodu ili ga sažima u zaključku.', { lekcija: 'l-glavna' }),
    P('Was bedeutet „Die Studie ist mit Vorsicht zu genießen“?', ['Die Studie ist sehr unterhaltsam.', 'Man sollte ihr nicht blind vertrauen.', 'Man darf sie nicht weitergeben.', 'Sie handelt von gesundem Essen.'], 1, 'Izraz „mit Vorsicht zu genießen” znači da nešto treba uzeti s oprezom. Nema veze s jelom.', { lekcija: 'l-implicitno' }),
  ],

  lekcije: [
    {
      id: 'l-glavna', naslov: 'Tema, glavna misao i stav', pokriva: L1,
      blokovi: [
        { p: '**Tema** odgovara na pitanje o čemu se govori, **glavna misao** što se o tome poručuje, a **stav** slaže li se autor s time. Tema „Handys in der Schule” još nije stav. Stav je tek „Ein generelles Verbot löst das Problem nicht.”' },
        { p: 'Prije čitanja pogledaj naslov, podnaslov i prve rečenice. Pitanje u naslovu najavljuje raspravu, a **zwar, allerdings, dennoch** najavljuju obrat. Tako možeš predvidjeti kamo tekst ide.' },
        { tablica: { naslov: 'Signali stava', zaglavlje: ['Stav', 'Izrazi', 'Značenje'], redci: [
          ['za', 'Ich befürworte …, es lohnt sich', 'podržavam, isplati se'],
          ['protiv', 'Ich lehne … ab, davon halte ich wenig', 'odbijam, nemam dobro mišljenje'],
          ['suzdržan', 'einerseits … andererseits, es kommt darauf an', 's jedne i s druge strane, ovisi'],
          ['osobni sud', 'meiner Ansicht nach, ich bin überzeugt, dass', 'po mojem mišljenju, uvjeren sam'],
        ] } },
        { kljuc: ['Redoslijed čitanja', 'Najprije **osnovni smisao** (cijeli tekst, brzo), zatim **glavna misao svakog odlomka**, a tek onda **pojedini podatci** koje traži pitanje.'] },
        { primjer: { id: 'pr-glavna', pokriva: L1, q: 'Bestimme Thema und Position: „Viele schwärmen vom Homeoffice. Ich habe es ein Jahr lang ausprobiert. Die gesparte Fahrzeit ist angenehm, doch ohne Kollegen fehlen mir Ideen. Ganz darauf umsteigen möchte ich nicht.“', koraci: ['Tema je rad od kuće: *Homeoffice*.', 'Prednost je priznata (ušteda vremena), ali **doch** uvodi važniji nedostatak.', 'Zadnja rečenica sažima stav: autor ne želi raditi **isključivo** od kuće.'], odgovor: 'Thema: Homeoffice. Position: skeptisch gegenüber reinem Homeoffice, aber keine völlige Ablehnung.' } },
        { provjera: P('„Radfahren in der Stadt ist gesund. Solange es aber keine sicheren Wege gibt, kann ich es niemandem empfehlen.“ Was ist die Hauptaussage?', ['Radfahren schadet der Gesundheit.', 'Alle sollten sofort aufs Rad steigen.', 'Ohne sichere Wege rät der Autor davon ab.', 'Die Stadt hat genug sichere Radwege.'], 2, 'Glavna misao dolazi iza „aber”: bez sigurnih staza autor biciklizam ne preporučuje. Zdravlje mu pritom nije sporno.') },
      ],
    },
    {
      id: 'l-argumenti', naslov: 'Argumenti, veze i procjena', pokriva: L2,
      blokovi: [
        { p: 'Argumentacija ima **tvrdnju** (These), **razlog** (Argument) i **primjer ili dokaz** (Beleg). **Gegenargument** je razlog druge strane, koji autor često navodi kako bi ga oslabio.' },
        { tablica: { naslov: 'Logičke veze', zaglavlje: ['Veza', 'Njemački', 'Što slijedi'], redci: [
          ['uzrok', 'weil, da, denn, nämlich', 'razlog tvrdnje'],
          ['posljedica', 'deshalb, folglich, sodass', 'zaključak'],
          ['suprotnost', 'jedoch, dagegen, während', 'drukčije gledište'],
          ['dopuštanje', 'obwohl, trotzdem, zwar … aber', 'prigovor koji ne mijenja stav'],
          ['uvjet', 'falls, sofern, es sei denn', 'kada tvrdnja vrijedi'],
        ] } },
        { p: 'U člancima, blogovima i komentarima čitatelja pitaj: **Tko** to tvrdi? **Čime** potkrepljuje? Ima li autor **vlastiti interes**? Jedan doživljaj nije dokaz za sve, a reklama koja izgleda kao savjet traži posebnu pažnju.' },
        { p: 'Kod stručnog teksta o temi koja te zanima ne moraš razumjeti svaki pojam. Potraži pitanje istraživanja, rezultat i ograde poput **vermutlich, offenbar, bisher**: one pokazuju koliko je autor siguran.' },
        { greske: ['Navedeno tuđe mišljenje („Kritiker sagen …”) nije nužno autorovo.', '**denn** uvodi razlog, a **dann** vrijeme ili posljedicu.', 'Primjer ilustrira argument, ali sam nije glavna misao.'] },
        { primjer: { id: 'pr-argument', pokriva: L2, q: 'Prüfe das Argument aus einem Blog: „Unsere Lern-App wirkt, denn meine Schwester hat damit eine Eins geschrieben.“', koraci: ['**These:** Die App wirkt. **denn** uvodi razlog.', 'Dokaz je jedan slučaj i ne znamo je li ocjena posljedica aplikacije.', '**Unsere** pokazuje da autor ima vlastiti interes.'], odgovor: 'Das Argument ist schwach: ein Einzelfall ohne Vergleich, und der Autor wirbt für die eigene App.' } },
        { provjera: P('„Zwar kostet der Umbau viel, dafür spart die Schule später Energie.“ Welche Funktion hat der erste Teilsatz?', ['Er nennt die wichtigste These.', 'Er liefert ein Beispiel dafür.', 'Er zieht die Schlussfolgerung.', 'Er räumt einen Nachteil ein.'], 3, '„Zwar” priznaje nedostatak, a drugi dio donosi argument koji autoru više vrijedi.') },
      ],
    },
    {
      id: 'l-implicitno', naslov: 'Ono što nije izravno rečeno', pokriva: L3,
      blokovi: [
        { p: '**Implicitno** značenje čitaš iz izbora riječi, ironije, retoričkih pitanja i ponašanja likova. **Wer hat dafür schon Zeit?** nije pravo pitanje, nego tvrdnja da vremena gotovo nitko nema.' },
        { usporedba: { zaglavlje: ['', 'neutralno', 'obojeno'], redci: [
          ['promjena', 'die Änderung', 'das Chaos'],
          ['štedljiv', 'sparsam', 'geizig'],
          ['reći', 'sagen', 'jammern'],
          ['nova ideja', 'der Vorschlag', 'die Schnapsidee'],
        ] } },
        { p: 'Nepoznatu riječ pogodi po **sastavnicama** (die Spar + maßnahme), po **suprotnosti** u rečenici i po onome što o temi već znaš. Zatim provjeri uklapa li se pretpostavka u cijelu rečenicu.' },
        { savjet: ['Književni tekst', 'Osjećaji se rijetko imenuju. Promatraj **što lik radi i prešućuje**: tko tri puta gleda na sat, nestrpljiv je iako to ne kaže.'] },
        { primjer: { id: 'pr-implicitno', pokriva: L3, q: 'Was erfährt man indirekt? „Vor dem Vorstellungsgespräch richtete Emir zum vierten Mal seine Krawatte. ‚Ich bin ganz ruhig‘, sagte er und ließ den Schlüssel fallen.“', koraci: ['Emir tvrdi da je miran: *Ich bin ganz ruhig*.', 'Radnje govore suprotno: četvrti put namješta kravatu i ispušta ključ.', 'Kad se riječi i postupci razilaze, vjeruj postupcima.'], odgovor: 'Emir ist vor dem Gespräch nervös, will es aber nicht zugeben.' } },
        { provjera: P('„Die neue Kantine ist natürlich ein Traum, wenn man gern eine halbe Stunde ansteht.“ Was meint die Schreiberin?', ['Sie ärgert sich über die Wartezeit.', 'Sie lobt die Kantine ohne Vorbehalt.', 'Sie steht wirklich gern in Schlangen.', 'Sie kennt die neue Kantine noch nicht.'], 0, 'Pohvala „ein Traum” uz neugodan uvjet ironična je: smeta joj dugo čekanje.') },
      ],
    },
  ],

  citanje: [
    {
      id: 'c-handy', naslov: 'Handyverbot: eine einfache Lösung?', jezik: 'de', podrijetlo: 'Autorski tekst (izmišljeni komentar iz školskih novina)', pokriva: z('10-001', '10-003', '10-005', '11-002', '11-003', '11-006'),
      odlomci: [
        'Seit Wochen wird an unserer Schule gestritten: Sollen Smartphones vom Morgen bis zum letzten Klingeln in der Tasche bleiben? Die Befürworter eines Verbots haben gute Gründe. Wer ständig auf den Bildschirm schaut, hört schlechter zu, und in den Pausen sitzen viele nebeneinander, ohne ein Wort zu wechseln. Das habe ich selbst oft genug beobachtet.',
        'Trotzdem halte ich ein generelles Verbot für den falschen Weg. Ein Gerät, das nur versteckt wird, verliert seinen Reiz nicht. Außerdem verlassen wir in wenigen Jahren die Schule. Dann steht niemand mehr neben uns und sammelt die Handys ein. Wo, wenn nicht im Unterricht, sollen wir lernen, eine Nachricht auch einmal warten zu lassen?',
        'Natürlich braucht es Regeln. Während einer Erklärung hat das Telefon nichts auf dem Tisch zu suchen. Wenn wir aber für ein Referat recherchieren, ist es ein nützliches Werkzeug. Solche Regeln sollten Lehrkräfte und Klassen gemeinsam festlegen, denn wer mitbestimmt, hält sich eher daran.',
        'Manche wenden ein, Jugendliche seien dafür noch nicht reif genug. Das mag für einige Situationen stimmen, auch für mich. Reif wird man allerdings kaum dadurch, dass andere jede Entscheidung übernehmen. Sinnvoller wäre es, im Unterricht offen darüber zu sprechen, warum uns ein kurzes Vibrieren so leicht ablenkt und was man dagegen tun kann.',
        'Ein Verbot ist schnell beschlossen und sieht entschlossen aus. Ob danach wirklich jemand besser mit seinem Handy umgehen kann, steht auf einem anderen Blatt.',
      ],
      pitanja: [
        P('Welche Position vertritt der Kommentar zum Handyverbot?', ['Er verlangt, Handys ganz freizugeben.', 'Er will klare Regeln statt eines Totalverbots.', 'Er fordert ein Verbot ab dem ersten Klingeln.', 'Er findet die ganze Debatte überflüssig.'], 1, 'Autor odbija opću zabranu („der falsche Weg”), ali izričito traži pravila.'),
        P('Warum erwähnt der Text die Zeit nach der Schule?', ['um vor teuren Handyverträgen zu warnen', 'um für längere Schultage zu werben', 'um zu zeigen, dass man Selbstkontrolle üben muss', 'um strengere Lehrkräfte im Beruf anzukündigen'], 2, 'Poslije škole nitko neće skupljati mobitele, zato se samokontrolu mora naučiti sada.'),
        P('Was deutet der letzte Satz an?', ['Ein Verbot wirkt garantiert sofort.', 'Die Schule hat zu wenig Papier.', 'Der Autor hat seine Meinung geändert.', 'Ein Verbot allein bringt vielleicht wenig.'], 3, '„Auf einem anderen Blatt stehen” znači da je to drugo, neriješeno pitanje: autor sumnja u učinak zabrane.'),
      ],
    },
    {
      id: 'c-pausen', naslov: 'Lernen mit Pausen', jezik: 'de', podrijetlo: 'Autorski tekst (izmišljeni popularnoznanstveni članak)', pokriva: z('10-001', '10-002', '11-001', '11-004', '11-007'),
      odlomci: [
        'Wer kennt das nicht: Am Abend vor der Prüfung wird stundenlang gebüffelt, und eine Woche später ist fast alles wieder weg. Die Lernforschung bietet dafür eine Erklärung und zugleich einen Ausweg, das sogenannte verteilte Lernen. Dabei wird derselbe Stoff nicht an einem Stück, sondern in mehreren kurzen Einheiten mit Abständen wiederholt.',
        'Ein ausgedachter Versuch zeigt das Prinzip. Zwei Gruppen lernen vierzig Vokabeln. Die erste übt zwei Stunden ohne Unterbrechung, die zweite viermal eine halbe Stunde an verschiedenen Tagen. Direkt danach schneiden beide ähnlich ab. Nach zwei Wochen jedoch erinnert sich die zweite Gruppe an deutlich mehr Wörter.',
        'Offenbar muss das Gehirn beim erneuten Abrufen arbeiten, und gerade diese Mühe festigt das Gelernte. Ein Wundermittel ist die Methode allerdings nicht. Sie verlangt Planung, und wer den Stoff nicht verstanden hat, dem helfen auch viele Wiederholungen wenig. Außerdem fühlt sich das Lernen mit Abständen zunächst anstrengender an, weshalb manche zu früh aufgeben.',
        'Für den Schulalltag heißt das: Lieber früh anfangen und den Stoff auf mehrere Tage verteilen. Schon zehn Minuten am Ende eines Nachmittags können reichen, um die Begriffe der letzten Woche zu wiederholen. Hilfreich ist es dabei, sich selbst abzufragen, statt die Seiten nur noch einmal zu lesen.',
      ],
      pitanja: [
        P('Was bedeutet „büffeln“ im ersten Absatz?', ['angestrengt und viel lernen', 'sich gemütlich ausruhen', 'die Prüfung absagen', 'heimlich früher gehen'], 0, 'Iz konteksta: navečer prije ispita satima, a poslije se sve zaboravi. „Büffeln” je bubati.'),
        P('Wann zeigt sich im Versuch ein klarer Unterschied?', ['unmittelbar nach dem Üben', 'erst zwei Wochen später', 'schon während der Einheiten', 'überhaupt zu keinem Zeitpunkt'], 1, 'Odmah nakon učenja rezultati su slični, a razlika se vidi nakon dva tjedna.'),
        P('Wie bewertet der Artikel das verteilte Lernen?', ['als nutzlos für Vokabeln', 'als Lösung für jedes Problem', 'als hilfreich, aber mit Grenzen', 'als bloße Mode ohne Erklärung'], 2, 'Metoda ima prednost, ali „ein Wundermittel ist die Methode allerdings nicht”.'),
      ],
    },
    {
      id: 'c-fenster', naslov: 'Das Fenster im dritten Stock', jezik: 'de', podrijetlo: 'Autorski tekst (kratka priča)', pokriva: z('10-001', '10-004', '10-006', '11-001', '11-005'),
      odlomci: [
        'Jeden Nachmittag, wenn ich aus der Schule kam, stand Frau Berger am Fenster im dritten Stock. „Na, schon Feierabend?“, rief sie, und ich nickte, ohne stehen zu bleiben. Meine Kopfhörer waren wichtiger. Manchmal fragte sie, ob ich kurz Zeit hätte. Ich hatte nie welche.',
        'Einmal ließ sie an einer Schnur ein Körbchen herunter. Darin lag ein Apfel, blank poliert. Ich nahm ihn, rief ein Danke nach oben und warf ihn an der nächsten Ecke in meinen Rucksack, wo ich ihn eine Woche später braun wiederfand.',
        'Im November blieb das Fenster zu. Am ersten Tag fiel es mir kaum auf. Am dritten ging ich langsamer. Am fünften klingelte ich, zum ersten Mal in vier Jahren. Es dauerte lange, bis die Tür aufging. Frau Berger stützte sich auf einen Stock und entschuldigte sich für die Unordnung, obwohl alles an seinem Platz lag. Auf dem Küchentisch stand eine Dose mit Keksen, weich geworden.',
        '„Die hatte ich im Oktober gebacken“, sagte sie und schob den Deckel schnell wieder darauf. Ich nahm die Kopfhörer ab, steckte sie in die Jacke und fragte, ob sie vielleicht Tee habe.',
      ],
      pitanja: [
        P('Warum waren die Kekse wohl weich geworden?', ['Sie waren falsch gebacken worden.', 'Frau Berger mag sie nur so.', 'Die Erzählperson hatte sie vergessen.', 'Sie hatten lange auf Besuch gewartet.'], 3, 'Ispekla ih je u listopadu za goste koji nisu došli; vjerojatno upravo za pripovjedačku osobu.'),
        P('Was zeigt die Frage nach dem Tee am Ende?', ['Die Erzählperson will sich nun Zeit nehmen.', 'Die Erzählperson ist vom Weg sehr durstig.', 'Die Erzählperson möchte rasch wieder gehen.', 'Die Erzählperson ärgert sich über die Kekse.'], 0, 'Skidanje slušalica i pitanje za čaj pokazuju da ovaj put želi ostati i razgovarati.'),
      ],
    },
  ],
  slusanje: [],
  pisanje: [],

  kartice: [
    ['die Meinung', 'mišljenje; *Meiner Meinung nach ist das falsch.*'],
    ['die Haltung', 'stav, držanje prema nečemu'],
    ['die These', 'tvrdnja koju treba dokazati'],
    ['der Beleg', 'dokaz, potvrda; *ein Beleg für die These*'],
    ['befürworten', 'zagovarati, podržavati'],
    ['ablehnen', 'odbijati; *Ich lehne das Verbot ab.*'],
    ['einräumen', 'priznati, dopustiti (prigovor)'],
    ['bezweifeln', 'sumnjati u nešto'],
    ['überzeugend', 'uvjerljiv'],
    ['einerseits … andererseits', 's jedne strane … s druge strane'],
    ['allerdings', 'ipak, doduše; uvodi ogradu'],
    ['folglich', 'prema tome, dakle'],
    ['die Voraussetzung', 'preduvjet'],
    ['die Schlussfolgerung', 'zaključak'],
    ['zwischen den Zeilen lesen', 'čitati između redaka'],
    ['voreingenommen', 'pristran'],
  ],

  vjezbe: [
    { id: 'v-signali', vrsta: 'razvrstaj', naslov: 'Za, protiv ili ograda', pokriva: z('10-001', '11-002', '11-003', '11-006'), q: 'Ordne die Sätze über den neuen Schulgarten nach der Haltung.', skupine: ['dafür', 'dagegen', 'abwägend'], stavke: [
      ['Der Garten lohnt sich auf jeden Fall.', 0, '„Lohnt sich auf jeden Fall” jasna je podrška.'],
      ['Von diesem Gartenprojekt halte ich gar nichts.', 1, '„Gar nichts von etwas halten” znači odbijati.'],
      ['Schön wäre er, aber wer gießt im Sommer?', 2, 'Priznaje vrijednost i otvara prigovor.'],
      ['Ich kann die Idee nur unterstützen.', 0, '„Unterstützen” znači podržavati.'],
      ['Das Geld wäre anderswo viel besser angelegt.', 1, 'Trošak za vrt smatra pogrešnim.'],
    ] },
    { id: 'v-struktura', vrsta: 'razvrstaj', naslov: 'These, Argument ili Beleg', pokriva: z('10-001', '10-003', '11-004', '11-006'), q: 'Welche Rolle spielt jeder Satz in der Debatte über eine spätere erste Stunde?', skupine: ['These', 'Argument', 'Beleg'], stavke: [
      ['Der Unterricht sollte später beginnen.', 0, 'To je tvrdnja koju treba obraniti.'],
      ['Denn ausgeschlafene Jugendliche passen besser auf.', 1, '„Denn” uvodi razlog za tvrdnju.'],
      ['In unserer Umfrage fühlten sich 80 von 100 Befragten um acht Uhr müde.', 2, 'Konkretan podatak potkrepljuje razlog.'],
      ['Außerdem wäre der Schulweg weniger hektisch.', 1, '„Außerdem” dodaje još jedan razlog.'],
    ] },
    { id: 'v-aufbau', vrsta: 'poredaj', naslov: 'Gradnja komentara', pokriva: z('10-005', '11-003', '11-006', '11-007'), q: 'Bringe die Sätze eines Kommentars in eine logische Reihenfolge.', niz: [
      'Sollte unsere Stadt am Sonntag das Zentrum für Autos sperren?',
      'Ich meine: ja, wenigstens einmal im Monat.',
      'Erstens hätten Familien dann Platz zum Spazieren und Spielen.',
      'Zwar fürchten manche Geschäfte weniger Kundschaft.',
      'Doch gerade entspannte Fußgänger bleiben länger und kaufen ein.',
      'Deshalb sollte der Stadtrat einen Versuch wagen.',
    ], exp: 'Pitanje otvara temu, slijedi stav, zatim argument, priznati prigovor (zwar), njegovo pobijanje (doch) i zaključak (deshalb).' },
    { id: 'v-ton', vrsta: 'razvrstaj', naslov: 'Ton čitateljskih komentara', pokriva: z('10-004', '10-005', '11-005'), q: 'Ordne die Online-Kommentare zum neuen Busfahrplan nach ihrem Ton.', skupine: ['zufrieden', 'ironisch', 'sachlich'], stavke: [
      ['Endlich komme ich ohne Hetze zum Training!', 0, '„Endlich” i „ohne Hetze” pokazuju olakšanje.'],
      ['Großartig, jetzt kommt der Bus genau fünf Minuten nach Schulbeginn an.', 1, 'Pohvala za očito loše rješenje ironična je.'],
      ['Ab Montag verkehrt die Linie 4 alle 20 Minuten.', 2, 'Samo podatak, bez vrednovanja.'],
      ['Wer braucht schon einen Bus am Abend? Wir laufen doch so gern.', 1, 'Retoričko pitanje i tobožnji užitak izražavaju kritiku.'],
    ] },
    { id: 'v-wort', vrsta: 'razvrstaj', naslov: 'Značenje iz konteksta', pokriva: z('11-001', '11-005', '10-002'), q: 'Erschließe das fett gedruckte Wort: Ist es positiv, negativ oder neutral gemeint?', skupine: ['positiv', 'negativ', 'neutral'], stavke: [
      ['Die Ergebnisse sind **wegweisend**: Andere Labore wollen darauf aufbauen.', 0, 'Drugi žele graditi na njima, dakle pokazuju dobar put.'],
      ['Die Methode ist **fragwürdig**, weil nur drei Personen getestet wurden.', 1, 'Premalen uzorak razlog je za sumnju.'],
      ['Die Studie **umfasst** vier Klassen aus zwei Schulen.', 2, 'Riječ samo navodi opseg.'],
      ['Der **Fehlschlag** kostete das Team ein ganzes Jahr.', 1, 'Izgubljena godina pokazuje neuspjeh.'],
    ] },
    { id: 'v-geschichte', vrsta: 'otvoreni', naslov: 'Što lik prešućuje', pokriva: z('10-004', '10-006', '11-005'), q: 'Lies und erkläre in zwei bis drei Sätzen, wie sich Jonas fühlt und woran man das erkennt: „Jonas sagte, die Absage sei ihm völlig egal. Dann legte er das Trikot ganz unten in den Schrank und schloss leise die Tür.“', kriteriji: ['Osjećaj: razočaranje ili tuga, unatoč riječima da mu je svejedno', 'Dokaz iz teksta: skriva dres na dno ormara i tiho zatvara vrata'], ogledni: 'Jonas ist enttäuscht, obwohl er das Gegenteil behauptet. Er versteckt das Trikot ganz unten im Schrank, weil er nicht an die Absage erinnert werden möchte.' },
    { id: 'v-stellung', vrsta: 'otvoreni', naslov: 'Procijeni argument', pokriva: z('10-002', '10-003', '10-005', '11-004', '11-007'), q: 'Bewerte in drei Sätzen diese Werbung in einem Forum: „Neue Forschung! Unser Trinkpulver macht klug. Ein Kunde hat nach einer Woche seine Prüfung bestanden.“', kriteriji: ['Primijećeno je da jedan slučaj nije dokaz', 'Primijećeno je da izvor istraživanja nije naveden ili da prodavač ima vlastiti interes'], ogledni: 'Die Werbung überzeugt mich nicht. Ein einzelner Kunde ist kein Beweis, und wir erfahren nicht, welche Forschung gemeint ist. Außerdem will der Anbieter sein Pulver verkaufen.' },
  ],

  kviz: [
    P('Welcher Ausdruck leitet eine eigene Meinung ein?', ['meines Erachtens', 'laut Fahrplan', 'wie bereits gemessen', 'dem Kalender nach'], 0, '„Meines Erachtens” znači po mojem sudu.', { pokriva: z('11-003') }),
    P('„Er befürwortet den Plan.“ Er ist also …', ['unsicher', 'dafür', 'dagegen', 'gleichgültig'], 1, '„Befürworten” znači zagovarati, biti za.', { pokriva: z('11-002') }),
    P('Das Konzert fiel aus, ___ die Sängerin krank war.', ['obwohl', 'sodass', 'weil', 'damit'], 2, 'Bolest je uzrok otkazivanja, pa dolazi „weil”.', { pokriva: z('11-006') }),
    P('„Ich habe nachgezählt: Es waren zwölf.“ Um was für eine Aussage handelt es sich?', ['eine Vermutung', 'eine Empfehlung', 'ein Werturteil', 'eine Tatsachenangabe'], 3, 'Prebrojeni se broj može provjeriti; to nije ocjena ni savjet.', { pokriva: z('10-001', '11-004') }),
    P('Welche Quelle stützt die Behauptung über Schlaf am besten?', ['eine Studie mit genannter Methode', 'ein Werbespruch eines Bettenhändlers', 'der Traum eines unbekannten Users', 'ein Gerücht aus dem Gruppenchat'], 0, 'Navedena metoda omogućuje provjeru; ostali izvori nemaju dokaz ili imaju interes.', { pokriva: z('10-003', '10-005') }),
    P('Ein Fachartikel schreibt: „Dies dürfte die Ursache sein.“ Der Autor ist …', ['völlig sicher', 'eher vorsichtig', 'klar dagegen', 'deutlich verärgert'], 1, '„Dürfte” izražava vjerojatnost, ne sigurnost.', { pokriva: z('10-002', '10-004') }),
    P('Eine Überschrift beginnt mit „Schluss mit dem Plastik!“. Was erwartet man im Text?', ['eine Anleitung zur Herstellung', 'eine Liste von Ladenpreisen', 'einen Aufruf zum Verzicht', 'ein Lob auf Verpackungen'], 2, '„Schluss mit …” poziva na prekid nečega, pa se očekuje apel.', { pokriva: z('11-007') }),
    P('„Sie sah auf die Uhr, zum dritten Mal.“ Was lässt sich daraus schließen?', ['Sie ist sehr müde.', 'Sie mag ihre Uhr.', 'Sie hat viel Zeit.', 'Sie wird ungeduldig.'], 3, 'Ponovljeno gledanje na sat odaje nestrpljenje.', { pokriva: z('10-006', '11-005') }),
    P('„Der Lärm war unerträglich, geradezu ohrenbetäubend.“ „Ohrenbetäubend“ bedeutet …', ['extrem laut', 'angenehm leise', 'kaum hörbar', 'sehr musikalisch'], 0, 'Sastavnice (Ohr, betäuben) i „unerträglich” upućuju na zaglušujuću buku.', { pokriva: z('11-001') }),
    P('Was leistet „dennoch“ in einem Argumentationstext?', ['Es nennt eine Ursache.', 'Es setzt etwas entgegen.', 'Es führt ein Beispiel an.', 'Es zählt Punkte auf.'], 1, '„Dennoch” znači unatoč tome i uvodi suprotnost prema prethodnom.', { pokriva: z('11-006') }),
    P('„Wer will schon stundenlang warten?“ Die Frage bedeutet:', ['Wer warten will, soll sich melden.', 'Ich suche jemanden mit Geduld.', 'Niemand wartet gern so lange.', 'Das Warten dauert nur kurz.'], 2, 'Retoričko pitanje zapravo tvrdi da to nitko ne želi.', { pokriva: z('10-004', '11-005') }),
    P('Welcher Satz räumt zuerst etwas ein und widerspricht dann?', ['Ich bin dafür, weil es hilft.', 'Es hilft, deshalb bin ich dafür.', 'Falls es hilft, bin ich dafür.', 'Es mag helfen, trotzdem bin ich dagegen.'], 3, '„Es mag helfen” dopušta, a „trotzdem” suprotstavlja stav.', { pokriva: z('10-001', '11-003') }),
  ],

  sazetak: [
    ['Glavna misao i stav', 'Razlikuj temu od poruke o temi. Prati **aber, doch, trotzdem** i zaključak.'],
    ['Argumentacija', 'Tvrdnja, razlog, dokaz i protuargument. Veznici pokazuju kako su povezani.'],
    ['Kritičko čitanje', 'Provjeri tko tvrdi, čime potkrepljuje i ima li vlastiti interes.'],
    ['Između redaka', 'Ironija, obojene riječi, retorička pitanja i postupci likova otkrivaju ono neizrečeno.'],
  ],

  ciljevi: [
    ['Određujem osnovni smisao i glavne misli teksta te predviđam njegov tijek.', L1],
    ['Pratim argumente i logičke veze te procjenjujem sadržaj stručnih i medijskih tekstova.', L2],
    ['Zaključujem o neizrečenome, i u književnom tekstu, te pogađam nepoznate riječi iz konteksta.', L3],
  ],
}

export default poglavlje
