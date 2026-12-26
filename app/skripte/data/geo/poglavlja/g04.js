import { toplinskiPojasi } from '../crtezi.js'

export default {
  id: "g04", broj: 4, kategorija: "Prostorne organizacije i procesi", potpodrucje: "Klima", katalog: "2.2 (1)", trajanje: 40,
  naslov: "Atmosfera, vrijeme i klima", velikiNaslov: ["Atmosfera,", "vrijeme i klima"],
  podnaslov: "Od temperature i tlaka do ciklona, monsuna i čitanja sinoptičke karte.",
  oznake: ["tlak", "vjetar", "ciklona", "fronte", "klimatski dijagram"],
  gradivo: [
    ["Klimatski elementi i modifikatori", 4,
      { p: "**Vrijeme** je trenutačno stanje atmosfere, a **klima** prosječno stanje u razdoblju od najmanje **30 godina**." },
      { tablica: [["Element", "Jedinica", "Uređaj", "Pravilo"], ["Temperatura", "°C", "termometar", "pada u prosjeku **0,65 °C na 100 m** visine"], ["Tlak zraka", "hPa", "barometar", "pada s visinom; prosjek na moru **1013 hPa**"], ["Vjetar", "m/s, bofori", "anemometar, vjetrulja", "puše od **višega prema nižem** tlaku"], ["Relativna vlaga", "%", "higrometar", "**topliji zrak može primiti više pare**"], ["Padaline", "mm (l/m²)", "kišomjer", "nastaju hlađenjem zraka pri **izdizanju**"], ["Naoblaka", "osmine neba", "opažanje", "smanjuje dnevne razlike temperature"]] },
      { redovi: [["Geografska širina", "Što je veća, manji je kut upada Sunčevih zraka i niža je temperatura."], ["Nadmorska visina", "Viši su krajevi hladniji."], ["Kopno i more", "More se sporije grije i hladi: **maritimnost** daje male, a **kontinentalnost** velike amplitude."], ["Reljef", "Planine zaustavljaju vlagu: privjetrina je kišna, zavjetrina suha."], ["Morske struje", "Topla Golfska struja ublažava zime Zapadne i Sjeverne Europe; hladne struje pridonose suhoći obala (Atacama, Namib)."]] },
      { kljuc: ["Računski zadatak", "Na 1000 m je 12 °C. Kolika je temperatura na 200 m? Razlika je 800 m = 8 × 0,65 = 5,2 °C. Niže je toplije pa je rezultat **17,2 °C**. Uvijek napiši jedinicu!"] }],
    ["Padaline", 2,
      { mreza: [["KONVEKCIJSKE", "Zagrijavanje tla", "Topli se zrak diže: popodnevni pljuskovi uz ekvator i ljeti u unutrašnjosti."], ["OROGRAFSKE", "Prepreka", "Zrak se diže uz planinu: Gorski kotar je najkišniji dio Hrvatske."], ["FRONTALNE", "Sudar zračnih masa", "Topli zrak se diže iznad hladnoga."]] },
      { p: "U Hrvatskoj količina padalina raste od obale prema gorju, a zatim pada prema istoku. Najmanje ih je na **pučinskim otocima** i na **krajnjem istoku**." }],
    ["Opća cirkulacija i vjetrovi", 4,
      { redovi: [["Ekvatorski minimum", "Snažno zagrijavanje, izdizanje zraka, svakodnevne kiše."], ["Suptropski maksimum", "Oko 30° širine zrak se spušta: vedro i suho, najveće pustinje."], ["Pasati", "Stalni vjetrovi od suptropskog maksimuma prema ekvatoru: **sjeveroistočni** na sjevernoj, **jugoistočni** na južnoj polutki."], ["Zapadni vjetrovi", "Prevladavaju u umjerenim širinama."], ["Coriolisova sila", "Skreće gibanja udesno na sjevernoj, a ulijevo na južnoj polutki."]] },
      { kljuc: ["Monsun", "Ljeti je azijsko kopno toplije (nizak tlak) pa vjetar puše **s mora i donosi kišu**. Zimi je kopno hladno (visok tlak) pa puše **s kopna i suh** je. Ljetni jugozapadni monsun nastaje od jugoistočnoga pasata koji prijeđe ekvator i skrene."] },
      { p: "Lokalni vjetrovi: **bura** (hladna i mahovita, sa sjeveroistoka), **jugo** (toplo i vlažno, s jugoistoka), **zmorac** (danju s mora) i **kopnenjak** (noću s kopna), **maestral** (ljeti sa sjeverozapada)." }],
    ["Ciklone, anticiklone i fronte", 4,
      { tablica: [["", "Ciklona", "Anticiklona"], ["Tlak u središtu", "**nizak** (N)", "**visok** (V)"], ["Kretanje zraka", "prema središtu i **uvis**", "**spušta se** i struji prema rubovima"], ["Smjer (sjeverna polutka)", "obrnuto od kazaljke na satu", "u smjeru kazaljke na satu"], ["Vrijeme", "oblačno, padaline, vjetar", "vedro; zimi magla i hladnoća u kotlinama"]] },
      { redovi: [["Topla fronta", "Topli zrak polako klizi iznad hladnoga: dugotrajna, umjerena kiša. Oznaka: **polukrugovi**."], ["Hladna fronta", "Hladni zrak prodire pod topli: pljuskovi, grmljavina, pad temperature. Oznaka: **trokuti**."], ["Okludirana fronta", "Hladna sustigne toplu. Oznaka: **polukrugovi i trokuti** zajedno."], ["Tropska ciklona", "Nastaje nad morem toplijim od oko **26,5 °C**. Uragan (Atlantik), tajfun (zapadni Pacifik), ciklon (Indijski ocean). Slabi nad kopnom."]] }],
    ["Tipovi klima", 4,
      { tablica: [["Köppen", "Naziv", "Prepoznaj po"], ["**Af**", "prašumska", "cijele godine oko 25 °C i mnogo kiše"], ["**Aw**", "savanska", "vruće, izrazito suho doba godine"], ["**BWh / BWk**", "vruća / hladna pustinjska", "vrlo malo padalina"], ["**Csa**", "sredozemna, vruće ljeto", "**suho ljeto**, blaga i kišna zima"], ["**Cfa / Cfb**", "umjereno topla vlažna, vruće / toplo ljeto", "kiša cijele godine; najtopliji mjesec iznad / ispod 22 °C"], ["**Df**", "snježno-šumska", "najhladniji mjesec ispod −3 °C"], ["**ET / EF**", "tundra / vječni mraz", "najtopliji mjesec ispod 10 / ispod 0 °C"]] },
      { savjet: ["Koja je polutka?", "Najviše temperature u **VI.–VIII.** mjesecu znače sjevernu, a u **XII.–II.** južnu polutku."] },
      { crtez: toplinskiPojasi }],
  ],
  greske: ["U ciklonama se zrak **izdiže**, a u anticiklonama **spušta**.", "Vjetar se naziva po strani **s koje** puše: bura je sjeveroistočni vjetar.", "Ujutro je relativna vlaga najveća jer je zrak **najhladniji**, a ne zato što je para nastala noću."],
  bilo: [["2025./26., 1. rok", "Padaline u Hrvatskoj, utjecaj Golfske struje, ishodišni vjetar monsuna."], ["2025./26., 2. rok", "Strujanje u ciklonama i anticiklonama, računanje temperature na Sljemenu i u Zagrebu."], ["2024./25., 1. rok", "Obilježja ciklone, naziv i smjer bure sa sinoptičke karte."]],
  primjeri: [
    { tip: "Višestruki izbor", bod: "1 bod", q: "Kakvo vrijeme najčešće donosi hladna fronta?", opts: ["pljuskove i pad temperature", "višednevnu maglu", "suho i vruće vrijeme", "slabu kišu i zatopljenje"], a: "Hladni zrak naglo podiže topli pa nastaju razvijeni oblaci i pljuskovi." },
    { tip: "Kratki odgovor", bod: "1 bod", q: "Na 500 m nadmorske visine izmjereno je 15 °C. Kolika se temperatura očekuje na 1500 m?", a: "1000 m = 10 × 0,65 = 6,5 °C manje, dakle **8,5 °C**." },
    { tip: "Produženi odgovor", bod: "3 boda", q: "Objasni zašto na obali danju puše zmorac, a noću kopnenjak.", a: "**Danju** se kopno brže zagrije, tlak je nad njim niži i zrak struji s mora. **Noću** se kopno brže ohladi, tlak je nad njim viši i zrak struji prema moru. **Uzrok** je različita brzina zagrijavanja i hlađenja kopna i mora." },
  ],
  zapamti: ["**0,65 °C na 100 m**", "Vjetar: od **V** prema **N** tlaku", "Ciklona: **N, uvis, kiša**; anticiklona: **V, dolje, vedro**", "Trokuti = **hladna**, polukrugovi = **topla** fronta", "Csa = **suho ljeto**"],
  prikazi: [
    { klima: { naslov: "Klimatski dijagram A (zaokružene vrijednosti)", t: [8, 8, 11, 15, 20, 24, 27, 26, 22, 17, 13, 9], p: [75, 65, 65, 60, 55, 45, 25, 40, 75, 80, 110, 95] } },
    { pitanje: ["Kojem tipu klime pripada dijagram A i po čemu to zaključuješ?", "**Csa**, sredozemna klima s vrućim ljetom: najtopliji je mjesec iznad 22 °C, ljeto je suho, a najviše padalina ima u hladnijem dijelu godine."] },
    { klima: { naslov: "Klimatski dijagram B (zaokružene vrijednosti)", t: [1, 3, 7, 12, 17, 20, 22, 21, 17, 12, 7, 2], p: [45, 45, 50, 60, 80, 95, 80, 85, 90, 80, 80, 60] } },
    { pitanje: ["Usporedi godišnju amplitudu temperature i raspored padalina na dijagramima A i B.", "**A:** 27 − 8 = 19 °C, maksimum padalina u hladnijem dijelu godine. **B:** 22 − 1 = 21 °C, više padalina u toplijem dijelu godine. B pokazuje kontinentalnija obilježja."] },
    { crtez: { naslov: "Strujanje zraka u dvama sustavima (sjeverna polutka)", kod: '<g fill="none" stroke="#38BDF8" stroke-width="2"><ellipse cx="160" cy="120" rx="120" ry="78"/><ellipse cx="160" cy="120" rx="75" ry="48"/></g><g fill="none" stroke="#F59E0B" stroke-width="2"><ellipse cx="480" cy="120" rx="120" ry="78"/><ellipse cx="480" cy="120" rx="75" ry="48"/></g><g fill="#E0F2FE" font-family="sans-serif"><text x="150" y="128" font-size="24">1</text><text x="472" y="128" font-size="24">2</text><g font-size="12"><text x="132" y="68">1000</text><text x="132" y="38">1005</text><text x="452" y="68">1030</text><text x="452" y="38">1025</text></g></g><g fill="none" stroke="#F87171" stroke-width="3"><path d="M270 180 L225 150"/><path d="M50 60 L95 90"/><path d="M425 90 L380 60"/><path d="M535 150 L580 180"/></g><g fill="#F87171"><path d="M219 146 l12 0 l-5 9z"/><path d="M101 94 l-12 0 l5 -9z"/><path d="M374 56 l12 0 l-5 9z"/><path d="M586 184 l-12 0 l5 -9z"/></g>' } },
    { pitanje: ["Koji je broj ciklona, a koji anticiklona? Objasni pomoću vrijednosti tlaka.", "**1** je ciklona jer tlak pada prema središtu (1005 → 1000 hPa), a **2** anticiklona jer raste prema središtu (1025 → 1030 hPa). Strelice pokazuju strujanje prema središtu ciklone i od središta anticiklone."] },
    { shema: { naslov: "Tri pojasa cirkulacije na sjevernoj polutci", cvorovi: [
      ["0°–30°", "Hadleyjeva ćelija", "Zrak se uzdiže oko ekvatora. U prizemlju prema ekvatoru pušu sjeveroistočni pasati."],
      ["30°–60°", "Ferrelova ćelija", "U umjerenim širinama prevladavaju zapadnjaci. Vrijeme često oblikuju ciklone i fronte."],
      ["60°–90°", "Polarna ćelija", "U prizemlju prema nižim širinama pušu polarni istočnjaci."],
    ] } },
    { crtez: { naslov: "Topla fronta", w: 720, h: 205, kod: `
        <defs>
          <marker id="froArrRed" markerWidth="9" markerHeight="7" refX="8" refY="3.5" orient="auto"><path d="M0,0 L0,7 L9,3.5 z" fill="#ff9191"/></marker>
        </defs>
        <!-- Ground line -->
        <line x1="20" y1="180" x2="700" y2="180" stroke="#a9bcc4" stroke-width="2"/>
        <g>
          <!-- Hladan zrak (desno) -->
          <polygon points="400,180 700,180 700,100 500,140 430,170" fill="rgba(2,136,209,.25)" stroke="rgba(2,136,209,.4)" stroke-width="1"/>
          <text x="620" y="160" font-family="Lora,serif" font-size="11" fill="#69cafa" font-weight="600">HLADNA MASA</text>
          <!-- Topli zrak (lijevo, diže se preko hladnog) -->
          <polygon points="20,180 400,180 430,170 500,140 600,100 700,80 700,20 20,20" fill="rgba(198,40,40,.15)" stroke="rgba(198,40,40,.3)" stroke-width="1"/>
          <text x="200" y="100" font-family="Lora,serif" font-size="11" fill="#ff9191" font-weight="600">TOPLA MASA</text>
          <!-- Stratusni oblaci iznad nagiba -->
          <ellipse cx="470" cy="80" rx="40" ry="12" fill="rgba(180,200,220,.5)"/>
          <ellipse cx="540" cy="70" rx="35" ry="10" fill="rgba(180,200,220,.5)"/>
          <ellipse cx="600" cy="60" rx="32" ry="9" fill="rgba(180,200,220,.5)"/>
          <!-- Kiša -->
          <g opacity="0.7">
            <line x1="460" y1="95" x2="457" y2="120" stroke="#69cafa" stroke-width="1"/>
            <line x1="495" y1="95" x2="492" y2="125" stroke="#69cafa" stroke-width="1"/>
            <line x1="525" y1="85" x2="522" y2="130" stroke="#69cafa" stroke-width="1"/>
            <line x1="555" y1="80" x2="552" y2="135" stroke="#69cafa" stroke-width="1"/>
            <line x1="585" y1="72" x2="582" y2="140" stroke="#69cafa" stroke-width="1"/>
            <line x1="615" y1="70" x2="612" y2="150" stroke="#69cafa" stroke-width="1"/>
          </g>
          <text x="540" y="50" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#81C784" font-style="italic">dugotrajna kiša · mali nagib</text>
          <!-- Smjer -->
          <line x1="100" y1="195" x2="160" y2="195" stroke="#ff9191" stroke-width="2.5" marker-end="url(#froArrRed)"/>
          <text x="130" y="185" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#ff9191">smjer</text>
        </g>
    ` } },
    { crtez: { naslov: "Hladna fronta", w: 720, h: 205, kod: `
        <defs>
          <marker id="froArrBlue" markerWidth="9" markerHeight="7" refX="8" refY="3.5" orient="auto"><path d="M0,0 L0,7 L9,3.5 z" fill="#69cafa"/></marker>
        </defs>
        <!-- Ground line -->
        <line x1="20" y1="180" x2="700" y2="180" stroke="#a9bcc4" stroke-width="2"/>
        <g>
          <!-- Topli zrak (desno, koji biva istisnut) -->
          <polygon points="350,180 700,180 700,20 380,20" fill="rgba(198,40,40,.15)" stroke="rgba(198,40,40,.3)" stroke-width="1"/>
          <text x="540" y="100" font-family="Lora,serif" font-size="11" fill="#ff9191" font-weight="600">TOPLA MASA</text>
          <!-- Hladan zrak (lijevo, nagli nagib) -->
          <polygon points="20,180 350,180 380,20 20,20" fill="rgba(2,136,209,.25)" stroke="rgba(2,136,209,.4)" stroke-width="1.5"/>
          <text x="180" y="100" font-family="Lora,serif" font-size="11" fill="#69cafa" font-weight="600">HLADNA MASA</text>
          <!-- Cumulonimbus (veliki okomiti oblak na granici) -->
          <ellipse cx="380" cy="40" rx="45" ry="22" fill="rgba(180,200,220,.7)"/>
          <ellipse cx="360" cy="70" rx="45" ry="20" fill="rgba(180,200,220,.6)"/>
          <ellipse cx="345" cy="105" rx="40" ry="20" fill="rgba(180,200,220,.5)"/>
          <!-- Intenzivna kiša / munja -->
          <g opacity="0.85">
            <line x1="340" y1="125" x2="335" y2="155" stroke="#FFB300" stroke-width="2"/>
            <line x1="335" y1="155" x2="342" y2="152" stroke="#FFB300" stroke-width="2"/>
            <line x1="355" y1="130" x2="350" y2="165" stroke="#69cafa" stroke-width="1.5"/>
            <line x1="370" y1="135" x2="365" y2="168" stroke="#69cafa" stroke-width="1.5"/>
          </g>
          <text x="380" y="25" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#ff9191" font-weight="700">česti jaki pljuskovi</text>
          <!-- Smjer -->
          <line x1="100" y1="195" x2="160" y2="195" stroke="#69cafa" stroke-width="2.5" marker-end="url(#froArrBlue)"/>
          <text x="130" y="185" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#69cafa">smjer</text>
        </g>
    ` } },
    { crtez: { naslov: "Okludirana fronta", w: 720, h: 205, kod: `
        <!-- Ground line -->
        <line x1="20" y1="180" x2="700" y2="180" stroke="#a9bcc4" stroke-width="2"/>
        <g>
          <polygon points="20,180 280,180 350,20 20,20" fill="rgba(2,136,209,.25)" stroke="rgba(2,136,209,.4)" stroke-width="1.5"/>
          <polygon points="280,180 450,180 520,100 500,50 450,20 380,20 350,40" fill="rgba(200,100,220,.2)" stroke="rgba(200,100,220,.5)" stroke-width="1.5"/>
          <polygon points="450,180 700,180 700,20 500,20 490,50 520,100" fill="rgba(2,136,209,.3)" stroke="rgba(2,136,209,.5)" stroke-width="1"/>
          <polygon points="350,40 380,20 500,20 490,50" fill="rgba(198,40,40,.25)" stroke="rgba(198,40,40,.4)" stroke-width="1"/>

          <text x="140" y="100" font-family="Lora,serif" font-size="10" fill="#69cafa" font-weight="600">HLADNA 1</text>
          <text x="430" y="35" font-family="Lora,serif" font-size="9" fill="#ff9191">TOPLA (istisnuta gore)</text>
          <text x="600" y="100" font-family="Lora,serif" font-size="10" fill="#69cafa" font-weight="600">HLADNA 2</text>

          <text x="360" y="125" text-anchor="middle" font-family="Playfair Display,serif" font-size="11" fill="#daa4ee" font-weight="700" letter-spacing="1">OKLUZIJA</text>
          <text x="360" y="145" text-anchor="middle" font-family="JetBrains Mono" font-size="9" fill="#daa4ee">hladna fronta sustiže toplu</text>
        </g>
    ` } },
    { pitanje: ["Koju frontu prepoznaješ kad se hladni zrak brzo podvlači pod topli, a na uskom području nastaju pljuskovi?", "**Hladnu frontu.** Hladan zrak potiskuje topli zrak prema gore. Uz snažno dizanje mogu se razviti grmljavinski oblaci i pljuskovi."] },
    { pitanje: ["Dodatna vježba čitanja klimatskog dijagrama u mjerilu Walter–Lieth. U mjesecu s 24 °C padne 36 mm. Je li prema kriteriju P < 2T mjesec suh?", "**Da.** Dvostruka brojčana vrijednost temperature iznosi 48, a 36 je manje od 48. Taj kriterij primijeni kad je dijagram tako skaliran ili su zadane brojčane vrijednosti."] },
  ],
  razvrstaj: { pitanje: "Ciklona ili anticiklona?", kategorije: ["Nizak tlak (N)", "Visok tlak (V)"], primjeri: [["Vedro i stabilno ljetno vrijeme", 1, "Spuštanje zraka sprečava stvaranje oblaka."], ["Zrak se izdiže u središtu", 0, "Hlađenjem nastaju oblaci."], ["Zimska magla u kotlinama", 1, "Česta je u anticiklonama s temperaturnom inverzijom."], ["Topla i hladna fronta", 0, "Fronte su vezane uz ciklone."], ["Zrak struji od središta prema rubovima", 1, "Prema području nižega tlaka."], ["Dugotrajna kiša i vjetar", 0, "Tipično za prolazak ciklone."]] },
  kartice: [["🌡", "Vertikalni gradijent", "Prosječan pad temperature od 0,65 °C na 100 m u troposferi."], ["📍", "Izobara", "Crta koja spaja mjesta jednakoga tlaka."], ["📍", "Izoterma", "Crta koja spaja mjesta jednake temperature."], ["📍", "Izohijeta", "Crta koja spaja mjesta jednake količine padalina."], ["💨", "Pasat", "Stalni vjetar od suptropskoga maksimuma prema ekvatoru."], ["🌧", "Monsun", "Vjetar koji sezonski mijenja smjer zbog razlike u zagrijavanju kopna i mora."], ["🌀", "Tropska ciklona", "Olujni sustav nad toplim morem."], ["🌫", "Temperaturna inverzija", "Pojava da je zrak u visini topliji nego pri tlu."], ["🌊", "Maritimnost", "Utjecaj mora: male razlike temperature i više vlage."], ["🏔", "Orografske padaline", "Nastaju izdizanjem zraka uz planinu."], ["↪️", "Coriolisova sila", "Prividna sila zbog rotacije Zemlje koja skreće gibanja."]],
  scenariji: [
    ["Prognoza najavljuje anticiklonu iznad Srednje Europe i ciklonu iznad Jadrana.", "Koji vjetar treba očekivati na sjevernom Jadranu?", ["buru", "jugo", "zmorac", "maestral"], "Zrak struji s hladnoga kopna prema nižem tlaku nad morem, sa sjeveroistoka."],
    ["U Mumbaiju u srpnju padne više kiše nego u Zagrebu u cijeloj godini, a u siječnju gotovo ništa.", "Što uzrokuje takvu razliku?", ["sezonska promjena smjera monsuna", "Golfska struja", "stalni zapadni vjetrovi", "polarna fronta"], "Ljetni monsun donosi vlagu s oceana."],
    ["Mjesta na istoj geografskoj širini: jedno je na obali Irske, drugo u unutrašnjosti Rusije.", "Gdje je godišnja amplituda temperature veća?", ["u unutrašnjosti Rusije", "na obali Irske", "jednaka je", "ovisi samo o tlaku"], "Kontinentalnost povećava razlike između ljeta i zime."],
    ["Uragan prelazi s oceana na kopno i ubrzo slabi.", "Zašto?", ["gubi izvor topline i vlage", "raste temperatura mora", "nestaje gravitacija", "prelazi u monsun"], "Energiju dobiva isparavanjem toploga mora."],
  ],
  drill: [["Prosječni tlak na razini mora:", ["1013 hPa", "913 hPa", "1130 hPa", "760 hPa"], "1013 hPa."], ["Tlak zraka mjeri:", ["barometar", "higrometar", "anemometar", "seizmograf"], "Barometar."], ["Crte jednakoga tlaka:", ["izobare", "izoterme", "izohipse", "izohijete"], "Izobare."], ["Hladna fronta ima oznaku:", ["trokuti", "polukrugovi", "kvadrati", "kružići"], "Trokuti."], ["Tajfun je tropska ciklona:", ["zapadnoga Pacifika", "Sredozemlja", "Atlantika", "Arktika"], "Zapadni Pacifik."], ["Klima se određuje za razdoblje od:", ["30 godina", "1 godine", "5 godina", "100 godina"], "Najmanje 30 godina."], ["Savanska klima ima oznaku:", ["Aw", "Cfb", "ET", "Csa"], "Aw."], ["Na južnoj polutki pasati su:", ["jugoistočni", "sjeveroistočni", "zapadni", "sjeverni"], "Jugoistočni."], ["Jugo je vjetar:", ["topao i vlažan", "hladan i suh", "hladan i vlažan", "planinski"], "Topao i vlažan."]],
  parovi: [["Barometar", "tlak zraka"], ["Higrometar", "vlaga zraka"], ["Anemometar", "brzina vjetra"], ["Kišomjer", "količina padalina"], ["Bura", "sjeveroistočni vjetar"], ["Jugo", "jugoistočni vjetar"], ["Csa", "sredozemna klima"], ["Af", "prašumska klima"]],
  kviz: [
    ["Temperatura", "Vrh je na 2000 m, a podnožje na 400 m. Kolika je prosječna razlika temperature?", ["10,4 °C", "6,5 °C", "16 °C", "2,6 °C"], "1600 m: 16 × 0,65 = 10,4 °C."],
    ["Padaline", "Zašto je Gorski kotar najkišniji dio Hrvatske?", ["vlažni zrak s mora izdiže se uz planine", "ima najviše rijeka", "najbliži je ekvatoru", "nad njim je stalna anticiklona"], "To su orografske padaline."],
    ["Cirkulacija", "Zašto su oko 30° širine velike pustinje?", ["zrak se spušta i isušuje", "zrak se izdiže", "prolaze polarne fronte", "more je prehladno za kupanje"], "Suptropski maksimum donosi suho vrijeme."],
    ["Ciklone", "Kako struji zrak u ciklonama na sjevernoj polutki?", ["prema središtu, obrnuto od kazaljke na satu", "od središta, u smjeru kazaljke na satu", "samo prema sjeveru", "samo prema dolje"], "Zbog razlike tlaka i Coriolisove sile."],
    ["Klima", "Koji je klimatski pokazatelj sredozemne klime?", ["suho i vruće ljeto", "kišno ljeto", "kiša svaki dan", "najtopliji mjesec ispod 10 °C"], "Najviše kiše padne u hladnom dijelu godine."],
    ["Vlaga", "Zašto je relativna vlaga obično najveća ujutro?", ["zrak je tada najhladniji", "tlak je tada najniži", "tada uvijek pada kiša", "Sunce je najviše"], "Hladniji zrak može sadržavati manje pare."],
    ["Fronte", "Što opisuje toplu frontu?", ["topli zrak postupno klizi iznad hladnoga", "hladni zrak prodire pod topli", "dvije anticiklone se spajaju", "zrak miruje"], "Donosi dugotrajniju, slabiju kišu."],
    ["Struje", "Zašto su luke sjeverne Norveške zimi bez leda?", ["zbog tople struje", "zbog slane magle", "zbog monsuna", "zbog bure"], "Sjevernoatlantska je struja nastavak Golfske."],
  ],
  checkpoint: ["Računam promjenu temperature s visinom", "Povezujem elemente, jedinice i uređaje", "Objašnjavam ciklonu i anticiklonu", "Prepoznajem fronte na sinoptičkoj karti", "Objašnjavam pasate i monsune", "Prepoznajem tip klime iz dijagrama", "Objašnjavam utjecaj klimatskih modifikatora"],
}
