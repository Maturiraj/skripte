import { HRV_POGAVLJA_META } from './data/hrv-components/index'
import { CHAPTER_LIST } from './data/hrv-components/chapters'
import { SOC_POGLAVLJA_META } from './data/sociologija/index'

export const SKRIPTE = [
  // ── OBVEZNI ────────────────────────────────────────────
  {
    id: "hrv",
    name: "Hrvatski jezik",
    sym: "✍",
    color: "#f87171",
    obvezno: true,
    route: "/skripte/hrv",
    razine: [
      {
        id: "SKR",
        label: "Skripta za maturu",
        poglavlja: CHAPTER_LIST.map(({ slug, number, title, description }) => {
          const meta = HRV_POGAVLJA_META.find(item => item.broj === number)
          return {
            id: 'poglavlje-' + slug.slice(1),
            naziv: meta?.naslov ?? title,
            teme: [meta?.opis ?? description],
          }
        }),
      },
    ],
  },

  {
    id: "mat",
    name: "Matematika",
    sym: "π",
    color: "#818cf8",
    obvezno: true,
    razine: [
      {
        id: "A",
        label: "Viša razina (A)",
        poglavlja: [
          { naziv: "Skupovi i logika", teme: ["Skupovi i operacije", "Logički veznici", "Kvantifikatori", "Matematička indukcija"] },
          { naziv: "Realni brojevi", teme: ["Skup realnih brojeva", "Apsolutna vrijednost", "Intervali", "Nejednakosti"] },
          { naziv: "Funkcije", teme: ["Definicija i svojstva", "Kompozicija", "Inverzna funkcija", "Elementarne funkcije"] },
          { naziv: "Trigonometrija", teme: ["Trigonometrijske funkcije", "Adicijske formule", "Jednadžbe", "Poučci"] },
          { naziv: "Derivacije", teme: ["Definicija derivacije", "Pravila deriviranja", "Složene funkcije", "Primjena"] },
          { naziv: "Integrali", teme: ["Neodređeni integral", "Metode integracije", "Određeni integral", "Primjena"] },
          { naziv: "Kompleksni brojevi", teme: ["Algebarski oblik", "Trigonometrijski oblik", "Potenciranje"] },
          { naziv: "Nizovi i redovi", teme: ["Aritmetički i geometrijski niz", "Limesi", "Konvergencija"] },
        ],
      },
      {
        id: "B",
        label: "Osnovna razina (B)",
        poglavlja: [
          { naziv: "Realni brojevi i skupovi", teme: ["Operacije", "Skupovi", "Intervali"] },
          { naziv: "Algebarski izrazi", teme: ["Polinomi", "Rastav na faktore", "Jednadžbe"] },
          { naziv: "Funkcije i grafovi", teme: ["Linearna", "Kvadratna", "Eksponencijalna", "Logaritamska"] },
          { naziv: "Trigonometrija (osnove)", teme: ["Kutovi i mjere", "Funkcije", "Pravokutni trokut"] },
          { naziv: "Geometrija", teme: ["Trokuti", "Četverokuti", "Kružnica", "Tijela"] },
          { naziv: "Statistika", teme: ["Deskriptivna statistika", "Kombinatorika", "Vjerojatnost"] },
        ],
      },
    ],
  },

  {
    id: "eng",
    name: "Engleski jezik",
    sym: "En",
    color: "#c084fc",
    obvezno: true,
    razine: [
      {
        id: "V",
        label: "Viša razina (C1)",
        poglavlja: [
          { naziv: "Grammar — Advanced", teme: ["Complex tenses", "Conditionals (Mixed)", "Passive Voice", "Reported Speech", "Inversion"] },
          { naziv: "Vocabulary", teme: ["Academic vocabulary (AWL)", "Phrasal verbs", "Collocations", "Idioms"] },
          { naziv: "Writing", teme: ["Argumentative essay", "Formal letter", "Report", "Review"] },
          { naziv: "Reading & Listening", teme: ["Inference", "Listening for detail", "Note-taking"] },
        ],
      },
      {
        id: "O",
        label: "Osnovna razina (B2)",
        poglavlja: [
          { naziv: "Grammar — Core", teme: ["Sva vremena", "Modal verbs", "Conditionals", "Relative clauses"] },
          { naziv: "Vocabulary — Topics", teme: ["Environment", "Health", "Technology", "Work"] },
          { naziv: "Writing basics", teme: ["Informal email", "Short essay", "Opinion paragraph"] },
        ],
      },
    ],
  },

  {
    id: "nje",
    name: "Njemački jezik",
    sym: "De",
    color: "#a78bfa",
    obvezno: true,
    razine: [
      {
        id: "V",
        label: "Viša razina (C1)",
        poglavlja: [
          { naziv: "Gramatika — napredna", teme: ["Konjunktiv I i II", "Pasiv", "Infinitivne konstrukcije", "Modalverben"] },
          { naziv: "Vokabular", teme: ["Akademski vokabular", "Feste Wendungen", "Präpositionen"] },
          { naziv: "Pisanje", teme: ["Erörterung", "Formeller Brief", "Zusammenfassung"] },
        ],
      },
      {
        id: "O",
        label: "Osnovna razina (B2)",
        poglavlja: [
          { naziv: "Gramatika — osnove", teme: ["Sva vremena", "Modalni glagoli", "Subordinate clauses"] },
          { naziv: "Teme", teme: ["Okolis", "Zdravlje", "Mediji", "Posao"] },
        ],
      },
    ],
  },

  {
    id: "fra",
    name: "Francuski jezik",
    sym: "Fr",
    color: "#60a5fa",
    obvezno: true,
    razine: [
      {
        id: "V",
        label: "Viša razina (C1)",
        poglavlja: [
          { naziv: "Grammaire avancée", teme: ["Subjonctif", "Conditionnel", "Participe", "Gérondif"] },
          { naziv: "Expression écrite", teme: ["Dissertation", "Lettre formelle", "Résumé"] },
        ],
      },
      {
        id: "O",
        label: "Osnovna razina (B2)",
        poglavlja: [
          { naziv: "Grammaire — base", teme: ["Temps verbaux", "Pronoms", "Négation"] },
          { naziv: "Vocabulaire", teme: ["Environnement", "Travail", "Société"] },
        ],
      },
    ],
  },

  {
    id: "tal",
    name: "Talijanski jezik",
    sym: "It",
    color: "#34d399",
    obvezno: true,
    razine: [
      {
        id: "V",
        label: "Viša razina (C1)",
        poglavlja: [
          { naziv: "Grammatica avanzata", teme: ["Congiuntivo", "Condizionale", "Participio", "Gerundio"] },
          { naziv: "Scrittura", teme: ["Saggio", "Lettera formale", "Riassunto"] },
        ],
      },
      {
        id: "O",
        label: "Osnovna razina (B2)",
        poglavlja: [
          { naziv: "Grammatica — base", teme: ["Tempi verbali", "Pronomi", "Preposizioni"] },
          { naziv: "Vocabolario", teme: ["Ambiente", "Lavoro", "Società"] },
        ],
      },
    ],
  },

  {
    id: "spn",
    name: "Španjolski jezik",
    sym: "Es",
    color: "#fb923c",
    obvezno: true,
    razine: [
      {
        id: "V",
        label: "Viša razina (C1)",
        poglavlja: [
          { naziv: "Gramática avanzada", teme: ["Subjuntivo", "Condicional", "Pasiva", "Estilo indirecto"] },
          { naziv: "Escritura", teme: ["Ensayo argumentativo", "Carta formal", "Resumen"] },
        ],
      },
      {
        id: "O",
        label: "Osnovna razina (B2)",
        poglavlja: [
          { naziv: "Gramática — base", teme: ["Tiempos verbales", "Pronombres", "Preposiciones"] },
          { naziv: "Vocabulario", teme: ["Medio ambiente", "Trabajo", "Sociedad"] },
        ],
      },
    ],
  },

  // ── IZBORNI — PRIRODOSLOVNO-MATEMATIČKI ────────────────
  {
    id: "fiz",
    name: "Fizika",
    sym: "⚡",
    color: "#fbbf24",
    razine: [
      {
        id: "V",
        label: "Viša razina",
        poglavlja: [
          { naziv: "Mehanika", teme: ["Kinematika", "Newtonovi zakoni", "Rad i energija", "Zakoni očuvanja"] },
          { naziv: "Termodinamika", teme: ["Toplina i temperatura", "Idealni plin", "Zakoni termodinamike"] },
          { naziv: "Valovi i optika", teme: ["Mehanički valovi", "Zvuk", "Elektromagnetski valovi", "Optika"] },
          { naziv: "Elektromagnetizam", teme: ["Elektrostatika", "Struja i otpor", "Magnetsko polje"] },
          { naziv: "Moderna fizika", teme: ["Fotoelektrični efekt", "Atomski modeli", "Nuklearna fizika"] },
        ],
      },
      {
        id: "O",
        label: "Osnovna razina",
        poglavlja: [
          { naziv: "Mehanika (osnove)", teme: ["Gibanje", "Sile i Newton", "Energija"] },
          { naziv: "Elektricitet", teme: ["Električna struja", "Električni krug", "Ohmov zakon"] },
          { naziv: "Valovi (osnove)", teme: ["Valni fenomeni", "Lom i odbijanje"] },
        ],
      },
    ],
  },

  {
    id: "kem",
    name: "Kemija",
    sym: "⚗",
    color: "#34d399",
    razine: [
      {
        id: "V",
        label: "Viša razina",
        poglavlja: [
          { naziv: "Građa tvari", teme: ["Atomska struktura", "Periodni sustav", "Kemijska veza", "VSEPR"] },
          { naziv: "Stehiometrija", teme: ["Mol i molarna masa", "Stehiometrija reakcija", "Otopine", "Oksido-redukcija"] },
          { naziv: "Anorganska kemija", teme: ["Kiseline i baze", "Soli", "Metali i nemetali"] },
          { naziv: "Organska kemija", teme: ["Ugljikovodici", "Funkcionalne skupine", "Biomolekule"] },
          { naziv: "Fizikalna kemija", teme: ["Kemijska ravnoteža", "Kinetika", "Elektrokemija"] },
        ],
      },
      {
        id: "O",
        label: "Osnovna razina",
        poglavlja: [
          { naziv: "Osnove kemije", teme: ["Atomi i molekule", "Kemijske formule", "Jednadžbe"] },
          { naziv: "Anorganska (osnove)", teme: ["Kiseline, baze, soli", "Oksidi"] },
          { naziv: "Organska (uvod)", teme: ["Ugljikovodici", "Alkoholi i kiseline"] },
        ],
      },
    ],
  },

  {
    id: "bio",
    name: "Biologija",
    sym: "⊕",
    color: "#2dd4bf",
    razine: [
      {
        id: "V",
        label: "Viša razina",
        poglavlja: [
          { naziv: "Stanična biologija", teme: ["Prokarioti i eukarioti", "Stanični organeli", "Stanični ciklus"] },
          { naziv: "Genetika", teme: ["Mendelovi zakoni", "DNK replikacija", "Transkripcija", "Mutacije"] },
          { naziv: "Evolucija", teme: ["Darwinova teorija", "Mehanizmi evolucije", "Specijacija"] },
          { naziv: "Ekologija", teme: ["Biotički i abiotički čimbenici", "Ekosustavi", "Biogeokemijski ciklusi"] },
          { naziv: "Anatomija čovjeka", teme: ["Krvožilni sustav", "Dišni sustav", "Živčani sustav", "Imunološki sustav"] },
        ],
      },
    ],
  },

  {
    id: "inf",
    name: "Informatika",
    sym: "⌨",
    color: "#818cf8",
    razine: [
      {
        id: "V",
        label: "Jedinstvenoj razini",
        poglavlja: [
          { naziv: "Algoritmi i programiranje", teme: ["Pseudokod", "Algoritamsko razmišljanje", "Složenost"] },
          { naziv: "Python / programski jezik", teme: ["Varijable i tipovi", "Uvjeti i petlje", "Funkcije", "Liste i rječnici"] },
          { naziv: "Baze podataka", teme: ["Relacijski model", "SQL osnove", "Normalizacija"] },
          { naziv: "Računalne mreže", teme: ["Protokoli", "TCP/IP", "Sigurnost na internetu"] },
          { naziv: "Digitalni sustavi", teme: ["Brojevni sustavi", "Logička vrata", "Kodiranje podataka"] },
        ],
      },
    ],
  },

  // ── IZBORNI — DRUŠTVENO-HUMANISTIČKI ───────────────────
  {
    id: "geo",
    name: "Geografija",
    sym: "◉",
    color: "#38bdf8",
    razine: [
      {
        id: "V",
        label: "Jedinstvena razina",
        // Isti redoslijed kao data/geo/index.js (provjerava __tests__/skripte/geografija.test.jsx).
        poglavlja: [
          { id: "g01", naziv: "Globalizacija i polarizacija svijeta", teme: ["TNK", "WTO", "UN", "baština", "HDI"] },
          { id: "g02", naziv: "Demografska (ne)održivost Hrvatske", teme: ["depopulacija", "senilizacija", "popis 2021.", "migracije", "pronatalitet"] },
          { id: "g03", naziv: "Reljef na Zemlji", teme: ["geološka razdoblja", "stijene", "ploče", "potresi", "krš"] },
          { id: "g04", naziv: "Atmosfera, vrijeme i klima", teme: ["tlak", "vjetar", "ciklona", "fronte", "klimatski dijagram"] },
          { id: "g05", naziv: "Klimatske promjene", teme: ["efekt staklenika", "CO₂", "Pariz 2015.", "led", "prilagodba"] },
          { id: "g06", naziv: "Vode na Zemlji", teme: ["slanoća", "plima i oseka", "porječje", "protočni režim", "poplave"] },
          { id: "g07", naziv: "Državne granice", teme: ["enklava", "eksklava", "Schengen", "teritorijalno more", "sporovi"] },
          { id: "g08", naziv: "Demografski procesi", teme: ["tranzicija", "stope", "migracije", "subekumena", "zdravlje"] },
          { id: "g09", naziv: "Naselja", teme: ["urbanizacija", "funkcije", "hijerarhija", "gentrifikacija", "megagrad"] },
          { id: "g10", naziv: "Razvijenost, energija i industrija", teme: ["sektori", "BDP", "obnovljivi izvori", "lokacija", "deindustrijalizacija"] },
          { id: "g11", naziv: "Turizam, promet i slobodno vrijeme", teme: ["selektivni turizam", "sezonalnost", "luke", "internet", "slobodno vrijeme"] },
          { id: "g12", naziv: "Zemlja u svemiru", teme: ["Sunčev sustav", "galaksija", "godišnja doba", "sateliti", "asteroidi"] },
          { id: "g13", naziv: "Georaznolikost i geobaština", teme: ["geobaština", "geopark", "Papuk", "krš", "Rupnica"] },
          { id: "g14", naziv: "Onečišćenje okoliša i zaštita prirode", teme: ["smog", "eutrofikacija", "nacionalni park", "IUCN", "otpad"] },
          { id: "g15", naziv: "Održivi resursi: more, tlo i hrana", teme: ["održivi razvoj", "marikultura", "tla", "degradacija", "sigurnost hrane"] },
          { id: "g16", naziv: "Održivi gradovi, megaprojekti i tehnologija", teme: ["toplinski otok", "pametni grad", "megaprojekt", "havarija", "ekoremedijacija"] },
        ],
      },
    ],
  },

  {
    id: "pov",
    name: "Povijest",
    sym: "⚔",
    color: "#fb923c",
    razine: [
      {
        id: "V",
        label: "Jedinstvena razina",
        poglavlja: [
          // Prapovijest i stari vijek
          { id: "prapovijest", naziv: "Prapovijest", teme: ["Kameno i metalno doba, krapinski pračovjek i vučedolska kultura"] },
          { id: "stari-istok", naziv: "Stari istok", teme: ["Mezopotamija, Egipat, Hebreji, Feničani i Perzija"] },
          { id: "stara-grcka", naziv: "Stara Grčka i helenizam", teme: ["Polisi, demokracija, ratovi i Aleksandar Veliki"] },
          { id: "stari-rim", naziv: "Stari Rim", teme: ["Od kraljevstva i Republike do podjele i pada Carstva"] },
          { id: "hrvatski-prostor-u-starome-vijeku", naziv: "Hrvatski prostor u starome vijeku", teme: ["Iliri, grčke kolonije, rimske provincije i Salona"] },
          // Srednji i rani novi vijek
          { id: "rani-srednji-vijek", naziv: "Rani srednji vijek u Europi", teme: ["Franci, Bizant, islam i feudalno društvo"] },
          { id: "hrvatska-do-1102", naziv: "Hrvatska od doseljenja do 1102.", teme: ["Knezovi, kraljevi, glagoljica i Pacta conventa"] },
          { id: "razvijeni-i-kasni-srednji-vijek", naziv: "Razvijeni i kasni srednji vijek", teme: ["Crkva, križari, gradovi i kriza 14. stoljeća"] },
          { id: "hrvatska-i-ugarska-1102-1526", naziv: "Hrvatska u zajednici s Ugarskom", teme: ["Od Arpadovića do Mohačke bitke; Dubrovnik i Bosna"] },
          { id: "humanizam-otkrica-reformacija", naziv: "Humanizam, otkrića i reformacija", teme: ["Početak novoga vijeka"] },
          { id: "hrvatske-zemlje-1527-1699", naziv: "Hrvatske zemlje 1527. – 1699.", teme: ["Habsburgovci, Osmanlije, Mlečani i Vojna krajina"] },
          { id: "apsolutizam-i-parlamentarizam", naziv: "Apsolutizam i parlamentarizam", teme: ["Europa 17. stoljeća, merkantilizam i znanost"] },
          // Od početka 18. stoljeća do 1918.
          { id: "prosvijeceni-apsolutizam", naziv: "18. stoljeće i prosvijećeni apsolutizam", teme: ["Prosvjetitelji, Marija Terezija i Josip II. u hrvatskim zemljama"] },
          { id: "revolucije-i-napoleon", naziv: "Američka i Francuska revolucija, Napoleon", teme: ["Od Deklaracije o neovisnosti do Bečkoga kongresa i Ilirskih pokrajina"] },
          { id: "industrijsko-i-gradansko-drustvo", naziv: "Industrijsko i građansko društvo", teme: ["Izumi, društvo, ideologije i kultura 19. stoljeća"] },
          { id: "preporod-i-1848", naziv: "Hrvatski narodni preporod i 1848.", teme: ["Od Gajeva pravopisa do bana Jelačića i neoapsolutizma"] },
          { id: "nacije-i-imperijalizam", naziv: "Nacionalne države i imperijalizam", teme: ["Italija, Njemačka, SAD, kolonije i Istočno pitanje"] },
          { id: "hrvatska-u-austro-ugarskoj", naziv: "Hrvatska 1860. – 1914.", teme: ["Nagodba, Mažuranić, Khuen i novi kurs"] },
          { id: "prvi-svjetski-rat", naziv: "Prvi svjetski rat i raspad Monarhije", teme: ["Uzroci, bojišta i hrvatske zemlje 1914. – 1918."] },
          // Razdoblje nakon 1918. godine
          { id: "meduratno-razdoblje", naziv: "Međuratno razdoblje i totalitarizmi", teme: ["Versailles, komunizam, fašizam, nacizam i velika kriza"] },
          { id: "prva-jugoslavija", naziv: "Hrvatska u prvoj Jugoslaviji", teme: ["Od 1918. do Banovine Hrvatske"] },
          { id: "drugi-svjetski-rat", naziv: "Drugi svjetski rat i holokaust", teme: ["Tijek rata, prekretnice, zločini i savezničke konferencije"] },
          { id: "hrvatska-u-drugom-svjetskom-ratu", naziv: "Hrvatska u Drugome svjetskom ratu", teme: ["NDH, okupacija, antifašizam i poraće"] },
          { id: "hladni-rat", naziv: "Hladni rat i dekolonizacija", teme: ["Blokovi, krize, novi svijet i pokret nesvrstanih"] },
          { id: "socijalisticka-jugoslavija", naziv: "Hrvatska u socijalističkoj Jugoslaviji", teme: ["Od izbora 1945. do krize osamdesetih"] },
          { id: "domovinski-rat-i-neovisnost", naziv: "Slom komunizma, Domovinski rat i neovisna Hrvatska", teme: ["Od 1989. do članstva u EU-u"] },
          { id: "suvremeni-svijet", naziv: "Suvremeni svijet, znanost i kultura", teme: ["Europska integracija, tehnologija, umjetnost i kultura sjećanja"] },
          { id: "sport-u-20-i-21-stoljecu", naziv: "Sport u 20. i 21. stoljeću", teme: ["Olimpijske igre, politika i hrvatski sport"] },
          // Ispitne vještine
          { id: "izvori-karte-karikature", naziv: "Izvori, karte i karikature", teme: ["Kako čitati polazni materijal u zadatcima 1 – 46"] },
          { id: "kronologija", naziv: "Kronologija", teme: ["Kako riješiti osam zadataka s nizovima"] },
          { id: "najcesce-zamjene", naziv: "Najčešće zamjene", teme: ["Parovi koje pristupnici miješaju, prema analizi NCVVO-a"] },
          { id: "zadatak-47", naziv: "Zadatak 47: produženi odgovor", teme: ["Kako osvojiti 12 bodova"] },
        ],
      },
    ],
  },

  {
    id: "psi",
    name: "Psihologija",
    sym: "🧠",
    color: "#c084fc",
    razine: [
      {
        id: "V",
        label: "Jedinstvenoj razini",
        poglavlja: [
          { naziv: "Uvod u psihologiju", teme: ["Predmet i metode", "Povijesni pregled", "Grane psihologije"] },
          { naziv: "Biološke osnove ponašanja", teme: ["Živčani sustav", "Hormoni", "Mozak i ponašanje"] },
          { naziv: "Kognitivni procesi", teme: ["Percepcija", "Pamćenje", "Mišljenje i jezik", "Inteligencija"] },
          { naziv: "Motivacija i emocije", teme: ["Teorije motivacije", "Emocije", "Stres i suočavanje"] },
          { naziv: "Socijalna psihologija", teme: ["Stavovi", "Konformizam", "Predrasude", "Grupna dinamika"] },
        ],
      },
    ],
  },

  {
    id: "soc",
    name: "Sociologija",
    sym: "⚖",
    color: "#e9b446",
    razine: [
      {
        id: "V",
        label: "Jedinstvenoj razini",
        poglavlja: SOC_POGLAVLJA_META.map(({ id, naslov, opis }) => ({ id, naziv: naslov, teme: opis.split(' · ') })),
      },
    ],
  },

  {
    id: "fil",
    name: "Filozofija",
    sym: "φ",
    color: "#94a3b8",
    razine: [
      {
        id: "V",
        label: "Jedinstvenoj razini",
        poglavlja: [
          { naziv: "Uvod u filozofiju", teme: ["Što je filozofija", "Antička filozofija", "Sokrat i Platon", "Aristotel"] },
          { naziv: "Spoznajna teorija", teme: ["Racionalizam vs empirizam", "Kant", "Suvremena epistemologija"] },
          { naziv: "Etika", teme: ["Metaetika", "Normativna etika", "Primijenjena etika"] },
          { naziv: "Filozofija uma", teme: ["Tijelo i um", "Slobodna volja", "Osobni identitet"] },
        ],
      },
    ],
  },

  {
    id: "log",
    name: "Logika",
    sym: "∴",
    color: "#7dd3fc",
    razine: [
      {
        id: "V",
        label: "Jedinstvenoj razini",
        poglavlja: [
          { naziv: "Klasična logika", teme: ["Izjave i veznici", "Istinitosne tablice", "Tautologije"] },
          { naziv: "Argumentacija", teme: ["Deduktivni argumenti", "Indukcija", "Pogreške u zaključivanju"] },
          { naziv: "Simbolička logika", teme: ["Predikatna logika", "Kvantifikatori", "Formalizacija"] },
        ],
      },
    ],
  },

  {
    id: "pig",
    name: "Politika i gospodarstvo",
    sym: "🏛",
    color: "#fda4af",
    razine: [
      {
        id: "V",
        label: "Jedinstvenoj razini",
        poglavlja: [
          { naziv: "Politički sustavi", teme: ["Demokracija", "Parlamentarizam", "Predsjednički sustav", "Autoritarizam"] },
          { naziv: "Institucije RH i EU", teme: ["Sabor i Vlada", "EU institucije", "Lokalna samouprava"] },
          { naziv: "Osnove ekonomije", teme: ["Tržišni mehanizmi", "Inflacija", "BDP", "Fiskalna politika"] },
          { naziv: "Međunarodni odnosi", teme: ["UN", "NATO", "Globalizacija", "Geopolitika"] },
        ],
      },
    ],
  },

  {
    id: "vje",
    name: "Vjeronauk",
    sym: "✝",
    color: "#d4b483",
    razine: [
      {
        id: "V",
        label: "Jedinstvenoj razini",
        poglavlja: [
          { naziv: "Biblija i teologija", teme: ["Stari zavjet", "Novi zavjet", "Kristologija", "Ekleziologija"] },
          { naziv: "Crkvena povijest", teme: ["Rani kršćani", "Crkveni raskoli", "Reformacija", "Crkva danas"] },
          { naziv: "Etika i moral", teme: ["Temeljne vrijednosti", "Dostojanstvo osobe", "Bioetika", "Socijalni nauk Crkve"] },
        ],
      },
    ],
  },

  {
    id: "eti",
    name: "Etika",
    sym: "◈",
    color: "#86efac",
    razine: [
      {
        id: "V",
        label: "Jedinstvenoj razini",
        poglavlja: [
          { naziv: "Temelji etike", teme: ["Što je etika", "Moralne norme", "Savjest"] },
          { naziv: "Etički sustavi", teme: ["Etika vrline", "Deontologija", "Utilitarizam", "Diskursna etika"] },
          { naziv: "Primijenjena etika", teme: ["Bioetika", "Ekološka etika", "Medijska etika", "Poslovna etika"] },
        ],
      },
    ],
  },

  // ── IZBORNI — UMJETNIČKI ────────────────────────────────
  {
    id: "gla",
    name: "Glazbena umjetnost",
    sym: "♪",
    color: "#f9a8d4",
    razine: [
      {
        id: "V",
        label: "Jedinstvenoj razini",
        poglavlja: [
          { naziv: "Glazbena teorija", teme: ["Note i ritam", "Ljestvice i tonalitet", "Harmonija", "Kontrapunkt"] },
          { naziv: "Glazbena povijest", teme: ["Barok", "Klasicizam", "Romantizam", "20. stoljeće"] },
          { naziv: "Oblici i žanrovi", teme: ["Sonata", "Simfonija", "Opera", "Jazz i pop"] },
        ],
      },
    ],
  },

  {
    id: "lik",
    name: "Likovna umjetnost",
    sym: "🎨",
    color: "#fdba74",
    razine: [
      {
        id: "V",
        label: "Jedinstvenoj razini",
        poglavlja: [
          { naziv: "Likovna teorija", teme: ["Likovni elementi", "Kompozicija", "Boja i kontrast"] },
          { naziv: "Povijest umjetnosti", teme: ["Antika i srednji vijek", "Renesansa i barok", "Modernizam", "Suvremena umjetnost"] },
          { naziv: "Hrvatska likovna baština", teme: ["Romanika i gotika", "Renesansa na Jadranu", "Suvremeni hrvatski autori"] },
        ],
      },
    ],
  },

  // ── IZBORNI — KLASIČNI JEZICI ───────────────────────────
  {
    id: "lat",
    name: "Latinski jezik",
    sym: "Ⅼ",
    color: "#a8a29e",
    razine: [
      {
        id: "V",
        label: "Jedinstvenoj razini",
        poglavlja: [
          { naziv: "Gramatika", teme: ["Deklinacije", "Konjugacije", "Sintaksa", "Particip i infinitiv"] },
          { naziv: "Tekstovi i kultura", teme: ["Ciceron", "Vergilije", "Cezar", "Rimska kultura i povijest"] },
        ],
      },
    ],
  },

  {
    id: "grk",
    name: "Grčki jezik",
    sym: "Ω",
    color: "#9ca3af",
    razine: [
      {
        id: "V",
        label: "Jedinstvenoj razini",
        poglavlja: [
          { naziv: "Gramatika", teme: ["Grčka pisma i fonologija", "Deklinacije", "Konjugacije", "Particip"] },
          { naziv: "Tekstovi i kultura", teme: ["Homer", "Platon", "Herodot", "Grčka filozofija i kultura"] },
        ],
      },
    ],
  },
]
export const SUBJECTS_OBVEZNI = SKRIPTE.filter((s) => s.obvezno)
export const SUBJECTS_PRIRODO = SKRIPTE.filter((s) =>
  ["fiz", "kem", "bio", "inf"].includes(s.id)
)
export const SUBJECTS_DRUSTVO = SKRIPTE.filter((s) =>
  ["geo", "pov", "psi", "soc", "fil", "log", "pig", "vje", "eti"].includes(s.id)
)
export const SUBJECTS_UMJETNOST = SKRIPTE.filter((s) =>
  ["gla", "lik"].includes(s.id)
)
export const SUBJECTS_KLASICNI = SKRIPTE.filter((s) =>
  ["lat", "grk"].includes(s.id)
)

export default SKRIPTE