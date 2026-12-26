// Primjer obitelji RAČUNSKI I PRIRODOSLOVNI: formula, postupak, pokus i brojčani odgovor s jedinicom.
import { cilj, kviz, pitanje as P, Z } from './zajednicko'

export default {
  broj: 1, oznaka: 'R01', naslov: 'Gustoća', trajanje: '25 min',
  uvod: 'Izračunat ćeš gustoću tijela i pokusom objasniti zašto neko tijelo pluta.',
  dijagnostika: [P('Koja je mjerna jedinica gustoće?', ['kg', 'm³', 'kg/m³', 'N'], 2, 'Gustoća je masa podijeljena obujmom, pa je jedinica kg/m³.', { lekcija: 'gustoca' })],
  lekcije: [{ id: 'gustoca', naslov: 'Masa i obujam', pokriva: [Z], blokovi: [
    { p: 'Gustoća kaže kolika je masa jedinice obujma. Ne ovisi o veličini tijela, nego o tvari.' },
    { formula: { naziv: 'Gustoća', izraz: 'ρ = m / V', velicine: [['ρ', 'gustoća', 'kg/m³'], ['m', 'masa', 'kg'], ['V', 'obujam', 'm³']], uvjet: 'za tijelo od jedne tvari; inače je to srednja gustoća' } },
    { pokus: { naslov: 'pluta li jaje', cilj: 'Istražiti ovisi li plutanje o gustoći vode.', hipoteza: 'Jaje pluta kad u vodi ima dovoljno soli.', nezavisna: 'masa otopljene soli', zavisna: 'tone li jaje ili pluta', kontrola: 'ista čaša vode bez soli', stalno: 'jaje, količina i temperatura vode', postupak: ['Stavi jaje u vodu bez soli.', 'Dodaji sol žlicu po žlicu i miješaj.', 'Zapiši kad jaje počne plutati.'], rezultat: 'U vodi bez soli jaje tone, a u dovoljno slanoj pluta.', zakljucak: 'Sol povećava gustoću vode. Tijelo pluta kad mu je srednja gustoća manja od gustoće tekućine.' } },
    { primjer: { id: 'pr-gustoca', pokriva: [Z], q: 'Kocka brida 2 cm ima masu 21,6 g. Kolika joj je gustoća?', koraci: ['V = 2 · 2 · 2 = 8 cm³', 'ρ = 21,6 g : 8 cm³ = 2,7 g/cm³'], odgovor: '2,7 g/cm³, odnosno 2700 kg/m³' } },
    { provjera: P('Predmet prerežeš na dva jednaka dijela. Gustoća svakoga dijela je', ['dvostruko manja', 'dvostruko veća', 'jednaka kao prije', 'jednaka nuli'], 2, 'Prepolovili su se i masa i obujam, pa je omjer isti.') },
  ] }],
  kartice: [['gustoća', 'masa jedinice obujma'], ['obujam', 'prostor koji tijelo zauzima']],
  vjezbe: [{ id: 'v-gustoca', vrsta: 'racun', naslov: 'Komad metala', pokriva: [Z], q: 'Komad metala mase 89 g istisne 10 cm³ vode. Izračunaj gustoću u obje jedinice.', polja: [['ρ', 8.9, 'g/cm³'], ['ρ u SI', 8900, 'kg/m³']], koraci: ['ρ = 89 g : 10 cm³ = 8,9 g/cm³', '1 g/cm³ = 1000 kg/m³, dakle 8900 kg/m³'], exp: 'Istisnuta voda ima isti obujam kao uronjeno tijelo.' }],
  kviz: kviz([
    P('Masa je 6 g, a obujam 3 cm³. Gustoća je', ['2 g/cm³', '18 g/cm³', '0,5 g/cm³', '9 g/cm³'], 0, '6 g podijeljeno s 3 cm³ daje 2 g/cm³.'),
    P('Koliko je 1 g/cm³ u kg/m³?', ['1', '1000', '100', '10'], 1, '1 m³ ima milijun cm³, a 1 kg tisuću grama.'),
    P('Kako mjeriš obujam nepravilnoga kamena?', ['vagom', 'ravnalom', 'istiskivanjem vode', 'termometrom'], 2, 'Porast razine vode jednak je obujmu uronjenoga kamena.'),
    P('Zašto ulje pluta na vodi?', ['ima veću masu', 'toplije je', 'ima veći obujam', 'ima manju gustoću'], 3, 'O plutanju odlučuje gustoća, a ne ukupna masa.'),
    P('Obujam plina se smanji, masa ostane ista. Gustoća', ['raste', 'pada', 'ostaje ista', 'nestaje'], 0, 'Ista masa u manjem obujmu daje veći omjer m / V.'),
    P('Iz formule ρ = m / V slijedi', ['m = V / ρ', 'm = ρ · V', 'V = ρ · m', 'V = ρ / m'], 1, 'Množenjem s V dobiva se m = ρ · V.'),
    P('Koja je veličina u pokusu s jajetom nezavisna?', ['položaj jajeta', 'masa jajeta', 'masa soli', 'visina čaše'], 2, 'Nezavisnu veličinu sami mijenjamo, a to je dodana sol.'),
    P('Tijelo gustoće 0,8 g/cm³ u vodi', ['tone', 'lebdi na dnu', 'otapa se', 'pluta'], 3, 'Gustoća mu je manja od gustoće vode, 1 g/cm³.'),
  ]),
  sazetak: [['Gustoća', 'ρ = m / V. Tijelo pluta ako je rjeđe od tekućine.']],
  ciljevi: cilj('Računam gustoću i objašnjavam plutanje.'),
}
