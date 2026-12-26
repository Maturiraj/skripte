'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Boje: tirkizna zdrava stanica i spašavatelj, žuta promijenjena stanica, ružičasta zloćudna stanica i krv, plava osoba kojoj se pomaže.
// Redoslijed prve pomoći prati smjernice Europskoga vijeća za reanimatologiju iz 2025.
const R = '#fb7185', TR = '#9f1239', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', TT = '#0f4f4a', TLO = '#04181b', SV = '#e2e8f0', Z = '#4ade80'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const natpis = (x, y, t, boja = SV, sidro = 'middle', vel = 15) => <text key={t + x + '-' + y} x={x} y={y} textAnchor={sidro} fontSize={vel} fill={boja}>{t}</text>
const strelica = (x1, y1, x2, y2, boja, w = 4) => {
  const a = Math.atan2(y2 - y1, x2 - x1), k = d => `${(x2 - 10 * Math.cos(a + d)).toFixed(1)} ${(y2 - 10 * Math.sin(a + d)).toFixed(1)}`
  return <path key={[x1, y1, x2, y2].join()} d={`M${x1} ${y1}L${x2} ${y2}M${k(.6)}L${x2} ${y2} ${k(-.6)}`} fill="none" stroke={boja} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
}
const Izbor = ({ stavke, b, setB, naziv }) => <div className={s.gumbi} role="group" aria-label={naziv}>{Object.entries(stavke).map(([k, ime]) =>
  <button key={k} type="button" aria-pressed={b === k} onClick={() => setB(k)}>{ime}</button>)}</div>

