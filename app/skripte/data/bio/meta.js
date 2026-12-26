// Popis poglavlja Biologije. Raspored kataloških stavki po poglavljima je u katalog.json.
// `implemented` je true tek kad poglavlje pokriva sve svoje stavke (vidi __tests__/skripte/predmeti.test.js).
const P = (broj, cjelina, naslov, opis, implemented = false) => ({
  id: 'poglavlje-' + String(broj).padStart(2, '0'), broj, cjelina, naslov, opis, implemented,
})

const cjeline = [
  { id: 'A', naslov: 'Od molekule do organizma' },
  { id: 'B', naslov: 'Energija u stanici i biljci' },
  { id: 'C', naslov: 'Tijelo u ravnoteži' },
  { id: 'D', naslov: 'Obrana i zdravlje' },
  { id: 'E', naslov: 'Nasljeđivanje i razmnožavanje' },
  { id: 'F', naslov: 'Razvoj života na Zemlji' },
  { id: 'G', naslov: 'Priroda i čovjek' },
  { id: 'H', naslov: 'Znanstveni pristup' },
]

const poglavlja = [
  P(1, 'A', 'Od molekule do biosfere', 'Razine organizacije, tkiva i organi, omjer površine i volumena', true),
  P(2, 'A', 'Voda i biomolekule', 'Biogeni elementi, kemijske veze, ugljikohidrati, lipidi, proteini i nukleinske kiseline', true),
  P(3, 'A', 'Građa stanice', 'Prokariotska i eukariotska stanica, organeli, mikroskop i stvarna veličina', true),
  P(4, 'A', 'Membrana i prijenos tvari', 'Difuzija, osmoza, turgor, prijenosnici i natrij-kalijeva crpka', true),
  P(5, 'A', 'Virusi, prioni i bakterije', 'Građa i umnažanje virusa, prioni, plazmidi i prijenos gena', true),
  P(6, 'A', 'Razvrstavanje i srodnost', 'Domene i carstva, sistematske kategorije, dihotomski ključ i razvojno stablo', true),
  P(7, 'A', 'Građa tijela i prilagodbe', 'Planovi građe, potpora i kretanje, život u vodi, na kopnu i u zraku', true),
  P(8, 'B', 'Enzimi i ATP', 'Kako enzimi rade, što ih usporava i kako stanica troši energiju', true),
  P(9, 'B', 'Fotosinteza i kemosinteza', 'Primarne i sekundarne reakcije, cijanobakterije i vanjski čimbenici', true),
  P(10, 'B', 'Stanično disanje i vrenje', 'Glikoliza, aerobni i anaerobni putovi, energija pri naporu i bolesti', true),
  P(11, 'B', 'Život biljke', 'Voda, mineralne tvari, asimilati, meristemi i ravnoteža u biljci', true),
  P(12, 'C', 'Homeostaza i tjelesna temperatura', 'Povratna sprega, endotermni i ektotermni organizmi, intenzitet metabolizma', true),
  P(13, 'C', 'Prehrana i probava', 'Hranjive tvari, vitamini i minerali, probavne žlijezde i apsorpcija', true),
  P(14, 'C', 'Disanje i krvotok', 'Izmjena plinova u plućima i tkivima te prijenos krvlju', true),
  P(15, 'C', 'Izlučivanje i tjelesne tekućine', 'Nefron, osmoregulacija, acidoza i alkaloza, fiziološka otopina', true),
  P(16, 'C', 'Živčani sustav i osjetila', 'Membranski potencijal, impuls, sinapsa, refleks i osjetila', true),
  P(17, 'C', 'Hormoni', 'Žlijezde, ciljne stanice, povratna sprega i raspolaganje energijom'),
  P(18, 'D', 'Imunost', 'Razine obrane, limfociti, imunizacija, alergije, transfuzija i transplantacija'),
  P(19, 'D', 'Zarazne bolesti', 'Epidemiološki lanac, antibiotici, antibiogram i otpornost bakterija'),
  P(20, 'D', 'Zdravlje, prva pomoć i tumori', 'Navike, ovisnosti, preventivni pregledi, samozaštita i nastanak tumora'),
  P(21, 'E', 'DNA i replikacija', 'Građa DNA i RNA, komplementarnost, kromatin i kromosom'),
  P(22, 'E', 'Od gena do proteina', 'Transkripcija, translacija, tablica kodona i aktivnost gena'),
  P(23, 'E', 'Stanični ciklus, mitoza i mejoza', 'Faze dioba, broj kromosoma i molekula DNA, apoptoza i varijabilnost'),
  P(24, 'E', 'Razmnožavanje i životni ciklusi', 'Spolno i nespolno razmnožavanje, izmjena generacija, oprašivanje i briga za mlade'),
  P(25, 'E', 'Razmnožavanje i razvoj čovjeka', 'Gametogeneza, menstruacijski ciklus, trudnoća, kontracepcija i potpomognuta oplodnja'),
  P(26, 'E', 'Križanja i rodoslovlja', 'Mendelovi zakoni, vezani geni, spolno vezano nasljeđivanje i utjecaj okoliša'),
  P(27, 'E', 'Mutacije', 'Genske i kromosomske mutacije, mutageni i posljedice za organizam'),
  P(28, 'E', 'Biotehnologija', 'Rekombinantna DNA, vektori, matične stanice, GMO i umjetni odabir'),
  P(29, 'F', 'Postanak života', 'Praatmosfera i praocean, prve stanice, kisik i endosimbioza'),
  P(30, 'F', 'Kako evolucija djeluje', 'Selekcija, genski otklon, protok gena, izolacija i postanak vrsta'),
  P(31, 'F', 'Dokazi evolucije i podrijetlo čovjeka', 'Fosili, izumiranja, Australopithecus, rod Homo, Krapina i Vindija'),
  P(32, 'G', 'Populacije i odnosi među organizmima', 'Ekološka valencija, niša, gustoća populacije, simbioza i sukcesija'),
  P(33, 'G', 'Energija i kruženje tvari', 'Hranidbene mreže i piramide, ciklusi ugljika, dušika, fosfora i vode'),
  P(34, 'G', 'Bioraznolikost Hrvatske', 'Endemi, ugrožene i invazivne vrste, zaštićena područja i Crvene knjige'),
  P(35, 'G', 'Čovjek i okoliš', 'Onečišćenje, klimatske promjene, otpad, energija i ekološki otisak'),
  P(36, 'H', 'Kako se istražuje', 'Cilj, hipoteza, varijable, kontrolna skupina i protokol'),
  P(37, 'H', 'Podatci i zaključci', 'Tablice, grafovi, izračuni i zaključak koji slijedi iz podataka'),
  P(38, 'H', 'Izvori, etika i velika otkrića', 'Pouzdanost izvora, navođenje, pokusi na živim bićima i povijest biologije'),
]

