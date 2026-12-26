// PIG-02 · Država, suverenitet i ustav. Oznake u `pokriva` su iz ../katalog.json.
// Tekst, primjeri i zadatci su autorski. Temelj za poglavlja o vlasti i političkom sustavu.
const poglavlje = {
  broj: 2,
  oznaka: 'PIG-02',
  naslov: 'Država, suverenitet i ustav',
  uvod: 'Kad pokažeš putovnicu na granici, plaćaš porez ili izlaziš na izbore, susrećeš državu. Ovo poglavlje objašnjava što čini državu, što znači da je suverena i zašto je Ustav iznad svih zakona. Zatim pratiš kako je Republika Hrvatska od prvih višestranačkih izbora 1990. do mirne reintegracije 1998. uspostavila i zaokružila svoju samostalnost.',
  trajanje: '45 min',

  dijagnostika: [
    { q: 'Što od navedenoga nije nužno obilježje države?', o: ['stalno stanovništvo', 'određeno područje', 'jedinstvena vjera stanovnika', 'organizirana vlast'], t: 2, exp: 'Država treba stanovništvo, područje i vlast, uz sposobnost da samostalno djeluje. Stanovnici ne moraju biti iste vjere.', lekcija: 'drzava' },
    { q: 'Komu prema Ustavu pripada vlast u Republici Hrvatskoj?', o: ['narodu', 'Vladi', 'Predsjedniku Republike', 'Ustavnom sudu'], t: 0, exp: 'Vlast proizlazi iz naroda i pripada narodu kao zajednici slobodnih i ravnopravnih državljana.', lekcija: 'ustav' },
    { q: 'Kada su održani prvi višestranački izbori za Sabor?', o: ['1971. godine', '1990. godine', '1992. godine', '1998. godine'], t: 1, exp: 'Izbori su održani u dva kruga, u travnju i svibnju 1990. godine.', lekcija: 'izbori1990' },
    { q: 'O čemu su birači odlučivali na referendumu 19. svibnja 1991.?', o: ['o ulasku u Europsku uniju', 'o novom izbornom sustavu', 'o ukidanju županija', 'o budućem položaju Hrvatske prema Jugoslaviji'], t: 3, exp: 'Birači su se izjašnjavali o samostalnoj i suverenoj Hrvatskoj te o ostanku u Jugoslaviji kao saveznoj državi.', lekcija: 'samostalnost' },
    { q: 'Što vrijedi ako je neki zakon u suprotnosti s Ustavom?', o: ['Zakon ima prednost jer je noviji.', 'Ustavni sud može ga ukinuti.', 'Vlada ga može sama promijeniti.', 'Primjenjuje se samo na državljane.'], t: 1, exp: 'Zakoni moraju biti u suglasnosti s Ustavom. Ustavni sud ukida zakon za koji utvrdi da je neustavan.', lekcija: 'ustav' },
  ],

  lekcije: [
    {
      id: 'drzava',
      naslov: 'Što državu čini državom',
      pokriva: ['PIG-12-008'],
      blokovi: [
        { p: '**Država** je politička zajednica koja na određenom području ima organiziranu vlast nad stanovništvom. Ta vlast donosi obvezujuća pravila i može osigurati njihovu primjenu, na primjer preko sudova i policije.' },
        { tablica: { zaglavlje: ['Obilježje', 'Što znači', 'Hrvatski primjer'], redci: [
          ['stanovništvo', 'ljudi koji trajno žive na području; dio njih su državljani', 'državljani, ali i stranci koji žive u Hrvatskoj'],
          ['područje', 'prostor omeđen granicama: kopno, vode, more i zračni prostor', 'od Slavonije do otoka i teritorijalnog mora'],
          ['vlast', 'tijela koja donose i provode pravila', 'Hrvatski sabor, Vlada, sudovi'],
          ['suverenitet', 'vrhovna vlast unutar države i neovisnost prema van', 'Hrvatska sama donosi svoj Ustav i sklapa međunarodne ugovore'],
        ] } },
        { p: 'Suverenitet ima dvije strane. **Unutarnji suverenitet** znači da na području države nema vlasti koja bi bila iznad državne. **Vanjski suverenitet** znači da država nije podređena drugoj državi i da ravnopravno stupa u odnose s drugima.' },
        { p: '**Međunarodno priznanje** je čin kojim druge države prihvaćaju neku državu kao subjekt međunarodnih odnosa. Priznanje olakšava diplomatske veze, sklapanje ugovora i ulazak u međunarodne organizacije.' },
        { kljuc: ['Suverenitet prema Ustavu (članak 2.)', 'Suverenitet Republike Hrvatske **neotuđiv je, nedjeljiv i neprenosiv**. Hrvatska se može udruživati u saveze s drugim državama, ali zadržava pravo da sama odlučuje o prenesenim ovlastima i da slobodno istupi iz saveza.'] },
        { savjet: ['Proglašenje nije isto što i priznanje', 'Proglašenjem država sama izjavljuje da je samostalna. Priznanjem to prihvaćaju drugi. U praksi mora imati i stvarnu vlast na svojem području.'] },
        { primjer: {
          id: 'pr-obiljezja', pokriva: ['PIG-12-008'],
          q: 'Krajem 1991. Hrvatska je imala izabrani Sabor i donesene odluke o samostalnosti, ali dio područja nije nadzirala i većina država još je nije priznala. Koja su obilježja države bila ostvarena, a koja otežana?',
          koraci: ['Stanovništvo i područje postojali su, a granice su bile određene dotadašnjim republičkim granicama.', 'Vlast je postojala: Sabor, predsjednik i Vlada donosili su odluke.', 'Unutarnji suverenitet bio je otežan jer vlast nije mogla djelovati na okupiranim područjima.', 'Vanjski položaj ojačao je tek priznanjima, a ključni je datum 15. siječnja 1992.'],
          odgovor: 'Hrvatska je imala stanovništvo, područje i vlast, no njezin je suverenitet na dijelu područja bio ugrožen, a međunarodni položaj tek se učvršćivao.',
        } },
        { provjera: { q: 'Koja situacija ponajprije pokazuje vanjski suverenitet?', o: ['Policija regulira promet u Osijeku.', 'Gradsko vijeće donosi odluku o parkiranju.', 'Sud presuđuje u sporu dvoje susjeda.', 'Država sama odlučuje hoće li sklopiti međunarodni ugovor.'], t: 3, exp: 'Vanjski suverenitet vidi se u odnosima s drugim državama. Ostali primjeri pokazuju djelovanje vlasti unutar države.' } },
      ],
    },
    {
      id: 'izbori1990',
      naslov: '1990.: izbori, novi Sabor i Ustav',
      pokriva: ['PIG-12-008'],
      blokovi: [
        { p: 'Do 1990. Hrvatska je bila jedna od republika Socijalističke Federativne Republike Jugoslavije (SFRJ), a vlast je držala jedna partija, Savez komunista. Krajem 1980-ih komunistički sustavi u Europi naglo slabe, a u Jugoslaviji raste politička i gospodarska kriza.' },
        { p: 'U travnju i svibnju 1990. održani su **prvi višestranački izbori** za Sabor. Pobijedila je Hrvatska demokratska zajednica (HDZ). Novi Sabor konstituiran je **30. svibnja 1990.** Taj se datum danas obilježava kao **Dan državnosti**.' },
        { p: 'Sabor je **22. prosinca 1990.** proglasio novi **Ustav Republike Hrvatske**. Zbog datuma ga nazivaju i Božićnim ustavom. Uveo je višestranačku demokraciju, diobu vlasti i jamstva ljudskih prava. Hrvatska je tada formalno još bila u sastavu SFRJ, ali je dobila ustavni temelj za samostalnu odluku o svojoj budućnosti.' },
        { kljuc: ['Tri koraka 1990.', '**Izbori** (travanj i svibanj) → **višestranački Sabor** (30. svibnja) → **novi Ustav** (22. prosinca).'] },
        { primjer: {
          id: 'pr-1990', pokriva: ['PIG-12-008'],
          q: 'Objasni zašto su izbori i Ustav iz 1990. važni za uspostavu samostalnosti, iako Hrvatska te godine još nije proglasila neovisnost.',
          koraci: ['Izborima su građani prvi put mogli birati između više stranaka, pa je nova vlast dobila demokratsku legitimnost.', 'Ustavom su uređene institucije koje mogu djelovati i u samostalnoj državi.', 'Ustav je naglasio suverenitet Hrvatske i ostavio Saboru mogućnost da drukčije odluči o položaju u SFRJ.'],
          odgovor: 'Izbori su dali legitimnu vlast, a Ustav pravni okvir. Na tim su temeljima 1991. održan referendum i donesene odluke o samostalnosti.',
        } },
        { greske: ['„Ustav je donesen nakon međunarodnog priznanja.” Ustav je proglašen u prosincu 1990., a priznanje je uslijedilo u velikom dijelu početkom 1992.', '„Hrvatska je postala samostalna danom izbora 1990.” Izbori su bili početak procesa, a ne odluka o samostalnosti.'] },
        { provjera: { q: 'Koji je događaj iz 1990. promijenio politički sustav tako da u vlast može doći više stranaka u natjecanju?', o: ['primanje u Ujedinjene narode', 'referendum o samostalnosti', 'prvi višestranački izbori', 'mirna reintegracija Podunavlja'], t: 2, exp: 'Prvi višestranački izbori prekinuli su jednopartijski sustav. Ostali su događaji uslijedili kasnije.' } },
      ],
    },
    {
      id: 'samostalnost',
      naslov: 'Od referenduma do zaokružene države',
      pokriva: ['PIG-12-008'],
      blokovi: [
        { p: 'Pregovori jugoslavenskih republika o novom uređenju nisu uspjeli, a u Hrvatskoj je 1990. i 1991. izbila oružana pobuna dijela Srba, koju su podupirali Srbija i Jugoslavenska narodna armija (JNA). Na **referendumu 19. svibnja 1991.** birači su odlučivali o budućnosti Hrvatske.' },
        { tablica: { naslov: 'Referendum 19. svibnja 1991.', zaglavlje: ['Pitanje', 'Za', 'Odaziv'], redci: [
          ['Hrvatska kao suverena i samostalna država, koja može stupiti u savez suverenih država', '93,24 %', '83,56 %'],
          ['Hrvatska ostaje u Jugoslaviji kao jedinstvenoj saveznoj državi', '5,38 %', '83,56 %'],
        ] } },
        { p: 'Sabor je **25. lipnja 1991.** donio **Ustavnu odluku o suverenosti i samostalnosti** i pokrenuo postupak razdruživanja. Na zahtjev međunarodne zajednice primjena je, Brijunskom deklaracijom iz srpnja, odgođena na tri mjeseca. Po isteku roka, **8. listopada 1991.**, Sabor je odlukom **raskinuo državnopravne veze** s ostalim republikama i pokrajinama SFRJ.' },
        { p: 'Uslijedio je **Domovinski rat** (1991. – 1995.), obrana od agresije u kojoj je dio države bio okupiran. Države članice tadašnje Europske zajednice priznale su Hrvatsku **15. siječnja 1992.**, a neke su države to učinile i ranije. Hrvatska je **22. svibnja 1992.** primljena u **Ujedinjene narode**.' },
        { p: 'Veći dio okupiranih područja oslobođen je vojno-redarstvenim akcijama 1995. Istočna Slavonija, Baranja i zapadni Srijem vraćeni su **mirnom reintegracijom**: nakon Erdutskog sporazuma iz studenoga 1995. područjem je privremeno upravljala misija UN-a (UNTAES), a proces je dovršen **15. siječnja 1998.** Kasnije je, **1. srpnja 2013.**, Hrvatska postala članica Europske unije.' },
        { kljuc: ['Redoslijed koji trebaš znati', '1990.: izbori, Sabor, Ustav → 19. 5. 1991.: referendum → 25. 6. 1991.: Ustavna odluka → 8. 10. 1991.: raskid veza → 15. 1. 1992.: priznanje → 22. 5. 1992.: UN → 15. 1. 1998.: kraj mirne reintegracije.'] },
        { savjet: ['Blagdani kao podsjetnik', '30. svibnja je Dan državnosti, 25. lipnja Dan neovisnosti, a 8. listopada Dan Hrvatskoga sabora (spomendan). 15. siječnja obilježavaju se međunarodno priznanje i mirna reintegracija.'] },
        { primjer: {
          id: 'pr-odluke', pokriva: ['PIG-12-008'],
          q: 'Usporedi odluke od 25. lipnja i 8. listopada 1991. Zašto se spominju dva datuma?',
          koraci: ['25. lipnja Sabor je proglasio Hrvatsku suverenom i samostalnom državom i pokrenuo razdruživanje.', 'Primjena te odluke zatim je odgođena na tri mjeseca radi pokušaja mirnog rješenja.', '8. listopada, nakon isteka odgode i nastavka napada, Sabor je raskinuo državnopravne veze sa SFRJ.'],
          odgovor: 'Prvom je odlukom samostalnost proglašena, a drugom su, nakon odgode, konačno raskinute državnopravne veze s bivšom federacijom.',
        } },
        { greske: ['„Referendumom je Hrvatska odmah postala neovisna.” Referendum je izraz volje birača. Odluke je potom donio Sabor.', '„Primanje u UN i priznanje isti su čin.” Priznaju pojedine države, a u članstvo UN-a prima Opća skupština.'] },
        { provjera: { q: 'Kojim je redoslijedom Hrvatska prošla ove korake?', o: ['priznanje, referendum, Ustavna odluka', 'referendum, Ustavna odluka, priznanje', 'Ustavna odluka, referendum, priznanje', 'referendum, priznanje, Ustavna odluka'], t: 1, exp: 'Referendum je bio u svibnju 1991., Ustavna odluka u lipnju 1991., a priznanje većine europskih država u siječnju 1992.' } },
      ],
    },
    {
      id: 'ustav',
      naslov: 'Ustav Republike Hrvatske',
      pokriva: ['PIG-12-008'],
      blokovi: [
        { p: '**Ustav** je najviši pravni akt države. Određuje ustrojstvo vlasti, temeljna prava i slobode te postavlja granice vlasti. Zakoni moraju biti u skladu s Ustavom, a ostali propisi i s Ustavom i sa zakonom (članak 5.).' },
        { tablica: { naslov: 'Temeljne odredbe', zaglavlje: ['Članak', 'Sadržaj', 'Primjer iz života'], redci: [
          ['1.', 'jedinstvena, nedjeljiva, demokratska i socijalna država; vlast pripada narodu', 'građani vlast ostvaruju na izborima i referendumima'],
          ['2.', 'suverenitet i područje na kojem se prostire', 'Hrvatska ima i prava u dijelu Jadrana izvan državnog područja, prema međunarodnom pravu'],
          ['3.', 'najviše vrednote: sloboda, jednakost, vladavina prava, višestranački sustav i druge', 'te vrednote služe za tumačenje Ustava'],
          ['4.', 'dioba vlasti na zakonodavnu, izvršnu i sudbenu', 'Sabor donosi zakone, Vlada ih provodi, sudovi sude'],
          ['11. do 13.', 'grb, zastava, himna, službeni jezik i pismo, glavni grad', 'himna je »Lijepa naša domovino«, a glavni grad Zagreb'],
        ] } },
        { p: 'Uvodni dio Ustava, **Izvorišne osnove**, izlaže povijesni put hrvatske državnosti. Republika Hrvatska ondje je određena kao nacionalna država hrvatskoga naroda i država pripadnika nacionalnih manjina koji su njezini državljani, kojima se jamči ravnopravnost.' },
        { p: 'Ustav se teže mijenja nego običan zakon. Promjenu mogu predložiti najmanje jedna petina zastupnika, Predsjednik Republike ili Vlada, a Sabor o njoj odlučuje **dvotrećinskom većinom svih zastupnika**. Ustav se može mijenjati i referendumom. Mijenjan je više puta, među ostalim 2000., 2001. i 2010. godine.' },
        { p: '**Ustavni sud** ocjenjuje jesu li zakoni u skladu s Ustavom i štiti ustavna prava građana povodom ustavnih tužbi. Zato Ustav nije samo svečani tekst: na njega se možeš pozvati i u konkretnom slučaju.' },
        { kljuc: ['Hijerarhija propisa', '**Ustav** → međunarodni ugovori koji su potvrđeni, objavljeni i na snazi → **zakoni** → ostali propisi (na primjer uredbe i pravilnici). Pravo Europske unije primjenjuje se u skladu s pravilima o članstvu.'] },
        { primjer: {
          id: 'pr-ustav', pokriva: ['PIG-12-008'],
          q: 'Zamisli zakon koji bi zabranio osnivanje novih političkih stranaka. Objasni je li to u skladu s Ustavom i tko bi o tome odlučio.',
          koraci: ['Pronađi ustavno pravilo: osnivanje političkih stranaka je slobodno (članak 6.).', 'Usporedi: zakon koji zabranjuje svako novo osnivanje protivi se tom pravilu i višestranačkom sustavu kao vrednoti.', 'Odredi tko odlučuje: o suglasnosti zakona s Ustavom odlučuje Ustavni sud.'],
          odgovor: 'Takav bi zakon bio protivan Ustavu, a Ustavni sud mogao bi ga ukinuti.',
        } },
        { provjera: { q: 'Koja većina u Saboru treba za promjenu Ustava?', o: ['većina prisutnih zastupnika', 'većina svih zastupnika', 'dvije trećine prisutnih zastupnika', 'dvije trećine svih zastupnika'], t: 3, exp: 'O promjeni Ustava Sabor odlučuje dvotrećinskom većinom glasova svih zastupnika.' } },
        { savjet: ['Provjereno 26. 12. 2026.', 'Izvori: Ustav Republike Hrvatske (pročišćeni tekst, NN 56/90 do 5/14); Ustavna odluka o suverenosti i samostalnosti (NN 31/91); Odluka Sabora od 8. listopada 1991. (NN 53/91); Zakon o blagdanima, spomendanima i neradnim danima (NN 110/19, 72/25); Hrvatski sabor; Ujedinjeni narodi; Europska unija. Prije ispita provjeri je li bilo izmjena.'] },
      ],
    },
  ],

  vjezbe: [
    {
      id: 'v-poredaj', vrsta: 'poredaj', naslov: 'Put do samostalnosti', pokriva: ['PIG-12-008'],
      q: 'Poredaj događaje od najranijega do najkasnijega.',
      niz: ['Prvi višestranački izbori', 'Proglašenje novog Ustava', 'Referendum o samostalnosti', 'Ustavna odluka o suverenosti i samostalnosti', 'Raskid državnopravnih veza sa SFRJ', 'Primanje u Ujedinjene narode', 'Dovršetak mirne reintegracije'],
      exp: 'Izbori su bili u proljeće 1990., Ustav u prosincu 1990., referendum u svibnju 1991., odluke 25. lipnja i 8. listopada 1991., članstvo u UN-u u svibnju 1992., a reintegracija je dovršena u siječnju 1998.',
    },
    {
      id: 'v-razvrstaj', vrsta: 'razvrstaj', naslov: 'Koje obilježje države?', pokriva: ['PIG-12-008'],
      q: 'Razvrstaj opise prema obilježju države na koje se ponajprije odnose.',
      skupine: ['Stanovništvo i područje', 'Unutarnji suverenitet', 'Vanjski suverenitet'],
      stavke: [
        ['Sabor donosi zakon koji vrijedi u cijeloj državi.', 1, 'Državna vlast donosi obvezujuća pravila na svojem području.'],
        ['Hrvatska sklapa ugovor s drugom državom kao ravnopravna strana.', 2, 'Riječ je o neovisnom nastupu u odnosima s drugim državama.'],
        ['Otoci i teritorijalno more omeđeni su državnim granicama.', 0, 'Kopno i more dio su prostora države.'],
        ['U Hrvatskoj trajno žive državljani i stranci.', 0, 'Ljudi koji žive na području čine stanovništvo države.'],
        ['Pravomoćna sudska presuda provodi se i kad se stranka s njom ne slaže.', 1, 'Državna vlast može osigurati primjenu svojih odluka.'],
        ['Država sama odlučuje hoće li ući u neki savez država.', 2, 'Odluka o udruživanju donosi se bez podređenosti drugoj državi.'],
      ],
    },
    {
      id: 'v-racun', vrsta: 'racun', naslov: 'Brojke referenduma', pokriva: ['PIG-12-008'],
      q: 'Na referendumu 19. svibnja 1991. pravo glasa imalo je 3 652 225 birača, a pristupilo ih je 3 051 881. Za samostalnu i suverenu Hrvatsku glasovalo ih je 2 845 521. Izračunaj odaziv i udio glasova „za” među onima koji su glasovali. Upiši na dvije decimale.',
      polja: [['Odaziv', 83.56, '%', 0.002], ['Udio „za”', 93.24, '%', 0.002]],
      koraci: ['Odaziv: 3 051 881 : 3 652 225 · 100 = 83,56 %.', 'Udio „za”: 2 845 521 : 3 051 881 · 100 = 93,24 %.'],
      exp: 'Odaziv se računa u odnosu na sve birače, a udio „za” u odnosu na one koji su pristupili glasovanju. Zato se ta dva postotka ne smiju pomiješati.',
    },
    {
      id: 'v-proces', vrsta: 'otvoreni', naslov: 'Opiši proces', pokriva: ['PIG-12-008'],
      q: 'U šest do osam rečenica opiši kako je Republika Hrvatska uspostavila samostalnost i suverenitet od 1990. do 1998. godine.',
      kriteriji: ['navodi prve višestranačke izbore i Ustav iz 1990.', 'navodi referendum 1991. i odluke Sabora od 25. lipnja i 8. listopada', 'navodi Domovinski rat, međunarodno priznanje i primanje u UN 1992.', 'navodi mirnu reintegraciju dovršenu 1998.', 'povezuje događaje vremenskim i uzročnim slijedom'],
      ogledni: 'Na prvim višestranačkim izborima 1990. izabran je novi Sabor, koji je potkraj godine proglasio novi Ustav. Na referendumu 19. svibnja 1991. velika većina glasača podržala je samostalnu i suverenu Hrvatsku. Sabor je zato 25. lipnja donio Ustavnu odluku o samostalnosti, čija je primjena odgođena na tri mjeseca. Po isteku roka, 8. listopada, raskinute su državnopravne veze sa SFRJ. Hrvatska se u Domovinskom ratu branila od agresije, 15. siječnja 1992. priznale su je države Europske zajednice, a u svibnju je primljena u UN. Cjelovitost je zaokružena oslobođenjem područja 1995. i mirnom reintegracijom Podunavlja dovršenom 1998.',
    },
    {
      id: 'v-suverenitet', vrsta: 'otvoreni', naslov: 'Suverenitet i savezi', pokriva: ['PIG-12-008'],
      q: 'Učenik tvrdi: „Ulaskom u Europsku uniju Hrvatska je izgubila svaki suverenitet.” Procijeni tvrdnju s pomoću Ustava i objasni razliku između opisa i procjene.',
      kriteriji: ['navodi da je suverenitet prema Ustavu neotuđiv, nedjeljiv i neprenosiv', 'navodi da su institucijama EU povjerene određene ovlasti potrebne za članstvo, a Hrvatska sudjeluje u odlučivanju', 'navodi pravo istupanja iz saveza', 'razlikuje provjerljivu činjenicu od vrijednosnog suda o tome koliko je prijenos ovlasti dobar'],
      ogledni: 'Tvrdnja je pretjerana. Ustav određuje da je suverenitet neotuđiv, a Hrvatska je institucijama Unije povjerila ovlasti potrebne za članstvo i sama sudjeluje u njihovu radu. Zadržava i pravo istupiti iz saveza. Da su neke odluke zajedničke jest činjenica, a je li to dobro ili loše procjena je o kojoj se mišljenja razlikuju.',
    },
  ],

  kviz: [
    { q: 'Koji skup najbolje navodi obilježja države?', o: ['stanovništvo, područje, vlast i suverenitet', 'političke stranke, sindikati, mediji i tržište', 'jezik, vjera, običaji i kultura', 'Vlada, Sabor, županije i općine'], t: 0, pokriva: ['PIG-12-008'], exp: 'Država se prepoznaje po stanovništvu, području, organiziranoj vlasti i suverenitetu. Ostalo su druge pojave ili samo dio vlasti.' },
    { q: 'Što znači unutarnji suverenitet?', o: ['Država nema granica prema susjedima.', 'Država ne sklapa međunarodne ugovore.', 'Na području države nema vlasti iznad državne.', 'Svi stanovnici države moraju imati isto državljanstvo.'], t: 2, pokriva: ['PIG-12-008'], exp: 'Unutarnji suverenitet je vrhovnost državne vlasti na njezinu području.' },
    { q: 'Što je bilo presudno novo na izborima 1990.?', o: ['Prvi put su birani gradonačelnici.', 'Natjecalo se više stranaka.', 'Birači su glasovali o Uniji.', 'Glasovali su samo članovi jedne partije.'], t: 1, pokriva: ['PIG-12-008'], exp: 'Bili su to prvi višestranački izbori za Sabor, čime je napušten jednopartijski sustav.' },
    { q: 'Koji je datum proglašenja novog Ustava?', o: ['30. svibnja 1990.', '25. lipnja 1991.', '8. listopada 1991.', '22. prosinca 1990.'], t: 3, pokriva: ['PIG-12-008'], exp: 'Ustav je proglašen 22. prosinca 1990. Ostali datumi odnose se na Sabor i odluke o samostalnosti.' },
    { q: 'Što je Sabor učinio 8. listopada 1991.?', o: ['Raskinuo je državnopravne veze sa SFRJ.', 'Raspisao je prve višestranačke izbore za novi Sabor.', 'Primio je Hrvatsku u Ujedinjene narode.', 'Proglasio je kraj mirne reintegracije.'], t: 0, pokriva: ['PIG-12-008'], exp: 'Po isteku odgode od tri mjeseca Sabor je raskinuo državnopravne veze s ostalim republikama i pokrajinama.' },
    { q: 'Zašto primjena odluke od 25. lipnja nije odmah nastavljena?', o: ['Ustavni sud ju je trajno ukinuo.', 'Referendum o samostalnosti tek je trebalo održati u Hrvatskoj.', 'Dogovorena je odgoda od tri mjeseca radi pregovora.', 'Hrvatska je već bila članica UN-a.'], t: 2, pokriva: ['PIG-12-008'], exp: 'Brijunskom deklaracijom primjena je odgođena na tri mjeseca kako bi se pokušalo pronaći mirno rješenje.' },
    { q: 'Koji se događaj dogodio 15. siječnja 1992.?', o: ['U Hrvatskoj je proveden referendum o samostalnosti i suverenosti.', 'Države Europske zajednice priznale su Hrvatsku.', 'Hrvatska je postala članica Europske unije.', 'Konstituiran je višestranački Sabor.'], t: 1, pokriva: ['PIG-12-008'], exp: 'Toga su dana države članice Europske zajednice priznale Hrvatsku. U Uniju je Hrvatska ušla tek 2013.' },
    { q: 'Kako je vraćeno hrvatsko Podunavlje?', o: ['referendumom samo u Podunavlju', 'odlukom institucija Europske unije nakon primanja u članstvo 2013.', 'vojnom akcijom u svibnju 1990.', 'mirnim putem uz privremenu upravu UN-a'], t: 3, pokriva: ['PIG-12-008'], exp: 'Nakon Erdutskog sporazuma područjem je upravljao UNTAES, a reintegracija je dovršena 1998.' },
    { q: 'Koja je tvrdnja o Ustavu točna?', o: ['Zakoni moraju biti u skladu s Ustavom.', 'Uredbe imaju veću snagu od Ustava.', 'Mijenja ga Vlada svojom odlukom.', 'Vrijedi samo za državne dužnosnike.'], t: 0, pokriva: ['PIG-12-008'], exp: 'Ustav je najviši pravni akt. Obvezuje sve, a zakoni i drugi propisi moraju biti usklađeni s njim.' },
    { q: 'Koje tijelo ocjenjuje je li zakon u skladu s Ustavom?', o: ['Vlada', 'Državni zavod za statistiku', 'Ustavni sud', 'Predsjednik Republike'], t: 2, pokriva: ['PIG-12-008'], exp: 'O suglasnosti zakona s Ustavom odlučuje Ustavni sud i može ukinuti neustavan zakon.' },
    { q: 'Što pripada najvišim vrednotama ustavnog poretka?', o: ['pravo jedne stranke na vlast', 'vladavina prava i višestranački sustav', 'neograničena vlast izvršnih tijela nad sudovima', 'jednakost samo za većinski narod'], t: 1, pokriva: ['PIG-12-008'], exp: 'Članak 3. među vrednote ubraja, primjerice, slobodu, jednakost, vladavinu prava i demokratski višestranački sustav.' },
    { q: 'Što Ustav kaže o savezima s drugim državama?', o: ['Hrvatska u njih ne smije ulaziti.', 'Ulaskom prestaje hrvatski suverenitet.', 'O njima odlučuje isključivo Ustavni sud Republike.', 'Hrvatska zadržava pravo da iz njih istupi.'], t: 3, pokriva: ['PIG-12-008'], exp: 'Hrvatska se može udruživati, ali zadržava suvereno pravo odlučivati o prenesenim ovlastima i istupiti iz saveza.' },
  ],

  kartice: [
    ['država', 'politička zajednica s organiziranom vlašću nad stanovništvom na određenom području'],
    ['suverenitet', 'vrhovna vlast unutar države i neovisnost prema drugim državama'],
    ['međunarodno priznanje', 'čin kojim druge države prihvaćaju državu kao subjekt međunarodnih odnosa'],
    ['ustav', 'najviši pravni akt, koji uređuje vlast i jamči temeljna prava'],
    ['referendum', 'neposredno izjašnjavanje birača o nekom pitanju'],
    ['30. svibnja 1990.', 'konstituiran prvi višestranački Sabor; danas Dan državnosti'],
    ['19. svibnja 1991.', 'referendum o samostalnosti Hrvatske'],
    ['25. lipnja 1991.', 'Ustavna odluka o suverenosti i samostalnosti; Dan neovisnosti'],
    ['8. listopada 1991.', 'raskid državnopravnih veza sa SFRJ; Dan Hrvatskoga sabora'],
    ['15. siječnja', '1992. priznanje države; 1998. dovršena mirna reintegracija'],
    ['mirna reintegracija', 'povratak Podunavlja u hrvatski poredak bez rata, uz privremenu upravu UN-a'],
    ['Ustavni sud', 'tijelo koje ocjenjuje ustavnost zakona i odlučuje o ustavnim tužbama'],
  ],

  sazetak: [
    ['Država', 'Stanovništvo, područje, vlast i **suverenitet**. Priznanje drugih država učvršćuje njezin međunarodni položaj.'],
    ['1990.', 'Prvi višestranački izbori, Sabor 30. svibnja i Ustav 22. prosinca.'],
    ['1991.', 'Referendum 19. svibnja, Ustavna odluka 25. lipnja, odgoda od tri mjeseca i raskid veza 8. listopada.'],
    ['1992. – 1998.', 'Priznanje 15. siječnja 1992., UN 22. svibnja 1992., Domovinski rat do 1995., mirna reintegracija dovršena 15. siječnja 1998.'],
    ['Ustav', 'Najviši pravni akt. Vlast pripada narodu, dijeli se na zakonodavnu, izvršnu i sudbenu, a ustavnost nadzire **Ustavni sud**.'],
  ],

  ciljevi: [
    ['Navodim obilježja države i objašnjavam suverenitet na primjeru.', ['PIG-12-008']],
    ['Opisujem proces uspostave samostalnosti i suvereniteta od 1990. do 1998. pravim redoslijedom.', ['PIG-12-008']],
    ['Razlikujem referendum, odluke Sabora i međunarodno priznanje.', ['PIG-12-008']],
    ['Objašnjavam ulogu Ustava i Ustavnog suda.', ['PIG-12-008']],
  ],

  provjera: {
    datum: '2026-12-26',
    izvori: [
      ['Ustav Republike Hrvatske, pročišćeni tekst', 'https://www.zakon.hr/z/94/ustav-republike-hrvatske'],
      ['Ustavna odluka o suverenosti i samostalnosti, NN 31/91', 'https://narodne-novine.nn.hr/clanci/sluzbeni/1991_06_31_872.html'],
      ['Odluka Sabora od 8. listopada 1991., NN 53/91', 'https://narodne-novine.nn.hr/clanci/sluzbeni/full/1991_10_53_1265.html'],
      ['Zakon o blagdanima, spomendanima i neradnim danima, NN 110/19, 72/25', 'https://www.zakon.hr/z/372/zakon-o-blagdanima'],
      ['Hrvatski sabor: referendum 19. svibnja 1991.', 'https://sabor.hr/en/about-parliament/history/important-dates/19-may-croatian-independence-referendum'],
      ['Hrvatski sabor: priznanje i mirna reintegracija', 'https://www.sabor.hr/en/press/news/croatia-observing-anniversaries-international-recognition-and-peaceful-reintegration-its'],
      ['Informator: konstituiranje Sabora i izbori 1990.', 'https://informator.hr/strucni-clanci-vremeplov/vremeplov-dan-hrvatskog-sabora-30-svibnja-1990'],
      ['Informator: Ustav od 22. prosinca 1990.', 'https://informator.hr/strucni-clanci-vremeplov/vremeplov-bozicni-ustav-22-prosinca-1990'],
      ['UN: UNTAES', 'https://peacekeeping.un.org/en/mission/past/untaes_e.htm'],
      ['MVEP: članstvo u UN-u', 'https://mvep.gov.hr/33-years-of-croatia-s-un-membership/275362'],
      ['Europska unija: Hrvatska', 'https://european-union.europa.eu/principles-countries-history/eu-countries/croatia_en'],
    ],
  },
}

export default poglavlje
