'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Boje: crvena arterijska krv, plava voda i vene, žuta mokraća, tirkizna isticanje.
const R = '#fb7185', TR = '#9f1239', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', Z = '#4ade80', LJ = '#c4b5fd', TLO = '#04181b'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const hr = (x, d = 1) => x.toLocaleString('hr-HR', { maximumFractionDigits: d })
const Natpis = ({ x, y, boja = '#e8ecf5', sidro = 'start', children }) => <text x={x} y={y} fontSize="15" fill={boja} textAnchor={sidro}>{children}</text>
const Broj = ({ x, y, k, aktivan }) => <g data-oznaka={k}><circle cx={x} cy={y} r="13" fill={aktivan ? T : '#fff'} stroke={TLO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{k}</text></g>
// Strelica od (x, y) do (x2, y2).
function Strelica({ x, y, x2, y2, boja, w = 3 }) {
  const a = Math.atan2(y2 - y, x2 - x), v = 5 + w
  const t = d => `${(x2 - v * Math.cos(a + d)).toFixed(1)} ${(y2 - v * Math.sin(a + d)).toFixed(1)}`
  return <path d={`M${x} ${y}L${x2} ${y2}M${t(.55)}L${x2} ${y2}L${t(-.55)}`} fill="none" stroke={boja} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
}
const Koraci = ({ i, setI, kraj }) => <div className={s.gumbi}>
  <button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>‹ prethodni korak</button>
  <button type="button" disabled={i === kraj} onClick={() => setI(i + 1)}>sljedeći korak ›</button></div>
const Traka = ({ ime, udio, boja, tekst }) => <div style={{ marginTop: 10 }}>
  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 15 }}><span>{ime}</span><b>{tekst}</b></div>
  <div className={s.stupac} style={{ marginTop: 4 }} aria-hidden="true"><i style={{ width: `${Math.min(100, udio)}%`, background: boja }} /></div></div>

const DIJELOVI = {
  1: ['kora', 'Vanjski sloj zrnata izgleda. U njoj su glomeruli te proksimalni i distalni zavijeni kanalići.'],
  2: ['srž', 'Prugaste piramide. Kroz njih prolaze Henleove petlje i sabirne cijevi.'],
  3: ['bubrežna nakapnica', 'Lijevak u koji se iz sabirnih cijevi slijeva mokraća.'],
  4: ['mokraćovod', 'Cijev s glatkim mišićjem koja mokraću potiskuje u mokraćni mjehur.'],
  5: ['bubrežna arterija', 'Dovodi krv iz aorte: mnogo kisika, ali i ureu.'],
  6: ['bubrežna vena', 'Odvodi krv pročišćenu od većega dijela otpada u donju šuplju venu.'],
}
const MJESTA = { 1: [49, 108], 2: [98, 138], 3: [212, 146], 4: [252, 268], 5: [345, 92], 6: [345, 146] }
function Bubreg({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 300" role="img" aria-label="Shematski presjek bubrega sa šest označenih dijelova">
      <rect width="400" height="300" rx="14" fill={TLO} />
      <path d="M150 20C70 14 28 78 28 150s42 136 122 130c50-4 84-30 84-66 0-22-30-34-30-64s30-42 30-64c0-36-34-62-84-66z" fill={TR} stroke={R} strokeWidth="4" />
      <path d="M150 48C90 46 58 96 58 150s32 104 92 102c32-2 54-18 54-38 0-20-26-34-26-64s26-44 26-64c0-20-22-36-54-38z" fill="#5f1026" />
      {[[-62, 0], [-24, 0], [14, 0], [50, 0], [-98, 0]].map(([kut]) => <g key={kut} transform={`rotate(${kut + 24} 172 150)`}>
        <path d="M128 150 70 128Q60 150 70 172z" fill="#e8798f" /><path d="M120 150 74 138M120 150 72 150M120 150 74 162" stroke={TR} strokeWidth="2.5" /></g>)}
      <path d="M130 150C140 110 168 96 186 92C176 118 196 132 228 138C250 144 262 158 262 184V292H242V190C242 172 232 164 216 166C186 168 184 190 188 208C164 200 140 186 130 150z" fill={ZU} stroke="#b45309" strokeWidth="3" />
      <path d="M392 92H250C228 92 216 104 200 112" fill="none" stroke="#ef4444" strokeWidth="14" strokeLinecap="round" />
      <path d="M392 146H288C262 146 240 122 212 126" fill="none" stroke="#3b82f6" strokeWidth="16" strokeLinecap="round" />
      {Object.entries(MJESTA).map(([k, [x, y]]) => <g key={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}><Broj x={x} y={y} k={k} aktivan={b === k} /></g>)}
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi}>{Object.entries(DIJELOVI).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
      <p className={s.opis} aria-live="polite">{b ? <><strong>{DIJELOVI[b][0]}.</strong> {DIJELOVI[b][1]}</> : 'Odaberi broj.'}</p></>}
  </div>
}

