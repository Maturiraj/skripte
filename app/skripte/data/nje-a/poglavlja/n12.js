// @autorski: zadatci i obrazloženja izvorni su i nisu službeni ispitni zadatci ni ključevi.
const Z = (...n) => n.map(x => 'NJEM-A-' + x)
const P = (q, o, t, exp, ostalo) => ({ q, o, t, exp, ...ostalo })

const poglavlje = {
  broj: 12,
  oznaka: 'A12',
  naslov: 'Umetanje rečenica',
  trajanje: '50 min',
  uvod: 'Naučit ćeš po zamjenicama, veznicima i drugim uputama u tekstu odrediti kamo pripada izvađena rečenica i provjeriti odgovara li onome što stoji prije i poslije praznine.',
  dijagnostika: [
    P('„Gestern kam ein Paket an. ___ war völlig durchnässt.” Što pripada u prazninu?', ['Er', 'Sie', 'Es', 'Ihn'], 2, '„Das Paket” je srednjega roda, a u rečenici treba subjekt: es.', { lekcija: 'zamjenice' }),
    P('Na što se odnosi „darüber” u nizu „Die Miete steigt. Darüber ärgern sich viele.”?', ['na cijelu tvrdnju da najamnina raste', 'na stan u kojem ljudi žive', 'na ljude koji se ljute', 'na mjesto iznad nečega'], 0, '„Darüber” ovdje zamjenjuje cijeli sadržaj prethodne rečenice uz glagol „sich ärgern über”.', { lekcija: 'zamjenice' }),
    P('Koji veznik uvodi posljedicu: „Der Bus fiel aus. ___ kamen wir zu spät.”', ['Trotzdem', 'Deshalb', 'Nämlich', 'Allerdings'], 1, 'Kašnjenje je posljedica otkazanoga autobusa, a posljedicu uvodi „deshalb”.', { lekcija: 'veze' }),
    P('Što najavljuje rečenica koja počinje riječju „Allerdings”?', ['još jedan primjer iste prednosti', 'uzrok upravo spomenute pojave', 'ogradu ili prigovor prethodnoj tvrdnji', 'vremenski slijed dviju radnji'], 2, '„Allerdings” znači „doduše, međutim” i ograničava ono što je rečeno.', { lekcija: 'veze' }),
    P('Nakon „Dafür gibt es zwei Gründe.” očekuješ', ['primjer koji pobija tvrdnju', 'sažetak cijeloga teksta', 'potpuno novu temu', 'nabrajanje razloga, npr. „Erstens …”'], 3, 'Brojka u najavi obvezuje tekst da zatim navede upravo te razloge.', { lekcija: 'ustroj' }),
  ],
  lekcije: [
    {
      id: 'zamjenice',
      naslov: 'Zamjenice i upućivanje unatrag',
      pokriva: Z('10-001', '11-001', '11-004', '11-006'),
      blokovi: [
        { p: 'Izvađena rečenica rijetko stoji sama. Riječi **er, sie, es, dieser, dort, damit, darauf** traže nešto što je već spomenuto. Zato najprije pitaj: *na što se ova riječ odnosi?* Rod, broj i padež moraju se slagati, a i smisao mora pristajati.' },
        { tablica: { naslov: 'Što riječ traži u tekstu ispred sebe', zaglavlje: ['Riječ', 'Traži', 'Primjer'], redci: [
          ['er / sie / es', 'imenicu istoga roda i broja', 'der Plan → er'],
          ['dieser / diese / dieses', 'upravo spomenutu osobu ili stvar', 'eine Studie → diese Untersuchung'],
          ['da(r) + prijedlog', 'stvar ili cijelu tvrdnju', 'Er sagte ab. Damit hatte niemand gerechnet.'],
          ['dort, damals', 'spomenuto mjesto ili vrijeme', 'in Graz → dort'],
          ['letzterer', 'drugi od dvaju spomenutih', 'Bus und Bahn: Letztere ist pünktlicher.'],
        ] } },
        { savjet: ['Sinonim kao trag', 'Ista se stvar često pojavljuje pod drugim imenom: *das Fahrrad* postaje *dieses Verkehrsmittel*. Nepoznatu riječ tada možeš odgonetnuti iz onoga na što upućuje.'] },
        { primjer: { id: 'pr-zamjenice', pokriva: Z('10-001', '11-001', '11-004', '11-006'), q: 'Tekst: „Die Stadt hat einen Leihladen eröffnet. ___ Wer etwas mitnimmt, gibt es nach einer Woche zurück.” Koja rečenica pristaje: a) „Dort kann man Werkzeuge und Zelte ausleihen.” ili b) „Er wurde deshalb teuer verkauft.”?', koraci: ['U rečenici a) „dort” traži mjesto, a ispred praznine stoji *ein Leihladen*.', 'U rečenici b) „er” bi gramatički mogao biti *Leihladen*, ali o prodaji nema ni riječi, a „deshalb” nema uzroka.', 'Rečenica iza praznine govori o vraćanju, što se nadovezuje na *ausleihen*.'], odgovor: 'Pristaje a): „Dort kann man Werkzeuge und Zelte ausleihen.”' } },
        { provjera: P('„Mein Bruder hat eine Kamera und ein Stativ gekauft. ___ war leider schon kaputt.” Koji početak pokazuje da je pokvaren stativ?', ['Diese', 'Letzteres', 'Er', 'Dort'], 1, '„Letzteres” upućuje na drugu spomenutu stvar, a to je „das Stativ”.') },
      ],
    },
    {
      id: 'veze',
      naslov: 'Veznici i logika među rečenicama',
      pokriva: Z('10-004', '11-005', '11-006'),
      blokovi: [
        { p: 'Konektor pokazuje u kakvom je odnosu nova rečenica prema prethodnoj. Odredi odnos između **prethodne i umetnute** rečenice, a zatim između umetnute i sljedeće.' },
        { usporedba: { zaglavlje: ['Odnos', 'Konektori', 'Pitanje za provjeru'], redci: [
          ['razlog', 'denn, nämlich, weil', 'Objašnjava li ova rečenica prethodnu?'],
          ['posljedica', 'deshalb, daher, folglich', 'Proizlazi li ovo iz prethodnoga?'],
          ['suprotnost', 'aber, jedoch, allerdings, trotzdem', 'Ide li ovo protiv očekivanja?'],
          ['dopuna', 'außerdem, zudem, auch', 'Ima li već prva stavka iste vrste?'],
          ['zamjena', 'stattdessen, vielmehr', 'Je li prije nešto zanijekano?'],
        ] } },
        { greske: ['**nämlich** ne stoji na početku rečenice: *Er fehlt, er ist nämlich krank.*', '**trotzdem** nije isto što i **deshalb**: prvo ruši očekivanje, drugo ga potvrđuje.', '**denn** ne mijenja red riječi, a iza **deshalb** na prvom mjestu odmah slijedi glagol.'] },
        { p: 'Katkad veznika nema. Tada odnos zaključuješ sam: „Die Bibliothek war voll. Man stand bis auf die Straße.” Druga rečenica pokazuje koliko je bila puna, premda to ništa izričito ne kaže.' },
        { primjer: { id: 'pr-veze', pokriva: Z('10-004', '11-005', '11-006'), q: '„Viele Gäste hatten das neue Café gelobt. ___ Nach drei Monaten musste es schließen.” Koja rečenica ide u prazninu: a) „Trotzdem blieben die Tische meistens leer.” ili b) „Außerdem blieben die Tische meistens leer.”?', koraci: ['Pohvale stvaraju očekivanje da posao ide dobro.', 'Prazni stolovi ruše to očekivanje, pa treba suprotnost, a ne dopuna.', 'Zatvaranje iza praznine posljedica je praznih stolova i potvrđuje izbor.'], odgovor: 'Ide a): „Trotzdem blieben die Tische meistens leer.”' } },
        { provjera: P('„Wir fahren nicht ans Meer. ___ wandern wir in den Bergen.” Koji konektor pokazuje da drugi plan zamjenjuje prvi?', ['Folglich', 'Nämlich', 'Stattdessen', 'Zudem'], 2, 'Prvi je plan zanijekan, a drugi ga zamjenjuje, što izražava „stattdessen”.') },
      ],
    },
    {
      id: 'ustroj',
      naslov: 'Ustroj odlomka i postupak rješavanja',
      pokriva: Z('10-002', '10-003', '10-005', '10-006', '11-002', '11-003', '11-007'),
      blokovi: [
        { p: 'Prije umetanja preleti cijeli tekst i reci u jednoj rečenici **o čemu je riječ** i što je glavna misao svakoga odlomka. To vrijedi za stručni članak, objavu na portalu i za priču.' },
        { tablica: { naslov: 'Signali koji najavljuju nastavak', zaglavlje: ['Signal', 'Očekuj'], redci: [
          ['zwar …', 'aber ili doch s ogradom'],
          ['nicht nur …', 'sondern auch s drugim dijelom'],
          ['einerseits …', 'andererseits sa suprotnom stranom'],
          ['pitanje autora', 'odgovor na to pitanje'],
          ['zwei Gründe, drei Schritte', 'nabrajanje navedenoga broja'],
        ] } },
        { kljuc: ['Postupak u četiri koraka', 'Pročitaj cijeli tekst. U ponuđenim rečenicama označi upućivačke riječi. Za svaku prazninu provjeri rečenicu prije i poslije. Na kraju pročitaj odlomak s umetnutom rečenicom i pogledaj ostaje li neka tvrdnja bez veze.'] },
        { savjet: ['Čitaj kritički', 'Razlikuj ono što tekst potvrđuje od onoga što samo tvrdi netko u tekstu. Rečenica koja zvuči razumno, ali proturječi autorovu stavu, ne pripada u prazninu.'] },
        { primjer: { id: 'pr-ustroj', pokriva: Z('10-002', '10-003', '10-005', '10-006', '11-002', '11-003', '11-007'), q: 'Blog: „Zwar spart die neue App beim Lernen Zeit. ___” Predvidi kakva rečenica slijedi i odaberi: a) „Sie ersetzt aber nicht das eigene Nachdenken.” ili b) „Sie ist nämlich in zwei Farben erhältlich.”', koraci: ['„Zwar” priznaje prednost i unaprijed najavljuje ogradu.', 'Rečenica a) sadrži „aber” i ograničava korist aplikacije.', 'Rečenica b) daje sporedan podatak koji ne objašnjava uštedu vremena.'], odgovor: 'Slijedi a): „Sie ersetzt aber nicht das eigene Nachdenken.”' } },
        { provjera: P('„Der Verein will nicht nur Bäume pflanzen. ___” Koja rečenica dovršava najavljeni ustroj?', ['Deshalb wurden alle Bäume wieder gefällt.', 'Er will sie auch jahrelang pflegen.', 'Damals gab es den Verein noch nicht.', 'Trotzdem mag niemand den Wald.'], 1, '„Nicht nur” traži drugi cilj koji se dodaje prvome, uz „auch”.') },
      ],
    },
  ],
  citanje: [
    {
      id: 'c-dachgarten', naslov: 'Gemüse über den Dächern', jezik: 'de', podrijetlo: 'Autorski tekst u obliku popularnoznanstvenog članka',
      pokriva: Z('10-001', '10-002', '11-002', '11-004', '11-006'),
      odlomci: [
        'Auf dem Flachdach einer ehemaligen Druckerei wachsen heute Tomaten, Salat und Kräuter. Eine Gruppe von Nachbarn hat dort vor drei Jahren rund achtzig Hochbeete aufgestellt. **[1]** Schwere Gartenerde hätte das alte Gebäude nämlich nicht getragen.',
        'Der Garten liefert mehr als Gemüse. An heißen Tagen bleiben die Räume unter dem Dach spürbar kühler als früher. **[2]** Sie verdunsten außerdem Wasser und kühlen so die Luft in ihrer Umgebung.',
        'Ganz ohne Probleme läuft das Projekt allerdings nicht. Im Sommer trocknen die nur flach gefüllten Beete sehr schnell aus, und jemand muss täglich gießen. **[3]** Inzwischen hängt im Treppenhaus ein Plan, in den sich jedes Mitglied für zwei Abende im Monat einträgt.',
      ],
      pitanja: [
        P('Welcher Satz gehört in Lücke 1 des Textes über den Dachgarten?', ['Dafür wählten sie eine besonders leichte Erdmischung.', 'Deshalb füllten sie die Kästen mit feuchtem Lehm vom Feld.', 'Trotzdem verkauften sie die Druckmaschinen an ein Museum.', 'Dort wurden früher vor allem Zeitungen und Plakate gedruckt.'], 0, 'Rečenica iza praznine s „nämlich” objašnjava zašto nije uzeta teška zemlja, pa prije mora stajati izbor lagane mješavine.'),
        P('Welcher Satz ergänzt Lücke 2 über die Wirkung der Pflanzen?', ['Er öffnet seine Türen aber erst am späten Nachmittag.', 'Deshalb müssen die Bewohner im Winter weniger gießen.', 'Die Pflanzen beschatten nämlich die dunkle Dachfläche.', 'Diese Maschinen erzeugten früher sehr viel Wärme.'], 2, 'Sljedeća rečenica počinje sa „Sie verdunsten außerdem”, pa „sie” mora biti „die Pflanzen”, a prva njihova zasluga je sjena.'),
        P('Welcher Satz schließt die Lücke 3 im Absatz über das Gießen?', ['Darum hat der Regen die Gruppe von aller Arbeit befreit.', 'Anfangs blieb diese Aufgabe an wenigen Personen hängen.', 'Außerdem schmecken die Tomaten allen Kindern im Haus.', 'Letztere wurde schon vor Jahren vollständig abgerissen.'], 1, '„Diese Aufgabe” upućuje na svakodnevno zalijevanje, a „inzwischen” i raspored pokazuju da je problem riješen podjelom posla.'),
      ],
    },
    {
      id: 'c-handyfrei', naslov: 'Ein Abend ohne Bildschirm', jezik: 'de', podrijetlo: 'Autorska kolumna za internetski portal',
      pokriva: Z('10-003', '10-004', '10-005', '11-003', '11-005'),
      odlomci: [
        'Seit einem Monat lege ich mittwochs um sieben Uhr mein Handy in die Küchenschublade. Ich hatte mir davon große Ruhe versprochen. **[1]** Alle paar Minuten griff meine Hand in die leere Hosentasche.',
        'Inzwischen ist das anders. Ich lese, koche oder rufe vom Festnetz aus meine Großmutter an. **[2]** Sie behauptet sogar, ich höre ihr neuerdings richtig zu.',
        'Ob solche Abende jedem helfen, weiß ich nicht. Eine Kollegin betreut abends ihren kranken Vater und muss erreichbar bleiben. **[3]** Wer das vergisst, macht aus einer guten Idee schnell eine Vorschrift für andere.',
      ],
      pitanja: [
        P('Welcher Satz passt in die erste Lücke der Kolumne?', ['Deshalb schlief ich sofort tief und zufrieden ein.', 'Am ersten Abend war davon jedoch nichts zu spüren.', 'Außerdem kostete die Schublade nur wenige Euro.', 'Darum rief mich meine Großmutter nie wieder an.'], 1, '„Davon” upućuje na očekivani mir, a „jedoch” uvodi suprotnost koju potvrđuje nemirno posezanje za džepom.'),
        P('Welcher Satz verbindet den Anruf bei der Großmutter mit dem Folgenden?', ['Trotzdem hat er das Buch noch nicht zurückgegeben.', 'Dort gibt es seit Jahren keine Küche mehr.', 'Damit war der Akku nach zehn Minuten leer.', 'Gerade über diese Gespräche freut sie sich sehr.'], 3, '„Diese Gespräche” nadovezuje se na pozive, a „sie” je baka, o kojoj govori i sljedeća rečenica.'),
        P('Welcher Satz führt in Lücke 3 den Gedanken der Autorin fort?', ['Für sie wäre ein stummes Telefon keine Erholung, sondern ein Risiko.', 'Für ihn ist die Küche deshalb der schönste Raum in der ganzen Wohnung.', 'Folglich sollten alle Menschen ihr Handy am Mittwoch abgeben müssen.', 'Daran erkennt man, dass Kolleginnen abends am liebsten fernsehen.'], 0, '„Für sie” je kolegica koja mora biti dostupna. Autorica time upozorava da isto pravilo ne vrijedi za svakoga.'),
      ],
    },
    {
      id: 'c-uhr', naslov: 'Die Uhr des Großvaters', jezik: 'de', podrijetlo: 'Autorska kratka priča',
      pokriva: Z('10-004', '10-006', '11-001', '11-005', '11-007'),
      odlomci: [
        'Die Uhr stand seit dem Winter still. Jonas hatte sie auf das Regal gestellt, ganz nach hinten, wo er sie nicht sehen musste. **[1]** Doch an diesem Morgen nahm er sie herunter.',
        'Der Uhrmacher war ein schmaler Mann mit einer Lupe an der Stirn. Er öffnete das Gehäuse und schwieg lange. **[2]** Darin stand in winziger Schrift: „Für die Zeit, die du noch hast.“',
        'Jonas schluckte. Draußen fuhr die Straßenbahn vorbei, als wäre nichts geschehen. **[3]** Jonas zog die Uhr selbst auf, langsam, so wie er es als Kind gesehen hatte.',
      ],
      pitanja: [
        P('Welcher Satz passt vor den Moment, in dem Jonas die Uhr herunternimmt?', ['Deshalb trug er sie jeden Tag stolz am Handgelenk.', 'Ihr Anblick erinnerte ihn zu sehr an den Großvater.', 'Außerdem hatte er sie gestern teuer verkauft.', 'Er wollte sie allen Besuchern sofort zeigen.'], 1, 'Sat je namjerno sklonjen s očiju. Rečenica to objašnjava, a „doch” zatim uvodi preokret.'),
        P('Welcher Satz steht zwischen dem Schweigen des Uhrmachers und der Inschrift?', ['Dann verließ er grußlos und für immer seine Werkstatt.', 'Trotzdem fuhr die Straßenbahn an diesem Tag nicht.', 'Schließlich drehte er den Deckel zu Jonas hin.', 'Damals lernte Jonas in der Schule das Rechnen.'], 2, '„Darin” traži predmet u kojem se može čitati natpis, a to je poklopac sata koji urar pokazuje.'),
        P('Welcher Satz bereitet das Aufziehen der Uhr am Ende vor?', ['„Sie ist nicht kaputt“, sagte der Mann, „sie wartet nur.“', '„Die Bahn ist kaputt“, sagte der Mann, „gehen Sie zu Fuß.“', '„Werfen Sie alles weg“, rief der Mann, „es lohnt sich nicht.“', '„Ich behalte das Stück“, sagte der Mann und schloss ab.'], 0, 'Jonas potom sam navija sat, dakle urar je upravo rekao da nije pokvaren. Ostale tri mogućnosti proturječe tekstu ili njegovu nastavku.'),
      ],
    },
  ],
  slusanje: [],
  pisanje: [],
  kartice: [
    ['nämlich', 'naime; uvodi objašnjenje: *Ich bleibe hier, ich bin nämlich müde.*'],
    ['deshalb / daher', 'zato, stoga; uvodi posljedicu'],
    ['folglich', 'prema tome, dakle'],
    ['trotzdem / dennoch', 'ipak, unatoč tome'],
    ['allerdings', 'doduše, međutim; uvodi ogradu'],
    ['stattdessen', 'umjesto toga'],
    ['vielmehr', 'naprotiv, štoviše; ispravlja zanijekanu tvrdnju'],
    ['außerdem / zudem', 'osim toga'],
    ['zwar … aber', 'doduše … ali'],
    ['einerseits … andererseits', 's jedne strane … s druge strane'],
    ['nicht nur … sondern auch', 'ne samo … nego i'],
    ['letzterer', 'potonji, drugi od dvaju spomenutih'],
    ['damit', 'time, s tim; ili veznik „da bi”'],
    ['die Lücke', 'praznina; *Der Satz passt in die Lücke.*'],
    ['sich beziehen auf', 'odnositi se na; *Das Wort bezieht sich auf den Plan.*'],
    ['der Zusammenhang', 'veza, kontekst; *aus dem Zusammenhang erraten*'],
  ],
  vjezbe: [
    { id: 'v-odnos', vrsta: 'razvrstaj', naslov: 'Koji odnos uvodi konektor?', pokriva: Z('11-006', '10-001'), q: 'Razvrstaj konektore prema odnosu koji izražavaju.', skupine: ['posljedica', 'suprotnost', 'dopuna'], stavke: [
      ['deshalb', 0, 'Uvodi ono što proizlazi iz uzroka.'], ['jedoch', 1, 'Suprotstavlja novu tvrdnju prethodnoj.'], ['zudem', 2, 'Dodaje još jednu stavku iste vrste.'],
      ['folglich', 0, 'Izvodi zaključak iz prethodnoga.'], ['dennoch', 1, 'Kaže da se nešto događa unatoč očekivanju.'], ['ferner', 2, 'Knjiški izraz za „osim toga”.'],
    ] },
    { id: 'v-odlomak', vrsta: 'poredaj', naslov: 'Složi odlomak', pokriva: Z('11-007', '11-002', '10-005'), q: 'Poredaj rečenice objave s portala u smislen odlomak.', niz: [
      'Unsere Schule bekommt eine Tauschbörse für Kleidung.',
      'Dort kann man Stücke abgeben, die nicht mehr passen.',
      'Für jedes davon erhält man eine Marke.',
      'Mit dieser lässt sich dann etwas anderes mitnehmen.',
    ], exp: '„Dort” upućuje na burzu, „davon” na predane komade, a „mit dieser” na marku (die Marke). Svaka rečenica treba prethodnu.' },
    { id: 'v-referent', vrsta: 'razvrstaj', naslov: 'Na što upućuje?', pokriva: Z('11-004', '11-001'), q: 'Rečenica glasi: „Der Forscher zeigte der Klasse ein Modell, und die Schüler untersuchten es.” Odredi na što bi se svaka riječ odnosila u nastavku.', skupine: ['der Forscher', 'das Modell', 'die Schüler'], stavke: [
      ['Er beantwortete danach Fragen.', 0, '„Er” je muški rod jednine: istraživač.'], ['Es bestand aus Kunststoff.', 1, '„Es” je srednji rod: model.'], ['Sie machten sich Notizen.', 2, '„Sie” uz množinski glagol: učenici.'], ['Dieses Exemplar war zerlegbar.', 1, '„Exemplar” je drugi naziv za model.'], ['Die Jugendlichen staunten.', 2, '„Die Jugendlichen” drugim riječima imenuje učenike.'],
    ] },
    { id: 'v-nastavak', vrsta: 'otvoreni', naslov: 'Dovrši najavljenu misao', pokriva: Z('10-003', '10-004', '11-005'), q: 'Napiši njemačku rečenicu koja logično slijedi: „Online-Kurse sind zwar bequem.” Zatim na hrvatskom objasni što autor time vjerojatno misli.', kriteriji: ['Rečenica sadrži suprotnost (aber, doch, jedoch, allerdings) i navodi ogradu.', 'Objašnjenje prepoznaje da autor priznaje prednost, ali glavnu težinu daje nedostatku.'], ogledni: 'Vielen fehlt dabei jedoch der direkte Kontakt. Autor priznaje da su tečajevi praktični, ali mu je važniji nedostatak: manjak izravnoga dodira.' },
    { id: 'v-smisao', vrsta: 'otvoreni', naslov: 'Glavna misao u jednoj rečenici', pokriva: Z('11-002', '11-003', '10-002', '10-005'), q: 'Pročitaj i sažmi na njemačkom jednom rečenicom: „Eine Forschungsgruppe beobachtete, wie Jugendliche Nachrichten lesen. Viele überfliegen nur die Überschriften. Wer selten den ganzen Artikel öffnet, verwechselt leichter Meinung und Tatsache.”', kriteriji: ['Sažetak navodi temu: način na koji mladi čitaju vijesti.', 'Sažetak navodi glavnu posljedicu površnoga čitanja, a ne prepisuje sve rečenice.'], ogledni: 'Wer Nachrichten nur überfliegt, kann Meinungen und Tatsachen schlechter unterscheiden.' },
    { id: 'v-prica', vrsta: 'otvoreni', naslov: 'Poveži u priči', pokriva: Z('10-006', '11-005', '10-004'), q: 'Umetni vlastitu njemačku rečenicu: „Mira stand lange vor der Tür ihrer alten Schule. ___ Dann drückte sie die Klinke doch hinunter.” Objasni po čemu ona pristaje.', kriteriji: ['Rečenica pokazuje oklijevanje ili njegov razlog i slaže se sa „sie” za Miru ili „die Tür” za vrata.', 'Objašnjenje povezuje rečenicu s riječima „lange” i „doch”.'], ogledni: 'Sie hatte Angst, dass niemand sie wiedererkennen würde. To objašnjava zašto dugo stoji, a „doch” pokazuje da je ipak svladala strah.' },
  ],
  kviz: [
    P('„Die Firma sucht Personal. ___ bietet sie flexible Arbeitszeiten an.”', ['Darum', 'Jedoch', 'Nämlich', 'Damals'], 0, 'Potraga za radnicima razlog je ponude, pa slijedi posljedica: darum.', { pokriva: Z('11-006') }),
    P('„Er lernte wochenlang. ___ bestand er die Prüfung nicht.”', ['Folglich', 'Trotzdem', 'Außerdem', 'Nämlich'], 1, 'Neuspjeh je suprotan očekivanju nakon dugoga učenja.', { pokriva: Z('11-006') }),
    P('„Im Keller stehen ein Schrank und eine Truhe. ___ ist abgeschlossen.”', ['Letzterer', 'Letzteres', 'Letztere', 'Letzteren'], 2, '„Die Truhe” je ženskoga roda i subjekt rečenice.', { pokriva: Z('11-004') }),
    P('„Anna will Tierärztin werden. ___ träumt sie seit Jahren.”', ['Daran', 'Darauf', 'Darüber', 'Davon'], 3, 'Glagol je „träumen von”, pa prijedložna zamjenica glasi „davon”.', { pokriva: Z('11-004') }),
    P('Koja rečenica može slijediti iza „Das Museum hat einen Nachteil.”?', ['Es liegt nämlich weit außerhalb der Stadt.', 'Deshalb besuchen es alle sehr gern.', 'Außerdem ist der Eintritt dort angenehm billig.', 'Er wurde erst gestern neu gestrichen.'], 0, '„Nämlich” imenuje najavljeni nedostatak, a „es” odgovara riječi „das Museum”.', { pokriva: Z('11-007') }),
    P('„Sie antwortete nicht und sah nur auf ihre Schuhe.” Što se iz toga može zaključiti?', ['Kupila je nove cipele.', 'Neugodno joj je ili se stidi.', 'Nije čula nikakvo pitanje.', 'Želi odmah otići trčati.'], 1, 'Šutnja i spušten pogled posredno pokazuju nelagodu, iako se ona ne imenuje.', { pokriva: Z('11-005') }),
    P('„Einerseits spart das Homeoffice Fahrzeit.” Kojim izrazom počinje očekivani nastavak?', ['Stattdessen', 'Folglich', 'Andererseits', 'Beispielsweise'], 2, '„Einerseits” ima svoj par „andererseits”, koji uvodi drugu stranu.', { pokriva: Z('11-007') }),
    P('„Nicht der Preis schreckt die Kunden ab. ___ ist es die lange Lieferzeit.”', ['Zudem', 'Deshalb', 'Ebenso', 'Vielmehr'], 3, 'Prva je tvrdnja zanijekana, a „vielmehr” donosi ispravan odgovor.', { pokriva: Z('11-006') }),
    P('„Der Imker trug einen dichten Schleier, damit ihn die Insekten nicht stachen.” Što je vjerojatno „der Imker”?', ['pčelar', 'ribar', 'vrtlar', 'lovac'], 0, 'Zaštitni veo i ubodi kukaca upućuju na osobu koja radi s pčelama.', { pokriva: Z('11-001') }),
    P('Reklama na portalu kaže: „Alle lieben unseren Tee!” Kako je treba čitati?', ['kao provjereni rezultat istraživanja', 'kao tvrdnju oglašivača bez dokaza', 'kao mišljenje neovisnoga stručnjaka', 'kao službeno upozorenje kupcima'], 1, 'Riječ „alle” pretjeruje, a izvor je sam prodavač i ne navodi dokaz.', { pokriva: Z('10-003', '10-005') }),
    P('Odlomak opisuje kako šišmiši lete, love i prezimljuju. Koja ga rečenica najbolje uvodi?', ['Ein Netz im Garten ist teuer.', 'Gestern regnete es in unserem Ort.', 'Fledermäuse sind erstaunlich angepasste Tiere.', 'Vögel legen ihre Eier in Nester.'], 2, 'Uvodna rečenica mora obuhvatiti temu svih dijelova odlomka.', { pokriva: Z('11-003', '10-002') }),
    P('„Der alte Fischer sprach vom Meer wie von einer launischen Freundin.” Što to znači?', ['Ribar ima prijateljicu na brodu.', 'Ribar se nikada nije bojao vode.', 'Ribar želi prodati svoju lađu.', 'More mu je blisko, ali nepredvidivo.'], 3, 'Usporedba s hirovitom prijateljicom spaja bliskost i nepredvidivost.', { pokriva: Z('10-006', '10-004') }),
  ],
  sazetak: [
    ['Upućivanje', 'Zamjenica ili „da(r)-” riječ mora imati jasan odnosnik ispred sebe.'],
    ['Konektor', 'Odredi odnos: razlog, posljedica, suprotnost, dopuna ili zamjena.'],
    ['Ustroj', 'Zwar, einerseits, nicht nur i brojke najavljuju nastavak.'],
    ['Provjera', 'Rečenica mora pristajati i onome prije i onome poslije praznine.'],
  ],
  ciljevi: [
    ['Određujem na što upućuju zamjenice i srodne riječi te izdvajam pojedine podatke.', Z('10-001', '11-001', '11-004', '11-006')],
    ['Iz veznika i neizrečenoga zaključujem kako su rečenice povezane.', Z('10-004', '11-005', '11-006')],
    ['Prepoznajem temu i glavne misli stručnoga, medijskoga i književnoga teksta te predviđam nastavak.', Z('10-002', '10-005', '10-006', '11-002', '11-003', '11-007')],
    ['Kritički procjenjujem tvrdnje iz teksta.', Z('10-003')],
  ],
}

export default poglavlje
