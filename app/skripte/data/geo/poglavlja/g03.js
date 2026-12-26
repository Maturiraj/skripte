import { graniceploca, krskiOblici } from '../crtezi.js'

export default {
  id: "g03", broj: 3, kategorija: "Prostorne organizacije i procesi", potpodrucje: "Reljef", katalog: "2.1", trajanje: 40,
  naslov: "Reljef na Zemlji", velikiNaslov: ["Reljef", "na Zemlji"],
  podnaslov: "Geološka prošlost, stijene, ploče i procesi koji oblikuju površinu.",
  oznake: ["geološka razdoblja", "stijene", "ploče", "potresi", "krš"],
  gradivo: [
    ["Geološka razdoblja", 4,
      { p: "Zemlja je stara oko **4,6 milijardi godina**. Najveće su jedinice **eoni**, zatim **ere**, **periodi** i **epohe**." },
      { crta: [["prije 541 mil. g.", "Pretkambrij", "Hadij, arhaik i proterozoik: oko 88 % Zemljine prošlosti. Prvi jednostavni oblici života."], ["541–252", "Paleozoik", "Kambrij, ordovicij, silur, devon, karbon, perm. Kaledonska i hercinska orogeneza. Na kraju perma **najveće izumiranje**."], ["252–66", "Mezozoik", "Trijas, jura, kreda. Raspad Pangeje, dinosauri, taloženje vapnenaca današnjega krša."], ["66–danas", "Kenozoik", "Paleogen, neogen, kvartar. **Alpska orogeneza**, razvoj sisavaca i čovjeka."]] },
      { tablica: [["Period", "Epohe (od starije)"], ["Paleogen", "paleocen, eocen, oligocen"], ["Neogen", "miocen, pliocen"], ["Kvartar", "**pleistocen** (ledeno doba), **holocen** (danas)"]] }],
    ["Starost stijena i fosili", 2,
      { redovi: [["Relativna starost", "Redoslijed slojeva (mlađi su iznad starijih ako slojevi nisu poremećeni) i **provodni fosili**."], ["Apsolutna starost", "Radiometrijske metode mjere raspad izotopa. **Uranij-olovo** za vrlo stare stijene, **ugljik ¹⁴C** (poluraspad 5730 godina) za organske ostatke do oko 50 000 godina."], ["Fosili", "Nastaju kad se organizam brzo prekrije sedimentom pa mu tvrde dijelove zamijene minerali."]] }],
    ["Stijene", 3,
      { tablica: [["Vrsta", "Nastanak", "Primjeri", "Uporaba"], ["**Magmatske**", "hlađenjem magme ili lave", "granit, gabro, bazalt, andezit", "gradnja, ceste"], ["**Sedimentne**", "taloženjem i očvršćivanjem", "vapnenac, dolomit, pješčenjak, lapor, ugljen", "cement, vapno, gradnja"], ["**Metamorfne**", "preobrazbom pod tlakom i temperaturom", "mramor (od vapnenca), gnajs, škriljevac", "ukrasni kamen"]] },
      { p: "Strukturni oblici: **slojevi**, **bore** (antiklinala je izbočena, sinklinala udubljena), **rasjedi** i **navlake**." }],
    ["Tektonika ploča, vulkani i potresi", 5,
      { redovi: [["Razmicanje", "Nastaje nova kora: srednjooceanski hrptovi, Istočnoafrički tektonski jarak."], ["Primicanje", "**Subdukcija** oceanske ploče stvara dubokomorski jarak i vulkane; **sudar** dviju kontinentskih ploča nabire gorja (Himalaja)."], ["Smicanje", "Ploče klize jedna uz drugu: rasjed San Andreas."]] },
      { kljuc: ["Potres", "**Hipocentar** je mjesto nastanka u unutrašnjosti, a **epicentar** točka na površini iznad njega. **Richterova ljestvica** izražava magnitudu, odnosno oslobođenu energiju. **Mercalli-Cancani-Siebergova** opisuje učinke."] },
      { p: "Najviše je potresa i vulkana uz granice ploča: **Pacifički vatreni prsten** i mediteransko-himalajski pojas. Potres na morskom dnu može izazvati **cunami**, koji je na pučini nizak, a raste prema plitkoj obali. Hrvatska: Zagreb (22. ožujka 2020.) i Petrinja (29. prosinca 2020.)." },
      { crtez: graniceploca }],
    ["Egzogeni procesi i oblici", 5,
      { tablica: [["Proces", "Uzročnik", "Oblici"], ["**Fluvijalni**", "tekuća voda", "V-dolina, meandar, naplavna ravnica, riječna terasa, delta"], ["**Krški (korozija)**", "otapanje vapnenca", "škrape, ponikve, uvale, polja, špilje i jame"], ["**Marinski (abrazija)**", "valovi", "klif, abrazijska terasa, ostjenjak"], ["**Glacijalni (egzaracija)**", "led", "cirk, U-dolina (valov), morena, fjord"], ["**Eolski**", "vjetar", "dine (akumulacija), gur (korazija), les ili prapor"], ["**Padinski**", "gravitacija i voda", "klizište, odron, sipar, jaruga"], ["**Biogeni**", "organizmi", "koraljni greben, atol"], ["**Antropogeni**", "čovjek", "kamenolom, terase, nasip"]] },
      { savjet: ["Formula za reljefne oblike", "Napiši **naziv oblika + proces + kako djeluje**: „Gur nastaje korazijom: vjetar nošenim pijeskom jače troši donji dio stijene.”"] },
      { crtez: krskiOblici }],
    ["Reljef Hrvatske i naseljenost", 2,
      { mreza: [["NIZINE", "Panonska Hrvatska", "Naplavne ravnice i praporni ravnjaci: plodna tla, promet, gusta naseljenost."], ["KRŠ", "Gorska i Primorska Hrvatska", "Propusni vapnenac, malo površinske vode; život je vezan uz **krška polja**."], ["OBALA", "Dalmatinski tip", "Otoci i kanali usporedni s obalom nastali potapanjem reljefa."], ["VRH", "Dinara 1831 m", "Najviši vrh Hrvatske."]] }],
  ],
  greske: ["**Hipocentar** je u dubini, a **epicentar** na površini.", "**U-dolina** je ledenjačka, **V-dolina** riječna.", "**Abrazija** je rad valova, **korazija** rad vjetra s pijeskom, a **korozija** kemijsko otapanje."],
  bilo: [["2025./26., 1. rok", "Određivanje starosti Zemlje, istočnoafrički rasjed, epicentar i hipocentar, uzrok potresa i cunamija, marinski oblici."], ["2025./26., 2. rok", "Metoda ugljika, izumiranje na prijelazu iz perma u trijas, svojstva cunamija, procesi u meandru."], ["2024./25., 1. rok", "Gur i korazija, krško polje, tip otoka."]],
  primjeri: [
    { tip: "Višestruki izbor", bod: "1 bod", q: "Koja je stijena nastala preobrazbom vapnenca?", opts: ["mramor", "bazalt", "pješčenjak", "granit"], a: "Mramor je **metamorfna** stijena nastala od vapnenca." },
    { tip: "Kratki odgovor", bod: "1 bod", q: "Kako se naziva točka na površini Zemlje u kojoj se potres najjače osjeti?", a: "**Epicentar.**" },
    { tip: "Produženi odgovor", bod: "3 boda", q: "Objasni nastanak meandra i procese na njegovim obalama.", a: "Meandar je **zavoj rijeke** u području maloga pada. Na **vanjskoj** obali voda je brža pa prevladava **bočna erozija**. Na **unutarnjoj** je sporija pa se materijal taloži, odnosno prevladava **akumulacija**." },
  ],
  zapamti: ["Eon → era → period → epoha; danas: **holocen**", "**Alpska orogeneza** = kenozoik", "Magmatske, sedimentne, metamorfne stijene", "Hipocentar **dolje**, epicentar **gore**", "Abrazija = valovi, korazija = vjetar, korozija = krš, egzaracija = led"],
  prikazi: [
    { crtez: { naslov: "Presjek: gdje nastaje potres", kod: '<rect x="0" y="110" width="640" height="170" fill="#11222F"/><path d="M0 110 H300 L330 100 H640" stroke="#2DD4BF" stroke-width="4" fill="none"/><line x1="300" y1="110" x2="390" y2="280" stroke="#F59E0B" stroke-width="3" stroke-dasharray="8 5"/><circle cx="350" cy="205" r="9" fill="#F87171"/><g fill="none" stroke="#F87171" opacity=".6"><circle cx="350" cy="205" r="30"/><circle cx="350" cy="205" r="55"/><circle cx="350" cy="205" r="80"/></g><line x1="350" y1="205" x2="350" y2="100" stroke="#E0F2FE" stroke-dasharray="3 4"/><circle cx="350" cy="100" r="7" fill="#7DD3FC"/><g fill="#E0F2FE" font-size="16" font-family="sans-serif"><text x="365" y="85">1</text><text x="372" y="211">2</text><text x="235" y="170">3</text></g>' } },
    { pitanje: ["Imenuj dijelove označene brojevima 1, 2 i 3.", "**1** epicentar, **2** hipocentar (žarište), **3** rasjed (rasjedna ploha)."] },
    { crtez: { naslov: "Dva oblika dolina u poprečnom presjeku", h: 220, kod: '<path d="M20 40 L150 180 L280 40" fill="none" stroke="#38BDF8" stroke-width="5"/><path d="M360 40 C375 170 390 180 490 180 C590 180 605 170 620 40" fill="none" stroke="#A7D8E8" stroke-width="5"/><g fill="#E0F2FE" font-size="18" font-family="sans-serif"><text x="143" y="210">A</text><text x="483" y="210">B</text></g>' } },
    { pitanje: ["Koji je proces oblikovao dolinu A, a koji dolinu B?", "**A:** V-dolina, fluvijalna (riječna) erozija. **B:** U-dolina ili valov, ledenjačka erozija (egzaracija)."] },
    { crtez: { naslov: "Shematski profil Hrvatske od nizine prema Jadranu", w: 640, h: 200, kod: `
<path d="M25 153L77 147L122 153L176 131L216 138L260 104L286 115L340 61L362 80L394 57L435 121L474 111L518 153V180H25Z" fill="#204866" stroke="#38bdf8" stroke-width="2"/>
<path d="M518 153H615V180H518Z" fill="#126781"/>
<path d="M209 45V180M482 45V180" stroke="#86a8b8" stroke-dasharray="4 5"/>
<g fill="#e1f3fb" font-size="16"><text x="50" y="40">Panonska nizina</text><text x="245" y="40">Dinarsko gorje i krš</text><text x="490" y="40">Jadran</text></g>
<g fill="#b9d1db" font-size="13"><text x="25" y="195">Shematski profil, bez mjerila</text></g>
    ` } },
    { pitanje: ["Na profilu usporedi Gorsku i Panonsku Hrvatsku. U kojoj očekuješ veće povezane ratarske površine i zašto?", "U **Panonskoj Hrvatskoj**, zbog većega udjela nizina i širokih ravnica. U Gorskoj Hrvatskoj visine, nagibi i krški reljef ograničavaju površine pogodne za obradu."] },
    { shema: { naslov: "Kako prepoznati krške oblike", cvorovi: [
      ["↘", "Škrape", "Plitki žljebovi u stijeni nastaju djelovanjem vode na površini."],
      ["▽", "Ponikva", "Zatvoreno udubljenje vidljivo u tlocrtu i u presjeku."],
      ["→", "Polje u kršu", "Velika zaravnjena udolina s ravnim dnom. Može periodično plaviti."],
      ["↓", "Jama i špilja", "Jama je pretežito okomita, a špilja ima pretežito vodoravne ili kose prolaze."],
    ] } },
    { pitanje: ["Dodatna kartografska vježba. Izohipse su na prvoj padini gušće, a zadana je ista ekvidistanca. Što zaključuješ?", "**Prva padina je strmija**. Ekvidistanca je visinska razlika između susjednih izohipsa. Ista se razlika ondje ostvaruje na manjoj vodoravnoj udaljenosti."] },
  ],
  razvrstaj: { pitanje: "Endogeni ili egzogeni proces?", kategorije: ["Endogeni", "Egzogeni"], primjeri: [["Nastanak vulkana", 0, "Pokreće ga unutarnja toplina Zemlje."], ["Korozija vapnenca", 1, "Otapanje na površini i u podzemlju djelovanjem vode."], ["Nabiranje Himalaje", 0, "Sudar litosfernih ploča."], ["Oblikovanje klifa", 1, "Rad valova: abrazija."], ["Otvaranje Istočnoafričkoga jarka", 0, "Razmicanje ploča."], ["Nastanak dine", 1, "Vjetar prenosi i taloži pijesak."], ["Klizište", 1, "Padinski proces."]] },
  kartice: [["🌋", "Endogeni procesi", "Procesi pokretani unutarnjom energijom Zemlje: tektonika, vulkanizam."], ["🌬", "Egzogeni procesi", "Procesi pokretani Sunčevom energijom i gravitacijom: voda, vjetar, led."], ["⬇️", "Subdukcija", "Podvlačenje oceanske ploče pod drugu ploču."], ["⛰", "Orogeneza", "Proces nastanka gorskih lanaca."], ["🎯", "Epicentar", "Točka na površini točno iznad hipocentra."], ["💧", "Korozija", "Kemijsko otapanje topljivih stijena; stvara krš."], ["🌊", "Abrazija", "Razaranje obale radom valova."], ["🧊", "Egzaracija", "Ledenjačka erozija."], ["🏜", "Korazija", "Brušenje stijena česticama koje nosi vjetar."], ["🟤", "Prapor (les)", "Rahli eolski sediment, osnova plodnih tala na istoku Hrvatske."], ["📐", "Rasjed", "Pukotina uz koju su se blokovi stijena pomaknuli."]],
  scenariji: [
    ["Znanstvenici pronalaze ostatke drvenoga ognjišta stare oko 8000 godina.", "Kojom će metodom odrediti starost?", ["metodom ugljika ¹⁴C", "metodom uranij-olovo", "metodom kalij-argon", "Richterovom ljestvicom"], "Riječ je o mladoj organskoj tvari."],
    ["Nakon snažnoga podmorskog potresa more se naglo povuče s plaže.", "Koju pojavu treba očekivati?", ["cunami", "tropsku ciklonu", "plimu mrtvih voda", "olujni uspor"], "Povlačenje mora često prethodi dolasku vala cunamija."],
    ["U krškom kraju njive i kuće smještene su uz rub prostrane zaravnjene udubine s ponornicom.", "O kojem je reljefnom obliku riječ?", ["krškom polju", "ponikvi", "cirku", "delti"], "Polja imaju tlo i vodu pa su najnaseljeniji dio krša."],
    ["Na obali se strma stijena povlači prema kopnu, a u podnožju ostaje blago nagnuta zaravan.", "Koji su oblici opisani?", ["klif i abrazijska terasa", "gur i dina", "valov i morena", "meandar i mrtvaja"], "Oba nastaju abrazijom."],
  ],
  drill: [["Danas živimo u epohi:", ["holocen", "pleistocen", "miocen", "pliocen"], "Holocen."], ["Dinosauri su izumrli na kraju:", ["krede", "perma", "trijasa", "neogena"], "Krede, prije 66 milijuna godina."], ["Bazalt je stijena:", ["magmatska", "sedimentna", "metamorfna", "organogena"], "Magmatska, izljevna."], ["San Andreas primjer je:", ["smicanja", "razmicanja", "subdukcije", "sudara"], "Ploče klize jedna uz drugu."], ["Fjord je potopljena:", ["ledenjačka dolina", "riječna dolina", "ponikva", "sinklinala"], "Ledenjačka dolina."], ["Izbočeni dio bore:", ["antiklinala", "sinklinala", "rasjed", "navlaka"], "Antiklinala."], ["Magnituda se izražava ljestvicom:", ["Richterovom", "Beaufortovom", "Mohsovom", "Celzijevom"], "Richterovom."], ["Hrvatski krš izgrađen je uglavnom od:", ["vapnenca i dolomita", "granita", "bazalta", "gnajsa"], "Karbonatne stijene."], ["Himalaja nastaje:", ["sudarom kontinentskih ploča", "razmicanjem", "smicanjem", "abrazijom"], "Indijska i Euroazijska ploča."]],
  parovi: [["Meandar", "zavoj rijeke"], ["Cirk", "ledenjačko udubljenje"], ["Klif", "strma obala"], ["Dina", "nakupina pijeska"], ["Ponikva", "ljevkasto krško udubljenje"], ["Delta", "ušće s nanosom"], ["Morena", "nanos ledenjaka"], ["Atol", "prstenasti koraljni greben"]],
  kviz: [
    ["Razdoblja", "Koja je orogeneza stvorila Alpe i Dinaride?", ["alpska", "hercinska", "kaledonska", "pretkambrijska"], "Događala se u kenozoiku."],
    ["Stijene", "Koja se stijena najviše iskorištava za proizvodnju cementa?", ["lapor i vapnenac", "granit", "bazalt", "gnajs"], "To su sedimentne karbonatne stijene."],
    ["Ploče", "Zašto na granici subdukcije ima mnogo vulkana?", ["podvučena ploča uzrokuje taljenje u plaštu", "ploče miruju", "nema potresa", "led tali stijene"], "Voda iz podvučene ploče snižava talište stijena plašta."],
    ["Potresi", "Što izražava magnituda potresa?", ["oslobođenu energiju", "broj žrtava", "udaljenost od mora", "starost stijena"], "Učinke opisuje intenzitet."],
    ["Krš", "Koja je voda agresivnija prema vapnencu?", ["voda s otopljenim CO₂", "destilirana topla voda bez CO₂", "led", "vodena para"], "Ugljična kiselina otapa kalcijev karbonat."],
    ["Glacijalni reljef", "Koji je oblik nastao akumulacijom ledenjaka?", ["morena", "cirk", "valov", "fjord"], "Ostali su nastali erozijom ili njezinim potapanjem."],
    ["Geološko vrijeme", "Kada se dogodilo najveće izumiranje vrsta?", ["na prijelazu iz perma u trijas", "na prijelazu iz neogena u kvartar", "u holocenu", "u kambriju"], "Nestala je velika većina morskih vrsta."],
    ["Naseljenost", "Zašto su naplavne ravnice gusto naseljene unatoč poplavama?", ["imaju plodno tlo i vodu te su povoljne za promet", "imaju strme padine", "nemaju tla", "hladnije su od planina"], "Prirodne prednosti nadmašuju opasnost."],
    ["Cunami", "Što se povećava približavanjem cunamija obali?", ["visina vala", "dubina mora", "brzina vala", "udaljenost od epicentra"], "Val usporava, a visina mu raste."],
  ],
  checkpoint: ["Poredam ere, periode i epohe", "Razlikujem tri vrste stijena i navodim primjere", "Razlikujem relativnu i apsolutnu starost", "Objašnjavam tri vrste granica ploča", "Razlikujem hipocentar i epicentar", "Povezujem egzogene procese s oblicima", "Objašnjavam utjecaj reljefa na naseljenost"],
}
