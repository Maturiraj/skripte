// @autorski: zadatci i obrazloženja izvorni su i nisu službeni ispitni zadatci ni ključevi.
const poglavlje = {
  broj: 8,
  oznaka: 'A08',
  naslov: 'Infinitivne konstrukcije',
  uvod: 'Infinitivom se njemačka rečenica sažima: umjesto cijele zavisne rečenice često je dovoljna infinitivna grupa. Naučit ćeš kada stoji **zu**, a kada ne, kako se izriče namjera s **um ... zu** i **damit** te kako se skraćuju rečenice s **dass**, **ohne dass** i **statt dass**.',
  trajanje: '50 min',

  dijagnostika: [
    { q: 'Ergänze: Meine Schwester hat beschlossen, in Graz ___.', o: ['studieren', 'zu studieren', 'zu studiert', 'studiert'], t: 1, exp: 'Glagol beschließen traži dopunu u obliku infinitiva sa zu, a on stoji na kraju infinitivne grupe.', lekcija: 'l-zu' },
    { q: 'Ergänze: Nach dem Unterricht muss ich noch ___.', o: ['einkaufen', 'einzukaufen', 'zu einkaufen', 'eingekauft'], t: 0, exp: 'Iza modalnoga glagola stoji infinitiv bez zu, pa je točan oblik einkaufen.', lekcija: 'l-zu' },
    { q: 'Ergänze: Es ist nicht leicht, so früh ___.', o: ['aufstehen', 'zu aufstehen', 'aufzustehen', 'aufgestanden'], t: 2, exp: 'Iza izraza es ist leicht dolazi infinitiv sa zu. Kod djeljivih glagola zu stoji između prefiksa i osnove.', lekcija: 'l-dopuna' },
    { q: 'Ergänze: Ich erkläre es noch einmal, ___ alle die Aufgabe verstehen.', o: ['um', 'ohne', 'statt', 'damit'], t: 3, exp: 'Subjekt namjerne rečenice (alle) nije isti kao subjekt glavne (ich), pa je potreban veznik damit.', lekcija: 'l-namjera' },
    { q: 'Ergänze: Er ging an mir vorbei, ___ mich zu grüßen.', o: ['damit', 'ohne', 'dass', 'weil'], t: 1, exp: 'Ohne ... zu znači da se očekivana radnja nije dogodila: prošao je, a nije pozdravio.', lekcija: 'l-skracivanje' },
  ],

  lekcije: [
    {
      id: 'l-zu', naslov: 'Infinitiv sa zu i bez zu', pokriva: ['NJEM-A-G25'],
      blokovi: [
        { p: 'Infinitiv je neodređeni glagolski oblik: **lesen, anrufen**. Iza nekih glagola stoji sam, a iza mnogih drugih traži česticu **zu**. O tome odlučuje glagol ili izraz o kojem infinitiv ovisi.' },
        { tablica: { naslov: 'Infinitiv bez zu', zaglavlje: ['Skupina', 'Glagoli', 'Primjer'], redci: [
          ['modalni glagoli', 'können, müssen, dürfen, sollen, wollen, mögen', 'Du darfst hier parken.'],
          ['futur i würde', 'werden', 'Ich werde dich anrufen.'],
          ['osjetilni glagoli', 'sehen, hören', 'Ich höre das Kind singen.'],
          ['kretanje', 'gehen, fahren', 'Wir gehen schwimmen.'],
          ['dopuštanje', 'lassen', 'Er lässt sein Rad reparieren.'],
        ] } },
        { kljuc: ['Mjesto čestice zu', '**zu** stoji neposredno ispred infinitiva: **zu lesen**. Kod djeljivih glagola ulazi između prefiksa i osnove i piše se zajedno: **anzurufen, einzuladen**. Kod nedjeljivih ostaje ispred: **zu besuchen**.'] },
        { p: 'Infinitiv sa zu stoji iza glagola kao što su **versuchen, beginnen, vergessen, hoffen, versprechen, beschließen, vorhaben**: **Ich habe vergessen, das Fenster zu schließen.**' },
        { greske: ['Uz modalni glagol nema zu: ne „Ich muss zu gehen“, nego **Ich muss gehen**.', 'Kod djeljivoga glagola ne piše se „zu anrufen“, nego **anzurufen**.', '**nicht brauchen** za razliku od müssen traži zu: **Du brauchst nicht zu warten.**'] },
        { primjer: { id: 'pr-zu', pokriva: ['NJEM-A-G25'], q: 'Verbinde: Jan hat etwas vor. Er lädt seine Nachbarn ein.', koraci: ['Glagol **vorhaben** traži infinitiv sa zu.', '**einladen** je djeljiv, pa zu dolazi u sredinu: einzuladen.', 'Infinitiv ide na kraj grupe, a objekt ispred njega.'], odgovor: 'Jan hat vor, seine Nachbarn einzuladen.' } },
        { provjera: { q: 'In welchem Satz steht der Infinitiv richtig?', o: ['Wir hören die Nachbarn zu streiten.', 'Ich will heute zu lernen.', 'Sie versucht, leise zu sprechen.', 'Er geht jeden Morgen zu joggen.'], t: 2, exp: 'Versuchen traži zu. Iza hören, wollen i gehen infinitiv stoji bez te čestice.' } },
      ],
    },
    {
      id: 'l-dopuna', naslov: 'Infinitivna grupa kao obvezatna dopuna', pokriva: ['NJEM-A-G25'],
      blokovi: [
        { p: 'Infinitivna grupa sastoji se od infinitiva sa zu i riječi koje uz njega idu. Često je **obvezatna dopuna**: bez nje rečenica nije potpuna. **Er beschloss** ostavlja pitanje što, a **Er beschloss, mehr Sport zu treiben** daje potpun smisao.' },
        { tablica: { naslov: 'O čemu grupa može ovisiti', zaglavlje: ['Vrsta', 'Izraz', 'Primjer'], redci: [
          ['glagol', 'versprechen', 'Ich verspreche, pünktlich zu kommen.'],
          ['pridjev', 'es ist wichtig', 'Es ist wichtig, genug zu schlafen.'],
          ['imenica', 'Lust haben', 'Hast du Lust, ins Kino zu gehen?'],
          ['najavna riječ', 'sich darauf freuen', 'Ich freue mich darauf, dich zu sehen.'],
        ] } },
        { kljuc: ['Red riječi', 'Infinitiv sa zu stoji na **kraju** grupe. Objekti i priložne oznake dolaze ispred njega: **Er hat Angst, im Dunkeln allein nach Hause zu gehen.**'] },
        { savjet: ['Zarez', 'Prema pravopisnim pravilima iz 2024. infinitivna grupa odvaja se zarezom: **Er beschloss, mehr Sport zu treiben.** Ako infinitiv sa zu nema dodataka, zarez se smije izostaviti: **Er versprach zu helfen.** Uz **brauchen** i **scheinen** zareza nema: **Du brauchst nicht lange zu warten.**'] },
        { greske: ['Infinitiv ne stoji odmah iza zu ako grupa ima objekt: ne „zu lernen Deutsch“, nego **Deutsch zu lernen**.', 'Uz **Lust, Zeit, Angst** ne dolazi goli infinitiv: **Ich habe keine Zeit zu kochen.**'] },
        { primjer: { id: 'pr-dopuna', pokriva: ['NJEM-A-G25'], q: 'Ergänze den Satz mit diesen Wörtern: Es ist gesund, ... (jeden Tag / spazieren gehen)', koraci: ['Izraz **es ist gesund** traži infinitiv sa zu.', 'U spoju **spazieren gehen** čestica zu dolazi ispred gehen.', 'Vremenska oznaka jeden Tag stoji ispred glagolskoga dijela.'], odgovor: 'Es ist gesund, jeden Tag spazieren zu gehen.' } },
        { provjera: { q: 'Ergänze: Wir haben keine Lust, den ganzen Abend ___.', o: ['fernzusehen', 'zu fernsehen', 'fernsehen', 'ferngesehen'], t: 0, exp: 'Lust haben traži infinitiv sa zu, a kod djeljivoga fernsehen nastaje oblik fernzusehen.' } },
      ],
    },
    {
      id: 'l-namjera', naslov: 'Namjera: um ... zu ili damit', pokriva: ['NJEM-A-G26'],
      blokovi: [
        { p: 'Namjerna rečenica odgovara na pitanja **Wozu?** i **Mit welcher Absicht?** Izriče se konstrukcijom **um ... zu** ili veznikom **damit**.' },
        { kljuc: ['Pravilo subjekta', 'Ako obje radnje vrši **isti** subjekt, najbolje je **um ... zu**: **Ich spare, um ein Rad zu kaufen.** Ako su subjekti **različiti**, mora stajati **damit**: **Ich spare, damit mein Sohn ein Rad bekommt.**'] },
        { tablica: { naslov: 'Dvije konstrukcije', zaglavlje: ['Obilježje', 'um ... zu', 'damit'], redci: [
          ['subjekt', 'nema vlastiti', 'ima vlastiti'],
          ['glagol', 'infinitiv na kraju', 'osobni oblik na kraju'],
          ['primjer', 'Sie läuft, um fit zu bleiben.', 'Sie kocht, damit alle satt werden.'],
        ] } },
        { p: 'Uz **um ... zu** i **damit** obično se ne dodaju **wollen** ni **sollen**, jer namjeru već izriče sama konstrukcija. Uz **damit** može stajati **können**: **Mach Licht, damit wir besser lesen können.**' },
        { greske: ['Namjera se ne izriče samim zu: ne „Ich gehe in die Stadt, zu einkaufen“, nego **um einzukaufen**.', 'U konstrukciji um ... zu nema subjekta: ne „um ich zu lernen“.'] },
        { primjer: { id: 'pr-namjera', pokriva: ['NJEM-A-G26'], q: 'Verbinde: Frau Berger öffnet das Fenster. Frische Luft soll ins Zimmer kommen.', koraci: ['Subjekti su različiti: **Frau Berger** i **frische Luft**.', 'Zato um ... zu nije moguće, nego biramo **damit**.', 'Izostavljamo sollen i glagol kommen stavljamo na kraj.'], odgovor: 'Frau Berger öffnet das Fenster, damit frische Luft ins Zimmer kommt.' } },
        { provjera: { q: 'Ergänze: Paul steht um sechs auf, ___ den ersten Bus zu erreichen.', o: ['damit', 'um', 'dass', 'weil'], t: 1, exp: 'Na kraju stoji zu erreichen i subjekt je isti, pa namjeru uvodi um. Ostali veznici traže osobni glagolski oblik.' } },
      ],
    },
    {
      id: 'l-skracivanje', naslov: 'Skraćivanje zavisnih rečenica', pokriva: ['NJEM-A-G27', 'NJEM-A-G26'],
      blokovi: [
        { p: 'Zavisna rečenica može se skratiti u infinitivnu grupu kad je jasno tko vrši radnju. Veznik **dass** otpada, subjekt nestaje, a glagol prelazi u infinitiv sa zu: **Ich hoffe, dass ich bald komme.** → **Ich hoffe, bald zu kommen.**' },
        { kljuc: ['Kada se smije skratiti', 'Izostavljeni subjekt mora biti isti kao **subjekt** glavne rečenice (Er verspricht zu helfen) ili kao njezin **objekt** (Ich bitte dich, mir zu helfen).'] },
        { tablica: { naslov: 'Iz zavisne rečenice u infinitiv', zaglavlje: ['Značenje', 'Zavisna rečenica', 'Skraćeno'], redci: [
          ['dopuna', 'Er glaubt, dass er recht hat.', 'Er glaubt, recht zu haben.'],
          ['namjera', 'Ich lerne, damit ich bestehe.', 'Ich lerne, um zu bestehen.'],
          ['izostanak radnje', 'Er geht, ohne dass er zahlt.', 'Er geht, ohne zu zahlen.'],
          ['zamjena', 'Sie spielt, statt dass sie lernt.', 'Sie spielt, statt zu lernen.'],
        ] } },
        { p: '**ohne ... zu** znači „a da ne“, a **statt ... zu** ili **anstatt ... zu** znači „umjesto da“. Ispred tih grupa piše se zarez.' },
        { p: 'Radnju koja se dogodila prije glavne izriče **infinitiv perfekta**: particip i **zu haben** ili **zu sein**. **Er behauptet, dass er nichts gesehen hat.** → **Er behauptet, nichts gesehen zu haben.**' },
        { greske: ['Ako su subjekti različiti, skraćivanje mijenja smisao: **Er ging, ohne dass ich es merkte** ne može postati „ohne es zu merken“.', 'Iza **ohne** i **statt** u infinitivnoj grupi ne ostaje dass ni subjekt.'] },
        { primjer: { id: 'pr-skracivanje', pokriva: ['NJEM-A-G27'], q: 'Verkürze: Lena freut sich darauf, dass sie ihre Großeltern besucht.', koraci: ['Subjekt obiju rečenica je **Lena**, pa je skraćivanje moguće.', 'Brišemo **dass** i **sie**.', '**besuchen** je nedjeljiv: zu stoji ispred njega.'], odgovor: 'Lena freut sich darauf, ihre Großeltern zu besuchen.' } },
        { primjer: { id: 'pr-statt', pokriva: ['NJEM-A-G27', 'NJEM-A-G26'], q: 'Verkürze beide Nebensätze: Tim nimmt das Rad, statt dass er den Bus nimmt, damit er Geld spart.', koraci: ['Sve radnje vrši **Tim**.', 'statt dass er ... nimmt postaje **statt den Bus zu nehmen**.', 'damit er Geld spart postaje **um Geld zu sparen**.'], odgovor: 'Tim nimmt das Rad, statt den Bus zu nehmen, um Geld zu sparen.' } },
        { provjera: { q: 'Welcher Satz lässt sich ohne Bedeutungsänderung zu einer Infinitivgruppe verkürzen?', o: ['Ich warte, bis du kommst.', 'Er weiß, dass wir hier sind.', 'Sie ruft an, damit er aufwacht.', 'Du hoffst, dass du gewinnst.'], t: 3, exp: 'Samo u rečenici s hoffen oba glagola imaju isti subjekt uz dass: Du hoffst zu gewinnen.' } },
      ],
    },
  ],

  kartice: [
    ['der Infinitiv mit zu', 'infinitiv s česticom zu: zu lesen'],
    ['anzurufen', 'djeljivi glagol anrufen sa zu'],
    ['zu bezahlen', 'nedjeljivi glagol bezahlen sa zu'],
    ['Modalverb + Infinitiv', 'bez zu: Ich kann kommen.'],
    ['sehen, hören, lassen + Infinitiv', 'bez zu: Ich sehe ihn laufen.'],
    ['versuchen, ... zu', 'pokušati nešto učiniti'],
    ['vorhaben, ... zu', 'namjeravati nešto učiniti'],
    ['Lust haben, ... zu', 'imati volju nešto učiniti'],
    ['nicht brauchen ... zu', 'ne morati'],
    ['um ... zu', 'da bi (isti subjekt)'],
    ['damit', 'da bi, kako bi (i s različitim subjektima)'],
    ['ohne ... zu', 'a da ne'],
    ['(an)statt ... zu', 'umjesto da'],
    ['gesehen zu haben', 'infinitiv perfekta: da je vidio'],
    ['angekommen zu sein', 'infinitiv perfekta sa sein: da je stigao'],
    ['Wozu?', 'S kojom svrhom?'],
  ],

  vjezbe: [
    {
      id: 'v-zu', vrsta: 'razvrstaj', naslov: 'Sa zu ili bez zu', pokriva: ['NJEM-A-G25'],
      q: 'Razvrstaj početke rečenica prema tome kakav infinitiv slijedi.',
      skupine: ['mit zu', 'ohne zu'],
      stavke: [
        ['Ich versuche, ...', 0, 'Versuchen traži infinitiv sa zu.'],
        ['Du sollst ...', 1, 'Sollen je modalni glagol.'],
        ['Wir hören den Hund ...', 1, 'Iza osjetilnoga glagola hören stoji goli infinitiv.'],
        ['Es ist verboten, ...', 0, 'Pridjevski izraz traži dopunu sa zu.'],
        ['Sie lässt ihr Auto ...', 1, 'Iza lassen stoji goli infinitiv.'],
        ['Er hat die Absicht, ...', 0, 'Grupa ovisi o imenici Absicht i traži zu.'],
      ],
    },
    {
      id: 'v-namjera', vrsta: 'razvrstaj', naslov: 'um ... zu ili damit', pokriva: ['NJEM-A-G26'],
      q: 'Za svaki par rečenica odluči kojom se konstrukcijom mogu najbolje spojiti.',
      skupine: ['um ... zu', 'damit'],
      stavke: [
        ['Ich jobbe im Sommer. Ich will reisen.', 0, 'Obje radnje vrši ista osoba.'],
        ['Der Vater spricht leise. Das Baby soll schlafen.', 1, 'Subjekti su otac i dijete.'],
        ['Mia macht Notizen. Sie will nichts vergessen.', 0, 'Sie se odnosi na Miju, subjekt je isti.'],
        ['Die Lehrerin schreibt groß. Alle sollen es lesen können.', 1, 'Subjekti su učiteljica i svi učenici.'],
        ['Wir nehmen ein Taxi. Wir wollen pünktlich sein.', 0, 'Subjekt je u obje rečenice wir.'],
        ['Ich gebe dir den Schlüssel. Du kannst hineingehen.', 1, 'Subjekti su ich i du.'],
      ],
    },
    {
      id: 'v-red', vrsta: 'poredaj', naslov: 'Složi rečenicu', pokriva: ['NJEM-A-G25'],
      q: 'Poredaj dijelove u rečenicu koja počinje riječima Meine Tante.',
      niz: ['Meine Tante', 'hat', 'mir', 'versprochen,', 'mich bald', 'zu besuchen.'],
      exp: 'Pomoćni glagol je na drugom mjestu, particip zatvara glavnu rečenicu, a u grupi infinitiv sa zu stoji na kraju.',
    },
    {
      id: 'v-skrati', vrsta: 'otvoreni', naslov: 'Skrati zavisne rečenice', pokriva: ['NJEM-A-G27'],
      q: 'Forme die Nebensätze in Infinitivgruppen um: 1. Nina geht schlafen, ohne dass sie das Licht ausmacht. 2. Er sitzt am Handy, statt dass er lernt. 3. Ich bin sicher, dass ich die Tür abgeschlossen habe.',
      kriteriji: ['1. rečenica ima ohne i oblik auszumachen bez subjekta', '2. rečenica ima statt ili anstatt i zu lernen', '3. rečenica ima infinitiv perfekta abgeschlossen zu haben'],
      ogledni: '1. Nina geht schlafen, ohne das Licht auszumachen. 2. Er sitzt am Handy, statt zu lernen. 3. Ich bin sicher, die Tür abgeschlossen zu haben.',
    },
    {
      id: 'v-moze', vrsta: 'razvrstaj', naslov: 'Može li se skratiti?', pokriva: ['NJEM-A-G27'],
      q: 'Odluči može li se zavisna rečenica skratiti u infinitivnu grupu bez promjene smisla.',
      skupine: ['može', 'ne može'],
      stavke: [
        ['Ich hoffe, dass ich dich wiedersehe.', 0, 'Isti subjekt: Ich hoffe, dich wiederzusehen.'],
        ['Ich hoffe, dass du mich anrufst.', 1, 'Subjekti su različiti: ich i du.'],
        ['Er ging, ohne dass er sich verabschiedete.', 0, 'Isti subjekt: ohne sich zu verabschieden.'],
        ['Er ging, ohne dass es jemand bemerkte.', 1, 'Drugi dio ima vlastiti subjekt jemand.'],
        ['Sie bittet ihn, dass er wartet.', 0, 'Izostavljeni subjekt jednak je objektu ihn: zu warten.'],
        ['Mama kocht, damit wir etwas essen.', 1, 'Različiti subjekti zahtijevaju damit.'],
      ],
    },
    {
      id: 'v-pisanje', vrsta: 'otvoreni', naslov: 'Moji planovi', pokriva: ['NJEM-A-G25', 'NJEM-A-G26', 'NJEM-A-G27'],
      q: 'Schreibe 50 bis 80 Wörter über deine Pläne für das nächste Jahr. Verwende: einen Infinitiv mit zu nach einem Verb oder Ausdruck, um ... zu, damit und entweder ohne ... zu oder statt ... zu.',
      kriteriji: ['ima infinitivnu grupu sa zu uz glagol ili izraz', 'ima um ... zu s istim subjektom', 'ima damit s različitim subjektom i glagolom na kraju', 'ima ohne ... zu ili statt ... zu', 'ima 50 do 80 riječi'],
      ogledni: 'Nächstes Jahr habe ich vor, in Osijek zu studieren. Ich werde nachmittags in einer Buchhandlung arbeiten, um mein Zimmer zu bezahlen. Meine Eltern rufe ich jeden Sonntag an, damit sie sich keine Sorgen machen. Statt abends lange am Handy zu sitzen, möchte ich endlich regelmäßig Sport treiben. Außerdem versuche ich, neue Freunde kennenzulernen. Es wird sicher nicht leicht, aber ich freue mich darauf, selbstständig zu leben.',
    },
  ],

  kviz: [
    { q: 'Ergänze: Kannst du mir bitte ___?', o: ['helfen', 'zu helfen', 'geholfen', 'um zu helfen'], t: 0, pokriva: ['NJEM-A-G25'], exp: 'Iza modalnoga glagola können stoji infinitiv bez zu.' },
    { q: 'Ergänze: Vergiss nicht, die Oma ___!', o: ['anrufen', 'anzurufen', 'zu anrufen', 'angerufen'], t: 1, pokriva: ['NJEM-A-G25'], exp: 'Vergessen traži infinitiv sa zu, koji kod anrufen stoji između prefiksa i osnove.' },
    { q: 'Ergänze: Du brauchst morgen nicht ___.', o: ['zu gekommen', 'gekommen', 'zu kommen', 'um zu kommen'], t: 2, pokriva: ['NJEM-A-G25'], exp: 'Nicht brauchen u značenju ne morati traži infinitiv sa zu.' },
    { q: 'Welcher Satz ist richtig (infinitiv)?', o: ['Er hat Angst, zu fliegen allein.', 'Er hat Angst, allein fliegen.', 'Er hat Angst, allein zu fliegt.', 'Er hat Angst, allein zu fliegen.'], t: 3, pokriva: ['NJEM-A-G25'], exp: 'Imenica Angst traži grupu sa zu, a infinitiv sa zu stoji na njezinu kraju.' },
    { q: 'Ergänze: Ich trage eine Brille, ___ besser zu sehen.', o: ['um', 'damit', 'für', 'dass'], t: 0, pokriva: ['NJEM-A-G26'], exp: 'Isti subjekt i infinitiv sa zu traže konstrukciju um ... zu.' },
    { q: 'Ergänze: Der Trainer pfeift laut, ___ alle Spieler ihn hören.', o: ['um', 'damit', 'ohne', 'statt'], t: 1, pokriva: ['NJEM-A-G26'], exp: 'Druga rečenica ima vlastiti subjekt i osobni glagol, pa namjeru uvodi damit.' },
    { q: 'Welcher Satz drückt eine Absicht richtig aus?', o: ['Sie spart, um sie ein Zelt zu kaufen.', 'Sie spart, damit ein Zelt zu kaufen.', 'Sie spart, um ein Zelt zu kaufen.', 'Sie spart, zu ein Zelt kaufen.'], t: 2, pokriva: ['NJEM-A-G26'], exp: 'Um otvara grupu bez subjekta, a zu kaufen dolazi na kraj. Damit traži osobni glagolski oblik.' },
    { q: 'Ergänze: Er nahm mein Wörterbuch, ___ mich zu fragen.', o: ['damit', 'dass', 'weil', 'ohne'], t: 3, pokriva: ['NJEM-A-G27'], exp: 'Ohne ... zu kaže da je uzeo rječnik, a nije pitao.' },
    { q: 'Ergänze: ___ zu lernen, spielt Luka den ganzen Abend Videospiele.', o: ['Statt', 'Weil', 'Damit', 'Dass'], t: 0, pokriva: ['NJEM-A-G27'], exp: 'Videoigre zamjenjuju učenje, pa grupu uvodi statt. Ostali veznici traže subjekt i osobni glagolski oblik.' },
    { q: 'Wie verkürzt man: „Er behauptet, dass er den Film gesehen hat“?', o: ['Er behauptet, den Film zu sehen.', 'Er behauptet, den Film gesehen zu haben.', 'Er behauptet, den Film gesehen zu sein.', 'Er behauptet, den Film zu gesehen haben.'], t: 1, pokriva: ['NJEM-A-G27'], exp: 'Gledanje je prethodilo tvrdnji, pa treba infinitiv perfekta s haben.' },
    { q: 'Welche Verkürzung passt zu: „Ich bitte dich, dass du das Fenster zumachst“?', o: ['Ich bitte dich, das Fenster zu zumachen.', 'Ich bitte, dich das Fenster zumachen.', 'Ich bitte dich, das Fenster zuzumachen.', 'Ich bitte dich, um das Fenster zuzumachen.'], t: 2, pokriva: ['NJEM-A-G27'], exp: 'Subjekt du jednak je objektu dich, a zumachen dobiva zu u sredini: zuzumachen. Um bi izricao namjeru.' },
    { q: 'Ergänze: Maria ist froh, die Prüfung bestanden ___.', o: ['zu sein', 'haben', 'zu werden', 'zu haben'], t: 3, pokriva: ['NJEM-A-G27', 'NJEM-A-G25'], exp: 'Bestehen tvori perfekt s haben, pa infinitiv perfekta glasi bestanden zu haben.' },
  ],

  sazetak: [
    ['Bez zu', 'Iza modalnih glagola, werden, sehen, hören, lassen te gehen i fahren infinitiv stoji sam.'],
    ['Sa zu', 'Mnogi glagoli, pridjevski i imenski izrazi traže infinitivnu grupu kao obvezatnu dopunu.'],
    ['Mjesto zu', 'Infinitiv sa zu stoji na kraju grupe, a kod djeljivih glagola zu ulazi u sredinu.'],
    ['Namjera', 'Um ... zu za isti subjekt, damit kad su subjekti različiti.'],
    ['ohne i statt', 'Ohne ... zu znači a da ne, a statt ... zu umjesto da.'],
    ['Skraćivanje', 'Moguće je kad je izostavljeni subjekt jasan iz subjekta ili objekta glavne rečenice; za prijašnju radnju služi infinitiv perfekta.'],
  ],

  ciljevi: [
    ['Znam odlučiti stoji li uz infinitiv zu i gdje ga smjestiti.', ['NJEM-A-G25']],
    ['Znam upotrijebiti infinitivnu grupu kao dopunu glagolu, pridjevu i imenici.', ['NJEM-A-G25']],
    ['Znam izreći namjeru s um ... zu ili damit.', ['NJEM-A-G26']],
    ['Znam skratiti zavisnu rečenicu u infinitivnu grupu.', ['NJEM-A-G27']],
    ['Znam prosuditi kada skraćivanje nije moguće.', ['NJEM-A-G27']],
  ],
}

export default poglavlje