/* ---------- Prva pomoć: osoba koja leži i ne reagira ---------- */
const POMOC = {
  sigurnost: ['Sigurnost', 'Zastani i pogledaj oko sebe: promet, struja, vatra, dim, staklo, duboka voda. Ako pristup nije siguran, ne prilazi, nego zovi 112.', 'svijest'],
  svijest: ['Svijest', 'Glasno pitaj: „Čujete li me?” i lagano protresi ramena. Pogledaj krvari li osoba jako. Ovdje osoba ne reagira.', 'poziv'],
  poziv: ['Poziv', 'Nazovi 112 ili 194 i uključi zvučnik, da ruke ostanu slobodne. Ako ima drugih ljudi, jednu osobu pošalji po AVD. Dispečer te vodi kroz postupak.', 'disanje'],
  disanje: ['Disanje', 'Zabaci glavu i podigni bradu. Najviše 10 sekundi gledaj diže li se prsni koš, slušaj i osjeti dah. Rijetki, hroptavi udisaji nisu normalno disanje. Što vidiš?', null],
  bocni: ['Diše normalno: bočni položaj', 'Ako nema sumnje na ozljedu, okreni osobu na bok. Glava ostaje zabačena, pa jezik i povraćeni sadržaj ne zatvaraju dišni put. Provjeravaj disanje do dolaska hitne službe. Ozlijeđenu osobu ne okreći, nego slijedi upute dispečera.', null],
  pritisci: ['Ne diše normalno: pritisci', 'Dlanove stavi na sredinu prsnoga koša. Pritišći 5 do 6 cm duboko, 100 do 120 puta u minuti. Nakon 30 pritisaka slijede 2 upuha. Ako upuhe ne znaš ili ne želiš davati, pritišći bez prekida.', 'avd'],
  avd: ['AVD', 'Čim uređaj stigne, uključi ga i slijedi glasovne upute. Dok analizira ritam ili isporučuje šok, nitko ne dira osobu. Zatim odmah nastavi s pritiscima dok hitna služba ne preuzme.', null],
}
// Osoba na leđima, glava desno.
const lezi = <g key="l"><path d="M52 206H190" stroke="#1e3a5f" strokeWidth="20" strokeLinecap="round" /><path d="M192 202H276" stroke={P} strokeWidth="32" strokeLinecap="round" /><path d="M262 218H196" stroke="#7dd3fc" strokeWidth="9" strokeLinecap="round" /><circle cx="318" cy="200" r="20" fill="#fcd9bd" /></g>
// Spašavatelj kleči iza osobe; (gx, gy) je glava, `ruke` putanja ruku.
const kleci = (gx, gy, ruke) => <g key="k" strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={`M${gx - 6} ${gy + 34}L${gx - 22} 172`} stroke={T} strokeWidth="30" /><path d={ruke} stroke="#5eead4" strokeWidth="10" /><circle cx={gx} cy={gy} r="18" fill="#fcd9bd" /></g>
const oblacic = (x, y, w, t) => <g key={t}><rect x={x} y={y} width={w} height="32" rx="12" fill="#fff" /><text x={x + w / 2} y={y + 21} textAnchor="middle" fontSize="15" fill={TLO}>{t}</text></g>
const PRIZOR = {
  sigurnost: [lezi, <g key="s" strokeLinecap="round"><path d="M70 74V128" stroke={T} strokeWidth="28" /><path d="M64 142V188M78 142V188" stroke="#1e3a5f" strokeWidth="12" /><path d="M78 78 112 60" stroke="#5eead4" strokeWidth="9" /><circle cx="70" cy="42" r="17" fill="#fcd9bd" /></g>,
    <g key="t"><path d="M226 62 266 132H186z" fill={ZU} stroke={TLO} strokeWidth="3" strokeLinejoin="round" /><path d="M226 86v20" stroke={TLO} strokeWidth="7" strokeLinecap="round" /><circle cx="226" cy="119" r="4" fill={TLO} /></g>, natpis(226, 48, 'je li sigurno?', ZU)],
  svijest: [kleci(236, 86, 'M232 122L262 160 280 188M224 126L236 164 256 190'), lezi, oblacic(262, 40, 122, 'Čujete li me?'), natpis(20, 60, 'lagano protresi', T, 'start'), natpis(20, 80, 'ramena', T, 'start')],
  poziv: [kleci(200, 90, 'M198 124L240 132 262 116M190 128L200 164'), lezi, <g key="m"><rect x="262" y="72" width="40" height="66" rx="8" fill="#0f172a" stroke={SV} strokeWidth="3" />{natpis(282, 110, '112', Z, 'middle', 16)}<path d="M312 90q10 14 0 28M324 82q16 22 0 44" stroke={Z} strokeWidth="4" fill="none" strokeLinecap="round" /></g>, natpis(20, 60, '112 ili 194', Z, 'start'), natpis(20, 80, 'zvučnik', Z, 'start')],
  disanje: [kleci(276, 124, 'M262 150L300 162 316 180M258 158L290 186 330 218'), lezi, <path key="d" d="M346 194q12-8 22 0t22 0M346 208q12-8 22 0t22 0" stroke={SV} strokeWidth="3" fill="none" />, natpis(20, 50, 'glava zabačena, brada gore', T, 'start'), natpis(20, 72, 'najviše 10 s', ZU, 'start'), natpis(368, 176, 'diše li?', SV, 'middle', 14)],
  bocni: [<g key="b" strokeLinecap="round" strokeLinejoin="round" fill="none"><path d="M176 158 122 168 58 162" stroke="#1e3a5f" strokeWidth="22" /><path d="M176 164 138 204 78 210" stroke="#31598c" strokeWidth="22" /><path d="M188 158 270 146" stroke={P} strokeWidth="44" /><path d="M270 160 304 206 350 200" stroke="#38a5d8" strokeWidth="13" /><path d="M262 140 300 172 322 168" stroke="#7dd3fc" strokeWidth="13" /><circle cx="318" cy="142" r="21" fill="#fcd9bd" /><path d="M334 150q5 3 3 8" stroke={TLO} strokeWidth="3" /></g>, natpis(200, 42, 'pogled odozgo', S), natpis(200, 66, 'usta prema dolje, dišni put otvoren', T), natpis(20, 238, 'gornja noga savijena daje oslonac', SV, 'start', 14)],
  pritisci: [lezi, kleci(228, 58, 'M222 92L230 142 236 180M226 92L238 142 242 180'), strelica(284, 130, 284, 172, ZU, 5), natpis(300, 146, '5–6 cm', ZU, 'start'), natpis(20, 50, '100–120 / min', T, 'start'), natpis(20, 74, '30 pritisaka : 2 upuha', SV, 'start')],
  avd: [lezi, <g key="a"><rect x="80" y="66" width="92" height="66" rx="12" fill={Z} stroke={TLO} strokeWidth="3" /><path d="M126 118c-34-18-24-42-8-38 5 1 8 7 8 7s3-6 8-7c16-4 26 20-8 38z" fill="#fff" /><path d="M130 82l-10 16h12l-8 16" stroke={TR} strokeWidth="4" fill="none" strokeLinejoin="round" /><path d="M172 88Q262 84 262 184M172 110Q214 120 206 192" stroke={S} strokeWidth="3" fill="none" /><rect x="250" y="183" width="26" height="15" rx="4" fill="#fff" /><rect x="194" y="195" width="26" height="15" rx="4" fill="#fff" /></g>, natpis(126, 52, 'AVD', Z), natpis(386, 60, 'slijedi glasovne', SV, 'end'), natpis(386, 80, 'upute', SV, 'end')],
}
function Pomoc() {
  const [put, setPut] = useState(['sigurnost'])
  const k = put[put.length - 1], [ime, opis, dalje] = POMOC[k], idi = x => setPut([...put, x])
  return <div>
    <svg viewBox="0 0 400 250" role="img" aria-label={`Prva pomoć osobi koja leži, korak ${put.length}: ${ime}`}>
      <rect width="400" height="250" rx="14" fill={TLO} />{k !== 'bocni' && <path d="M10 224H390" stroke="#334155" strokeWidth="4" />}{PRIZOR[k]}
    </svg>
    <p className={s.opis} aria-live="polite"><strong>{put.length}. {ime}.</strong> {opis}</p>
    <div className={s.gumbi}>
      <button type="button" disabled={put.length === 1} onClick={() => setPut(put.slice(0, -1))}>‹ natrag</button>
      {dalje && <button type="button" onClick={() => idi(dalje)}>sljedeći korak ›</button>}
      {k === 'disanje' && <><button type="button" onClick={() => idi('bocni')}>diše normalno</button><button type="button" onClick={() => idi('pritisci')}>ne diše normalno</button></>}
      {(k === 'bocni' || k === 'avd') && <button type="button" onClick={() => setPut(['sigurnost'])}>ispočetka</button>}
    </div>
  </div>
}

