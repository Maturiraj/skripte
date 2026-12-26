// @autorski: zadatci i obrazloženja izvorni su i nisu službeni ispitni zadatci ni ključevi.
const Z = n => `NJEM-A-${n}`
const P = (q, o, t, exp, ostalo) => ({ q, o, t, exp, ...ostalo })

const SVI = [Z('10-001'), Z('10-002'), Z('10-003'), Z('10-004'), Z('10-005'), Z('10-006'), Z('11-001'), Z('11-002'), Z('11-003'), Z('11-004'), Z('11-005'), Z('11-006'), Z('11-007')]

const poglavlje = {
  broj: 13,
  oznaka: 'A13',
  naslov: 'Leksičke i gramatičke praznine',
  uvod: 'Naučit ćeš iz konteksta predvidjeti riječ koja nedostaje i odrediti njezin gramatički oblik: preko smisla teksta, veznika, kolokacija, prijedloga i nastavaka.',
  trajanje: '50 min',

  dijagnostika: [
    P('Er ist sehr müde, ___ geht er noch nicht ins Bett.', ['trotzdem', 'obwohl', 'weil', 'denn'], 0, 'Iza praznine odmah stoji glagol, pa treba prilog koji zauzima prvo mjesto. „Trotzdem” izražava suprotnost.', { lekcija: 'veze' }),
    P('Unsere Schule muss bald eine wichtige Entscheidung ___.', ['machen', 'treffen', 'tun', 'bringen'], 1, 'Ustaljeni je izraz „eine Entscheidung treffen”, donijeti odluku.', { lekcija: 'kolokacije' }),
    P('Die Stadt ist bekannt ___ ihre alten Brücken.', ['von', 'mit', 'für', 'an'], 2, '„Bekannt sein für” znači biti poznat po nečemu i traži akuzativ.', { lekcija: 'kolokacije' }),
    P('Wir suchen eine Wohnung mit einem ___ Balkon.', ['großer', 'große', 'großes', 'großen'], 3, '„Mit” traži dativ, „Balkon” je muškoga roda, a iza „einem” pridjev ima nastavak „-en”.', { lekcija: 'oblici' }),
    P('Die Bäckerei war zu, der Kühlschrank leer und alle Gäste hungrig. Welches Wort fasst die Lage am besten zusammen: Es war ein ___ Abend.', ['gelungener', 'schwieriger', 'erholsamer', 'gemütlicher'], 1, 'Sve tri pojedinosti opisuju neprilike, pa odgovara samo „schwieriger”.', { lekcija: 'smisao' }),
  ],

  lekcije: [
    { id: 'smisao', naslov: 'Najprije smisao, zatim praznina', pokriva: [Z('10-001'), Z('10-005'), Z('11-001'), Z('11-002'), Z('11-003')], blokovi: [
      { p: 'Prije nego što popuniš ijednu prazninu, **pročitaj cijeli tekst**. Odredi temu, stav autora i glavnu misao svakog odlomka. Riječ koja nedostaje mora odgovarati tekstu, a ne samo jednoj rečenici.' },
      { kljuc: ['Četiri koraka', '1. Pročitaj sve do kraja. 2. Potraži trag prije i poslije praznine. 3. Predvidi riječ i njezinu vrstu **prije** nego što pogledaš ponuđene odgovore. 4. Pročitaj rečenicu s odabranom riječju.'] },
      { tablica: { naslov: 'Kakav trag daje kontekst', zaglavlje: ['Trag', 'Primjer', 'Što zaključuješ'], redci: [
        ['sinonim', 'Er ist sparsam, er gibt wenig aus.', 'drugi dio objašnjava riječ „sparsam”'],
        ['suprotnost', 'Früher war es laut, heute ist es ___.', 'treba suprotnost od „laut”'],
        ['primjer', 'Haustiere wie Hunde und Katzen', 'primjeri otkrivaju nadređeni pojam'],
        ['tvorba riječi', 'unbezahlbar', 'un- niječe, -bar znači da se nešto može'],
      ] } },
      { primjer: { id: 'pr-smisao', pokriva: [Z('10-001'), Z('10-005'), Z('11-001'), Z('11-002'), Z('11-003')], q: 'Aus einem Blog: „Seit ich mein Handy abends ausschalte, schlafe ich schneller ein und bin morgens frischer. Für mich ist das ein großer ___.” Welches Wort passt: Verlust, Gewinn, Zufall oder Streit?', koraci: ['Smisao: autor opisuje dobre posljedice navike koju je uveo.', 'Glavna misao je pozitivna, pa otpadaju „Verlust” i „Streit”.', '„Zufall” ne odgovara jer je promjena namjerna: *ich schalte aus*.'], odgovor: 'Gewinn' } },
      { provjera: P('Im Forum schreibt Ina: „Der Verein braucht dringend Helfer, denn allein schaffen wir die Arbeit nicht. Jede ___ zählt.” Was fehlt?', ['Ausrede', 'Rechnung', 'Unterstützung', 'Beschwerde'], 2, 'Glavna je misao molba za pomoć, pa je riječ koja nedostaje bliska riječi „Helfer”.') },
    ] },
    { id: 'veze', naslov: 'Veznici i logičke veze', pokriva: [Z('10-004'), Z('11-005'), Z('11-006'), Z('11-007')], blokovi: [
      { p: 'Ako nedostaje veznik ili vezni prilog, odredi **odnos** među dijelovima (razlog, posljedica, suprotnost, uvjet, svrha), a zatim provjeri **mjesto glagola**. Glagol na kraju traži subjunkciju, a glagol odmah iza praznine prilog.' },
      { tablica: { naslov: 'Odnos i red riječi', zaglavlje: ['Odnos', 'glagol na kraju', 'glagol odmah iza', 'glagol iza subjekta'], redci: [
        ['razlog', 'weil, da', '— (nämlich stoji iza glagola)', 'denn'],
        ['posljedica', 'sodass', 'deshalb, deswegen, daher', '—'],
        ['suprotnost', 'obwohl, während', 'trotzdem, dennoch', 'aber, doch'],
        ['uvjet i vrijeme', 'falls, wenn, sobald', 'dann', '—'],
      ] } },
      { savjet: ['Čitaj između redaka', 'Tekst ne kaže uvijek „leider” ili „zum Glück”. Stav se vidi iz pojedinosti: tko čeka tri sata i na kraju odlazi, vjerojatno nije zadovoljan.'] },
      { primjer: { id: 'pr-veze', pokriva: [Z('10-004'), Z('11-005'), Z('11-006'), Z('11-007')], q: '„Der neue Radweg ist erst seit Mai offen. ___ fahren schon doppelt so viele Menschen mit dem Rad zur Arbeit.” Welches Wort passt: Obwohl, Dennoch, Weil oder Denn?', koraci: ['Iza praznine odmah stoji glagol *fahren*, dakle treba prilog na prvom mjestu.', '„Obwohl” i „weil” traže glagol na kraju, a „denn” subjekt prije glagola.', 'Smisao: put postoji tek kratko, a učinak je već velik. To je neočekivano.'], odgovor: 'Dennoch' } },
      { provjera: P('„Paula hat ihren Schirm mitgenommen, ___ der Himmel am Morgen ganz grau war.” Was passt?', ['deshalb', 'trotzdem', 'denn', 'weil'], 3, 'Glagol „war” stoji na kraju, a sivo je nebo razlog. Zato „weil”.') },
    ] },
    { id: 'kolokacije', naslov: 'Kolokacije i prijedlozi', pokriva: [Z('10-002'), Z('11-001'), Z('11-004')], blokovi: [
      { p: 'Kad sva četiri odgovora imaju slično značenje, odlučuje **susjedna riječ**. Njemački glagoli, imenice i pridjevi često imaju stalnoga pratioca i vlastiti prijedlog.' },
      { tablica: { naslov: 'Stalni spojevi', zaglavlje: ['Izraz', 'Značenje'], redci: [
        ['eine Rolle spielen', 'imati ulogu'],
        ['Rücksicht nehmen auf + A', 'imati obzira prema'],
        ['einen Beitrag leisten zu + D', 'dati doprinos nečemu'],
        ['abhängen von + D', 'ovisiti o'],
        ['sich beschäftigen mit + D', 'baviti se'],
        ['Einfluss haben auf + A', 'utjecati na'],
      ] } },
      { greske: ['Doslovan prijevod: ovisiti *o* nije „abhängen über”, nego „abhängen **von**”.', 'Uz „Entscheidung” ne dolazi „machen”, nego „treffen”.', 'Uz „teilnehmen” stoji „**an**” s dativom, a ne „in”.'] },
      { primjer: { id: 'pr-kolokacije', pokriva: [Z('10-002'), Z('11-001'), Z('11-004')], q: 'Aus einem Fachbericht: „Die Temperatur im Raum hat großen Einfluss ___ die Konzentration.” Welche Präposition fehlt?', koraci: ['Nađi nositelja prijedloga: *Einfluss haben*.', 'Uz „Einfluss” stoji „auf” s akuzativom; „die Konzentration” je akuzativ.'], odgovor: 'auf' } },
      { provjera: P('„Beim Lernen in der Gruppe spielt das Vertrauen eine große ___.” Was passt?', ['Aufgabe', 'Rolle', 'Stelle', 'Seite'], 1, '„Eine Rolle spielen” je ustaljeni izraz, imati ulogu.') },
    ] },
    { id: 'oblici', naslov: 'Pravi oblik riječi', pokriva: [Z('10-003'), Z('10-006'), Z('11-007')], blokovi: [
      { p: 'Praznina često traži **oblik**: vrijeme glagola, padež, nastavak pridjeva ili odnosnu zamjenicu. Ustroj rečenice unaprijed govori što dolazi: iza člana slijedi pridjev ili imenica, uz „wurde” particip, iza „zu” infinitiv.' },
      { obrazac: { naziv: 'Što ustroj najavljuje', jezik: 'de', oblik: 'signal u rečenici → oblik koji nedostaje', uporaba: 'Za praznine u kojima je značenje jasno, a treba izabrati oblik.', primjeri: [
        ['Das Buch, **das** ich lese, ist spannend.', 'Knjiga koju čitam napeta je.'],
        ['Die Tür **wurde** leise **geöffnet**.', 'Vrata su tiho otvorena.'],
        ['**Je** länger er las, **desto** stiller wurde er.', 'Što je dulje čitao, to je bio tiši.'],
      ], pazi: 'Rod i broj odnosne zamjenice određuje imenica na koju se odnosi, a padež njezina služba u odnosnoj rečenici.' } },
      { savjet: ['Kritički provjeri', 'U književnom tekstu i u komentaru pitaj se je li odabrana riječ u skladu s tonom: pripovjedni preterit ne miješa se bez razloga s drugim vremenom, a oprezan autor ne tvrdi „immer”.'] },
      { primjer: { id: 'pr-oblici', pokriva: [Z('10-003'), Z('10-006'), Z('11-007')], q: 'Aus einer Erzählung: „Der alte Mann, ___ Hund am Fenster saß, wartete schweigend.” Welches Wort fehlt?', koraci: ['Iza praznine stoji imenica bez člana (*Hund*), što najavljuje genitiv odnosne zamjenice.', 'Zamjenica se odnosi na „der alte Mann”, muški rod jednine, pa je oblik „dessen”.', 'Provjeri smisao: pas pripada čovjeku.'], odgovor: 'dessen' } },
      { provjera: P('„Gestern ___ im Rathaus ein neuer Plan vorgestellt.” Was passt?', ['wurde', 'hat', 'ist', 'wird'], 0, 'Uz particip „vorgestellt” i prilog „gestern” treba pasiv u preteritu.') },
    ] },
  ],

  citanje: [
    { id: 'c-pausen', naslov: 'Warum Pausen beim Lernen helfen', jezik: 'de', podrijetlo: 'Autorski tekst (popularno-stručni)', pokriva: SVI.filter(x => x !== Z('10-006')), odlomci: [
      'Viele Jugendliche glauben, dass sie mehr lernen, wenn sie stundenlang ohne Unterbrechung am Schreibtisch sitzen. Fachleute, die sich (1) ___ dem Gedächtnis beschäftigen, sehen das anders. Das Gehirn kann nur eine begrenzte Menge an Informationen auf einmal verarbeiten. (2) ___ lässt die Aufmerksamkeit nach einiger Zeit deutlich nach, auch wenn man es selbst kaum bemerkt.',
      'Kurze Pausen sind deshalb keine verlorene Zeit. Wer nach etwa vierzig Minuten aufsteht, das Fenster öffnet oder ein Glas Wasser holt, kann den Stoff danach besser behalten. Nicht jede Pause wirkt allerdings gleich. Wer in der Pause durch kurze Videos scrollt, gibt dem Kopf neue Reize, (3) ___ er eigentlich Ruhe bräuchte.',
      'Auch der Schlaf spielt eine wichtige (4) ___. In der Nacht wird das Gelernte geordnet. Die ganze Nacht vor einer Prüfung durchzulernen, ist also meistens keine gute Idee. Besser ist ein Plan, bei dem der Stoff auf mehrere Tage verteilt wird.',
    ], pitanja: [
      P('Lücke (1) im Text über Lernpausen:', ['über', 'mit', 'an', 'für'], 1, '„Sich beschäftigen mit” znači baviti se i traži dativ.'),
      P('Lücke (2) im Text über Lernpausen:', ['Trotzdem', 'Obwohl', 'Deshalb', 'Denn'], 2, 'Ograničen kapacitet mozga uzrok je pada pažnje, a glagol odmah iza praznine traži prilog posljedice.'),
      P('Lücke (3) im Text über Lernpausen:', ['obwohl', 'damit', 'sodass', 'bevor'], 0, 'Mozgu treba mir, a dobiva nove podražaje: dopusna suprotnost.'),
      P('Lücke (4) im Text über Lernpausen:', ['Aufgabe', 'Stelle', 'Folge', 'Rolle'], 3, 'Ustaljeni izraz glasi „eine Rolle spielen”.'),
      P('Welche Schlussfolgerung lässt sich aus dem Text über Lernpausen ziehen?', ['Wer lange sitzt, merkt Müdigkeit immer sofort.', 'Entscheidend ist auch, was man in der Pause macht.', 'Videos sind die beste Erholung für den Kopf.', 'Vor Prüfungen sollte man auf Schlaf verzichten.'], 1, 'Tekst kaže da ne djeluje svaka pauza jednako i navodi videe kao lošiji primjer.'),
    ] },
    { id: 'c-tausch', naslov: 'Tauschen statt kaufen', jezik: 'de', podrijetlo: 'Autorski tekst (članak školskoga portala)', pokriva: SVI.filter(x => x !== Z('10-006') && x !== Z('10-002')), odlomci: [
      'Seit dem Herbst gibt es an unserer Schule jeden ersten Freitag im Monat einen Tauschtisch. Wer Bücher, Spiele oder Pullover nicht mehr braucht, legt sie dort ab und darf sich etwas anderes (1) ___. Geld spielt dabei keine Rolle.',
      'Am Anfang waren viele skeptisch. „Wer will schon meine alten Sachen?“, fragte sich auch Nika aus der elften Klasse. Inzwischen ist sie eine der eifrigsten Helferinnen. „Ich war überrascht, (2) ___ schnell alles weg war“, erzählt sie.',
      'Natürlich löst ein Tisch im Schulflur nicht das Problem des Konsums. Er regt aber dazu an, vor dem nächsten Einkauf kurz (3) ___ überlegen. Die Gruppe plant nun, auch Eltern einzuladen, (4) ___ das Angebot größer wird.',
    ], pitanja: [
      P('Lücke (1) im Artikel über den Tauschtisch:', ['ausgeben', 'aussuchen', 'ausfüllen', 'ausschalten'], 1, '„Sich etwas aussuchen” znači odabrati za sebe.'),
      P('Lücke (2) im Artikel über den Tauschtisch:', ['was', 'so', 'wie', 'ob'], 2, 'Uz pridjev „schnell” stoji „wie”: koliko brzo.'),
      P('Lücke (3) im Artikel über den Tauschtisch:', ['zu', 'um', 'für', 'am'], 0, '„Dazu anregen” dopunjava se infinitivom sa „zu”: zu überlegen.'),
      P('Lücke (4) im Artikel über den Tauschtisch:', ['obwohl', 'nachdem', 'deshalb', 'damit'], 3, 'Roditelji se pozivaju sa svrhom da ponuda bude veća.'),
      P('Wie bewertet die Autorin oder der Autor den Tauschtisch?', ['als völlig nutzlos für die Schule', 'als kleinen, aber sinnvollen Schritt', 'als Lösung aller Konsumprobleme', 'als Idee, die nur Eltern nützt'], 1, 'Tekst priznaje da problem nije riješen, ali ističe da stol potiče na razmišljanje.'),
    ] },
    { id: 'c-koffer', naslov: 'Der Koffer auf dem Dachboden', jezik: 'de', podrijetlo: 'Autorska kratka priča', pokriva: SVI.filter(x => x !== Z('10-002') && x !== Z('10-005')), odlomci: [
      'Als Jonas den Koffer auf dem Dachboden fand, war dieser ganz mit Staub bedeckt. Er (1) ___ ihn vorsichtig. Darin lagen Briefe, ein Kompass und ein Foto von einem jungen Mann, (2) ___ er nicht kannte.',
      'Beim Abendessen legte er das Foto wortlos auf den Tisch. Seine Großmutter sah lange darauf. Dann stellte sie ihre Tasse so langsam ab, (3) ___ könnte sie zerbrechen. „Das war mein Bruder“, sagte sie schließlich. „Er wollte nur für einen Sommer fort.“',
      'Mehr erzählte sie an diesem Abend nicht. Doch als Jonas später das Licht ausmachte, hörte er, wie oben auf dem Dachboden leise die Dielen knarrten.',
    ], pitanja: [
      P('Lücke (1) in der Koffer-Geschichte:', ['öffnet', 'öffnete', 'geöffnet', 'öffnen'], 1, 'Priča teče u preteritu (fand, war, lagen), a subjekt je „er”.'),
      P('Lücke (2) in der Koffer-Geschichte:', ['der', 'dem', 'den', 'dessen'], 2, 'Odnosi se na „einem jungen Mann”, a u odnosnoj je rečenici izravni objekt glagola „kennen”.'),
      P('Lücke (3) in der Koffer-Geschichte:', ['als', 'wie', 'ob', 'dass'], 0, '„So …, als könnte sie zerbrechen” je nestvarna poredba s glagolom odmah iza „als”.'),
      P('Was lässt die Reaktion der Großmutter vermuten?', ['Sie erkennt den Mann auf dem Foto nicht.', 'Sie ist über das Abendessen verärgert.', 'Sie freut sich auf den Besuch des Bruders.', 'Die Erinnerung an den Bruder ist schmerzlich.'], 3, 'Dugo gledanje, spora kretnja i rečenica da je otišao „samo na jedno ljeto” upućuju na bolan gubitak.'),
    ] },
  ],
  slusanje: [],
  pisanje: [],

  kartice: [
    ['die Lücke', 'praznina; *Ergänze die Lücke.*'],
    ['ergänzen', 'dopuniti; *Ergänze den Satz mit einem passenden Wort.*'],
    ['der Zusammenhang', 'kontekst, povezanost; *Im Zusammenhang wird das Wort klar.*'],
    ['eine Entscheidung treffen', 'donijeti odluku'],
    ['eine Rolle spielen', 'imati ulogu'],
    ['Rücksicht nehmen auf', 'imati obzira prema (+ akuzativ)'],
    ['abhängen von', 'ovisiti o (+ dativ)'],
    ['bekannt sein für', 'biti poznat po (+ akuzativ)'],
    ['stolz sein auf', 'biti ponosan na (+ akuzativ)'],
    ['dennoch', 'ipak; iza njega odmah dolazi glagol'],
    ['sodass', 'tako da; glagol ide na kraj'],
    ['falls', 'u slučaju da; glagol ide na kraj'],
    ['allerdings', 'doduše, međutim'],
    ['inzwischen', 'u međuvremenu, sada već'],
    ['nachlassen', 'popuštati, slabjeti; *Die Konzentration lässt nach.*'],
    ['behalten', 'zadržati, zapamtiti'],
  ],

  vjezbe: [
    { id: 'v-red', vrsta: 'razvrstaj', naslov: 'Gdje stoji glagol?', pokriva: [Z('11-006'), Z('11-007')], q: 'Razvrstaj veznike i priloge prema mjestu glagola iza njih.', skupine: ['glagol na kraju', 'glagol odmah iza', 'subjekt pa glagol'], stavke: [
      ['sobald', 0, 'Subjunkcija šalje glagol na kraj.'],
      ['deswegen', 1, 'Prilog zauzima prvo mjesto, glagol je drugi.'],
      ['denn', 2, 'Veznik ne zauzima mjesto u rečenici.'],
      ['dennoch', 1, 'Vezni prilog traži inverziju.'],
      ['obwohl', 0, 'Dopusna subjunkcija, glagol na kraju.'],
      ['aber', 2, 'Na početku surečenice ne utječe na red riječi.'],
    ] },
    { id: 'v-koraci', vrsta: 'poredaj', naslov: 'Put do rješenja', pokriva: [Z('10-001'), Z('11-002'), Z('11-003')], q: 'Poredaj korake rješavanja teksta s prazninama.', niz: ['Pročitati cijeli tekst i odrediti temu', 'Utvrditi glavnu misao odlomka s prazninom', 'Predvidjeti vrstu i značenje riječi', 'Usporediti predviđanje s ponuđenim odgovorima', 'Ponovno pročitati dopunjenu rečenicu'], exp: 'Ide se od cjeline prema pojedinosti, a na kraju se odabrana riječ provjerava u rečenici.' },
    { id: 'v-kolokacije', vrsta: 'razvrstaj', naslov: 'Koji prijedlog?', pokriva: [Z('11-001'), Z('11-004')], q: 'Kojem prijedlogu pripada svaki izraz?', skupine: ['auf', 'von', 'mit'], stavke: [
      ['Rücksicht nehmen ___ die Nachbarn', 0, 'Rücksicht nehmen auf + akuzativ.'],
      ['abhängen ___ dem Wetter', 1, 'Abhängen von + dativ.'],
      ['sich beschäftigen ___ der Frage', 2, 'Sich beschäftigen mit + dativ.'],
      ['stolz sein ___ das Ergebnis', 0, 'Stolz sein auf + akuzativ.'],
      ['träumen ___ einer Weltreise', 1, 'Träumen von + dativ.'],
      ['aufhören ___ dem Rauchen', 2, 'Aufhören mit + dativ.'],
    ] },
    { id: 'v-stav', vrsta: 'otvoreni', naslov: 'Riječ i stav', pokriva: [Z('10-003'), Z('10-004'), Z('11-005'), Z('10-005')], q: 'Kommentar: „Die neue App verspricht, dass man in zehn Tagen fließend Spanisch spricht. Ich habe sie drei Wochen lang benutzt und kann jetzt immerhin ___ bestellen.” Setze ein passendes Wort ein und erkläre auf Deutsch oder Kroatisch, was der Autor von dem Versprechen hält.', kriteriji: ['Umetnuta riječ označava nešto jednostavno (npr. einen Kaffee).', 'Objašnjeno je, pozivom na tekst, da autor sumnja u obećanje aplikacije.'], ogledni: 'Einen Kaffee. Der Autor hält das Versprechen für übertrieben, denn nach drei Wochen kann er nur eine einfache Bestellung machen, obwohl die App schon nach zehn Tagen fließendes Sprechen verspricht.' },
    { id: 'v-fach', vrsta: 'otvoreni', naslov: 'Stručna riječ iz konteksta', pokriva: [Z('10-002'), Z('11-001')], q: '„Bienen tragen beim Sammeln von Nektar Pollen von Blüte zu Blüte. Ohne diese ___ würden viele Obstbäume keine Früchte tragen.” Welches Wort passt? Nenne auch zwei Hinweise aus dem Text.', kriteriji: ['Predložena je riječ Bestäubung ili smislena zamjena (npr. Hilfe, Arbeit), u ženskom rodu uz „diese”.', 'Navedena su dva traga: prijenos peludi s cvijeta na cvijet i posljedica za plodove.'], ogledni: 'Bestäubung. Erstens steht vorher, dass die Bienen Pollen von Blüte zu Blüte tragen. Zweitens würden ohne sie keine Früchte wachsen.' },
    { id: 'v-prica', vrsta: 'otvoreni', naslov: 'Praznina u priči', pokriva: [Z('10-006'), Z('11-007'), Z('11-005')], q: 'Aus einer Erzählung: „Lea las den Brief zweimal. Dann ___ sie ihn zusammen, steckte ihn in die Tasche und ging, ohne sich umzudrehen.” Ergänze das Verb in der richtigen Form und sage, wie sich Lea vermutlich fühlt.', kriteriji: ['Glagol je u preteritu i odgovara izrazu (faltete).', 'Osjećaj je zaključen iz ponašanja: povrijeđena, odlučna ili uzrujana.'], ogledni: 'Faltete. Lea ist wahrscheinlich verletzt und zugleich entschlossen, weil sie wortlos geht und sich nicht mehr umdreht.' },
  ],

  kviz: [
    ['Falls es morgen regnet, ___ wir das Picknick.', ['verschieben', 'verschiebt', 'verschoben', 'zu verschieben'], 0, 'Iza zavisne rečenice dolazi glagol, a uz „wir” oblik „verschieben”.', [Z('11-006'), Z('11-007')]],
    ['Der Lärm war so groß, ___ niemand den Lehrer verstehen konnte.', ['weil', 'dass', 'damit', 'obwohl'], 1, '„So …, dass” izražava posljedicu.', [Z('11-006')]],
    ['Jeder kann einen kleinen Beitrag zum Umweltschutz ___.', ['machen', 'geben', 'leisten', 'setzen'], 2, 'Ustaljeni izraz glasi „einen Beitrag leisten”.', [Z('11-001'), Z('10-002')]],
    ['Ob wir wandern gehen, hängt ganz ___ Wetter ab.', ['am', 'beim', 'zum', 'vom'], 3, '„Abhängen von” s dativom: von dem = vom.', [Z('11-007')]],
    ['Die Ärztin, ___ Praxis neben der Post liegt, ist im Urlaub.', ['deren', 'dessen', 'die', 'der'], 0, 'Pripadanje uz imenicu ženskoga roda izražava „deren”.', [Z('11-007')]],
    ['Im Prospekt klang das Hotel traumhaft, in Wirklichkeit waren wir ziemlich ___.', ['begeistert', 'enttäuscht', 'erholt', 'verwöhnt'], 1, 'Suprotnost između prospekta i stvarnosti najavljuje razočaranje.', [Z('10-004'), Z('11-005')]],
    ['Online liest man viele Nachrichten, deshalb sollte man die ___ immer prüfen.', ['Ferien', 'Möbel', 'Quelle', 'Kleidung'], 2, 'Uz vijesti i provjeru pripada „die Quelle”, izvor.', [Z('10-005'), Z('10-003')]],
    ['Zuerst wollte Ben absagen, am Ende hat er ___ mitgemacht.', ['deshalb', 'weil', 'sondern', 'doch'], 3, '„Doch” ovdje znači ipak, suprotno prvoj namjeri.', [Z('11-006')]],
    ['Kurz gesagt geht es im ganzen Artikel darum, Wasser zu ___: kürzer duschen, Regen sammeln, seltener gießen.', ['sparen', 'kochen', 'verkaufen', 'verschwenden'], 0, 'Sva tri primjera govore o štednji vode, što je glavna misao.', [Z('11-002'), Z('11-003')]],
    ['Der Zug hält in Linz um 9.10 Uhr, der Bus fährt erst eine halbe Stunde ___, also um 9.40 Uhr.', ['vorher', 'später', 'lang', 'früh'], 1, '9.40 je pola sata nakon 9.10.', [Z('11-004'), Z('10-001')]],
    ['„Sie schwieg, und der Regen ___ leise an das Fenster.“', ['klopfen', 'geklopft', 'klopfte', 'zu klopfen'], 2, 'Pripovjedni preterit, treće lice jednine.', [Z('10-006')]],
    ['Je öfter man die neuen Wörter wiederholt, ___ besser behält man sie.', ['so dass', 'als', 'wie', 'desto'], 3, 'Poredbena rečenica gradi se spojem „je …, desto …”.', [Z('11-007')]],
  ].map(([q, o, t, exp, pokriva]) => ({ q, o, t, exp, pokriva })),

  sazetak: [
    ['Cjelina prije praznine', 'Pročitaj cijeli tekst, odredi temu i glavne misli pa tek onda popunjavaj.'],
    ['Predvidi', 'Prije pogleda na odgovore odredi vrstu riječi, značenje i oblik.'],
    ['Veze', 'Prvo odnos među rečenicama, zatim mjesto glagola.'],
    ['Kolokacije', 'Kad su značenja bliska, odlučuju susjedna riječ i njezin prijedlog.'],
    ['Oblici', 'Članovi, pomoćni glagoli i red riječi najavljuju padež, nastavak i glagolski oblik.'],
  ],
  ciljevi: [
    ['Razumijem tekst u cjelini i u pojedinostima, uključujući medijske tekstove.', [Z('10-001'), Z('10-005'), Z('11-002'), Z('11-003'), Z('11-004')]],
    ['Predviđam nepoznatu riječ iz konteksta, i u stručnom tekstu.', [Z('10-002'), Z('11-001')]],
    ['Zaključujem iz implicitnoga značenja i procjenjujem stav teksta.', [Z('10-003'), Z('10-004'), Z('11-005')]],
    ['Iz ustroja rečenice i logičkih veza određujem riječ i oblik, i u književnom tekstu.', [Z('10-006'), Z('11-006'), Z('11-007')]],
  ],
}

export default poglavlje