// Preostale količine u kanaliću na dan: voda (L), glukoza (g), natrij (g), urea (g).
const TVARI = [['voda', 'L', P], ['glukoza', 'g', Z], ['Na⁺', 'g', LJ], ['urea', 'g', ZU]]
const PUT = [
  ['Glomerul i Bowmanova čahura', 'Filtracija: tlak potiskuje vodu i male čestice u čahuru. Krvne stanice i gotovo svi proteini ostaju u krvi.', [180, 180, 540, 53]],
  ['Proksimalni zavijeni kanalić', 'Reapsorpcija: vraćaju se gotovo sva glukoza i oko dvije trećine vode i Na⁺. Urea izlazi pasivno, približno polovica. Sekrecija: u kanalić ulaze H⁺ i neki lijekovi.', [60, 0, 190, 27]],
  ['Henleova petlja', 'Silazni krak propušta vodu, koja izlazi u slanu srž. Uzlazni krak crpi Na⁺ i Cl⁻ u srž, a vodu ne propušta. Kruženje uree kroz srž nije prikazano.', [33, 0, 54, 27]],
  ['Distalni zavijeni kanalić', 'Fino podešavanje: vraća se još Na⁺ i vode, a u kanalić se izlučuju K⁺ i H⁺.', [18, 0, 27, 27]],
  ['Sabirna cijev', 'Uz ADH voda osmozom izlazi u slanu srž. Preostaje mokraća: malo vode i soli, a mnogo uree.', [1.5, 0, 3, 25]],
]
const CIJEV = [
  'M112 66C126 66 126 40 142 40S156 92 170 92 176 60 186 66 184 100 184 124',
  'M184 124V236C184 262 228 262 228 236V112',
  'M228 112C228 92 228 58 246 58S252 96 268 96 274 58 292 58 300 84 340 84',
  'M340 40V276',
]
const OZN = [[70, 66], [142, 40], [206, 255], [268, 96], [340, 200]]
function Nefron({ bezNaziva }) {
  const [i, setI] = useState(0)
  const a = bezNaziva ? -1 : i
  const boja = k => a === k ? ZU : '#a16207'
  return <div>
    <svg viewBox="0 0 400 290" role="img" aria-label={bezNaziva ? 'Shema nefrona i sabirne cijevi s pet označenih dijelova' : `Shema nefrona, istaknuto: ${PUT[i][0]}`}>
      <rect width="400" height="290" rx="14" fill={TLO} /><path d="M0 130H400V276Q400 290 386 290H14Q0 290 0 276z" fill="#2a0f1c" /><path d="M0 130H400" stroke={S} strokeWidth="2" strokeDasharray="6 6" />
      <Natpis x={12} y={122} boja="#cbd5e1">kora</Natpis><Natpis x={12} y={150} boja="#cbd5e1">srž</Natpis>
      <path d="M8 30H34Q48 32 54 48" fill="none" stroke="#ef4444" strokeWidth="11" strokeLinecap="round" /><path d="M54 86Q48 100 30 100H8" fill="none" stroke="#ef4444" strokeWidth="6" strokeLinecap="round" />
      <path d="M58 34A36 36 0 1 1 58 98" fill="none" stroke={a === 0 ? ZU : '#a16207'} strokeWidth="7" strokeLinecap="round" />
      <circle cx="70" cy="66" r="25" fill={TR} />{n(5, k => <path key={k} d={`M${52 + k * 8} ${54 + (k % 2) * 4}q9 10 0 22`} fill="none" stroke={a === 0 ? '#fecdd3' : R} strokeWidth="4" strokeLinecap="round" />)}
      {CIJEV.map((d, k) => <g key={k}><path d={d} fill="none" stroke={boja(k + 1)} strokeWidth="13" strokeLinecap="round" /><path d={d} fill="none" stroke="#1c1306" strokeWidth="6" strokeLinecap="round" /></g>)}
      {a === 0 && <><Strelica x={86} y={52} x2={104} y2={42} boja={P} /><Strelica x={88} y={78} x2={106} y2={88} boja={P} /><Natpis x={90} y={121}>voda, ioni…</Natpis></>}
      {a === 1 && <><Strelica x={150} y={34} x2={186} y2={20} boja={P} /><Natpis x={192} y={24}>voda, glukoza, Na⁺ u krv</Natpis><Strelica x={134} y={106} x2={160} y2={92} boja={R} /><Natpis x={84} y={122}>H⁺ u kanalić</Natpis></>}
      {a === 2 && <><Strelica x={176} y={190} x2={144} y2={190} boja={P} /><Natpis x={138} y={195} sidro="end">voda</Natpis><Strelica x={236} y={180} x2={264} y2={180} boja={LJ} /><Natpis x={268} y={185}>Na⁺, Cl⁻</Natpis><Natpis x={206} y={282} sidro="middle">slana srž</Natpis></>}
      {a === 3 && <><Strelica x={258} y={52} x2={258} y2={26} boja={P} /><Natpis x={266} y={24}>Na⁺ i voda</Natpis><Strelica x={268} y={134} x2={268} y2={106} boja={R} /><Natpis x={268} y={152} sidro="middle">K⁺, H⁺</Natpis></>}
      {a === 4 && <><Strelica x={330} y={180} x2={292} y2={180} boja={P} w={4} /><Natpis x={286} y={185} sidro="end">voda</Natpis><Strelica x={330} y={232} x2={292} y2={232} boja={P} w={4} /><Natpis x={328} y={278} sidro="end" boja={ZU}>mokraća</Natpis></>}
      {bezNaziva && OZN.map(([x, y], k) => <Broj key={k} x={x} y={y} k={k + 1} />)}
    </svg>
    {!bezNaziva && <>
      <div aria-live="polite"><p className={s.redni}>{i + 1}. mjesto od {PUT.length}</p><p className={s.ime}>{PUT[i][0]}</p><p className={s.opis}>{PUT[i][1]}</p>
        <p style={{ marginTop: 12 }}><strong>{i === 4 ? 'U mokraći na dan:' : i === 0 ? 'U filtratu na dan:' : 'Na kraju odsječka ostaje na dan:'}</strong></p>
        {TVARI.map(([ime, jed, bj], k) => <Traka key={ime} ime={ime} boja={bj} udio={100 * PUT[i][2][k] / PUT[0][2][k]} tekst={PUT[i][2][k] === 0 ? 'gotovo 0 g' : `oko ${hr(PUT[i][2][k])} ${jed}`} />)}</div>
      <Koraci i={i} setI={setI} kraj={4} /></>}
  </div>
}