/* ---------- Tkivo: zajednički dijelovi ---------- */
// vrsta: 0 zdrava, 1 jedna promjena, 2 više promjena
const BOJE = [[TT, T, '#99f6e4'], ['#78500a', ZU, '#fde68a'], [TR, R, '#fecdd3']]
const okrugla = (x, y, v, r = 13) => { const [f, st, j] = BOJE[v]
  return <g key={x + '-' + y}><circle cx={x} cy={y} r={r} fill={f} stroke={st} strokeWidth="2.5" /><circle cx={x} cy={y} r={v === 2 ? r * .55 : r * .36} fill={j} /></g> }
const stupasta = (i, v = 0) => { const [f, st, j] = BOJE[v]
  return <g key={'s' + i}><rect x={9 + i * 32} y="104" width="29" height="46" rx="6" fill={f} stroke={st} strokeWidth="2.5" /><circle cx={23.5 + i * 32} cy="134" r="6" fill={j} /></g> }
const krv = (x, y) => <ellipse key={x + '-' + y} cx={x} cy={y} rx="7" ry="4.5" fill="#fda4af" />
const zila = <g key="z"><path d="M0 226H400" stroke={TR} strokeWidth="34" /><path d="M0 208H400M0 244H400" stroke={R} strokeWidth="3" />{[[24, 222], [70, 232], [120, 220], [166, 232], [286, 232], [368, 222]].map(([x, y]) => krv(x, y))}</g>
const membrana = (rupa) => <path key="m" d={rupa ? 'M4 156H164M238 156H396' : 'M4 156H396'} stroke={SV} strokeWidth="5" strokeLinecap="round" />

