// @autorski: zadatci i obrazloženja izvorni su i nisu službeni ispitni zadatci ni ključevi.
const poglavlje = {
  broj: 7,
  oznaka: 'A07',
  naslov: 'Odnosne rečenice',
  uvod: 'Odnosnom rečenicom pobliže opisuješ osobu, stvar ili cijelu tvrdnju bez ponavljanja imenice. Naučit ćeš izabrati odnosnu zamjenicu po rodu, broju i padežu, uspoređivati s **wie**, **als**, **als ob** i **je … desto** te prepoznati vrste priloga i njihovu komparaciju.',
  trajanje: '60 min',

  dijagnostika: [
    { q: 'Ergänze: Der Trainer, ___ ich gestern getroffen habe, kommt aus Linz.', o: ['der', 'den', 'dem', 'dessen'], t: 1, exp: 'Glagol treffen traži akuzativ. Antecedent der Trainer je muškog roda, pa je oblik den.', lekcija: 'l-odnosne' },
    { q: 'Ergänze: Das ist die Frau, ___ Sohn in meiner Klasse ist.', o: ['dessen', 'die', 'der', 'deren'], t: 3, exp: 'Pripadnost uz antecedent ženskog roda izriče se s deren: sin te žene.', lekcija: 'l-posebne' },
    { q: 'Ergänze: Er redet, ___ er alles wüsste.', o: ['als ob', 'wie', 'so dass', 'je'], t: 0, exp: 'Nestvarna usporedba uvodi se s als ob i konjunktivom II na kraju rečenice.', lekcija: 'l-poredbene' },
    { q: 'Ergänze: Je früher wir losfahren, ___ früher sind wir da.', o: ['als', 'wie', 'desto', 'so'], t: 2, exp: 'Uz je u prvom dijelu dolazi desto i komparativ u drugom dijelu.', lekcija: 'l-poredbene' },
    { q: 'Welche Form ist der Komparativ von „gern“?', o: ['gerner', 'lieber', 'am liebsten', 'mehr gern'], t: 1, exp: 'Prilog gern ima nepravilnu komparaciju: gern, lieber, am liebsten.', lekcija: 'l-prilozi' },
  ],

  lekcije: [
    {
      id: 'l-odnosne', naslov: 'Odnosna zamjenica: rod, broj i padež', pokriva: ['NJEM-A-G22'],
      blokovi: [
        { p: 'Odnosna rečenica je zavisna rečenica: odvaja se zarezom, a **promjenjivi glagol stoji na kraju**. Obično slijedi odmah iza imenice na koju se odnosi: **Der Film, den wir gesehen haben, war spannend.**' },
        { kljuc: ['Dva pitanja', '**Rod i broj** zamjenice određuje imenica na koju se odnosi (antecedent). **Padež** određuje njezina služba u odnosnoj rečenici.'] },
        { tablica: { naslov: 'Oblici odnosne zamjenice', zaglavlje: ['Padež', 'muški', 'ženski', 'srednji', 'množina'], redci: [
          ['Nominativ', 'der', 'die', 'das', 'die'],
          ['Akkusativ', 'den', 'die', 'das', 'die'],
          ['Dativ', 'dem', 'der', 'dem', 'denen'],
          ['Genitiv', 'dessen', 'deren', 'dessen', 'deren'],
        ] } },
        { p: 'Primjeri za muški rod: **der Mann, der dort steht** (subjekt), **der Mann, den ich kenne** (izravni objekt), **der Mann, dem ich helfe** (helfen traži dativ).' },
        { greske: ['U dativu množine stoji **denen**, a ne „den“: die Kinder, **denen** wir helfen.', 'Padež se ne prepisuje iz glavne rečenice: **Ich suche den Mann, der hier wohnt.**', 'Glagol u odnosnoj rečenici ide na kraj, ne na drugo mjesto.'] },
        { primjer: { id: 'pr-odnosne', pokriva: ['NJEM-A-G22'], q: 'Verbinde mit einem Relativsatz: Das sind die Nachbarn. Ich habe den Nachbarn beim Umzug geholfen.', koraci: ['Antecedent **die Nachbarn** je množina.', 'Glagol **helfen** traži dativ, a dativ množine zamjenice je **denen**.', 'Pomoćni glagol **habe** ide na kraj odnosne rečenice.'], odgovor: 'Das sind die Nachbarn, denen ich beim Umzug geholfen habe.' } },
        { provjera: { q: 'Ergänze: Wo ist das Buch, ___ auf dem Tisch lag?', o: ['den', 'dem', 'das', 'was'], t: 2, exp: 'Das Buch je srednjeg roda, a zamjenica je subjekt, dakle nominativ das. Was se ne odnosi na određenu imenicu.' } },
      ],
    },
    {
      id: 'l-posebne', naslov: 'Prijedlog, dessen i deren, was i wo', pokriva: ['NJEM-A-G22'],
      blokovi: [
        { p: 'Ako glagol traži prijedlog, on stoji **ispred** odnosne zamjenice i određuje njezin padež: **die Stadt, in der ich lebe**; **der Freund, auf den ich warte**.' },
        { kljuc: ['dessen i deren', '**dessen** (muški i srednji rod) i **deren** (ženski rod i množina) znače „čiji“. Biraju se prema **posjedniku**, a imenica iza njih stoji bez člana: der Autor, **dessen** Romane ich lese.'] },
        { tablica: { naslov: 'was i wo', zaglavlje: ['Kada', 'Zamjenica', 'Primjer'], redci: [
          ['iza alles, etwas, nichts, vieles, das', 'was', 'Alles, was er sagt, stimmt.'],
          ['iza poimeničenog superlativa', 'was', 'Das ist das Beste, was passieren konnte.'],
          ['odnosi se na cijelu rečenicu', 'was', 'Sie kam pünktlich, was mich freute.'],
          ['mjesto', 'wo (ili prijedlog + zamjenica)', 'Das ist der Ort, wo wir uns trafen.'],
          ['imena gradova i država', 'wo', 'Er zog nach Bern, wo er studierte.'],
        ] } },
        { savjet: ['Cijela rečenica i prijedlog', 'Kad se prijedlog odnosi na cijelu tvrdnju, koristi se **wo(r)- + prijedlog**: Er hat gewonnen, **worüber** wir uns freuen.'] },
        { primjer: { id: 'pr-posebne', pokriva: ['NJEM-A-G22'], q: 'Verbinde: Ich kenne eine Malerin. Ihre Bilder hängen im Rathaus.', koraci: ['**Ihre** izriče pripadnost, pa treba genitivna odnosna zamjenica.', 'Posjednik **eine Malerin** je ženskog roda: **deren**.', 'Imenica **Bilder** dolazi bez člana, a glagol **hängen** na kraj.'], odgovor: 'Ich kenne eine Malerin, deren Bilder im Rathaus hängen.' } },
        { provjera: { q: 'Ergänze: Es gibt nichts, ___ ich dir verschweige.', o: ['was', 'wo', 'den', 'wer'], t: 0, exp: 'Iza neodređene zamjenice nichts stoji odnosna zamjenica was.' } },
      ],
    },
    {
      id: 'l-poredbene', naslov: 'Poredbene rečenice', pokriva: ['NJEM-A-G23'],
      blokovi: [
        { p: 'Kod jednakosti stoji **so … wie** ili **genauso … wie**: **Er ist so groß, wie ich dachte.** Kod nejednakosti uz komparativ (i uz **anders**) stoji **als**: **Die Prüfung war leichter, als ich erwartet hatte.**' },
        { kljuc: ['Nestvarna usporedba', '**als ob** ili **als wenn** + konjunktiv II, glagol na kraju: Er tut, **als ob** er krank **wäre**. Samo **als** (bez ob) traži glagol odmah iza: Er tut, **als wäre** er krank.'] },
        { tablica: { naslov: 'je … desto', zaglavlje: ['Dio', 'Red riječi', 'Primjer'], redci: [
          ['prvi (zavisni)', 'je + komparativ … glagol na kraju', 'Je länger ich warte,'],
          ['drugi (glavni)', 'desto + komparativ + glagol + subjekt', 'desto nervöser werde ich.'],
        ] } },
        { savjet: ['umso', 'Umjesto **desto** može stajati **umso**: Je mehr er liest, **umso** besser schreibt er.'] },
        { greske: ['U standardnom jeziku iza komparativa stoji **als**, ne „wie“.', 'Iza **desto** komparativ i glagol dolaze odmah: ne „desto ich werde nervöser“.'] },
        { primjer: { id: 'pr-poredbene', pokriva: ['NJEM-A-G23'], q: 'Bilde einen Satz mit je … desto: Man schläft wenig. Man ist müde.', koraci: ['Oba dijela trebaju komparativ: **weniger** i **müder**.', 'U prvom dijelu glagol ide na kraj: **Je weniger man schläft**.', 'U drugom dijelu iza **desto müder** slijede glagol i subjekt.'], odgovor: 'Je weniger man schläft, desto müder ist man.' } },
        { provjera: { q: 'Ergänze (Standardsprache): Mein Bruder ist älter ___ ich.', o: ['wie', 'als', 'so', 'ob'], t: 1, exp: 'Iza komparativa älter u standardnom jeziku stoji als.' } },
      ],
    },
    {
      id: 'l-prilozi', naslov: 'Vrste i komparacija priloga', pokriva: ['NJEM-A-G24'],
      blokovi: [
        { p: 'Prilozi se ne sklanjaju. Pobliže određuju glagol, pridjev, drugi prilog ili cijelu rečenicu: **Sie kommt heute. Der Film ist sehr gut.**' },
        { tablica: { naslov: 'Glavne vrste priloga', zaglavlje: ['Vrsta', 'Pitanje', 'Primjeri'], redci: [
          ['vremenski (temporal)', 'Wann? Wie oft?', 'heute, gestern, oft, bald'],
          ['mjesni (lokal)', 'Wo? Wohin?', 'hier, dort, oben, dorthin'],
          ['načinski (modal)', 'Wie? Wie sehr?', 'gern, sehr, anders, kaum'],
          ['uzročni i posljedični (kausal)', 'Warum?', 'deshalb, darum, deswegen, daher'],
        ] } },
        { kljuc: ['Komparacija', 'Komparativ ima **-er**, a superlativ priloga u pravilu **am …-(e)sten**. Komparira se samo dio priloga, a mnogi (heute, hier, deshalb) uopće nemaju stupnjeve.'] },
        { tablica: { naslov: 'Važni nepravilni oblici', zaglavlje: ['Pozitiv', 'Komparativ', 'Superlativ'], redci: [
          ['gern', 'lieber', 'am liebsten'],
          ['viel', 'mehr', 'am meisten'],
          ['gut', 'besser', 'am besten'],
          ['bald', 'eher', 'am ehesten'],
          ['oft', 'öfter', 'am häufigsten'],
        ] } },
        { primjer: { id: 'pr-prilozi', pokriva: ['NJEM-A-G24'], q: 'Ergänze die Steigerung: Ich trinke gern Tee, aber ___ trinke ich Kakao. (Superlativ von gern)', koraci: ['**gern** ima nepravilne stupnjeve: lieber, am liebsten.', 'Superlativ priloga ima oblik s **am**.', 'Prilog stoji na prvom mjestu, pa glagol ostaje na drugom.'], odgovor: 'Ich trinke gern Tee, aber am liebsten trinke ich Kakao.' } },
        { provjera: { q: 'Welches Wort ist ein kausales Adverb?', o: ['dorthin', 'gestern', 'deshalb', 'kaum'], t: 2, exp: 'Deshalb odgovara na pitanje Warum. Dorthin je mjesni, gestern vremenski, a kaum načinski prilog.' } },
      ],
    },
  ],

  kartice: [
    ['der Relativsatz', 'odnosna rečenica; glagol je na kraju'],
    ['das Bezugswort', 'antecedent: imenica na koju se zamjenica odnosi; daje rod i broj'],
    ['denen', 'odnosna zamjenica u dativu množine'],
    ['dessen', 'čiji (posjednik muškog ili srednjeg roda)'],
    ['deren', 'čija, čiji (posjednik ženskog roda ili množina)'],
    ['alles, was …', 'sve što …'],
    ['worüber', 'o čemu, zbog čega; odnosi se na cijelu rečenicu'],
    ['so … wie', 'tako … kao (jednakost)'],
    ['Komparativ + als', 'više, veći … nego'],
    ['als ob / als wenn', 'kao da; glagol na kraju, najčešće konjunktiv II'],
    ['je … desto / umso', 'što … to'],
    ['deshalb', 'zato'],
    ['dorthin', 'tamo (smjer)'],
    ['lieber', 'radije; komparativ od gern'],
    ['am meisten', 'najviše; superlativ od viel'],
    ['am ehesten', 'najprije, najvjerojatnije; superlativ od bald'],
  ],

  vjezbe: [
    { id: 'v-padez', vrsta: 'razvrstaj', naslov: 'Koji je padež zamjenice?', pokriva: ['NJEM-A-G22'], q: 'Odredi padež odnosne zamjenice u svakoj rečenici.', skupine: ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'], stavke: [
      ['der Gast, der zu spät kam', 0, 'Zamjenica je subjekt glagola kam.'],
      ['der Schlüssel, den ich suche', 1, 'Suchen traži izravni objekt u akuzativu.'],
      ['die Frau, der das Auto gehört', 2, 'Gehören traži dativ; der je ovdje ženski dativ.'],
      ['die Leute, denen wir danken', 2, 'Danken traži dativ, u množini denen.'],
      ['das Kind, dessen Ball weg ist', 3, 'Dessen izriče pripadnost: lopta toga djeteta.'],
      ['die Jacke, die du trägst', 1, 'Subjekt je du, pa je die izravni objekt.'],
    ] },
    { id: 'v-usporedba', vrsta: 'razvrstaj', naslov: 'wie, als ili als ob?', pokriva: ['NJEM-A-G23'], q: 'Koja riječ ili skup pripada u prazninu (Standardsprache)?', skupine: ['wie', 'als', 'als ob'], stavke: [
      ['Er ist genauso fleißig ___ sie.', 0, 'Genauso izriče jednakost i traži wie.'],
      ['Der Weg war kürzer ___ gedacht.', 1, 'Iza komparativa kürzer stoji als.'],
      ['Sie sieht aus, ___ sie geweint hätte.', 2, 'Nestvarna usporedba s glagolom na kraju traži als ob.'],
      ['Heute ist es anders ___ früher.', 1, 'Iza anders stoji als.'],
      ['Das Buch ist so spannend ___ der Film.', 0, 'So s pozitivom traži wie.'],
      ['Er tut, ___ er nichts gehört hätte.', 2, 'Glagol hätte na kraju i konjunktiv II pokazuju als ob.'],
    ] },
    { id: 'v-prilozi', vrsta: 'razvrstaj', naslov: 'Vrste priloga', pokriva: ['NJEM-A-G24'], q: 'Razvrstaj priloge.', skupine: ['temporal', 'lokal', 'modal', 'kausal'], stavke: [
      ['vorgestern', 0, 'Odgovara na pitanje Wann: prekjučer.'],
      ['draußen', 1, 'Odgovara na pitanje Wo: vani.'],
      ['gern', 2, 'Odgovara na pitanje Wie: rado.'],
      ['deswegen', 3, 'Odgovara na pitanje Warum: zbog toga.'],
      ['selten', 0, 'Odgovara na pitanje Wie oft: rijetko.'],
      ['überall', 1, 'Odgovara na pitanje Wo: posvuda.'],
    ] },
    { id: 'v-red-odnosna', vrsta: 'poredaj', naslov: 'Složi rečenicu s prijedlogom', pokriva: ['NJEM-A-G22'], q: 'Složi dijelove u rečenicu.', niz: ['Die Kollegin,', 'mit der', 'ich', 'seit Mai', 'zusammenarbeite,', 'wohnt', 'in Graz.'], exp: 'Prijedlog mit stoji ispred zamjenice, glagol odnosne rečenice na njezinu kraju, a wohnt pripada glavnoj rečenici.' },
    { id: 'v-red-desto', vrsta: 'poredaj', naslov: 'Složi rečenicu s je … desto', pokriva: ['NJEM-A-G23'], q: 'Složi dijelove u rečenicu.', niz: ['Je mehr du übst,', 'desto', 'sicherer', 'wirst', 'du', 'in der Prüfung.'], exp: 'Iza desto odmah stoji komparativ, zatim promjenjivi glagol pa subjekt.' },
    { id: 'v-opis', vrsta: 'otvoreni', naslov: 'Opiši osobu', pokriva: ['NJEM-A-G22'], q: 'Schreibe 3–4 Sätze über eine erfundene Person. Verwende drei Relativsätze.', kriteriji: ['Tri odnosne rečenice s glagolom na kraju i zarezima.', 'Barem jedna odnosna zamjenica s prijedlogom.', 'Barem jedna rečenica s dessen ili deren.'], ogledni: 'Jana ist eine Nachbarin, die jeden Morgen joggt. Sie hat einen Hund, mit dem sie oft im Park spielt. Ihr Bruder, dessen Werkstatt neben unserem Haus liegt, repariert alte Fahrräder.' },
    { id: 'v-usporedi', vrsta: 'otvoreni', naslov: 'Usporedi i pojačaj', pokriva: ['NJEM-A-G23', 'NJEM-A-G24'], q: 'Vergleiche Stadt und Land in 3–4 Sätzen. Verwende je … desto, als und ein gesteigertes Adverb.', kriteriji: ['Jedna ispravna rečenica s je … desto.', 'Jedna usporedba s komparativom i als.', 'Barem jedan prilog u komparativu ili superlativu (npr. lieber, am meisten).'], ogledni: 'Auf dem Land ist es ruhiger als in der Stadt. Je länger ich dort bin, desto besser schlafe ich. Trotzdem wohne ich lieber in der Stadt, weil ich dort öfter Freunde treffe.' },
  ],

  kviz: [
    { q: 'Ergänze: Die Lehrerin, ___ wir die Blumen schenken, geht in Pension.', o: ['der', 'die', 'den', 'deren'], t: 0, pokriva: ['NJEM-A-G22'], exp: 'Schenken traži dativ za primatelja. Ženski rod u dativu je der.' },
    { q: 'Ergänze: Das Zimmer, ___ Fenster kaputt ist, bleibt leer.', o: ['deren', 'das', 'dessen', 'dem'], t: 2, pokriva: ['NJEM-A-G22'], exp: 'Posjednik das Zimmer je srednjeg roda, pa je genitiv dessen.' },
    { q: 'Ergänze: Die Freunde, ___ ich mich verlassen kann, sind selten.', o: ['auf die', 'auf denen', 'an die', 'mit denen'], t: 0, pokriva: ['NJEM-A-G22'], exp: 'Sich verlassen traži auf i akuzativ, u množini die.' },
    { q: 'Ergänze: Mein Nachbar hat die Prüfung bestanden, ___ mich sehr freut.', o: ['das', 'was', 'der', 'wo'], t: 1, pokriva: ['NJEM-A-G22'], exp: 'Zamjenica se odnosi na cijelu prethodnu rečenicu, pa stoji was.' },
    { q: 'Ergänze: Wir fahren nach Salzburg, ___ meine Tante wohnt.', o: ['was', 'das', 'der', 'wo'], t: 3, pokriva: ['NJEM-A-G22'], exp: 'Iza imena grada mjesto se uvodi prilogom wo.' },
    { q: 'Ergänze: Er gibt Geld aus, als ___ er Millionär.', o: ['ob', 'wäre', 'wenn', 'ist'], t: 1, pokriva: ['NJEM-A-G23'], exp: 'Iza samog als u nestvarnoj usporedbi odmah dolazi glagol u konjunktivu II: als wäre er.' },
    { q: 'Ergänze: Je ___ die Sonne scheint, desto wärmer wird es.', o: ['lange', 'am längsten', 'längste', 'länger'], t: 3, pokriva: ['NJEM-A-G23'], exp: 'Iza je stoji komparativ: länger.' },
    { q: 'Welcher Satz ist richtig (odnosne rečenice)?', o: ['Je mehr er isst, desto er wird dicker.', 'Je mehr er isst, desto dicker er wird.', 'Je mehr er isst, desto dicker wird er.', 'Je mehr isst er, desto dicker wird er.'], t: 2, pokriva: ['NJEM-A-G23'], exp: 'U je-dijelu glagol je na kraju, a iza desto dicker slijede glagol i subjekt.' },
    { q: 'Ergänze: Die Reise war nicht so teuer, ___ wir befürchtet hatten.', o: ['wie', 'als ob', 'desto', 'denn'], t: 0, pokriva: ['NJEM-A-G23'], exp: 'So s pozitivom traži wie, i kad je rečenica zanijekana.' },
    { q: 'Ergänze: Von allen Fächern lerne ich Biologie am ___.', o: ['lieber', 'liebsten', 'gernsten', 'liebste'], t: 1, pokriva: ['NJEM-A-G24'], exp: 'Superlativ priloga gern glasi am liebsten.' },
    { q: 'Ergänze: Es hat stark geregnet, ___ bleiben wir zu Hause.', o: ['weil', 'dorthin', 'obwohl', 'deshalb'], t: 3, pokriva: ['NJEM-A-G24'], exp: 'Deshalb je prilog posljedice iza kojeg odmah slijedi glagol. Weil i obwohl traže glagol na kraju.' },
    { q: 'Ergänze: Paul arbeitet viel, aber seine Schwester arbeitet noch ___ als er.', o: ['vieler', 'am meisten', 'mehr', 'meiste'], t: 2, pokriva: ['NJEM-A-G24'], exp: 'Komparativ od viel je nepravilan: mehr. Als er pokazuje da treba komparativ, a ne superlativ.' },
  ],

  sazetak: [
    ['Rod i broj, padež', 'Rod i broj daje antecedent, a padež služba zamjenice u odnosnoj rečenici; glagol je na kraju.'],
    ['Prijedlog i genitiv', 'Prijedlog stoji ispred zamjenice. Dessen i deren biraju se prema posjedniku.'],
    ['was i wo', 'Was dolazi iza alles, etwas, nichts, superlativa i cijele rečenice; wo označava mjesto.'],
    ['wie i als', 'So … wie za jednakost, komparativ + als za razliku, als ob + konjunktiv II za nestvarnu usporedbu.'],
    ['je … desto', 'Je + komparativ s glagolom na kraju, zatim desto + komparativ + glagol + subjekt.'],
    ['Prilozi', 'Vremenski, mjesni, načinski i uzročni; komparacija: -er i am …-sten, uz nepravilne oblike poput gern, lieber, am liebsten.'],
  ],

  ciljevi: [
    ['Znam odabrati odnosnu zamjenicu po rodu, broju i padežu.', ['NJEM-A-G22']],
    ['Znam graditi odnosne rečenice s prijedlogom, dessen/deren, was i wo.', ['NJEM-A-G22']],
    ['Znam uspoređivati s wie, als, als ob i als wenn.', ['NJEM-A-G23']],
    ['Znam složiti rečenicu s je … desto.', ['NJEM-A-G23']],
    ['Znam prepoznati vrste priloga i komparirati ih.', ['NJEM-A-G24']],
  ],
}

export default poglavlje
