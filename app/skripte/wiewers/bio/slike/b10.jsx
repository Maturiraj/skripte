'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Boje: žuta ATP i energija, plava H⁺, ružičasta membrana mitohondrija, siva ugljik, zelena vrenje.
const Z = '#4ade80', R = '#fb7185', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', TLO = '#04181b', MEDJU = '#4c1d2f', MATRIKS = '#2a1220'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const natpis = (x, y, t, boja = '#e2e8f0', sidro = 'middle', v = 16) => <text key={t + x + y} x={x} y={y} textAnchor={sidro} fontSize={v} fill={boja}>{t}</text>
const strelica = (x, y, dy, boja = '#fff') => <path key={`s${x}-${y}`} d={`M${x} ${y}v${dy}m-6 ${dy < 0 ? 7 : -7}l6 ${dy < 0 ? -7 : 7} 6 ${dy < 0 ? 7 : -7}`} fill="none" stroke={boja} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

const Izbor = ({ stavke, b, setB }) => <div className={s.gumbi}>{Object.entries(stavke).map(([k, ime]) =>
  <button key={k} type="button" aria-pressed={b === k} onClick={() => setB(k)}>{ime}</button>)}</div>
const Klizac = ({ ime, vrijednost, ...ostalo }) => <div className={s.kocka} style={{ display: 'block' }}>
  <label>{ime}: <b>{vrijednost}</b><input type="range" aria-label={ime} aria-valuetext={String(vrijednost)} {...ostalo} /></label></div>

/* ---------- Mitohondrij ---------- */
const DIJELOVI = {
  1: ['citoplazma', 'Glikoliza: glukoza se cijepa na dva piruvata. Ovdje se odvija i vrenje.'],
  2: ['vanjska membrana', 'Kroz njezine kanale lako prolaze male molekule, primjerice piruvat.'],
  3: ['međumembranski prostor', 'Uzak prostor u koji dišni lanac crpi ione H⁺.'],
  4: ['unutarnja membrana', 'Naborana je u kriste. Nosi dišni lanac i ATP-sintazu.'],
  5: ['matriks', 'Oksidacija piruvata i Krebsov ciklus. Ovdje se otpušta CO₂.'],
}
const MJESTA = { 1: [24, 24], 2: [370, 125], 3: [48, 125], 4: [287, 186], 5: [304, 116] }
const UNUTARNJA = 'M129 62' + [145, 200, 255].map(x => `H${x - 9}V108a9 9 0 0 0 18 0V62`).join('') + 'H271A63 63 0 0 1 271 188' + [228, 172].map(x => `H${x + 9}V142a9 9 0 0 0-18 0V188`).join('') + 'H129A63 63 0 0 1 129 62Z'