/* ---------- Nastanak tumora korak po korak ---------- */
const KORACI = [
  ['Zdravo tkivo', 'Stanice se dijele samo kad treba zamijeniti istrošene. Oštećena stanica popravi DNA ili uđe u apoptozu.', 'dioba pod nadzorom'],
  ['Prva promjena', 'U jednoj stanici nastane mutacija koja mijenja gen za nadzor diobe, primjerice protoonkogen postane onkogen. Tkivo još izgleda uredno.', '1 promijenjena stanica'],
  ['Umnažanje', 'Stanica se dijeli češće od susjednih i mutaciju predaje potomcima. Nastaje klon, skupina stanica istoga podrijetla.', 'klon stanica'],
  ['Nove promjene', 'Svaka dioba nova je prilika za pogrešku. Kad zakaže i tumor-supresorski gen, oštećene stanice nastave se dijeliti. Bazalna membrana još je cijela, pa je odstranjenje obično vrlo uspješno.', 'više mutacija'],
  ['Prodor', 'Neke stanice razgrade bazalnu membranu i ulaze u okolno tkivo. Tumor je sada zloćudan. Signalima potiče rast novih krvnih žila koje mu dovode kisik i hranu.', 'prodor u tkivo'],
  ['Širenje', 'Pojedine stanice uđu u krvnu ili limfnu žilu. Mali dio njih preživi i u drugom organu osnuje novi tumor, metastazu.', 'stanice u krvi'],
]
// [x, y, prvi korak, vrsta]
const KLON = [[176, 92, 2, 1], [204, 88, 2, 1], [230, 92, 2, 1], [190, 66, 2, 1], [218, 64, 2, 1], [152, 90, 3, 2], [254, 88, 3, 2], [168, 64, 3, 2], [242, 62, 3, 2], [204, 40, 3, 2], [180, 42, 3, 2], [230, 38, 3, 2],
  [186, 158, 4, 2], [214, 160, 4, 2], [172, 182, 4, 2], [200, 184, 4, 2], [228, 182, 4, 2]]
function Tumor() {
  const [i, setI] = useState(0)
  const [ime, opis, znak] = KORACI[i]
  return <div>
    <svg viewBox="0 0 400 276" role="img" aria-label={`Nastanak tumora, korak ${i + 1} od ${KORACI.length}: ${ime}. ${znak}.`}>
      <rect width="400" height="276" rx="14" fill={TLO} />{zila}{membrana(i >= 4)}
      {i >= 4 && <path d="M268 208C262 190 252 184 246 172M144 208C150 196 154 194 158 186" stroke={R} strokeWidth="7" fill="none" strokeLinecap="round" />}
      {n(12, j => stupasta(j, i >= 1 && j === 6 ? 1 : i >= 2 && (j === 5 || j === 7) ? (i >= 3 ? 2 : 1) : 0))}
      {KLON.filter(c => c[2] <= i).map(([x, y, , v]) => okrugla(x, y, v))}
      {i === 5 && <>{okrugla(216, 224, 2, 11)}{okrugla(326, 226, 2, 11)}{strelica(342, 226, 392, 226, '#fff')}</>}
      {i === 0 ? natpis(200, 60, 'epitel', T) : i === 1 && strelica(215, 66, 215, 98, ZU)}{i === 1 && natpis(215, 54, 'mutacija', ZU)}
      {natpis(12, 26, znak, i < 1 ? T : i < 3 ? ZU : R, 'start', 16)}
      {natpis(12, 178, 'bazalna', S, 'start', 14)}{natpis(12, 194, 'membrana', S, 'start', 14)}{natpis(390, 196, 'krvna žila', R, 'end', 14)}
      {i === 5 && natpis(390, 264, 'prema drugom organu', SV, 'end', 14)}
    </svg>
    <div className={s.gumbi}>
      <button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>‹ prethodni korak</button>
      <button type="button" disabled={i === KORACI.length - 1} onClick={() => setI(i + 1)}>sljedeći korak ›</button>
    </div>
    <p className={s.opis} aria-live="polite"><strong>{i + 1}. od {KORACI.length}: {ime}.</strong> {opis}</p>
  </div>
}

