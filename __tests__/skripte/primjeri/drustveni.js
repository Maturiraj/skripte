// Primjer obitelji DRUŠTVENI I HUMANISTIČKI: autor, usporedba, vremenska crta, izvor i esej.
import { cilj, kviz, pitanje as P, Z } from './zajednicko'

export default {
  broj: 1, oznaka: 'D01', naslov: 'Podjela vlasti', trajanje: '30 min',
  uvod: 'Razlikovat ćeš tri grane vlasti, objasniti zašto se nadziru i to obrazložiti u kratkom eseju.',
  dijagnostika: [P('Koja vlast donosi zakone?', ['sudbena', 'zakonodavna', 'izvršna', 'lokalna'], 1, 'Zakone donosi parlament, nositelj zakonodavne vlasti.', { lekcija: 'podjela' })],
  lekcije: [{ id: 'podjela', naslov: 'Tri grane i međusobni nadzor', pokriva: [Z], blokovi: [
    { p: 'Podjela vlasti sprečava da jedna osoba ili tijelo donosi zakone, provodi ih i sudi po njima.' },
    { autor: { ime: 'Charles de Montesquieu', razdoblje: '1689–1755', djelo: '*O duhu zakona* (1748)', teza: 'Sloboda građana ugrožena je kad su zakonodavna, izvršna i sudbena vlast u istim rukama.', pojmovi: ['podjela vlasti', 'umjerena vlada'], prigovor: 'U parlamentarnim sustavima vlada i parlamentarna većina usko surađuju, pa odvojenost nije potpuna.' } },
    { usporedba: { zaglavlje: ['Vlast', 'Zadaća', 'Nositelj u Hrvatskoj'], redci: [['zakonodavna', 'donosi zakone', 'Hrvatski sabor'], ['izvršna', 'provodi zakone', 'Vlada i predsjednik Republike'], ['sudbena', 'sudi', 'sudovi']] } },
    { vrijeme: [['1748.', '*O duhu zakona*', 'Montesquieu objavljuje djelo o vrstama vlada i slobodi.'], ['1787.', 'Ustav SAD-a', 'Podjela vlasti ugrađena je u pisani ustav.'], ['1990.', 'Ustav Republike Hrvatske', 'Vlast je ustrojena na načelu diobe vlasti.']] },
    { izvor: { naslov: 'Zamišljena vijest', podrijetlo: 'Autorski tekst za vježbu', tekst: 'Vlada je predložila zakon. Sabor ga je izmijenio i donio, a sud je kasnije ukinuo jednu njegovu odredbu.', pitanja: [['Koje su grane vlasti prikazane i što je svaka učinila?', 'Izvršna je predložila, zakonodavna donijela, a sudbena nadzirala zakon.']] } },
    { primjer: { id: 'pr-vlast', pokriva: [Z], q: 'Ministar sam poništi sudsku presudu. Koje je načelo prekršeno i zašto?', koraci: ['Ministar pripada izvršnoj vlasti, a presuda sudbenoj.', 'Izvršna vlast ne smije preuzeti zadaću sudbene.'], odgovor: 'Prekršena je podjela vlasti jer izvršna vlast odlučuje umjesto suda.' } },
    { provjera: P('Zašto grane vlasti nadziru jedna drugu?', ['da bi zakoni bili kraći', 'da se spriječi zlouporaba moći', 'da bi sudovi donosili zakone', 'da se smanji broj stranaka'], 1, 'Uzajamni nadzor ograničava svaku granu i štiti građane.') },
  ] }],
  kartice: [['podjela vlasti', 'odvajanje zakonodavne, izvršne i sudbene vlasti'], ['uzajamni nadzor', 'ovlasti kojima jedna grana ograničava drugu']],
  citanje: [{ id: 'i-govor', naslov: 'Stajalište o vlasti', podrijetlo: 'Autorski tekst za vježbu', pokriva: [Z], odlomci: ['Jaka vlast ne mora biti vlast bez granica. Upravo ondje gdje se zna tko donosi, tko provodi, a tko sudi, građanin zna i komu se može žaliti.'],
    pitanja: [P('Koja je glavna teza teksta?', ['Vlast treba ukinuti.', 'Sudovi su jači od parlamenta.', 'Jasne granice vlasti štite građanina.', 'Građani ne trebaju pravo žalbe.'], 2, 'Autor jasnu raspodjelu zadaća povezuje s mogućnošću žalbe.')] }],
  pisanje: [{ id: 'e-vlast', naslov: 'Kratki esej', pokriva: [Z], zadatak: 'Je li dovoljno da je podjela vlasti zapisana u ustavu? Zauzmi stajalište i obrazloži ga dvama argumentima i jednim protuargumentom.', opseg: [80, 150], plan: ['Teza', 'Dva argumenta s primjerima', 'Protuargument i odgovor na njega', 'Zaključak'],
    kriteriji: [['Teza', 'jasno je izrečena', 1], ['Argumenti', 'dva različita, s primjerima', 4], ['Protuargument', 'naveden je i na njega je odgovoreno', 2], ['Pojmovi', 'točno su uporabljeni', 1]],
    ogledni: 'Zapis u ustavu nužan je, ali nije dovoljan.\n\nPrvo, podjela vlasti živi tek kad sud može poništiti nezakonitu odluku. Drugo, građani moraju znati za odluke, pa su potrebni i slobodni mediji.\n\nMoglo bi se reći da jasan ustav sam obvezuje vlast. No pravilo bez nadzora ovisi o dobroj volji onoga koga ograničava.\n\nZato ustav mora pratiti stvarna neovisnost sudova.' }],
  vjezbe: [{ id: 'v-grane', vrsta: 'razvrstaj', naslov: 'Tko odlučuje?', pokriva: [Z], q: 'Odredi granu vlasti.', skupine: ['zakonodavna', 'izvršna', 'sudbena'], stavke: [['donošenje zakona', 0, 'To je zadaća parlamenta.'], ['donošenje presude', 2, 'Presude donose sudovi.'], ['rad ministarstva', 1, 'Ministarstva provode zakone.']] }],
  kviz: kviz([
    P('Tko u Hrvatskoj donosi zakone?', ['Hrvatski sabor', 'Vlada', 'Vrhovni sud', 'pučki pravobranitelj'], 0, 'Sabor je nositelj zakonodavne vlasti.'),
    P('Ministarstvo pripada', ['sudbenoj vlasti', 'izvršnoj vlasti', 'zakonodavnoj vlasti', 'nijednoj grani'], 1, 'Ministarstva su dio izvršne vlasti jer provode zakone.'),
    P('Montesquieu podjelu vlasti povezuje ponajprije s', ['gospodarskim rastom', 'vojnom snagom', 'slobodom građana', 'nasljednim pravom'], 2, 'Spajanje vlasti u istim rukama smatra opasnim za slobodu.'),
    P('Što je primjer uzajamnoga nadzora?', ['Vlada objavi vijest.', 'Sud produži radno vrijeme.', 'Sabor izabere boju dvorane.', 'Sud ukine nezakonit propis.'], 3, 'Sudbena vlast time ograničava drugu granu.'),
    P('Neovisnost sudaca znači da', ['sude prema zakonu, bez naredbi', 'ne moraju poštovati zakon', 'sami donose zakone', 'biraju ministre'], 0, 'Neovisni su od pritiska, ali su vezani zakonom.'),
    P('Koja tvrdnja opisuje parlamentarni sustav?', ['Vlada ne odgovara nikomu.', 'Vlada treba povjerenje parlamenta.', 'Sud bira vladu.', 'Predsjednik donosi zakone.'], 1, 'Zato zakonodavna i izvršna vlast ondje usko surađuju.'),
    P('Djelo *O duhu zakona* objavljeno je', ['1689.', '1787.', '1748.', '1990.'], 2, 'Godina 1689. godina je Montesquieuova rođenja, a 1787. donesen je Ustav SAD-a.'),
    P('Ako jedno tijelo donosi, provodi i sudi, riječ je o', ['decentralizaciji', 'referendumu', 'lokalnoj samoupravi', 'koncentraciji vlasti'], 3, 'Sve su tri zadaće u istim rukama, suprotno podjeli vlasti.'),
  ]),
  sazetak: [['Tri vlasti', 'Zakonodavna donosi, izvršna provodi, sudbena sudi.']],
  ciljevi: cilj('Razlikujem grane vlasti i obrazlažem njihov nadzor.'),
}