// Model: 600 mmol otopljenih čestica na dan, V = 600 / koncentracija mokraće.
const VODA = [['vrlo malo vode', 1200, 6, 'vrlo mnogo'], ['malo vode', 800, 5, 'mnogo'], ['uobičajeno', 400, 3, 'umjereno'], ['mnogo vode', 200, 1, 'malo'], ['vrlo mnogo vode', 100, 0, 'gotovo ništa']]
const NIJANSE = ['#d97706', '#f59e0b', '#fbbf24', '#fde68a', '#fef9c3']
function Adh() {
  const [i, setI] = useState(2)
  const [ime, konc, kanali, adh] = VODA[i], V = 600 / konc
  return <div>
    <svg viewBox="0 0 400 250" role="img" aria-label={`Stijenka sabirne cijevi, ${ime}: ADH ${adh}, akvaporina u membrani prema mokraći ${kanali}`}>
      <rect width="400" height="250" rx="14" fill="#2a0f1c" /><path d="M14 0H118V250H14Q0 250 0 236V14Q0 0 14 0z" fill={NIJANSE[i]} />
      <rect x="118" y="34" width="92" height="188" fill="#4c1d95" /><path d="M118 34V222M210 34V222" stroke={LJ} strokeWidth="7" /><path d="M118 128H210" stroke={LJ} strokeWidth="2" />
      <circle cx="164" cy="82" r="13" fill={LJ} /><circle cx="164" cy="176" r="13" fill={LJ} />
      <path d="M352 34V222" stroke="#ef4444" strokeWidth="38" />
      {n(6, k => <rect key={k} x="203" y={42 + k * 30 + (k > 2 ? 8 : 0)} width="14" height="16" rx="4" fill={P} />)}
      {n(kanali, k => { const y = 50 + k * 30 + (k > 2 ? 8 : 0); return <g key={k}><rect x="111" y={y - 8} width="14" height="16" rx="4" fill={P} /><Strelica x={128} y={y} x2={318} y2={y} boja={P} /></g> })}
      {n(kanali * 2, k => <circle key={k} cx={343 + (k % 2) * 16} cy={48 + k * 15} r="4.5" fill={ZU} />)}
      <Natpis x={59} y={24} sidro="middle" boja="#1c1306">mokraća</Natpis><Natpis x={164} y={24} sidro="middle">stanica</Natpis><Natpis x={268} y={24} sidro="middle">slana srž</Natpis><Natpis x={352} y={24} sidro="middle">krv</Natpis>
      <rect x="126" y="230" width="12" height="13" rx="3" fill={P} /><Natpis x={144} y={242}>akvaporin</Natpis><circle cx="262" cy="237" r="5" fill={ZU} /><Natpis x={273} y={242}>ADH u krvi</Natpis>
    </svg>
    <label style={{ display: 'block', marginTop: 12 }}>Opskrba vodom: <b>{ime}</b>
      <input type="range" min="0" max="4" value={i} onChange={e => setI(+e.target.value)} aria-label="Opskrba vodom" aria-valuetext={ime} style={{ width: '100%', height: 32, accentColor: 'var(--a)' }} /></label>
    <div aria-live="polite">
      <Traka ime="ADH" boja={ZU} udio={100 * kanali / 6} tekst={adh} />
      <Traka ime="koncentracija mokraće" boja="#d97706" udio={konc / 12} tekst={`${konc} mmol/L`} />
      <Traka ime="mokraća na dan" boja={P} udio={100 * V / 6} tekst={`${hr(V, 2)} L`} />
    </div>
  </div>
}