/* ---------- Dobroćudni i zloćudni tumor ---------- */
const VRSTE = {
  dobrocudni: ['Dobroćudni tumor', 'Stanice su slične zdravima, tumor raste kao cjelina i ne prodire kroz bazalnu membranu. Smeta ako pritišće okolno tkivo ili luči hormone.'],
  zlocudni: ['Zloćudni tumor', 'Stanice su nejednake, s velikim jezgrama. Prodiru u okolno tkivo i mogu ući u krvnu ili limfnu žilu te stvoriti metastaze.'],
}
const V_MJESTA = { 1: [40, 70, 40, 116], 2: [92, 184, 92, 157], 3: [286, 44, 246, 60], 4: [60, 262, 60, 236], 5: [330, 178, 330, 218] }
function Vrste({ bezNaziva }) {
  const [b, setB] = useState('dobrocudni')
  const zlo = bezNaziva || b === 'zlocudni'
  return <div>
    <svg viewBox="0 0 400 282" role="img" aria-label={bezNaziva ? 'Shematski presjek tkiva s tumorom i pet označenih dijelova' : VRSTE[b].join('. ')}>
      <rect width="400" height="282" rx="14" fill={TLO} />{zila}{membrana(zlo)}
      {n(12, j => stupasta(j, zlo && j > 4 && j < 8 ? 2 : !zlo && j > 4 && j < 8 ? 1 : 0))}
      {zlo ? <>{KLON.map(([x, y], j) => okrugla(x, y, 2, 11 + j % 4))}{okrugla(330, 226, 2, 11)}{okrugla(222, 212, 2, 11)}</>
        : <><path d="M136 100C126 2 282 2 272 100" fill="none" stroke={SV} strokeWidth="3" strokeDasharray="7 5" />{[[160, 88], [188, 90], [216, 90], [244, 88], [174, 64], [202, 65], [230, 64], [202, 47]].map(([x, y]) => okrugla(x, y, 1))}</>}
      {bezNaziva ? Object.entries(V_MJESTA).map(([k, [x, y, cx, cy]]) => <g key={k} data-oznaka={k}><path d={`M${x} ${y}L${cx} ${cy}`} stroke="#fff" strokeWidth="2.5" /><circle cx={cx} cy={cy} r="3.5" fill="#fff" />
        <circle cx={x} cy={y} r="13" fill="#fff" stroke={TLO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{k}</text></g>)
        : <>{natpis(12, 90, 'zdravi epitel', T, 'start')}{natpis(12, 178, 'bazalna membrana', SV, 'start', 14)}{natpis(12, 264, 'krvna žila', R, 'start', 14)}
          {zlo ? <>{natpis(276, 40, 'nejednake', R, 'start')}{natpis(276, 58, 'stanice', R, 'start')}{natpis(392, 178, 'prodor i ulazak', R, 'end', 14)}{natpis(392, 196, 'u žilu', R, 'end', 14)}</>
            : <>{natpis(286, 48, 'ovojnica', SV, 'start')}{natpis(392, 178, 'membrana je cijela', ZU, 'end', 14)}</>}</>}
    </svg>
    {!bezNaziva && <><Izbor stavke={{ dobrocudni: 'dobroćudni', zlocudni: 'zloćudni' }} b={b} setB={setB} naziv="Vrsta tumora" /><p className={s.opis} aria-live="polite"><strong>{VRSTE[b][0]}.</strong> {VRSTE[b][1]}</p></>}
  </div>
}

/* ---------- Poticaj i kočnica diobe ---------- */
function Geni() {
  const [signal, setSignal] = useState('ne'), [onko, setOnko] = useState('proto'), [sup, setSup] = useState('2')
  const stalno = onko === 'onko', poticaj = stalno || signal === 'da', kocnica = sup !== '0'
  const [stanica, ishod, opis] = !poticaj ? [1, 'stanica miruje', kocnica ? `Nema signala rasta, pa nema ni diobe.${sup === '1' ? ' Jedna ispravna kopija supresora još je dovoljna za nadzor.' : ''}` : 'Nema signala rasta, pa se stanica ne dijeli. No nadzora više nema: kad signal stigne, oštećenja će proći dalje.']
    : !stalno && kocnica ? [2, 'nadzirana dioba', `Stanica se dijeli jer je dobila signal, a supresor prije toga provjeri DNA.${sup === '1' ? ' Jedna ispravna kopija obično je dovoljna, ali pričuve više nema.' : ''}`]
      : stalno && kocnica ? [3, 'kočnica još zadržava', 'Onkogen potiče diobu i bez signala. Supresor može zaustaviti ciklus ili pokrenuti apoptozu, pa tumor ne mora nastati.']
        : !stalno ? [4, 'dioba bez provjere', 'Dioba kreće na signal, ali se oštećena DNA ne zaustavlja. Mutacije se zato brže nakupljaju.']
          : [9, 'nenadzirana dioba', 'Poticaj je stalan, a kočnice nema. Stanice se umnažaju i skupljaju nove mutacije.']
  const boja = stanica < 3 ? 0 : stanica < 5 ? 1 : 2
  const traka = (x, ime, puna, b, tekst) => <g><rect x={x} y="40" width="34" height="120" rx="10" fill="#0f172a" stroke={S} strokeWidth="2" />{puna > 0 && <rect x={x + 5} y={155 - 110 * puna} width="24" height={110 * puna} rx="6" fill={b} />}{natpis(x + 17, 28, ime, b)}{natpis(x + 17, 182, tekst, SV, 'middle', 14)}</g>
  return <div>
    <svg viewBox="0 0 400 200" role="img" aria-label={`Poticaj diobi ${poticaj ? 'uključen' : 'isključen'}, kočnica ${kocnica ? 'radi' : 'ne radi'}: ${ishod}`}>
      <rect width="400" height="200" rx="14" fill={TLO} />
      {traka(36, 'poticaj', poticaj ? 1 : 0, ZU, stalno ? 'stalan' : poticaj ? 'na signal' : 'nema')}{traka(330, 'kočnica', sup === '2' ? 1 : sup === '1' ? .55 : 0, P, sup === '0' ? 'ne radi' : 'radi')}
      {n(stanica, i => okrugla(200 + (stanica === 1 ? 0 : stanica === 2 ? i * 40 - 20 : stanica === 3 ? i * 40 - 40 : stanica === 4 ? (i % 2) * 40 - 20 : (i % 3) * 38 - 38), stanica < 4 ? 98 : stanica === 4 ? 78 + (i >> 1) * 40 : 62 + Math.floor(i / 3) * 38, boja, 17))}
      {natpis(200, 182, ishod, BOJE[boja][1], 'middle', 16)}
    </svg>
    <p>Signal rasta</p><Izbor stavke={{ ne: 'nema ga', da: 'ima ga' }} b={signal} setB={setSignal} naziv="Signal rasta" />
    <p>Gen koji potiče diobu</p><Izbor stavke={{ proto: 'protoonkogen', onko: 'onkogen' }} b={onko} setB={setOnko} naziv="Gen koji potiče diobu" />
    <p>Ispravne kopije tumor-supresorskoga gena</p><Izbor stavke={{ 2: 'dvije', 1: 'jedna', 0: 'nijedna' }} b={sup} setB={setSup} naziv="Ispravne kopije tumor-supresorskoga gena" />
    <p className={s.opis} aria-live="polite"><strong>{ishod[0].toUpperCase() + ishod.slice(1)}.</strong> {opis}</p>
  </div>
}

/* ---------- Dokle dopiru onečišćivači zraka ---------- */
const ZRAK = {
  pm10: ['PM10', 'čestice do 10 µm', 'Krupnije među njima zadržavaju se u nosu, dušniku i bronhima. Sluz ih hvata, a trepetljike je pokreću prema ždrijelu. Nadražuju sluznicu i izazivaju kašalj.', [[110, 40], [118, 60], [128, 88], [122, 112], [100, 146], [152, 148], [132, 130]], 5],
  pm25: ['PM2,5', 'čestice do 2,5 µm', 'Dopiru do plućnih mjehurića, gdje nema trepetljika. Potiču upalu, a najsitnije mogu prijeći u krv. Zato utječu i na srce i krvne žile.', [[126, 100], [92, 160], [164, 164], [270, 76], [300, 96], [322, 74], [286, 112], [250, 100], [262, 168], [330, 164]], 3],
  o3: ['ozon', 'prizemni ozon', 'Jako oksidira molekule u sluznici cijeloga dišnog puta. Nastaje za sunčanih dana iz ispušnih plinova, pa je tada tjelovježba na zraku bolja ujutro.', [[112, 48], [124, 80], [124, 118], [96, 154], [158, 156], [268, 84], [312, 84], [290, 108]], 4],
  co: ['CO', 'ugljikov(II) oksid', 'Plin bez boje i mirisa. Prolazi stijenku mjehurića i veže se na hemoglobin mnogo čvršće od kisika, pa krv prenosi manje kisika. Kod sumnje iziđi na zrak i zovi 112.', [[290, 90], [240, 164], [274, 166], [308, 166], [342, 164]], 4],
}
function Zrak() {
  const [b, setB] = useState('pm10')
  const [, puno, opis, tocke, r] = ZRAK[b]
  return <div>
    <svg viewBox="0 0 400 240" role="img" aria-label={`Dišni put i plućni mjehurić. ${puno}: ${opis}`}>
      <rect width="400" height="240" rx="14" fill={TLO} />
      <path d="M126 122C70 108 34 150 40 214H112L122 150zM126 122C180 108 214 150 208 214H138L128 150z" fill="#3b1626" stroke={R} strokeWidth="2" />
      <g fill="none" stroke="#f9a8b4" strokeLinecap="round" strokeLinejoin="round"><path d="M104 28C118 40 124 56 124 80V126L88 160M124 126 164 160" strokeWidth="18" /><path d="M88 160 66 184M88 160 96 194M164 160 184 184M164 160 156 194" strokeWidth="8" /></g>
      <circle cx="184" cy="190" r="9" fill="none" stroke="#fff" strokeWidth="2.5" /><path d="M190 182 236 116" stroke="#fff" strokeWidth="2" strokeDasharray="5 4" />
      <path d="M272 34C272 48 262 52 246 60 220 82 236 134 290 134S360 82 334 60C318 52 308 48 308 34" fill="#3b1626" stroke="#f9a8b4" strokeWidth="5" />
      <path d="M218 166H372" stroke={TR} strokeWidth="32" /><path d="M218 149H372M218 183H372" stroke={R} strokeWidth="2.5" />{[232, 268, 304, 340].map(x => krv(x + 4, 172))}
      {tocke.map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r={r} fill={b === 'co' || b === 'o3' ? P : ZU} stroke={TLO} strokeWidth="1" />)}
      {natpis(34, 24, 'dišni put', SV, 'start', 14)}{natpis(392, 24, 'mjehurić, uvećano', SV, 'end', 14)}{natpis(295, 204, 'kapilara', R, 'middle', 14)}{natpis(295, 228, puno, b === 'co' || b === 'o3' ? P : ZU)}
    </svg>
    <Izbor stavke={Object.fromEntries(Object.entries(ZRAK).map(([k, [ime]]) => [k, ime]))} b={b} setB={setB} naziv="Onečišćivač" />
    <p className={s.opis} aria-live="polite"><strong>{puno[0].toUpperCase() + puno.slice(1)}.</strong> {opis}</p>
  </div>
}

export default { pomoc: Pomoc, tumor: Tumor, vrste: Vrste, geni: Geni, zrak: Zrak }
