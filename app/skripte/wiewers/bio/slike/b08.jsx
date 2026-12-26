'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Boje: tirkizna enzim, žuta supstrat i energija, ružičasta inhibitor i opasnost, plava voda i adenin.
// Krivulje su izračunane iz jednostavnih modela, a ne iz mjerenja.
const Z = '#4ade80', R = '#fb7185', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', TT = '#0f4f4a', TLO = '#04181b', SV = '#e2e8f0'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const natpis = (x, y, t, boja = SV, sidro = 'middle') => <text key={t + x + '-' + y} x={x} y={y} textAnchor={sidro} fontSize="16" fill={boja}>{t}</text>
const strelica = (x, y1, y2, boja) => { const d = y2 < y1 ? 7 : -7
  return <path d={`M${x} ${y1}V${y2}m-5 ${d}l5 ${-d} 5 ${d}`} fill="none" stroke={boja} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" /> }
const Izbor = ({ stavke, b, setB, naziv }) => <div className={s.gumbi} role="group" aria-label={naziv}>{Object.entries(stavke).map(([k, ime]) =>
  <button key={k} type="button" aria-pressed={b === k} onClick={() => setB(k)}>{ime}</button>)}</div>
const klizac = { width: '100%', height: 32, accentColor: 'var(--a)' }

function Hod({ koraci, i, setI }) {
  return <>
    <div className={s.gumbi}>
      <button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>‹ prethodni korak</button>
      <button type="button" disabled={i === koraci.length - 1} onClick={() => setI(i + 1)}>sljedeći korak ›</button>
    </div>
    <p className={s.opis} aria-live="polite"><strong>{i + 1}. od {koraci.length}: {koraci[i][0]}.</strong> {koraci[i][1]}</p>
  </>
}

/* ---------- Energija aktivacije ---------- */
const brijeg = v => `M40 130H100C150 130 150 ${v} 190 ${v}S230 190 280 190H388`
const TIJEK = {
  bez: 'Bez enzima: samo rijetke čestice imaju dovoljno energije da prijeđu visok brijeg, pa je reakcija spora.',
  s: 'S enzimom: brijeg je niži, pa ga u istom vremenu prijeđe mnogo više čestica. Početna i konačna razina ostale su iste.',
  oba: 'Usporedi: enzim smanjuje energiju aktivacije, a oslobođena energija jednaka je u oba slučaja.',
}
function Energija() {
  const [b, setB] = useState('bez')
  const bez = b !== 's', sa = b !== 'bez'
  return <div>
    <svg viewBox="0 0 400 252" role="img" aria-label={'Shematski graf energije tijekom reakcije. ' + TIJEK[b]}>
      <rect width="400" height="252" rx="14" fill={TLO} />
      <path d="M32 18V222H390" fill="none" stroke={S} strokeWidth="2" />
      <path d="M100 130H376" stroke={S} strokeWidth="1.5" strokeDasharray="5 5" />
      {bez && <><path d={brijeg(44)} fill="none" stroke={R} strokeWidth="5" /><path d="M190 44H302" stroke={R} strokeWidth="1.5" strokeDasharray="4 4" />{strelica(296, 130, 47, R)}</>}
      {sa && <><path d={brijeg(96)} fill="none" stroke={T} strokeWidth="5" /><path d="M190 96H262" stroke={T} strokeWidth="1.5" strokeDasharray="4 4" />{strelica(256, 130, 99, T)}</>}
      {natpis(306, 78, 'energija', bez ? R : T, 'start')}{natpis(306, 97, 'aktivacije', bez ? R : T, 'start')}
      {strelica(362, 130, 187, ZU)}{natpis(354, 166, 'oslobođeno', ZU, 'end')}
      {natpis(70, 118, 'supstrat')}{natpis(335, 212, 'produkti')}{natpis(40, 28, 'energija', S, 'start')}{natpis(388, 242, 'tijek reakcije', S, 'end')}
      {bez && natpis(190, 34, 'bez enzima', R)}{sa && natpis(b === 'oba' ? 160 : 190, b === 'oba' ? 150 : 86, 's enzimom', T)}
    </svg>
    <Izbor naziv="Prikaz reakcije" stavke={{ bez: 'bez enzima', s: 's enzimom', oba: 'usporedi' }} b={b} setB={setB} />
    <p className={s.opis} aria-live="polite">{TIJEK[b]}</p>
  </div>
}

/* ---------- Ključ i brava, inducirano prilagođavanje ---------- */
const LIJEVI = 'M-38-20H0V24H-20L-38 6z', DESNI = 'M0-20H38V6H20V24H0z'
const tijelo = udubina => `M70 152q0-24 24-24H${udubina}V128H306q24 0 24 24V166a14 14 0 0 0 0 28V200q0 24-24 24H94q-24 0-24-24z`
const TOCNA = '162V146L180 164H220V146H238', OTVORENA = '148V148L170 156H232V148H254'
const KORACI = [
  ['supstrat prilazi', 'Molekula supstrata sudara se s enzimom i dolazi do aktivnoga mjesta.'],
  ['kompleks enzim-supstrat', 'Supstrat je u aktivnom mjestu, gdje ga uglavnom drže slabe veze.'],
  ['kemijska promjena', 'U aktivnom mjestu mijenjaju se veze u supstratu. Ovdje se veza u sredini prekida.'],
  ['produkti odlaze', 'Produkti se odvajaju. Enzim nije potrošen i može primiti novi supstrat.'],
]
const MJESTA = { 1: [118, 56, 160, 56], 2: [110, 100, 164, 136], 3: [200, 206], 4: [366, 180, 320, 180], 5: [116, 186] }

function Kljuc({ bezNaziva }) {
  const [korak, setKorak] = useState(0)
  const [model, setModel] = useState('brava')
  const i = bezNaziva ? 0 : korak, prilagodba = !bezNaziva && model === 'prilagodba'
  const otvoren = prilagodba && (i === 0 || i === 3)
  const [l, d] = [[[200, 60], [200, 60]], [[200, 140], [200, 140]], [[197, 140], [203, 140]], [[150, 62], [250, 62]]][i]
  const opis = bezNaziva ? 'Shema enzima i molekule iznad njega s pet označenih dijelova'
    : `${KORACI[i][0]}. ${otvoren ? 'Aktivno mjesto je šire od supstrata.' : i === 0 || i === 3 ? 'Aktivno mjesto oblikom odgovara supstratu.' : 'Supstrat ispunjava aktivno mjesto.'}`
  return <div>
    {!bezNaziva && <Izbor naziv="Model" stavke={{ brava: 'ključ-brava', prilagodba: 'inducirano prilagođavanje' }} b={model} setB={setModel} />}
    <svg viewBox="0 0 400 240" role="img" aria-label={opis}>
      <rect width="400" height="240" rx="14" fill={TLO} />
      <path d={tijelo(otvoren ? OTVORENA : TOCNA)} fill={TT} stroke={T} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="200" cy="179" r="10" fill={P} />
      <path d={LIJEVI} transform={`translate(${l})`} fill={ZU} stroke={TLO} strokeWidth="1" /><path d={DESNI} transform={`translate(${d})`} fill="#f59e0b" stroke={TLO} strokeWidth="1" />
      {i === 2 && <path d="M200 112l-5 9 10 8-10 9 10 8-5 14" fill="none" stroke="#fff" strokeWidth="3" />}
      {bezNaziva ? Object.entries(MJESTA).map(([k, [x, y, x2, y2]]) => <g key={k} data-oznaka={k}>
        {x2 && <path d={`M${x} ${y}L${x2} ${y2}`} stroke="#fff" strokeWidth="2" />}
        <circle cx={x} cy={y} r="13" fill="#fff" stroke={TLO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{k}</text></g>)
        : <>
          {i === 0 && <>{natpis(152, 60, 'supstrat', ZU, 'end')}{natpis(14, 104, 'aktivno mjesto', SV, 'start')}<path d="M122 106L164 136" stroke={SV} strokeWidth="2" /></>}
          {i === 1 && natpis(200, 90, 'kompleks enzim-supstrat', ZU)}
          {i === 2 && natpis(200, 90, 'veza se prekida', ZU)}
          {i === 3 && <>{natpis(98, 66, 'produkt', ZU, 'end')}{natpis(300, 66, 'produkt', ZU, 'start')}</>}
          {natpis(200, 210, 'metalni ion', P)}{natpis(126, 186, 'proteinski dio')}{natpis(365, 176, 'drugo')}{natpis(365, 194, 'mjesto')}
        </>}
    </svg>
    {!bezNaziva && <>
      <Hod koraci={KORACI} i={i} setI={setKorak} />
      <p className={s.opis}>{prilagodba ? 'U ovom modelu supstrat pri vezanju potakne malu promjenu oblika, pa ga enzim čvršće obuhvati.' : 'U ovom modelu aktivno mjesto unaprijed ima oblik koji odgovara supstratu.'}</p>
    </>}
  </div>
}

/* ---------- Temperatura i pH ---------- */
// Porast brzine 2 puta na 10 °C, pomnožen udjelom enzima koji još ima pravilan oblik.
const ocuvan = (t, td, w) => 1 / (1 + Math.exp((t - td) / w))
const topl = (td, w) => { const f = t => 2 ** (t / 10) * ocuvan(t, td, w), m = Math.max(...n(1001, i => f(i / 10))); return t => f(t) / m }
const zvono = (o, w) => x => Math.exp(-((x - o) ** 2) / (2 * w * w))
const NACIN = {
  temperatura: { od: 0, d: 100, korak: 1, oznake: [0, 20, 40, 60, 80, 100], os: 'temperatura / °C', ime: 'Temperatura', enzimi: {
    covjek: { ime: 'enzim čovjeka', opt: 37, f: topl(41.2, 2), oblik: t => ocuvan(t, 41.2, 2) },
    izvor: { ime: 'enzim bakterije iz vruće vode', opt: 72, f: topl(76, 3), oblik: t => ocuvan(t, 76, 3) },
  } },
  ph: { od: 0, d: 14, korak: .5, oznake: [0, 2, 4, 6, 8, 10, 12, 14], os: 'pH', ime: 'pH', enzimi: {
    pepsin: { ime: 'pepsin', opt: 2, f: zvono(2, 1) },
    amilaza: { ime: 'amilaza sline', opt: 7, f: zvono(7, 1.1) },
    tripsin: { ime: 'tripsin', opt: 8, f: zvono(8, 1.1) },
  } },
}
const hr = x => x.toLocaleString('hr-HR')

function Uvjeti() {
  const [nacin, setNacin] = useState('temperatura')
  const [izbor, setIzbor] = useState({ temperatura: 'covjek', ph: 'pepsin' })
  const [vr, setVr] = useState({ temperatura: 20, ph: 5 })
  const N = NACIN[nacin], E = N.enzimi[izbor[nacin]], v = vr[nacin], y = E.f(v), toplina = nacin === 'temperatura'
  const X = x => 40 + 340 * (x - N.od) / (N.d - N.od), Y = q => 196 - 158 * q
  // Uz pH model ne tvrdi da je pojedini enzim denaturiran, jer se granice postojanosti razlikuju.
  const cijel = toplina ? E.oblik(v) : y, stanje = toplina ? (cijel > .76 ? 0 : cijel > .4 ? 1 : 2) : y >= .8 ? 0 : Math.abs(v - E.opt) < 4 ? 1 : 2
  const posto = y < .01 ? 'manje od 1 %' : `oko ${Math.round(100 * y)} %`
  const tekst = toplina
    ? (stanje === 2 ? 'Većina molekula izgubila je prostorni oblik: enzim je denaturiran.' : stanje === 1 ? 'Dio molekula gubi pravilan oblik, pa rast temperature više ne pomaže.'
      : v < E.opt - 3 ? 'Oblik je očuvan, ali se molekule gibaju sporije i rjeđe uspješno sudaraju.' : 'Sudari su česti, a oblik je uglavnom očuvan: blizu si optimuma.')
    : (stanje === 2 ? 'pH je vrlo daleko od optimuma. Enzim ne radi, a mnogi se enzimi u takvim uvjetima i denaturiraju.' : stanje === 1 ? 'Promijenjeni naboji slabe vezanje supstrata u aktivnom mjestu.' : 'Naboji u aktivnom mjestu su povoljni: blizu si optimuma.')
  return <div>
    <Izbor naziv="Čimbenik" stavke={{ temperatura: 'temperatura', ph: 'pH' }} b={nacin} setB={setNacin} />
    <svg viewBox="0 0 400 338" role="img" aria-label={`Model: ${E.ime}, ${N.ime} ${hr(v)}${nacin === 'temperatura' ? ' °C' : ''}, brzina ${posto} najveće. ${tekst}`}>
      <rect width="400" height="338" rx="14" fill={TLO} />
      <path d="M40 24V196H388" fill="none" stroke={S} strokeWidth="2" />
      {N.oznake.map(o => <g key={o}><path d={`M${X(o)} 196v5`} stroke={S} strokeWidth="2" />{natpis(X(o), 218, String(o), S)}</g>)}
      {natpis(46, 18, 'brzina reakcije', S, 'start')}{natpis(388, 18, 'model', ZU, 'end')}{natpis(210, 240, N.os, S)}
      {Object.entries(N.enzimi).map(([k, e]) => <path key={k} fill="none" stroke={k === izbor[nacin] ? T : '#475569'} strokeWidth={k === izbor[nacin] ? 4 : 2}
        d={'M' + n(141, i => { const x = N.od + (N.d - N.od) * i / 140; return `${X(x).toFixed(1)} ${Y(e.f(x)).toFixed(1)}` }).join('L')} />)}
      <path d={`M${X(v)} 196V${Y(y)}`} stroke={ZU} strokeWidth="2" strokeDasharray="4 4" /><circle cx={X(v)} cy={Y(y)} r="7" fill={ZU} stroke={TLO} strokeWidth="2" />
      <path d="M14 252H386" stroke="#1e3a3a" strokeWidth="2" />
      {stanje === 0 && <path d="M62 290q0-14 14-14H92V288H112V276H128q14 0 14 14V306q0 14-14 14H76q-14 0-14-14z" fill={TT} stroke={T} strokeWidth="3" />}
      {stanje === 1 && <path d="M58 296q2-18 18-18 8 2 14 6t24 2 18-8q16 6 12 24t-20 16-34 2-32-22z" fill={TT} stroke={ZU} strokeWidth="3" />}
      {stanje === 2 && <path d="M34 302C40 270 56 272 58 294S72 322 80 300 78 266 94 270 98 318 114 316 112 274 128 276 134 306 156 296" fill="none" stroke={R} strokeWidth="5" strokeLinecap="round" />}
      <rect x="176" y="288" width="18" height="12" fill={ZU} />
      {natpis(212, 288, (toplina ? ['očuvan oblik', 'oblik se narušava', 'denaturiran'] : ['povoljni naboji', 'promijenjeni naboji', 'moguća denaturacija'])[stanje], [T, ZU, R][stanje], 'start')}
      {natpis(212, 310, `brzina ${posto}`, SV, 'start')}
    </svg>
    <Izbor naziv="Enzim" stavke={Object.fromEntries(Object.entries(N.enzimi).map(([k, e]) => [k, e.ime]))} b={izbor[nacin]} setB={k => setIzbor({ ...izbor, [nacin]: k })} />
    <label>{N.ime}: <b>{hr(v)}{nacin === 'temperatura' ? ' °C' : ''}</b>
      <input type="range" style={klizac} min={N.od} max={N.d} step={N.korak} value={v} onChange={e => setVr({ ...vr, [nacin]: +e.target.value })} aria-label={N.ime} aria-valuetext={hr(v) + (nacin === 'temperatura' ? ' °C' : '')} /></label>
    <p className={s.opis} aria-live="polite">{tekst}</p>
  </div>
}

/* ---------- Supstrat i inhibitori ---------- */
// Vmax = 1, Km = 2; kompetitivni inhibitor utrostručuje prividni Km, nekompetitivni prepolovljuje Vmax.
const INH = {
  bez: { ime: 'bez inhibitora', f: x => x / (2 + x), rade: x => Math.round(6 * x / (2 + x)), koci: () => 0 },
  komp: { ime: 'kompetitivni inhibitor', f: x => x / (6 + x), rade: x => Math.round(6 * x / (6 + x)), koci: x => Math.min(Math.round(24 / (6 + x)), 6 - Math.round(6 * x / (6 + x))) },
  neko: { ime: 'nekompetitivni inhibitor', f: x => .5 * x / (2 + x), rade: x => Math.round(3 * x / (2 + x)), koci: () => 3 },
}
const opisSup = (b, x) => x === 0 ? 'Bez supstrata nema reakcije.'
  : b === 'bez' ? (x < 6 ? 'Dio je aktivnih mjesta još slobodan, pa dodatak supstrata jasno ubrzava reakciju.' : 'Većina je aktivnih mjesta zauzeta. Dodatni supstrat brzinu sve manje povećava.')
    : b === 'komp' ? (x < 10 ? 'Inhibitor zauzima aktivna mjesta. Dodaj još supstrata i prati krivulju.' : 'Supstrat je brojniji, pa češće zauzme aktivno mjesto. Krivulja se približava onoj bez inhibitora.')
      : 'Inhibitor je na drugom mjestu i mijenja oblik enzima. Dodavanje supstrata ne vraća početnu najveću brzinu.'

function Supstrat() {
  const [b, setB] = useState('bez')
  const [x, setX] = useState(3)
  const I = INH[b], X = q => 40 + 17 * q, Y = q => 180 - 150 * q, rade = I.rade(x), koci = I.koci(x)
  return <div>
    <svg viewBox="0 0 400 328" role="img" aria-label={`Model: ${I.ime}, koncentracija supstrata ${x}, brzina ${Math.round(100 * I.f(x))} posto najveće moguće. Od šest enzima ${rade} veže supstrat, a ${koci} inhibitor.`}>
      <rect width="400" height="328" rx="14" fill={TLO} />
      <path d="M40 24V180H388" fill="none" stroke={S} strokeWidth="2" /><path d="M40 30H380" stroke={S} strokeWidth="1.5" strokeDasharray="5 5" />
      {natpis(46, 20, 'brzina', S, 'start')}{natpis(388, 20, 'model', ZU, 'end')}{natpis(230, 20, 'najveća brzina', S)}
      {[0, 5, 10, 15, 20].map(o => natpis(X(o), 199, String(o), S))}{natpis(210, 220, 'koncentracija supstrata / jedinica', S)}
      {Object.entries(INH).map(([k, e]) => (k === 'bez' || k === b) && <path key={k} fill="none" stroke={k === b ? T : '#64748b'} strokeWidth={k === b ? 4 : 2}
        d={'M' + n(101, i => `${X(i / 5).toFixed(1)} ${Y(e.f(i / 5)).toFixed(1)}`).join('L')} />)}
      <path d={`M${X(x)} 180V${Y(I.f(x))}`} stroke={ZU} strokeWidth="2" strokeDasharray="4 4" /><circle cx={X(x)} cy={Y(I.f(x))} r="7" fill={ZU} stroke={TLO} strokeWidth="2" />
      <path d="M14 232H386" stroke="#1e3a3a" strokeWidth="2" />
      {n(6, i => { const radi = i < rade, kocen = !radi && i >= 6 - koci
        return <g key={i} transform={`translate(${18 + i * 62} 250)`}>
          <path d={kocen && b === 'neko' ? 'M0 16q0-8 8-8H14L20 14H32L38 8H46q8 0 8 8V40q0 8-8 8H34a7 7 0 0 0-14 0H8q-8 0-8-8z' : 'M0 16q0-8 8-8H17V22H37V8H46q8 0 8 8V40q0 8-8 8H34a7 7 0 0 0-14 0H8q-8 0-8-8z'} fill={TT} stroke={T} strokeWidth="2.5" />
          {radi && <rect x="18" y="2" width="18" height="19" fill={ZU} />}
          {kocen && (b === 'komp' ? <path d="M18 21V8L27-2 36 8V21z" fill={R} /> : <circle cx="27" cy="48" r="6" fill={R} />)}</g> })}
      <rect x="82" y="311" width="11" height="11" fill={ZU} />{natpis(100, 322, 'supstrat', ZU, 'start')}{b !== 'bez' && <><circle cx="222" cy="316" r="6" fill={R} />{natpis(236, 322, 'inhibitor', R, 'start')}</>}
    </svg>
    <Izbor naziv="Inhibitor" stavke={Object.fromEntries(Object.entries(INH).map(([k, e]) => [k, e.ime]))} b={b} setB={setB} />
    <label>Koncentracija supstrata: <b>{x}</b>
      <input type="range" style={klizac} min="0" max="20" value={x} onChange={e => setX(+e.target.value)} aria-label="Koncentracija supstrata" /></label>
    <p className={s.opis} aria-live="polite">{opisSup(b, x)}</p>
  </div>
}

/* ---------- Ciklus ATP-a ---------- */
const ATPK = [
  ['ATP je spreman', 'Adenin i riboza nose tri fosfatne skupine. Protein koji treba obaviti rad još miruje.'],
  ['fosfat prelazi na protein', 'Krajnja fosfatna skupina veže se na protein. Od ATP-a ostaje ADP.'],
  ['protein mijenja oblik', 'Fosforilirani protein promijeni oblik i obavi rad, primjerice premjesti ion. Dio energije prijeđe u toplinu.'],
  ['fosfat se odvaja', 'Voda odvoji fosfat, a protein se vrati u početni oblik. Ukupno su nastali ADP i fosfat.'],
  ['ATP se obnavlja', 'Energija iz staničnoga disanja ili svjetlosti u fotosintezi služi ponovnom spajanju ADP-a i fosfata.'],
]
const Fosfat = ({ x, y }) => <g><circle cx={x} cy={y} r="17" fill={ZU} stroke={TLO} strokeWidth="2" /><text x={x} y={y + 6} textAnchor="middle" fontSize="17" fontWeight="700" fill={TLO}>P</text></g>

function Atp() {
  const [i, setI] = useState(0)
  const cijeli = i === 0 || i === 4
  return <div>
    <svg viewBox="0 0 400 270" role="img" aria-label={`${ATPK[i][0]}. ${ATPK[i][1]}`}>
      <rect width="400" height="270" rx="14" fill={TLO} />
      <path d={`M80 78H${cijeli ? 280 : 236}`} stroke={S} strokeWidth="5" />
      <path d="M34 60 58 48 82 60V88L58 100 34 88z" fill="#0c4a6e" stroke={P} strokeWidth="3" /><path d="M110 74 134 56 158 74 149 100H119z" fill="#14532d" stroke={Z} strokeWidth="3" />
      <Fosfat x={194} y={78} /><Fosfat x={237} y={78} />{cijeli && <Fosfat x={280} y={78} />}
      {natpis(58, 124, 'adenin', P)}{natpis(134, 124, 'riboza', Z)}{natpis(237, 124, 'fosfatne skupine', ZU)}
      {natpis(345, 84, cijeli ? 'ATP' : 'ADP')}
      {i === 4 && <>{natpis(200, 30, 'dovedena energija', ZU)}<path d="M280 22V52m-6-8l6 8 6-8" fill="none" stroke={ZU} strokeWidth="3" /></>}
      <path d="M20 200H380M20 212H380" stroke="#475569" strokeWidth="3" />
      {i === 2 ? <path d="M160 168 194 168 184 202 188 234 160 240zM240 168 206 168 216 202 212 234 240 240z" fill={TT} stroke={T} strokeWidth="3" strokeLinejoin="round" />
        : <path d="M160 168 188 174 184 206 194 240 160 240zM240 168 212 174 216 206 206 240 240 240z" fill={TT} stroke={T} strokeWidth="3" strokeLinejoin="round" />}
      {(i === 1 || i === 2) && <Fosfat x={258} y={180} />}{i === 3 && <Fosfat x={318} y={170} />}
      <circle cx="200" cy={i < 2 ? 190 : 250} r="8" fill={R} />{i < 2 ? natpis(200, 156, 'ion', R) : natpis(216, 256, 'ion', R, 'start')}
      {natpis(14, 156, 'u stanici', S, 'start')}{natpis(14, 256, 'izvan stanice', S, 'start')}{natpis(386, 234, 'membrana', S, 'end')}{i === 2 && natpis(320, 180, '+ toplina', ZU)}
    </svg>
    <Hod koraci={ATPK} i={i} setI={setI} />
  </div>
}

export default { energija: Energija, kljuc: Kljuc, uvjeti: Uvjeti, supstrat: Supstrat, atp: Atp }