export const PREDMET = {
  id: 'bio',
  obitelj: 'racunski',
  boja: '#2dd4bf',
  // Povećalo nad biljnim stanicama, autorski crtež.
  znak: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><clipPath id="l"><circle cx="86" cy="86" r="70"/></clipPath><circle cx="86" cy="86" r="70" fill="#062a2a"/><g clip-path="url(#l)"><rect x="20" y="24" width="40" height="46" rx="8" fill="#0d4a40" stroke="#4ade80" stroke-width="2.5"/><circle cx="34" cy="41" r="6" fill="#2dd4bf"/><ellipse cx="32" cy="58" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="41" cy="52" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="50" cy="58" rx="4.5" ry="3" fill="#4ade80"/><rect x="64" y="24" width="40" height="46" rx="8" fill="#0d4a40" stroke="#4ade80" stroke-width="2.5"/><circle cx="78" cy="41" r="6" fill="#2dd4bf"/><ellipse cx="76" cy="58" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="85" cy="52" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="94" cy="58" rx="4.5" ry="3" fill="#4ade80"/><rect x="108" y="24" width="40" height="46" rx="8" fill="#0d4a40" stroke="#4ade80" stroke-width="2.5"/><circle cx="122" cy="41" r="6" fill="#2dd4bf"/><ellipse cx="120" cy="58" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="129" cy="52" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="138" cy="58" rx="4.5" ry="3" fill="#4ade80"/><rect x="152" y="24" width="40" height="46" rx="8" fill="#0d4a40" stroke="#4ade80" stroke-width="2.5"/><circle cx="166" cy="41" r="6" fill="#2dd4bf"/><ellipse cx="164" cy="58" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="173" cy="52" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="182" cy="58" rx="4.5" ry="3" fill="#4ade80"/><rect x="0" y="74" width="40" height="46" rx="8" fill="#0d4a40" stroke="#4ade80" stroke-width="2.5"/><circle cx="14" cy="91" r="6" fill="#2dd4bf"/><ellipse cx="12" cy="108" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="21" cy="102" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="30" cy="108" rx="4.5" ry="3" fill="#4ade80"/><rect x="44" y="74" width="40" height="46" rx="8" fill="#0d4a40" stroke="#4ade80" stroke-width="2.5"/><circle cx="58" cy="91" r="6" fill="#2dd4bf"/><ellipse cx="56" cy="108" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="65" cy="102" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="74" cy="108" rx="4.5" ry="3" fill="#4ade80"/><rect x="88" y="74" width="40" height="46" rx="8" fill="#0d4a40" stroke="#4ade80" stroke-width="2.5"/><circle cx="102" cy="91" r="6" fill="#2dd4bf"/><ellipse cx="100" cy="108" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="109" cy="102" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="118" cy="108" rx="4.5" ry="3" fill="#4ade80"/><rect x="132" y="74" width="40" height="46" rx="8" fill="#0d4a40" stroke="#4ade80" stroke-width="2.5"/><circle cx="146" cy="91" r="6" fill="#2dd4bf"/><ellipse cx="144" cy="108" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="153" cy="102" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="162" cy="108" rx="4.5" ry="3" fill="#4ade80"/><rect x="20" y="124" width="40" height="46" rx="8" fill="#0d4a40" stroke="#4ade80" stroke-width="2.5"/><circle cx="34" cy="141" r="6" fill="#2dd4bf"/><ellipse cx="32" cy="158" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="41" cy="152" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="50" cy="158" rx="4.5" ry="3" fill="#4ade80"/><rect x="64" y="124" width="40" height="46" rx="8" fill="#0d4a40" stroke="#4ade80" stroke-width="2.5"/><circle cx="78" cy="141" r="6" fill="#2dd4bf"/><ellipse cx="76" cy="158" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="85" cy="152" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="94" cy="158" rx="4.5" ry="3" fill="#4ade80"/><rect x="108" y="124" width="40" height="46" rx="8" fill="#0d4a40" stroke="#4ade80" stroke-width="2.5"/><circle cx="122" cy="141" r="6" fill="#2dd4bf"/><ellipse cx="120" cy="158" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="129" cy="152" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="138" cy="158" rx="4.5" ry="3" fill="#4ade80"/><rect x="152" y="124" width="40" height="46" rx="8" fill="#0d4a40" stroke="#4ade80" stroke-width="2.5"/><circle cx="166" cy="141" r="6" fill="#2dd4bf"/><ellipse cx="164" cy="158" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="173" cy="152" rx="4.5" ry="3" fill="#4ade80"/><ellipse cx="182" cy="158" rx="4.5" ry="3" fill="#4ade80"/></g><circle cx="86" cy="86" r="70" fill="none" stroke="#2dd4bf" stroke-width="8"/><path d="M138 138 182 182" stroke="#2dd4bf" stroke-width="15" stroke-linecap="round"/><path d="M42 62a50 50 0 0 1 30-26" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="5" stroke-linecap="round"/></svg>',
  uvod: 'Od stanice do ekosustava, s crtežima koje možeš istraživati, riješenim primjerima i vježbama prema katalogu.',
  izvor: { naziv: 'Ispitni katalog iz Biologije, NCVVO', url: 'https://www.ncvvo.hr/wp-content/uploads/2026/09/BIO-2027.pdf' },
  cjeline,
  poglavlja,
}
