// @autorski: zadatci i obrazloženja izvorni su i nisu službeni ispitni zadatci ni ključevi.
const poglavlje = {
  broj: 14,
  oznaka: 'A14',
  naslov: 'Parafraza i zaključivanje',
  uvod: 'Pitanje rijetko ponavlja riječi iz teksta. Naučit ćeš prepoznati isto značenje u drugom ruhu, zaključiti ono što nije izravno rečeno, naslutiti nepoznatu riječ i pročitati kratki književni tekst između redaka.',
  trajanje: '55 min',

  dijagnostika: [
    { q: 'Welcher Satz bedeutet dasselbe wie „Er hat die Einladung abgelehnt“?', o: ['Er hat die Einladung angenommen.', 'Er hat Nein zur Einladung gesagt.', 'Er hat die Einladung vergessen.', 'Er hat selbst jemanden eingeladen.'], t: 1, exp: '„Ablehnen“ znači odbiti, a to je isto što i reći ne. Ostale rečenice mijenjaju radnju.', lekcija: 'l-parafraza' },
    { q: '„Als Jana ankam, waren die Stühle schon hochgestellt.“ Was kann man daraus schließen?', o: ['Jana ist viel zu früh gekommen.', 'Jana hat die Stühle hochgestellt.', 'Die Veranstaltung beginnt gleich.', 'Die Veranstaltung ist wohl vorbei.'], t: 3, exp: 'Stolci se podižu kad se prostor zatvara. To tekst ne kaže izravno, ali situacija na to upućuje.', lekcija: 'l-neizreceno' },
    { q: 'Was bedeutet wahrscheinlich „unverzichtbar“?', o: ['etwas, das man unbedingt braucht', 'etwas, das man leicht ersetzen kann', 'etwas, das niemand haben möchte', 'etwas, das sehr viel Geld kostet'], t: 0, exp: 'Un- znači ne, verzichten znači odreći se, a -bar znači da je moguće: nešto čega se ne možemo odreći.', lekcija: 'l-predvidanje' },
    { q: 'Ein Absatz beginnt mit „Einerseits ist Homeoffice bequem.“ Was folgt wahrscheinlich?', o: ['ein Beispiel für ein ganz anderes Thema', 'eine Zusammenfassung des ganzen Textes', 'eine Gegenseite, also ein Nachteil', 'eine Wiederholung desselben Vorteils'], t: 2, exp: '„Einerseits“ najavljuje „andererseits“, to jest drugu stranu istoga pitanja.', lekcija: 'l-predvidanje' },
    { q: 'Was ist der Hauptgedanke? „Viele Städte bauen Radwege. Doch ohne sichere Kreuzungen steigen nur wenige aufs Rad um.“', o: ['Radwege sind in Städten überflüssig.', 'Radwege allein reichen nicht aus.', 'Kreuzungen werden überall gesperrt.', 'Immer weniger Menschen besitzen ein Rad.'], t: 1, exp: 'Rečenica s „doch“ nosi glavnu poruku: staze nisu dovoljne bez sigurnih križanja.', lekcija: 'l-glavno' },
  ],

  lekcije: [
    {
      id: 'l-predvidanje', naslov: 'Predviđanje sadržaja i nepoznatih riječi', pokriva: ['NJEM-A-10-005', 'NJEM-A-11-001', 'NJEM-A-11-007'],
      blokovi: [
        { p: 'Prije čitanja pogledaj **naslov, podnaslov, početke odlomaka i vrstu medija** (članak, blog, komentar ispod videa). Iz njih možeš naslutiti temu i ton. Pretpostavku zatim provjeri u tekstu.' },
        { tablica: { naslov: 'Signali koji najavljuju nastavak', zaglavlje: ['Signal', 'Što slijedi', 'Primjer'], redci: [
          ['einerseits', 'druga strana (andererseits)', 'Einerseits spart man Zeit, andererseits …'],
          ['zwar', 'ograničenje s aber ili doch', 'Er ist zwar jung, aber erfahren.'],
          ['nicht nur', 'dodatak sa sondern auch', 'nicht nur billig, sondern auch gesund'],
          ['Früher …', 'usporedba s današnjim stanjem', 'Früher schrieb man Briefe. Heute …'],
        ] } },
        { kljuc: ['Nepoznata riječ', 'Rastavi je na dijelove (**un-**, **-bar**, **-los**, složenica), pogledaj što stoji oko nje (primjer, suprotnost, objašnjenje) i umetni pretpostavku u rečenicu. Ako rečenica ima smisla, čitaj dalje.'] },
        { greske: ['Ne zaustavljaj se na svakoj nepoznatoj riječi. Važne su one bez kojih ne razumiješ pitanje.', 'Pazi na lažne prijatelje: **bekommen** znači dobiti, a ne postati (kao engleski *become*).', 'Predviđanje je samo pretpostavka. Ako tekst kaže suprotno, vrijedi tekst.'] },
        { primjer: { id: 'pr-rijec', pokriva: ['NJEM-A-11-001', 'NJEM-A-10-005'], q: 'Ein Forumsbeitrag: „Meine Schwester ist ein echter **Bücherwurm**. Sogar beim Essen liest sie.“ Was ist ein Bücherwurm?', koraci: ['Složenica sadrži **Buch** (knjiga) i **Wurm** (crv).', 'Druga rečenica daje primjer: čita čak i za jelom.', 'Riječ je dakle o osobi koja strastveno čita, a ne o životinji.'], odgovor: 'jemand, der sehr gern und viel liest (knjiški moljac)' } },
        { primjer: { id: 'pr-najava', pokriva: ['NJEM-A-11-007'], q: 'Ein Artikel beginnt so: „Zwar klingt ein Jahr ohne Smartphone verlockend, …“ Wie geht der Satz wahrscheinlich weiter?', koraci: ['„Zwar“ priznaje jednu stranu i najavljuje ogradu.', 'Nastavak mora počinjati s „aber“ ili „doch“ i umanjiti privlačnost ideje.'], odgovor: '…, aber im Alltag ist es schwer durchzuhalten.' } },
        { provjera: { q: 'Was passt zu „nicht nur günstig, …“?', o: ['aber trotzdem sehr teuer', 'obwohl es wenig kostet', 'sondern auch praktisch', 'denn niemand kauft es'], t: 2, exp: 'Spoj „nicht nur …, sondern auch …“ dodaje još jednu, obično pozitivnu osobinu.' } },
      ],
    },
    {
      id: 'l-parafraza', naslov: 'Isto značenje drugim riječima', pokriva: ['NJEM-A-10-001', 'NJEM-A-11-004', 'NJEM-A-11-006'],
      blokovi: [
        { p: 'Točan odgovor najčešće ne ponavlja tekst doslovno, nego ga **parafrazira**: sinonimom, negiranom suprotnošću, promjenom vrste riječi ili drugom rečeničnom strukturom. Odgovor koji prepisuje riječi iz teksta može svejedno biti netočan.' },
        { tablica: { naslov: 'Vrste parafraze', zaglavlje: ['Postupak', 'U tekstu', 'U pitanju'], redci: [
          ['sinonim', 'Er hat damit begonnen.', 'Er hat damit angefangen.'],
          ['negirana suprotnost', 'Die Prüfung war leicht.', 'Die Prüfung war nicht schwer.'],
          ['imenica umjesto glagola', 'Die Preise steigen.', 'der Anstieg der Preise'],
          ['pasiv i man', 'Die Bibliothek wird renoviert.', 'Man renoviert die Bibliothek.'],
          ['obrnuta perspektiva', 'Lea leiht Tom ein Buch.', 'Tom leiht sich von Lea ein Buch.'],
        ] } },
        { kljuc: ['Veze među rečenicama', '**weil, da, denn** daju uzrok, **deshalb, daher** posljedicu, **obwohl, trotzdem** neočekivan ishod, a **wenn, falls** uvjet. Parafraza mora sačuvati smjer veze: tko je uzrok, a tko posljedica.'] },
        { greske: ['**kaum** znači jedva, gotovo ne: **Er schläft kaum** nije isto što i **Er schläft lange**.', 'Pazi na doseg: **viele** nije **alle**, a **oft** nije **immer**.', '**erst** (tek) i **schon** (već) mijenjaju smisao vremenskog podatka.'] },
        { primjer: { id: 'pr-parafraza', pokriva: ['NJEM-A-10-001', 'NJEM-A-11-004', 'NJEM-A-11-006'], q: 'Text: „Obwohl der Kurs erst um neun Uhr beginnt, ist Milan schon um acht da.“ Formuliere den Sinn mit „trotzdem“.', koraci: ['Odvoji podatke: tečaj počinje u devet, Milan dolazi u osam.', 'Veza s „obwohl“ izražava neočekivan ishod. „Trotzdem“ stoji u drugoj glavnoj rečenici i traži inverziju.'], odgovor: 'Der Kurs beginnt erst um neun Uhr. Trotzdem ist Milan schon um acht da.' } },
        { provjera: { q: 'Welcher Satz gibt „Kaum jemand kennt das kleine Museum“ richtig wieder?', o: ['Das kleine Museum ist fast unbekannt.', 'Jeder kennt das kleine Museum gut.', 'Niemand darf das Museum besuchen.', 'Das Museum ist erst seit Kurzem klein.'], t: 0, exp: '„Kaum jemand“ znači gotovo nitko, pa je muzej gotovo nepoznat.' } },
      ],
    },
    {
      id: 'l-glavno', naslov: 'Osnovni smisao, glavne misli i procjena', pokriva: ['NJEM-A-10-002', 'NJEM-A-10-003', 'NJEM-A-11-002', 'NJEM-A-11-003'],
      blokovi: [
        { p: 'Za **osnovni smisao** pitaj: o čemu je tekst i što o tome želi reći? Za **glavne misli** nađi po jednu rečenicu koja sažima svaki odlomak. Primjeri, brojke i anegdote obično podupiru misao, a nisu ona sama.' },
        { p: 'U popularno-stručnom tekstu (o snu, sportu, tehnologiji) ne moraš razumjeti svaki stručni izraz. Prati **problem, tvrdnju, objašnjenje i zaključak**.' },
        { tablica: { naslov: 'Činjenica, mišljenje ili ograda', zaglavlje: ['Vrsta', 'Signali', 'Primjer'], redci: [
          ['mišljenje', 'ich finde, meiner Meinung nach, leider', 'Leider fehlt ein Park.'],
          ['pretpostavka', 'vermutlich, könnte, es scheint', 'Das könnte helfen.'],
          ['ograda prema tuđoj tvrdnji', 'angeblich, soll', 'Die App soll Wunder wirken.'],
          ['provjerljiv podatak', 'mjerljive veličine, izvor', 'Der Saal hat 80 Plätze.'],
        ] } },
        { savjet: ['Kritičko čitanje', 'Pitaj tko govori, čime potkrepljuje tvrdnju i ima li nešto od toga prodati. Jedno osobno iskustvo ne dokazuje da isto vrijedi za sve.'] },
        { primjer: { id: 'pr-glavno', pokriva: ['NJEM-A-10-002', 'NJEM-A-11-002', 'NJEM-A-11-003'], q: 'Text: „Kurze Pausen helfen beim Lernen. Das Gehirn kann in dieser Zeit den Stoff ordnen. Ein Blick aufs Handy ist dafür aber weniger geeignet, weil er neue Reize bringt.“ Nenne den Hauptgedanken.', koraci: ['Tema su stanke pri učenju.', 'Druga rečenica objašnjava prvu, a treća ograničava kakva stanka pomaže.', 'Glavna misao mora obuhvatiti i korist i ogradu.'], odgovor: 'Pausen ohne neue Reize unterstützen das Lernen.' } },
        { primjer: { id: 'pr-kritika', pokriva: ['NJEM-A-10-003'], q: 'Werbetext: „Seit ich den Wunderstift benutze, habe ich nur noch Einsen. Kauf ihn auch!“ Wie glaubwürdig ist das?', koraci: ['Tvrdnja počiva na jednom osobnom iskustvu bez usporedbe.', 'Imperativ „Kauf ihn auch“ otkriva namjeru prodaje.', 'Ocjene mogu ovisiti o učenju, a ne o olovci.'], odgovor: 'Kaum glaubwürdig: ein Einzelfall ohne Beweis, mit Werbeabsicht.' } },
        { provjera: { q: 'Welcher Satz drückt eine Meinung aus?', o: ['Die Mensa öffnet um elf Uhr.', 'Das Essen dort ist viel zu fade.', 'Ein Menü kostet vier Euro.', 'Der Raum hat zwölf Tische.'], t: 1, exp: '„Viel zu fade“ je osobna ocjena. Vrijeme, cijena i broj stolova mogu se provjeriti.' } },
      ],
    },
    {
      id: 'l-neizreceno', naslov: 'Neizrečeno i kratki književni tekst', pokriva: ['NJEM-A-10-003', 'NJEM-A-10-004', 'NJEM-A-10-006', 'NJEM-A-11-005'],
      blokovi: [
        { p: 'Zaključak nije nagađanje: mora imati **trag u tekstu**. Traži radnje, predmete, prešućene odgovore i razliku između onoga što lik govori i onoga što čini.' },
        { tablica: { naslov: 'Od traga do zaključka', zaglavlje: ['Trag', 'Zaključak', 'Previše'], redci: [
          ['Er sieht ständig auf die Uhr.', 'Žuri mu se ili nekoga čeka.', 'Mrzi sugovornika.'],
          ['„Schön“, sagte sie und drehte sich weg.', 'Možda joj nije drago.', 'Nikad više neće razgovarati.'],
          ['Auf dem Tisch stehen zwei Teller, einer ist unberührt.', 'Netko nije došao ili nije jeo.', 'Netko se razbolio.'],
        ] } },
        { kljuc: ['Kurzgeschichte', 'Kratka priča često počinje usred radnje, govori malo o likovima i ima otvoren kraj. Pitaj: tko pripovijeda, što se promijenilo i što se ponavlja. Predmet koji se vraća obično nosi preneseno značenje.'] },
        { savjet: ['Provjera zaključka', 'Za svaki odgovor pokaži rečenicu koja ga podupire. Odgovor koji je moguć u životu, ali nema oslonca u tekstu, nije točan.'] },
        { primjer: { id: 'pr-neizreceno', pokriva: ['NJEM-A-10-004', 'NJEM-A-11-005', 'NJEM-A-10-006'], q: 'Text: „Opa stellte jeden Morgen zwei Tassen auf den Tisch. Dann sah er die zweite lange an und räumte sie wieder weg.“ Was wird nicht gesagt, aber angedeutet?', koraci: ['Dvije šalice pokazuju naviku za dvoje.', 'Dugi pogled i pospremanje druge šalice pokazuju da je nitko više neće koristiti.', 'Tekst ne kaže zašto, pa ne tvrdimo više od toga da netko nedostaje.'], odgovor: 'Opa vermisst jemanden, mit dem er früher Kaffee getrunken hat.' } },
        { provjera: { q: '„Toll, schon wieder Regen“, murmelte Ivo und hängte die Badehose zurück. Wie ist „toll“ gemeint?', o: ['begeistert, denn er liebt Regen', 'neutral, nur als Wetterbericht', 'dankbar für die Abkühlung', 'ironisch, denn er ist enttäuscht'], t: 3, exp: 'Vraća kupaće gaće, dakle odustaje od kupanja. „Toll“ ovdje znači suprotno od doslovnoga.' } },
      ],
    },
  ],

  citanje: [
    {
      id: 'c-koffer', naslov: 'Der Koffer im Flur', jezik: 'de', podrijetlo: 'Autorska kratka priča', pokriva: ['NJEM-A-10-001', 'NJEM-A-10-004', 'NJEM-A-10-006', 'NJEM-A-11-005', 'NJEM-A-11-006'],
      odlomci: [
        'Seit drei Tagen stand der Koffer im Flur. Er war blau, neu und noch leer. Mein Vater ging morgens an ihm vorbei, ohne ihn anzusehen, und abends ebenso. Nur einmal stieß er mit dem Fuß dagegen. Er entschuldigte sich, als wäre der Koffer ein Gast.',
        '„Du wirst dort sicher viel kochen“, sagte er beim Abendessen. Ich konnte nicht kochen, und er wusste das. Am nächsten Tag lag ein Heft auf meinem Bett. Darin standen in seiner kleinen, schrägen Schrift die Rezepte meiner Mutter: die Bohnensuppe, der Apfelkuchen, die Soße, die er selbst nie richtig hinbekommen hatte. Neben die Soße hatte er geschrieben: „Frag mich. Ruf an.“',
        'Am Morgen der Abreise war er schon wach. Er sagte, er müsse dringend den Rasen mähen. Es regnete. Ich stand mit dem Koffer an der Tür, der jetzt schwer war, und wartete. Draußen heulte kurz der Rasenmäher auf und verstummte wieder. Dann kam mein Vater herein, nass bis auf die Haut, nahm wortlos den Koffer und trug ihn zum Auto.',
      ],
      pitanja: [
        { q: 'Was kann man über den Vater in „Der Koffer im Flur“ schließen?', o: ['Er ist froh, endlich allein zu wohnen.', 'Der Abschied fällt ihm sehr schwer.', 'Er findet den Koffer viel zu teuer.', 'Er will die Reise verbieten.'], t: 1, exp: 'Ne gleda kofer, piše recepte i traži izgovor s travom. Sve to pokazuje da mu je rastanak težak, iako to ne govori.' },
        { q: 'Warum schreibt der Vater „Frag mich. Ruf an.“?', o: ['Er wünscht sich weiterhin Kontakt.', 'Er hat alle Rezepte selbst erfunden.', 'Er will das Heft zurückhaben.', 'Er kocht die Soße besonders gut.'], t: 0, exp: 'Sam umak nikad nije znao dobro pripremiti, pa je recept izlika da ga dijete nazove.' },
        { q: 'Welche Aussage über das Rasenmähen trifft zu?', o: ['Der Rasen war seit Wochen nicht gemäht worden.', 'Der Vater mäht immer am frühen Morgen.', 'Die Erzählfigur hat ihn darum gebeten.', 'Es ist ein Vorwand, um sich abzulenken.'], t: 3, exp: 'Po kiši se trava ne kosi, a kosilica odmah utihne. „Dringend“ je izlika.' },
      ],
    },
    {
      id: 'c-schlaf', naslov: 'Lernen im Schlaf?', jezik: 'de', podrijetlo: 'Autorski popularno-stručni tekst', pokriva: ['NJEM-A-10-001', 'NJEM-A-10-002', 'NJEM-A-10-003', 'NJEM-A-11-001', 'NJEM-A-11-002', 'NJEM-A-11-003', 'NJEM-A-11-004'],
      odlomci: [
        'Wer vor einer Prüfung die Nacht durchlernt, hat mehr Stunden am Schreibtisch, aber nicht unbedingt mehr im Kopf. Während wir schlafen, ist das Gehirn keineswegs abgeschaltet. Nach heutigem Verständnis wiederholt es Eindrücke des Tages und festigt, was wichtig erscheint.',
        'Das heißt allerdings nicht, dass man sich Vokabeln einfach unter das Kopfkissen legen könnte. Manche Anbieter versprechen, man lerne eine Sprache mühelos, indem man nachts Aufnahmen abspielt. Belege dafür, dass man so ganz neue Inhalte erwirbt, sind dünn. Der Schlaf ersetzt das Lernen nicht, er vollendet es.',
        'Für den Alltag bedeutet das: lieber an mehreren Abenden kurz wiederholen als einmal bis zum Morgengrauen büffeln. Und wer kurz vor dem Einschlafen noch lange aufs Handy schaut, macht es sich unnötig schwer, zur Ruhe zu kommen.',
      ],
      pitanja: [
        { q: 'Was ist die Kernaussage von „Lernen im Schlaf?“?', o: ['Nachtaufnahmen ersetzen jeden Sprachkurs.', 'Wer wenig schläft, hat mehr Zeit und Erfolg.', 'Schlaf festigt Gelerntes, ersetzt das Lernen aber nicht.', 'Das Gehirn ruht nachts vollständig.'], t: 2, exp: 'Posljednja rečenica drugoga odlomka sažima tekst: san dovršava učenje, ali ga ne zamjenjuje.' },
        { q: 'Das Gehirn ist nachts „keineswegs abgeschaltet“. Was ist damit gemeint?', o: ['Es arbeitet weiter.', 'Es ruht sich völlig aus.', 'Es ist dauerhaft gestört.', 'Es reagiert auf nichts mehr.'], t: 0, exp: '„Keineswegs“ znači nipošto, a sljedeća rečenica kaže da mozak ponavlja i učvršćuje dojmove.' },
        { q: 'Wie beurteilt der Text das Versprechen der Anbieter?', o: ['Er empfiehlt es allen Lernenden.', 'Er hält es für kaum belegt.', 'Er erklärt es für längst bewiesen.', 'Er sagt dazu gar nichts.'], t: 1, exp: '„Belege sind dünn“ znači da dokaza gotovo nema.' },
      ],
    },
    {
      id: 'c-blog', naslov: 'Eine Woche ohne Kopfhörer', jezik: 'de', podrijetlo: 'Autorski blog', pokriva: ['NJEM-A-10-005', 'NJEM-A-11-006', 'NJEM-A-11-007'],
      odlomci: [
        'Eigentlich wollte ich nur beweisen, dass ich problemlos ohne Kopfhörer auskomme. Sieben Tage, keine Musik unterwegs, keine Podcasts. Was sollte daran schon schwer sein?',
        'Am ersten Morgen im Bus wusste ich nicht, wohin mit mir. Ich hörte fremde Telefongespräche, eine quietschende Tür und meine eigenen Gedanken, die offenbar lange auf diesen Moment gewartet hatten. Am dritten Tag kam ich mit einer Nachbarin ins Gespräch, die seit zwei Jahren dieselbe Linie nimmt wie ich. Ich hatte sie noch nie bemerkt.',
        'Heute trage ich die Kopfhörer wieder. Aber nicht mehr immer: Auf dem Heimweg bleiben sie in der Tasche. Nicht, weil Musik schlecht wäre, sondern weil ich nicht alles übertönen will.',
      ],
      pitanja: [
        { q: 'Was verrät der Anfang des Blogs über das Experiment?', o: ['Es wurde von der Schule angeordnet.', 'Es war seit Jahren genau geplant.', 'Es sollte eine Nachbarin beeindrucken.', 'Es wird schwieriger als erwartet.'], t: 3, exp: '„Eigentlich wollte ich nur beweisen“ i pitanje „Was sollte daran schon schwer sein?“ najavljuju da će se očekivanje pokazati pogrešnim.' },
        { q: 'Warum hatte die Bloggerin oder der Blogger die Nachbarin nie bemerkt?', o: ['Die Nachbarin ist erst neu eingezogen.', 'Wegen der Kopfhörer war die Umgebung ausgeblendet.', 'Beide fahren zu verschiedenen Zeiten.', 'Die Nachbarin wollte nicht gesehen werden.'], t: 1, exp: 'Susjeda se vozi istom linijom dvije godine, a primijećena je tek bez slušalica.' },
      ],
    },
  ],
  slusanje: [],
  pisanje: [],

  kartice: [
    ['ablehnen', 'odbiti; *Sie lehnt das Angebot ab.*'],
    ['auskommen ohne', 'snalaziti se bez; *Ich komme ohne Auto aus.*'],
    ['kaum', 'jedva, gotovo ne; *Er hat kaum geschlafen.*'],
    ['allerdings', 'ipak, doduše; *Die Idee ist gut, allerdings teuer.*'],
    ['keineswegs', 'nipošto; *Das ist keineswegs sicher.*'],
    ['angeblich', 'navodno; *Der Film ist angeblich spannend.*'],
    ['vermutlich', 'vjerojatno, po svoj prilici; *Er kommt vermutlich später.*'],
    ['der Vorwand', 'izlika; *Das war nur ein Vorwand.*'],
    ['andeuten', 'nagovijestiti; *Sie deutet ihre Sorge nur an.*'],
    ['schließen aus', 'zaključiti iz; *Was schließt du daraus?*'],
    ['die Aussage', 'tvrdnja, poruka; *Diese Aussage stimmt nicht.*'],
    ['der Beleg', 'dokaz, potvrda; *Dafür gibt es keinen Beleg.*'],
    ['sich ergeben aus', 'proizlaziti iz; *Das ergibt sich aus dem Text.*'],
    ['unverzichtbar', 'nezaobilazan, prijeko potreban; *Wasser ist unverzichtbar.*'],
    ['übertönen', 'nadglasati, zaglušiti; *Die Musik übertönt alles.*'],
    ['wortlos', 'bez riječi; *Er ging wortlos hinaus.*'],
  ],

  vjezbe: [
    { id: 'v-isto', vrsta: 'razvrstaj', naslov: 'Isto ili različito značenje?', pokriva: ['NJEM-A-10-001', 'NJEM-A-11-004', 'NJEM-A-11-006'], q: 'Vergleiche die Satzpaare: gleiche oder andere Bedeutung?', skupine: ['isto značenje', 'drugo značenje'], stavke: [
      ['Er kam nicht rechtzeitig. / Er kam zu spät.', 0, 'Ne stići na vrijeme znači zakasniti.'],
      ['Viele Gäste blieben. / Alle Gäste blieben.', 1, '„Viele“ ne znači „alle“.'],
      ['Weil es regnet, bleiben wir hier. / Es regnet, deshalb bleiben wir hier.', 0, 'Uzrok i posljedica zadržali su isti smjer.'],
      ['Sie bleibt, obwohl sie müde ist. / Sie bleibt, weil sie müde ist.', 1, 'Neočekivan ishod pretvoren je u uzrok.'],
      ['Ana leiht Ben ihr Rad. / Ben leiht sich Anas Rad.', 0, 'Ista radnja viđena je iz druge perspektive.'],
    ] },
    { id: 'v-rijeci', vrsta: 'razvrstaj', naslov: 'Pogodi po dijelovima riječi', pokriva: ['NJEM-A-11-001'], q: 'Ordne die unbekannten Wörter nach ihrer Bedeutung.', skupine: ['nečega nema', 'nešto je moguće'], stavke: [
      ['arbeitslos', 0, 'Nastavak -los znači bez: bez posla.'],
      ['trinkbar', 1, 'Nastavak -bar znači da se nešto može: može se piti.'],
      ['wolkenlos', 0, 'Bez oblaka, dakle vedro.'],
      ['erreichbar', 1, 'Može se dosegnuti ili dobiti na telefon.'],
      ['sorglos', 0, 'Bez briga, dakle bezbrižno.'],
    ] },
    { id: 'v-priroda', vrsta: 'razvrstaj', naslov: 'Činjenica ili procjena?', pokriva: ['NJEM-A-10-003', 'NJEM-A-10-005'], q: 'Lies die Online-Kommentare: Tatsache oder Wertung bzw. Vermutung?', skupine: ['provjerljiv podatak', 'ocjena ili pretpostavka'], stavke: [
      ['Das Video dauert zwölf Minuten.', 0, 'Trajanje se može izmjeriti.'],
      ['Der Moderator redet viel zu schnell.', 1, '„Viel zu“ izražava osobnu ocjenu.'],
      ['Die Folge wurde am Montag hochgeladen.', 0, 'Datum objave može se provjeriti.'],
      ['Wahrscheinlich ist alles nur Werbung.', 1, '„Wahrscheinlich“ označava pretpostavku.'],
      ['Ein tolles Format für alle!', 1, 'Pohvala je mišljenje, i to poopćeno.'],
    ] },
    { id: 'v-tijek', vrsta: 'poredaj', naslov: 'Od naslova do zaključka', pokriva: ['NJEM-A-11-002', 'NJEM-A-11-007'], q: 'Bringe die Leseschritte in eine sinnvolle Reihenfolge.', niz: ['Überschrift und Textsorte ansehen', 'eine Vermutung zum Inhalt formulieren', 'den ganzen Text einmal zügig lesen', 'die Vermutung prüfen und die Kernaussage nennen', 'Einzelheiten gezielt nachlesen'], exp: 'Najprije se predviđa, zatim se čita za osnovni smisao, a tek potom traže pojedinosti.' },
    { id: 'v-parafraza', vrsta: 'otvoreni', naslov: 'Reci drukčije', pokriva: ['NJEM-A-10-001', 'NJEM-A-11-006'], q: 'Gib den Satz mit anderen Worten wieder: „Obwohl das Konzert erst spät begann, blieb das Publikum bis zum Schluss.“', kriteriji: ['Neočekivan ishod ostaje izražen (trotzdem, aber, auch wenn).', 'Barem dva izraza zamijenjena su drugima, bez promjene značenja.'], ogledni: 'Das Konzert fing zwar erst spät an, aber die Zuhörer gingen erst, als es zu Ende war.' },
    { id: 'v-poruka', vrsta: 'otvoreni', naslov: 'Što poruka prešućuje?', pokriva: ['NJEM-A-10-004', 'NJEM-A-11-005'], q: 'Eine Nachricht an die WG: „Danke an den unbekannten Gast, der meinen Joghurt gegessen hat. Hoffentlich hat er geschmeckt.“ Was will die Person eigentlich sagen? Begründe auf Deutsch.', kriteriji: ['Navedena je neizrečena poruka: prigovor ukućaninu koji je uzeo tuđi jogurt.', 'Obrazloženje se poziva na ironičnu zahvalu ili na izraz „unbekannter Gast“.'], ogledni: 'Die Person ärgert sich, weil jemand aus der WG ungefragt ihren Joghurt gegessen hat. Der Dank ist ironisch gemeint, denn über so etwas freut sich niemand. Eigentlich will sie, dass das nicht wieder vorkommt.' },
    { id: 'v-prica', vrsta: 'otvoreni', naslov: 'Čitaj između redaka', pokriva: ['NJEM-A-10-006', 'NJEM-A-11-003'], q: 'Lies die Mini-Geschichte: „Mira probte das Gedicht jeden Abend. Beim Schulfest suchte sie im Publikum den dritten Stuhl links. Er blieb leer. Sie begann trotzdem.“ Nenne die Hauptgedanken und eine Deutung.', kriteriji: ['Sažeti su glavni događaji: vježbanje, prazan stolac i nastup unatoč tomu.', 'Tumačenje da Mira nekoga očekuje i da je razočarana ima oslonac u tekstu.'], ogledni: 'Mira hat lange geübt und hofft auf eine bestimmte Person. Diese kommt nicht. Wahrscheinlich ist Mira enttäuscht, aber sie tritt mutig auf.' },
  ],

  kviz: [
    { q: 'Welche Umschreibung passt zu „Der Laden hat dichtgemacht“?', o: ['Das Geschäft wurde geschlossen.', 'Das Geschäft wurde neu gestrichen.', 'Der Laden hat mehr Kunden.', 'Der Laden öffnet früher.'], t: 0, exp: '„Dichtmachen“ u razgovornom jeziku znači zatvoriti trgovinu ili pogon.', pokriva: ['NJEM-A-10-001'] },
    { q: '„Lea hat den Führerschein erst im dritten Anlauf geschafft.“ Was stimmt?', o: ['Lea hat die Prüfung nie bestanden.', 'Sie ist zweimal durchgefallen.', 'Sie fährt seit drei Jahren.', 'Sie hat drei Führerscheine.'], t: 1, exp: 'Ako je uspjela tek iz trećeg pokušaja, prva su dva bila neuspješna.', pokriva: ['NJEM-A-11-005'] },
    { q: 'Welches Wort kann „zunehmend“ in „Zunehmend nutzen Ältere Videoanrufe“ ersetzen?', o: ['ausnahmsweise', 'keinesfalls', 'immer häufiger', 'nur selten'], t: 2, exp: '„Zunehmend“ označava porast, dakle sve češće.', pokriva: ['NJEM-A-11-001'] },
    { q: 'Eine Überschrift lautet „Mein Kleiderschrank macht Diät“. Welcher Inhalt ist zu erwarten?', o: ['Rezepte für leichte Gerichte', 'ein Bericht über eine Modenschau', 'Werbung für größere Schränke', 'Tipps für ein Leben mit weniger Kleidung'], t: 3, exp: 'Dijeta je ovdje slika za smanjivanje: ormar treba „smršavjeti“, pa očekujemo savjete kako živjeti s manje odjeće.', pokriva: ['NJEM-A-11-007'] },
    { q: '„Das Zelt war billig. Beim ersten Regen wusste ich, warum.“ Was ist gemeint?', o: ['Das Zelt war nicht wasserdicht.', 'Das Zelt war ein Geschenk.', 'Der Regen hat den Preis gesenkt.', 'Beim Zelten hat es nie geregnet.'], t: 0, exp: 'Niska se cijena objašnjava lošom kvalitetom koju je otkrila kiša: šator propušta vodu.', pokriva: ['NJEM-A-10-004'] },
    { q: '„Die Studie befragte nur zehn Personen aus einer Klasse.“ Was folgt daraus?', o: ['Die Ergebnisse gelten weltweit.', 'Man darf sie kaum verallgemeinern.', 'Alle Klassen antworten genauso.', 'Die Studie ist frei erfunden.'], t: 1, exp: 'Mali i jednolik uzorak ne dopušta poopćavanje, ali to ne znači da je sve izmišljeno.', pokriva: ['NJEM-A-10-003'] },
    { q: 'Ein Fachtext nennt „Mikroplastik“ und erklärt Herkunft, Folgen und Lösungen. Worum geht es insgesamt?', o: ['um den Preis neuer Waschmaschinen', 'um eine Reise ans Meer', 'um ein Umweltproblem und Auswege', 'um die Geschichte der Schifffahrt'], t: 2, exp: 'Podrijetlo, posljedice i rješenja zajedno pokazuju da je riječ o ekološkom problemu.', pokriva: ['NJEM-A-10-002'] },
    { q: '„Der Verein sucht Helfer. Vorkenntnisse sind nicht nötig, gute Laune schon.“ Welche Bedingung gilt?', o: ['Man braucht eine Ausbildung.', 'Man muss Mitglied sein.', 'Man soll Werkzeug mitbringen.', 'Man sollte fröhlich sein.'], t: 3, exp: 'Predznanje nije potrebno, a jedino što se traži jest dobro raspoloženje.', pokriva: ['NJEM-A-11-004'] },
    { q: 'Welche Überschrift trifft diese Meldung? „Die Bücherei verlängert ihre Öffnungszeiten, damit Berufstätige auch abends ausleihen können.“', o: ['Länger geöffnet für Berufstätige', 'Bücherei schließt für immer', 'Bücher werden deutlich teurer', 'Neue Jobs nur für Studierende'], t: 0, exp: 'Vijest govori o duljem radnom vremenu i njegovoj svrsi.', pokriva: ['NJEM-A-11-002'] },
    { q: '„Ihr Zimmer hatte sie nicht geräumt, nur das Foto vom Schreibtisch mitgenommen.“ Was bedeutet das Foto für sie wohl?', o: ['Es ist ihr völlig gleichgültig.', 'Es ist ihr besonders wichtig.', 'Sie will es verkaufen.', 'Sie hat es selbst gemalt.'], t: 1, exp: 'Uzela je samo tu jednu stvar, što pokazuje da joj mnogo znači.', pokriva: ['NJEM-A-10-006'] },
    { q: '„Der Bus fiel aus. Folglich kamen mehrere Schüler zu spät.“ Was drückt „folglich“ aus?', o: ['einen Gegensatz', 'eine Bedingung', 'eine Folge', 'einen Zweck'], t: 2, exp: '„Folglich“ uvodi posljedicu prethodne rečenice.', pokriva: ['NJEM-A-11-006'] },
    { q: 'Ein Podcast-Text beginnt: „Drei Gründe sprechen gegen Hausaufgaben.“ Was sind die Hauptpunkte?', o: ['die Namen der Moderatoren', 'die Werbung in der Pause', 'die Länge der Folge', 'die drei genannten Argumente'], t: 3, exp: 'Najava „drei Gründe“ pokazuje da su glavne misli upravo ta tri razloga.', pokriva: ['NJEM-A-11-003', 'NJEM-A-10-005'] },
  ],

  sazetak: [
    ['Predviđanje', 'Naslov, vrsta teksta i signalne riječi najavljuju sadržaj. Pretpostavku uvijek provjeri.'],
    ['Nepoznate riječi', 'Koristi dijelove riječi, kontekst, primjere i suprotnosti.'],
    ['Parafraza', 'Sinonim, negirana suprotnost ili druga struktura smiju promijeniti oblik, ali ne značenje, doseg ni smjer veze.'],
    ['Glavna misao', 'Odvoji tvrdnju od primjera te činjenicu od mišljenja.'],
    ['Zaključivanje', 'Svaki zaključak mora imati trag u tekstu, osobito u kratkoj priči.'],
  ],
  ciljevi: [
    ['Razumijem dulje tekstove i prepoznajem isto značenje izrečeno drugim riječima.', ['NJEM-A-10-001', 'NJEM-A-11-004', 'NJEM-A-11-006']],
    ['Razumijem osnovni smisao i glavne misli popularno-stručnoga teksta.', ['NJEM-A-10-002', 'NJEM-A-11-002', 'NJEM-A-11-003']],
    ['Procjenjujem koliko je sadržaj uvjerljiv.', ['NJEM-A-10-003']],
    ['Zaključujem ono što nije izravno rečeno.', ['NJEM-A-10-004', 'NJEM-A-11-005']],
    ['Razumijem sadržaje iz novih i tradicionalnih medija te predviđam što slijedi.', ['NJEM-A-10-005', 'NJEM-A-11-007']],
    ['Samostalno čitam kratki književni tekst.', ['NJEM-A-10-006']],
    ['Naslućujem značenje nepoznatih riječi.', ['NJEM-A-11-001']],
  ],
}

export default poglavlje
