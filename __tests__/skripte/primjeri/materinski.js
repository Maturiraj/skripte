// Primjer obitelji MATERINSKI JEZIK I KNJIŽEVNOST: djelo, polazni tekst, stilska sredstva i esej. Pjesma je autorska.
import { cilj, kviz, pitanje as P, Z } from './zajednicko'

const PJESMA = 'Veče spusti svoje platno,\ngrad utihnu ko u snu.\nMoj prozor je oko zlatno\nšto još čeka tebe tu.'
export default {
  broj: 1, oznaka: 'M01', naslov: 'Kako čitati pjesmu', trajanje: '25 min',
  uvod: 'Odredit ćeš temu i stilska sredstva kratke pjesme i objasniti kako grade ugođaj.',
  dijagnostika: [P('„Prozor je oko” primjer je', ['usporedbe', 'metafore', 'onomatopeje', 'hiperbole'], 1, 'Prozor se izravno poistovjećuje s okom, bez riječi „kao”.', { lekcija: 'pjesma' })],
  lekcije: [{ id: 'pjesma', naslov: 'Od slike do ugođaja', pokriva: [Z], blokovi: [
    { p: 'Najprije pročitaj što se u pjesmi događa, zatim traži riječi koje nisu uporabljene doslovno.' },
    { djelo: { naslov: 'Prozor', autor: 'primjer za vježbu', vrsta: 'lirska pjesma', tema: 'čekanje voljene osobe', mjesto: 'grad u večer', kompozicija: 'jedna strofa, četiri stiha' } },
    { stil: [['personifikacija', '„veče spusti svoje platno”', 'večer djeluje poput osobe koja zastire grad'], ['metafora', '„prozor je oko zlatno”', 'svjetlo u prozoru postaje pogled koji čeka']] },
    { primjer: { id: 'pr-ugodaj', pokriva: [Z], q: 'Kako pjesma stvara ugođaj čekanja?', koraci: ['Nađi motive: večer, tišina, osvijetljen prozor.', 'Poveži metaforu oka s pogledom prema nekomu tko dolazi.'], odgovor: 'Tišina i jedini osvijetljen prozor ističu samoću, a metafora oka pretvara svjetlo u pogled koji čeka.' } },
    { provjera: P('Koji motiv najizravnije govori o čekanju?', ['platno', 'grad', 'san', 'oko koje još čeka'], 3, 'Zadnji stih izrijekom spominje čekanje.') },
  ] }],
  citanje: [{ id: 'c-prozor', naslov: 'Prozor', podrijetlo: 'Autorska pjesma za vježbu', pokriva: [Z], odlomci: PJESMA.split('\n'), pitanja: [P('Što znači stih „grad utihnu ko u snu”?', ['Stanovnici su otišli.', 'Grad je postao posve tih.', 'Pjesnik sanja grad.', 'Grad je srušen.'], 1, 'Tišina grada uspoređena je sa snom.')] }],
  pisanje: [{ id: 'e-prozor', naslov: 'Kratka interpretacija', pokriva: [Z], zadatak: 'Objasni kako stilska sredstva u pjesmi grade ugođaj. Navedi dva primjera iz teksta.', opseg: [60, 120], plan: ['Tema i ugođaj', 'Dva sredstva s navodom', 'Učinak i zaključak'],
    kriteriji: [['Tema', 'točno je određena', 1], ['Primjeri', 'dva točna navoda i nazivi sredstava', 4], ['Učinak', 'povezan je s ugođajem', 2]],
    ogledni: 'Pjesma govori o čekanju u tihoj gradskoj večeri. Personifikacija „veče spusti svoje platno” polako gasi grad i stvara mir. Metafora „prozor je oko zlatno” svjetlo pretvara u pogled. Tako jedan osvijetljen prozor postaje znak nade usred tišine.' }],
  vjezbe: [{ id: 'v-sredstva', vrsta: 'razvrstaj', naslov: 'Prepoznaj sredstvo', pokriva: [Z], q: 'Koje je stilsko sredstvo uporabljeno?', skupine: ['usporedba', 'metafora', 'personifikacija'], stavke: [['tih kao snijeg', 0, 'Riječ „kao” povezuje dva pojma.'], ['vjetar šapće', 2, 'Vjetru je dana ljudska radnja.'], ['njezine su riječi med', 1, 'Riječi su izravno poistovjećene s medom.']] }],
  kviz: kviz([
    P('Usporedbu od metafore najlakše razlikuje', ['riječ poput „kao”', 'broj strofa u pjesmi', 'dužina stiha', 'ime autora'], 0, 'Usporedba imenuje oba pojma i vezu među njima.'),
    P('„Veče spusti svoje platno” sadrži', ['hiperbolu', 'personifikaciju', 'onomatopeju', 'ironiju'], 1, 'Večeri je pripisana ljudska radnja.'),
    P('Strofa od četiri stiha zove se', ['distih', 'tercina', 'katren', 'sekstina'], 2, 'Distih ima dva, tercina tri, a sekstina šest stihova.'),
    P('Lirski subjekt je', ['čitatelj', 'izdavač', 'glavni lik pripovjednoga teksta', 'glas koji govori u pjesmi'], 3, 'Ne mora biti isti kao stvarni autor.'),
    P('Koji par riječi u pjesmi čini rimu?', ['platno i zlatno', 'grad i snu', 'prozor i oko', 'veče i tebe'], 0, 'Podudaraju se glasovi na kraju prvoga i trećega stiha.'),
    P('Tema pjesme je', ['gradnja grada', 'čekanje', 'putovanje', 'berba'], 1, 'Motivi vode do zadnjega stiha, u kojem se čeka.'),
    P('Raspored rime abab zove se', ['parna', 'obgrljena', 'ukrštena', 'nagomilana'], 2, 'Rimuju se prvi i treći te drugi i četvrti stih.'),
    P('Ugođaj pjesme je', ['ratnički', 'podrugljiv', 'svečan', 'tih i nježan'], 3, 'Grade ga tišina, večer i topla svjetlost prozora.'),
  ]),
  kartice: [['metafora', 'preneseno značenje bez riječi „kao”'], ['personifikacija', 'davanje ljudskih osobina neživomu']],
  sazetak: [['Postupak', 'Tema, sredstvo, navod, učinak.']],
  ciljevi: cilj('Tumačim stilsko sredstvo i njegov učinak.'),
}
