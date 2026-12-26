// Identitet i popis poglavlja Njemačkoga. Raspored kataloških zahtjeva je u katalog.json.
// Broj se upisuje u GOTOVA tek kad poglavlje pokriva sve svoje zahtjeve.
import { CJELINE, poglavljaJezika, znakJezika } from '../jezici/predlozak'

const GOTOVA = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const BOJA = '#a78bfa'

export const PREDMET = {
  id: 'nje',
  boja: BOJA,
  znak: znakJezika('De', BOJA),
  uvod: 'Njemački za obje razine: gramatika, vokabular, pisanje, čitanje i slušanje, s riješenim primjerima i vježbama prema katalogu.',
  izvor: { naziv: 'Ispitni katalog iz Njemačkoga jezika, NCVVO', url: 'https://www.ncvvo.hr/wp-content/uploads/2026/09/NJEM-2027.pdf' },
  cjeline: CJELINE,
  poglavlja: poglavljaJezika({
  'A-gramatika': [
    ['Deklinacija pridjeva', 'Nastavci uz član i bez njega, stupnjevanje i participi kao pridjevi'],
    ['Glagolska rekcija', 'Glagoli i pridjevi s prijedlozima, padež uz prijedlog'],
    ['Prijedložne zamjenice', 'da(r)- i wo(r)-, zamjenice i hin/her'],
    ['Prošla vremena u pripovijedanju', 'Perfekt, preterit, pluskvamperfekt, futur i vremenske rečenice'],
    ['Pasiv i vršitelj radnje', 'Vorgangspassiv, von i durch, načinske rečenice'],
    ['Konjunktiv II i uvjet', 'Nestvarni uvjet, želja, uljudna molba i pretpostavka'],
    ['Odnosne rečenice', 'Odnosne zamjenice, usporedbe i prilozi'],
    ['Infinitivne konstrukcije', 'zu + infinitiv, um ... zu, ohne ... zu i skraćivanje rečenica'],
    ['Red riječi i višestruko složene rečenice', 'Položaj glagola, veznici i neupravni govor'],
  ],
  'A-vokabular': [
    ['Složenice, tvorba i kolokacije', 'Rod složenica, član, brojevi i ustaljeni spojevi'],
  ],
  'A-pisanje': [
    ['Plan eseja i odrednice', 'Od zadatka do nacrta po odlomcima'],
    ['Argumenti i suprotna stajališta', 'Za i protiv, primjer i vlastiti stav'],
    ['Kohezija i neutralni stil', 'Povezivanje odlomaka i primjeren registar'],
    ['Revizija eseja od 200–250 riječi', 'Provjera sadržaja, riječi i gramatike'],
  ],
  'A-razumijevanje': [
    ['Stav autora i argumenti', 'Glavna misao, stav i argumentacija'],
    ['Umetanje rečenica', 'Kako zamjenice i veznici određuju mjesto rečenice'],
    ['Leksičke i gramatičke praznine', 'Izbor riječi i oblika prema kontekstu'],
    ['Parafraza i zaključivanje', 'Isto značenje drugim riječima i ono što nije izrečeno'],
    ['Kratke izjave i namjera', 'Tko govori, kome i s kojom namjerom'],
    ['Intervju i razlike govornika', 'Stavovi, razlozi i neslaganje'],
    ['Bilježenje podataka iz duljeg izlaganja', 'Brojke, nazivi i kratke bilješke'],
  ],
  'A-priprema': [
    ['Probni ispit A', 'Čitanje, slušanje i pisanje zajedno'],
  ],
  'B-gramatika': [
    ['Članovi i padeži', 'der, die, das i četiri padeža'],
    ['Prijedlozi mjesta i kretanja', 'Gdje i kamo, padež uz prijedlog'],
    ['Prezent i modalni glagoli', 'Sprezanje, zapovijed i uljudna molba'],
    ['Perfekt i česti oblici preterita', 'Prošlost, budućnost i prezent pasiva'],
    ['Odvojivi glagoli i red riječi', 'Glagolski okvir, povratni glagoli i pitanja'],
    ['Razlozi i zavisne rečenice', 'weil, dass, wenn, als, odnosne i namjerne rečenice'],
  ],
  'B-vokabular': [
    ['Predstavljanje i obitelj', 'Osobni podatci, dom i ljudi oko tebe'],
    ['Vrijeme, brojevi i dogovori', 'Sat, datum, cijene i dogovaranje'],
    ['Škola, posao i slobodno vrijeme', 'Svakodnevica, planovi i mišljenje'],
    ['Putovanja i snalaženje', 'Prijevoz, smjerovi, kupnja i usluge'],
  ],
  'B-pisanje': [
    ['Odgovor na sve točke poruke', 'Elektronička pošta prema odrednicama'],
    ['Uređivanje 80–100 riječi', 'Povezivanje, pravopis i brojanje riječi'],
  ],
  'B-razumijevanje': [
    ['Oglasi i obavijesti', 'Brzo pronalaženje bitnoga podatka'],
    ['Poruke i povezivanje informacija', 'Tko što treba i koji tekst tome odgovara'],
    ['Dopunjavanje teksta', 'Riječ koja pristaje po značenju i obliku'],
    ['Slušanje najava i promjena termina', 'Vrijeme, mjesto i ono što se promijenilo'],
    ['Razgovori i namjera govornika', 'Što sugovornik želi i kako to znamo'],
  ],
  'B-priprema': [
    ['Probni ispit B', 'Čitanje, slušanje i pisanje zajedno'],
  ],
  }, GOTOVA),
}