// Papučica: broj pražnjenja u minuti (zamišljen model); 0 je izotonično, negativno znači da voda izlazi.
const OKOLIS = [['destilirana voda', 6], ['potok', 5], ['bara s malo soli', 3], ['slabo bočata voda', 1], ['izotonična otopina', 0], ['hipertonična otopina', -3]]
function Mjehuric() {
  const [i, setI] = useState(1)
  const [ime, br] = OKOLIS[i], rub = br < 0 ? .84 : 1, r = br > 0 ? 9 + br * 2 : 5
  const opis = br > 0 ? 'Voda osmozom ulazi. Mjehurići se pune i prazne uz utrošak ATP-a.' : br === 0 ? 'Voda ulazi i izlazi jednakom brzinom. Mjehurići miruju, a obujam se ne mijenja.' : 'Voda osmozom izlazi. Papučica se smežurava, a mjehurići joj ne pomažu jer samo izbacuju vodu.'
  return <div>
    <svg viewBox="0 0 400 230" role="img" aria-label={`Papučica, ${ime}. ${opis}`}>
      <rect width="400" height="230" rx="14" fill="#0c2f45" />
      {n(i * 9, k => <circle key={k} cx={+(12 + 376 * ((k * .618 + .1) % 1)).toFixed(1)} cy={+(38 + 162 * ((k * .755 + .2) % 1)).toFixed(1)} r="2.6" fill="#fff" opacity=".75" />)}
      <g transform={`translate(200 112) scale(1 ${rub}) translate(-200 -112)`}>
        {n(22, k => { const f = k / 22 * 2 * Math.PI, x = 200 + 132 * Math.cos(f), y = 112 + 58 * Math.sin(f); return <path key={k} d={`M${x.toFixed(1)} ${y.toFixed(1)}l${(9 * Math.cos(f)).toFixed(1)} ${(9 * Math.sin(f)).toFixed(1)}`} stroke={T} strokeWidth="2" /> })}
        <ellipse cx="200" cy="112" rx="132" ry="58" fill="#0f4c4c" stroke={T} strokeWidth="4" /><ellipse cx="200" cy="122" rx="28" ry="15" fill={LJ} /></g>
      {[118, 282].map(x => <g key={x}>{n(6, k => { const f = k * Math.PI / 3; return <path key={k} d={`M${(x + (r + 2) * Math.cos(f)).toFixed(1)} ${(106 + (r + 2) * Math.sin(f)).toFixed(1)}L${(x + 31 * Math.cos(f)).toFixed(1)} ${(106 + 31 * Math.sin(f)).toFixed(1)}`} stroke={P} strokeWidth="3" strokeLinecap="round" /> })}<circle cx={x} cy="106" r={r} fill={P} />
        {br > 0 && <Strelica x={x} y={76} x2={x} y2={34} boja={ZU} w={2 + br / 2} />}</g>)}
      {br > 0 && [160, 240].map(x => <Strelica key={x} x={x} y={208} x2={x} y2={156} boja={P} w={1.5 + br} />)}
      {br < 0 && [150, 200, 250].map(x => <Strelica key={x} x={x} y={148} x2={x} y2={200} boja={P} w={4} />)}
      {br > 0 && <><Natpis x={200} y={26} sidro="middle" boja={ZU}>izbačena voda</Natpis><Natpis x={200} y={222} sidro="middle">voda ulazi osmozom</Natpis></>}
      {br < 0 && <Natpis x={200} y={222} sidro="middle">voda izlazi osmozom</Natpis>}
      <Natpis x={200} y={92} sidro="middle">papučica</Natpis>
    </svg>
    <label style={{ display: 'block', marginTop: 12 }}>Okolna voda: <b>{ime}</b>
      <input type="range" min="0" max="5" value={i} onChange={e => setI(+e.target.value)} aria-label="Slanost okolne vode" aria-valuetext={ime} style={{ width: '100%', height: 32, accentColor: 'var(--a)' }} /></label>
    <div aria-live="polite"><Traka ime="pražnjenja u minuti" boja={ZU} udio={100 * Math.max(br, 0) / 6} tekst={Math.max(br, 0)} /><p className={s.opis} style={{ marginTop: 10 }}>{opis}</p></div>
  </div>
}