function Mitohondrij({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 250" role="img" aria-label="Shematski presjek mitohondrija u stanici s pet označenih mjesta">
      <rect width="400" height="250" rx="14" fill={TLO} />
      <rect x="30" y="28" width="340" height="194" rx="97" fill={MEDJU} stroke={R} strokeWidth="5" />
      <path d={UNUTARNJA} fill={MATRIKS} stroke={ZU} strokeWidth="5" strokeLinejoin="round" />
      {Object.entries(MJESTA).map(([k, [x, y]]) => <g key={k} data-oznaka={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>
        <circle cx={x} cy={y} r="12" fill={b === k ? T : '#fff'} stroke={TLO} strokeWidth="2" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{k}</text></g>)}
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi}>{Object.entries(DIJELOVI).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
      <p className={s.opis} aria-live="polite">{b ? <><strong>{DIJELOVI[b][0]}.</strong> {DIJELOVI[b][1]}</> : 'Odaberi broj.'}</p>
    </>}
  </div>
}

/* ---------- Dišni lanac ---------- */
const STANJA = { kisik: 'uz kisik', bez: 'bez kisika', propusna: 'propusna membrana' }
const STANJA_OPIS = {
  kisik: 'Elektroni putuju do kisika, a lanac crpi H⁺ prema gore. Gore ih je 11, dolje 3. H⁺ se vraćaju kroz ATP-sintazu i nastaje ATP.',
  bez: 'Elektroni nemaju konačnoga primatelja. NADH ostaje pun, crpljenje staje, a razlika koncentracija H⁺ nestaje. ATP-sintaza ne radi.',
  propusna: 'Lanac radi i troši kisik, ali se H⁺ vraćaju kroz membranu mimo ATP-sintaze. Energija se oslobađa kao toplina.',
}
const GORE = n(11, i => i < 6 ? [40 + i * 64, 50] : [72 + (i - 6) * 64, 78])
const DOLJE = [[160, 178], [24, 178], [256, 178], [100, 178], [24, 224], [108, 224], [256, 224]]
const proton = ([x, y]) => <g key={x + '-' + y}><circle cx={x} cy={y} r="12" fill={P} /><text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={TLO}>H⁺</text></g>

function Lanac() {
  const [v, setV] = useState('kisik')
  const radi = v !== 'bez', gore = v === 'kisik' ? 11 : 7
  return <div>
    <Izbor stavke={STANJA} b={v} setB={setV} />
    <svg viewBox="0 0 400 262" role="img" aria-label={`Dišni lanac, ${STANJA[v]}: iznad membrane ${gore} iona H⁺, ispod membrane ${14 - gore}`}>
      <rect width="400" height="262" rx="14" fill={MATRIKS} /><path d="M0 130V14Q0 0 14 0h372q14 0 14 14v116z" fill={MEDJU} />
      <rect y="112" width="400" height="36" fill="#92400e" /><path d="M0 112h400M0 148h400" stroke={ZU} strokeWidth="3" />
      {v === 'propusna' && <><rect x="244" y="109" width="24" height="42" fill={MEDJU} />{strelica(256, 100, 56, P)}</>}
      {[62, 126, 190].map(x => <g key={x}><rect x={x - 22} y="104" width="44" height="52" rx="12" fill="#475569" stroke={S} strokeWidth="3" />{radi && strelica(x, 134, -26, P)}</g>)}
      {radi && <path d="M50 145H190" stroke={ZU} strokeWidth="4" strokeDasharray="5 5" />}
      <rect x="318" y="104" width="40" height="50" rx="10" fill="#0f766e" stroke={T} strokeWidth="3" /><path d="M338 154v14" stroke={T} strokeWidth="10" /><ellipse cx="338" cy="180" rx="28" ry="16" fill="#0f766e" stroke={T} strokeWidth="3" />
      {v === 'kisik' && strelica(338, 110, 36, P)}
      {GORE.slice(0, gore).map(proton)}{DOLJE.slice(0, 14 - gore).map(proton)}
      {natpis(200, 24, 'međumembranski prostor')}{natpis(180, 252, 'matriks')}
      {natpis(62, 206, radi ? 'NADH → NAD⁺' : 'NADH pun', ZU, 'middle', 14)}
      {natpis(182, 206, radi ? 'O₂ → H₂O' : 'nema O₂', radi ? '#fff' : R, 'middle', 14)}
      {v === 'propusna' && natpis(256, 206, 'toplina', R, 'middle', 14)}
      {natpis(338, 218, v === 'kisik' ? 'ADP → ATP' : 'nema ATP-a', v === 'kisik' ? ZU : R, 'middle', 14)}
    </svg>
    <p className={s.opis} aria-live="polite">{STANJA_OPIS[v]}</p>
  </div>
}

/* ---------- Put glukoze ---------- */
// [naziv, opis, ATP, NADH, FADH₂, CO₂]
const PUT = [
  ['Glukoza u citoplazmi', 'Šest atoma ugljika u jednoj molekuli. Stanica još ništa nije dobila.', '0', 0, 0, 0],
  ['Glikoliza: ulaganje', 'Dva ATP-a daju fosfate šećeru. Brojač je zato pao ispod nule.', '−2', 0, 0, 0],
  ['Glikoliza: dobitak', 'Nastaju četiri ATP-a i dva piruvata. Uz dva uložena ATP-a neto je dva. Elektrone prima NAD⁺.', '2', 2, 0, 0],
  ['Oksidacija piruvata', 'Piruvati ulaze u matriks. Svaki gubi jedan CO₂ i nastaju dva acetil-CoA.', '2', 4, 0, 2],
  ['Krebsov ciklus', 'Dva kruga otpuštaju još četiri CO₂. Energija je sada najvećim dijelom u NADH i FADH₂.', '4', 10, 2, 6],
  ['Dišni lanac', 'Svi se NADH i FADH₂ isprazne, elektrone na kraju prima kisik i nastaje voda. Dobitak je oko 26 do 28 ATP-a.', '30–32', 0, 0, 6],
]
const lanacC = (x, y, k) => <g key={`c${x}-${y}`}><path d={`M${x} ${y}h${(k - 1) * 24}`} stroke={S} strokeWidth="5" />{n(k, i => <circle key={i} cx={x + i * 24} cy={y} r="10" fill={S} stroke="#fff" strokeWidth="2" />)}</g>
const fosfat = (x, y) => <g key={'p' + x}><circle cx={x} cy={y} r="11" fill={ZU} /><text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={TLO}>P</text></g>

function Put() {
  const [i, setI] = useState(0)
  const [ime, opis, atp, nadh, fadh, co2] = PUT[i]
  return <div>
    <svg viewBox="0 0 400 350" role="img" aria-label={`${ime}. Neto ATP: ${atp}, puni NADH: ${nadh}, puni FADH₂: ${fadh}, otpušteni CO₂: ${co2}`}>
      <rect width="400" height="350" rx="14" fill={TLO} />
      <rect x="12" y="112" width="376" height="164" rx="60" fill={MEDJU} stroke={R} strokeWidth="4" />
      <rect x="30" y="130" width="340" height="128" rx="46" fill={MATRIKS} stroke={ZU} strokeWidth={i === 5 ? 9 : 4} />
      {natpis(16, 26, 'citoplazma', i < 3 ? T : S, 'start')}{natpis(200, 156, i === 5 ? 'unutarnja membrana' : 'matriks', i === 5 ? ZU : i > 2 ? T : S)}
      {i < 2 && <>{lanacC(140, 58, 6)}{natpis(200, 94, i ? 'šećer s dva fosfata' : 'glukoza (6 C)')}</>}
      {i === 1 && <>{fosfat(117, 58)}{fosfat(283, 58)}</>}
      {i === 2 && <>{lanacC(90, 58, 3)}{lanacC(262, 58, 3)}{natpis(200, 94, 'dva piruvata (2 · 3 C)')}</>}
      {i === 3 && <>{strelica(200, 88, 48)}{[86, 254].map(x => <g key={x}>{lanacC(x, 194, 2)}<rect x={x + 36} y="182" width="40" height="24" rx="6" fill="#0f766e" /><text x={x + 56} y="199" textAnchor="middle" fontSize="14" fill="#fff">CoA</text></g>)}{natpis(200, 238, '2 acetil-CoA i 2 CO₂')}</>}
      {i === 4 && <>{[130, 270].map(x => <g key={x}><path d={`M${x + 20} ${182}a27 27 0 1 0 7 19m-9-12 9 12 9-12`} fill="none" stroke={T} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><text x={x} y="206" textAnchor="middle" fontSize="14" fill="#fff">krug</text></g>)}{natpis(200, 247, '4 CO₂ izlaze')}</>}
      {i === 5 && <>{natpis(200, 194, '10 NADH + 2 FADH₂ → elektroni', '#fff')}{natpis(200, 220, '6 O₂ → voda', P)}{natpis(200, 245, 'ADP + fosfat → ATP', ZU)}</>}
      {[['ATP neto', atp, ZU], ['NADH', nadh, '#e2e8f0'], ['FADH₂', fadh, '#e2e8f0'], ['CO₂', co2, S]].map(([t, v, boja], j) => <g key={t}>
        <rect x={10 + j * 96} y="286" width="92" height="54" rx="10" fill="#0b2b30" stroke={boja} strokeWidth="2" />{natpis(56 + j * 96, 305, t, boja, 'middle', 14)}
        <text x={56 + j * 96} y="331" textAnchor="middle" fontSize="22" fontWeight="700" fill="#fff">{v}</text></g>)}
    </svg>
    <div className={s.gumbi}>
      <button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>‹ prethodni korak</button>
      <button type="button" disabled={i === PUT.length - 1} onClick={() => setI(i + 1)}>sljedeći korak ›</button>
    </div>
    <p className={s.opis} aria-live="polite"><strong>{i + 1}. od {PUT.length}: {ime}.</strong> {opis}</p>
  </div>
}

/* ---------- Uz kisik i bez njega ---------- */
function Kisik() {
  const [k, setK] = useState(2)
  const [v, setV] = useState('mlijecno')
  const g = 15 * k
  return <div>
    <Izbor stavke={{ mlijecno: 'mliječno-kiselo vrenje', alkoholno: 'alkoholno vrenje' }} b={v} setB={setV} />
    <svg viewBox="0 0 400 250" role="img" aria-label={`Za ${30 * k} ATP-a treba ${k} molekula glukoze uz kisik, a ${g} vrenjem`}>
      <rect width="400" height="250" rx="14" fill={TLO} />
      <rect x="8" y="8" width="188" height="234" rx="12" fill={MATRIKS} stroke={R} strokeWidth="2" /><rect x="204" y="8" width="188" height="234" rx="12" fill="#0d3b33" stroke={Z} strokeWidth="2" />
      {natpis(102, 32, 'uz kisik', R)}{natpis(298, 32, 'bez kisika: vrenje', Z)}
      {n(k, i => <circle key={i} cx={30 + i * 16.5} cy="56" r="6.5" fill={ZU} />)}
      {n(g, i => <circle key={i} cx={224 + (i % 10) * 16.5} cy={56 + Math.floor(i / 10) * 19} r="6.5" fill={ZU} />)}
      {natpis(102, 190, `glukoza: ${k}`, ZU)}{natpis(298, 190, `glukoza: ${g}`, ZU)}
      {natpis(102, 212, `CO₂: ${6 * k}`, undefined, 'middle', 15)}{natpis(102, 232, `voda (neto): ${6 * k}`, undefined, 'middle', 15)}
      {v === 'mlijecno' ? natpis(298, 212, `laktat: ${2 * g}`, undefined, 'middle', 15) : <>{natpis(298, 212, `etanol: ${2 * g}`, undefined, 'middle', 15)}{natpis(298, 232, `CO₂: ${2 * g}`, undefined, 'middle', 15)}</>}
    </svg>
    <Klizac ime="Potreban ATP" vrijednost={30 * k} min="1" max="4" value={k} onChange={e => setK(+e.target.value)} />
    <p className={s.opis} aria-live="polite">Žuti krug je jedna molekula glukoze. Bez kisika treba ih 15 puta više, jer {v === 'mlijecno' ? 'u laktatu' : 'u etanolu'} ostaje većina energije.</p>
  </div>
}

/* ---------- Čimbenici intenziteta ---------- */
const CIMBENICI = {
  temperatura: { ime: 'temperatura', max: 60, jed: ' °C', f: x => 2 ** ((x - 40) / 10) / (1 + Math.exp((x - 46) / 1.6)),
    opis: x => x < 36 ? 'Zagrijavanjem se molekule brže gibaju, pa enzimi rade brže.' : x <= 44 ? 'Blizu optimuma ovoga zamišljenoga organizma disanje je najbrže.' : 'Enzimi se denaturiraju i disanje naglo slabi.' },
  kisik: { ime: 'kisik', max: 100, jed: ' % najveće ponude', f: x => x / (x + 9),
    opis: x => x === 0 ? 'Bez kisika nema aerobnoga disanja. Stanici može preostati vrenje.' : x < 35 ? 'Kisik ograničava disanje: svako povećanje osjetno ga ubrzava.' : 'Kisika ima dovoljno. Dalje ograničava nešto drugo, primjerice potreba za ATP-om.' },
  potreba: { ime: 'potrošnja ATP-a', max: 100, jed: ' % najvećega rada', f: x => .15 + .8 * (1 - Math.exp(-x / 38)),
    opis: x => x < 15 ? 'U mirovanju ATP-a ima mnogo, pa on koči razgradnju. Disanje ne staje.' : x < 75 ? 'Radom nastaje više ADP-a, a on ubrzava disanje.' : 'Disanje se približava najvećoj mogućnosti, koja ovisi o mitohondrijima i dovodu kisika.' },
}
function Cimbenici() {
  const [v, setV] = useState('temperatura')
  const [udio, setUdio] = useState(30)
  const c = CIMBENICI[v], x = Math.round(udio * c.max / 100)
  const X = t => 40 + 330 * t / c.max, Y = t => 200 - 140 * c.f(t)
  return <div>
    <Izbor stavke={Object.fromEntries(Object.entries(CIMBENICI).map(([k, o]) => [k, o.ime]))} b={v} setB={setV} />
    <svg viewBox="0 0 400 240" role="img" aria-label={`Krivulja intenziteta disanja. ${c.ime}: ${x}${c.jed}. ${c.opis(x)}`}>
      <rect width="400" height="240" rx="14" fill={TLO} />
      <path d="M40 44V200H380" fill="none" stroke={S} strokeWidth="3" />{natpis(24, 30, 'intenzitet disanja', S, 'start')}{natpis(380, 226, c.ime + ' →', S, 'end')}
      <path d={'M' + n(61, i => `${X(i * c.max / 60).toFixed(1)} ${Y(i * c.max / 60).toFixed(1)}`).join('L')} fill="none" stroke={T} strokeWidth="5" strokeLinejoin="round" />
      <path d={`M${X(x).toFixed(1)} 200V${Y(x).toFixed(1)}`} stroke={ZU} strokeWidth="3" strokeDasharray="5 5" /><circle cx={X(x).toFixed(1)} cy={Y(x).toFixed(1)} r="9" fill={ZU} stroke={TLO} strokeWidth="3" />
    </svg>
    <Klizac ime={c.ime[0].toUpperCase() + c.ime.slice(1)} vrijednost={x + c.jed} min="0" max="100" value={udio} onChange={e => setUdio(+e.target.value)} />
    <p className={s.opis} aria-live="polite">{c.opis(x)}</p>
  </div>
}

export default { mitohondrij: Mitohondrij, lanac: Lanac, put: Put, kisik: Kisik, cimbenici: Cimbenici }