// HCO₃⁻ u mmol/L i CO₂ kao otopljeni plin u mmol/L; pH = 6,1 + log(HCO₃⁻ : CO₂). Vrijednosti su pojednostavljen model.
const POCETAK = ['Uobičajeno stanje', 24, 1.2, 'Na 1 dio otopljenoga CO₂ dolazi oko 20 dijelova HCO₃⁻. pH je oko 7,40.']
const UZROCI = {
  'jak proljev': ['metabolička acidoza', [['Poremećaj i puferi', 15, 1.2, 'Gubi se HCO₃⁻. Preostali puferi odmah vežu H⁺ i ublažuju pad, ali ga ne sprečavaju.'], ['Disanje, minute', 15, .9, 'Niži pH potiče brže i dublje disanje. Izdiše se više CO₂ i pH raste.'], ['Bubrezi, dani', 21, 1.08, 'Bubrezi izlučuju H⁺ i stvaraju novi HCO₃⁻. Uz liječenje proljeva pH se vraća u raspon.']]],
  'bolest pluća': ['respiratorna acidoza', [['Poremećaj i puferi', 26, 1.8, 'Pluća slabo uklanjaju CO₂. Nastaje više H⁺, a dio ih vežu proteini i hemoglobin.'], ['Disanje, minute', 26, 1.8, 'Uzrok je upravo u disanju, pa ono ne može ispraviti pH.'], ['Bubrezi, dani', 32, 1.8, 'Bubrezi izlučuju više H⁺ i zadržavaju HCO₃⁻. CO₂ je i dalje visok, ali pH dolazi do ruba raspona.']]],
  'dugo povraćanje': ['metabolička alkaloza', [['Poremećaj i puferi', 36, 1.2, 'Sa želučanim sokom gubi se H⁺, pa u krvi ostaje višak HCO₃⁻. Puferi otpuštaju dio H⁺.'], ['Disanje, minute', 36, 1.44, 'Disanje je pliće i zadržava dio CO₂. Učinak je ograničen jer tijelu treba kisik.'], ['Bubrezi, dani', 27, 1.26, 'Kad se nadoknade voda i ioni, bubrezi izlučuju višak HCO₃⁻.']]],
  'velika visina': ['respiratorna alkaloza', [['Poremećaj i puferi', 22, .84, 'Manjak kisika ubrzava disanje. Izdiše se previše CO₂ i pH raste, a puferi otpuštaju H⁺.'], ['Disanje, minute', 22, .84, 'Disanje ostaje ubrzano jer kisika i dalje nedostaje, pa ne ispravlja pH.'], ['Bubrezi, dani', 18.5, .84, 'Bubrezi izlučuju više HCO₃⁻. pH se vraća, iako je disanje i dalje ubrzano.']]],
}
function Ph() {
  const [u, setU] = useState('jak proljev')
  const [i, setI] = useState(0)
  const [naziv, faze] = UZROCI[u], [ime, hco, co, opis] = i ? faze[i - 1] : POCETAK
  const pH = 6.1 + Math.log10(hco / co), X = v => 30 + (v - 7) / .8 * 340
  const stanje = pH < 7.345 ? 'acidoza' : pH > 7.455 ? 'alkaloza' : 'u rasponu'
  return <div>
    <div className={s.gumbi}>{Object.keys(UZROCI).map(k => <button key={k} type="button" aria-pressed={u === k} onClick={() => { setU(k); setI(0) }}>{k}</button>)}</div>
    <svg viewBox="0 0 400 170" role="img" aria-label={`Ljestvica pH krvi: ${hr(pH, 2)}, ${stanje}`}>
      <rect width="400" height="170" rx="14" fill={TLO} />
      <rect x={X(7)} y="88" width={X(7.35) - X(7)} height="26" fill="#be123c" /><rect x={X(7.35)} y="88" width={X(7.45) - X(7.35)} height="26" fill="#16a34a" /><rect x={X(7.45)} y="88" width={X(7.8) - X(7.45)} height="26" fill="#1d4ed8" />
      {[7, 7.2, 7.4, 7.6, 7.8].map(v => <g key={v}><path d={`M${X(v)} 114v7`} stroke={S} strokeWidth="2" /><Natpis x={X(v)} y={137} sidro="middle">{v.toLocaleString('hr-HR', { minimumFractionDigits: 1 })}</Natpis></g>)}
      <Natpis x={(X(7) + X(7.35)) / 2} y={159} sidro="middle" boja={R}>acidoza</Natpis><Natpis x={(X(7.45) + X(7.8)) / 2} y={159} sidro="middle" boja="#93c5fd">alkaloza</Natpis>
      <path d={`M${X(pH)} 86l-11 -20h22z`} fill="#fff" /><path d={`M${X(pH)} 86V114`} stroke="#fff" strokeWidth="3" />
      <text x={X(pH)} y="54" textAnchor="middle" fontSize="24" fontWeight="700" fill="#fff">{pH.toLocaleString('hr-HR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</text>
      <Natpis x={X(pH)} y={26} sidro="middle" boja={S}>pH krvi</Natpis>
    </svg>
    <div aria-live="polite" style={{ marginTop: 12 }}><p className={s.redni}>{i ? `${i}. korak od 3: ${naziv}` : 'početak'}</p><p className={s.ime}>{ime}</p><p className={s.opis}>{opis}</p>
      <Traka ime="CO₂ (kiselija krv)" boja={R} udio={co / 1.2 * 60} tekst={`${hr(co / 1.2 * 100, 0)} % uobičajenoga`} />
      <Traka ime="HCO₃⁻ (lužnatija krv)" boja={P} udio={hco / 24 * 60} tekst={`${hr(hco / 24 * 100, 0)} % uobičajenoga`} /></div>
    <Koraci i={i} setI={setI} kraj={3} />
  </div>
}

export default { bubreg: Bubreg, nefron: Nefron, adh: Adh, mjehuric: Mjehuric, ph: Ph }
