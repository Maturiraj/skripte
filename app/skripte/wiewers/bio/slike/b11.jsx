'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Plava voda, žuti šećer, ljubičasti kalij, zelena biljka.
const Z = '#4ade80', TZ = '#15803d', V = '#38bdf8', ZU = '#fbbf24', K = '#c084fc', S = '#94a3b8', T = '#2dd4bf', TLO = '#4a3222', POZ = '#04181b'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const Natpis = ({ x, y, children, a = 'middle', boja = '#fff', v = 15 }) => <text x={x} y={y} textAnchor={a} fontSize={v} fontWeight="600" fill={boja}>{children}</text>

// Ravna strelica od (x1, y1) do (x2, y2).
function Strelica({ x1, y1, x2, y2, boja = V, w = 4 }) {
  const d = Math.hypot(x2 - x1, y2 - y1), a = (x2 - x1) / d, b = (y2 - y1) / d, g = w * 2.4
  const [bx, by] = [x2 - a * g, y2 - b * g]
  return <g><path d={`M${x1} ${y1}L${bx} ${by}`} stroke={boja} strokeWidth={w} strokeLinecap="round" />
    <path d={`M${x2} ${y2}L${bx - b * g * .75} ${by + a * g * .75}L${bx + b * g * .75} ${by - a * g * .75}z`} fill={boja} /></g>
}
function Broj({ x, y, k, ukljucen, onClick }) {
  return <g data-oznaka={k} onClick={onClick} style={onClick && { cursor: 'pointer' }}>
    <circle cx={x} cy={y} r="13" fill={ukljucen ? T : '#fff'} stroke={POZ} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={POZ}>{k}</text></g>
}
function Koraci({ i, setI, od }) {
  return <div className={s.gumbi}><button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>← prethodni</button>
    <button type="button" disabled={i === od - 1} onClick={() => setI(i + 1)}>sljedeći →</button></div>
}

const PUT = [
  ['Korijenova dlačica', 'Voda iz tla ulazi osmozom, jer je otopina u stanici koncentriranija. Velik broj dlačica daje veliku površinu.', 'I dok su puči zatvorene, malo vode može ulaziti zbog iona nakupljenih u korijenu.'],
  ['Kora korijena', 'Voda prolazi kroz stijenke i kroz stanice. Na endodermi mora proći kroz membranu, a ondje se odabiru ioni.', 'Tok je slab, ali ioni i dalje mogu prelaziti u ksilem i stvarati korijenski tlak.'],
  ['Ksilem', 'Vuča iz lista prenosi se kohezijom kroz neprekinuti stupac vode sve do korijena.', 'Stupac ostaje u cijevi, ali se gotovo ne pomiče, jer je vuča slaba.'],
  ['Stanice mezofila lista', 'Voda isparava s vlažnih stijenki u međustanične prostore. Tu nastaje vuča.', 'Zrak u listu brzo postane zasićen parom, pa isparavanje gotovo prestaje.'],
  ['Puč', 'Vodena para difundira iz lista u suši zrak. Taj je izlazak transpiracija.', 'Para kroz puč ne izlazi. Nešto vode još se gubi kroz kutikulu, a CO₂ slabo ulazi.'],
]
const PUT_BROJ = [[64, 388], [116, 334], [200, 226], [252, 82], [322, 124]]
function Put({ bezNaziva }) {
  const [i, setI] = useState(0)
  const [zatv, setZatv] = useState(false)
  const w = zatv ? 2 : 5
  const b = j => bezNaziva || j <= i ? V : '#24506b'
  return <div>
    <svg viewBox="0 0 400 420" role="img" aria-label={bezNaziva ? 'Shema korijena, stabljike i lista s pet brojeva na putu vode' : `Put vode, korak ${i + 1} od 5: ${PUT[i][0]}. Puči su ${zatv ? 'zatvorene' : 'otvorene'}.`}>
      <rect width="400" height="420" rx="14" fill={POZ} />
      <path d="M0 292h400v114a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14z" fill={TLO} />
      {[[24, 316], [38, 346], [18, 398], [94, 402], [380, 318], [378, 356], [382, 398]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="8" fill="#7c5a3f" />)}
      {[[18, 372], [40, 372], [54, 330], [86, 352]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="4" fill={V} />)}
      {/* list: presjek */}
      <rect x="22" y="22" width="356" height="102" rx="14" fill="#0b2f28" stroke={Z} strokeWidth="2" />
      {n(9, j => <rect key={j} x={26 + j * 39} y="26" width="36" height="14" rx="4" fill="#d9f99d" fillOpacity=".3" />)}
      {[[52, 60], [92, 62], [132, 58], [172, 64], [242, 58], [284, 62], [352, 60], [60, 94], [106, 92], [150, 94], [246, 96], [284, 98], [358, 94]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="15" fill={TZ} stroke={Z} strokeWidth="2" />)}
      {n(9, j => j === 7 ? null : <rect key={j} x={26 + j * 39} y="110" width="36" height="12" rx="4" fill="#d9f99d" fillOpacity=".3" />)}
      {/* puč */}
      <rect x="298" y="108" width="40" height="18" fill={POZ} />
      <ellipse cx={zatv ? 309 : 304} cy="117" rx="9" ry="9" fill={Z} /><ellipse cx={zatv ? 327 : 332} cy="117" rx="9" ry="9" fill={Z} />
      {/* stabljika i korijen */}
      <rect x="176" y="124" width="48" height="174" fill="#14532d" stroke={Z} strokeWidth="2" />
      <path d="M96 304h246q18 0 18 18v72q0 18-18 18H96z" fill="#d6c3a5" fillOpacity=".25" stroke="#d6c3a5" strokeWidth="2" />
      <path d="M96 362H40q-12 0-12 9t12 9h56z" fill="#6f6250" stroke="#d6c3a5" strokeWidth="2" />
      {[0, 1].map(j => n(3, r => <rect key={j + '-' + r} x={102 + j * 32} y={310 + r * 33} width="28" height="29" rx="7" fill="#6f6250" stroke="#d6c3a5" strokeWidth="1.5" />))}
      {n(3, r => <rect key={r} x="167" y={310 + r * 33} width="13" height="29" rx="3" fill="#a16207" stroke="#fde68a" strokeWidth="1.5" />)}
      <rect x="188" y="60" width="24" height="346" rx="8" fill="#0c4a6e" stroke={S} strokeWidth="2" />
      {/* tok vode */}
      <Strelica x1={10} y1={371} x2={92} y2={371} boja={b(0)} w={w} />
      <Strelica x1={98} y1={371} x2={186} y2={371} boja={b(1)} w={w} />
      <Strelica x1={200} y1={366} x2={200} y2={250} boja={b(2)} w={w} /><Strelica x1={200} y1={206} x2={200} y2={92} boja={b(2)} w={w} />
      <Strelica x1={206} y1={78} x2={238} y2={78} boja={b(3)} w={w} /><Strelica x1={266} y1={82} x2={310} y2={92} boja={b(3)} w={w} />
      {zatv ? null : <Strelica x1={318} y1={98} x2={318} y2={164} boja={b(4)} w={w} />}
      {PUT_BROJ.map(([x, y], j) => <Broj key={j} k={j + 1} x={j === 4 ? 352 : x} y={j === 4 ? 140 : y} ukljucen={!bezNaziva && i === j} onClick={bezNaziva ? undefined : () => setI(j)} />)}
      {!bezNaziva && <><Natpis x={34} y={158} a="start">list</Natpis><Natpis x={166} y={210} a="end">stabljika</Natpis><Natpis x={222} y={352} a="start">korijen</Natpis><Natpis x={12} y={286} a="start" boja="#e7c8a5">tlo</Natpis>
        <Natpis x={318} y={186} boja="#bae6fd">{zatv ? 'para ne izlazi' : 'vodena para'}</Natpis><Natpis x={222} y={376} a="start" boja="#fde68a">žuto: endoderma</Natpis></>}
    </svg>
    {!bezNaziva && <><div className={s.gumbi}><button type="button" onClick={() => setZatv(!zatv)}>{zatv ? 'Otvori puči' : 'Zatvori puči'}</button></div>
      <Koraci i={i} setI={setI} od={5} />
      <p className={s.opis} aria-live="polite"><strong>{i + 1}. {PUT[i][0]}.</strong> {PUT[i][zatv ? 2 : 1]}</p></>}
  </div>
}

function Puc() {
  const [sv, setSv] = useState(true)
  const [vo, setVo] = useState(true)
  const otv = sv && vo, u = otv ? 58 : 5, v = otv ? 142 : 112
  const stanica = p => <path d={`M200 46C${200 + p * v} 40 ${200 + p * v} 236 200 230C${200 + p * u} 196 ${200 + p * u} 80 200 46z`} fill={TZ} stroke={Z} strokeWidth="4" strokeLinejoin="round" />
  const ioni = otv ? [[-1, 100], [-1, 122], [-1, 146], [-1, 170]].flatMap(([p, y]) => [[p * 66, y], [p * 86, y + 10]]) : [[-134, 96], [-160, 112], [-136, 176], [-164, 164], [-60, 128], [-148, 196]]
  const opis = !sv && !vo ? 'U mraku i suši nema poticaja za otvaranje, a apscizinska kiselina dodatno drži puč zatvorenom.'
    : !sv ? 'U mraku izostaje poticaj za unos K⁺. Kalija i vode u stanicama zapornicama je manje, turgor je nizak i puč je zatvorena.'
      : !vo ? 'Svjetlosti ima, ali manjak vode je jači signal. Apscizinska kiselina potiče izlazak K⁺, voda ga slijedi, turgor pada i puč se zatvara.'
        : 'Svjetlost potiče ulazak K⁺ u stanice zapornice. Voda ulazi osmozom, turgor raste, stanice se izvijaju i puč se otvara.'
  return <div>
    <svg viewBox="0 0 400 290" role="img" aria-label={`Puč je ${otv ? 'otvorena: kalij i voda su u stanicama zapornicama' : 'zatvorena: kalij i voda izašli su u susjedne stanice'}`}>
      <rect width="400" height="290" rx="14" fill={POZ} />
      <rect x="10" y="34" width="180" height="208" rx="16" fill="#0b2f28" stroke="#3f6f5e" strokeWidth="2" /><rect x="210" y="34" width="180" height="208" rx="16" fill="#0b2f28" stroke="#3f6f5e" strokeWidth="2" />
      <path d={`M200 46C${200 + u} 80 ${200 + u} 196 200 230C${200 - u} 196 ${200 - u} 80 200 46z`} fill={POZ} />{stanica(-1)}{stanica(1)}
      {ioni.flatMap(([x, y]) => [x, -x].map(d => <circle key={d + '-' + y} cx={200 + d} cy={y} r="6" fill={K} />))}
      {[-1, 1].map(p => otv ? <Strelica key={p} x1={200 + p * 168} y1={138} x2={200 + p * 112} y2={138} /> : <Strelica key={p} x1={200 + p * 72} y1={146} x2={200 + p * 122} y2={146} />)}
      <Natpis x={200} y={24}>{otv ? 'otvorena puč' : 'zatvorena puč'}</Natpis>
      <circle cx="26" cy="264" r="6" fill={K} /><Natpis x={40} y={269} a="start">K⁺</Natpis>
      <Strelica x1={80} y1={264} x2={106} y2={264} /><Natpis x={114} y={269} a="start">voda</Natpis>
      <Natpis x={386} y={269} a="end" boja={otv ? '#86efac' : '#fda4af'}>{otv ? 'visok turgor' : 'nizak turgor'}</Natpis>
    </svg>
    <div className={s.gumbi}><button type="button" aria-pressed={sv} onClick={() => setSv(!sv)}>{sv ? 'Svjetlost: ima' : 'Svjetlost: nema'}</button>
      <button type="button" aria-pressed={vo} onClick={() => setVo(!vo)}>{vo ? 'Voda u tlu: dovoljno' : 'Voda u tlu: suša'}</button></div>
    <p className={s.opis} aria-live="polite">{opis}</p>
  </div>
}

const DOBA = {
  ljeto: { naziv: 'Ljeto', izvor: 'odrasli list', potrosac: 'korijen' },
  proljece: { naziv: 'Rano proljeće', izvor: 'korijen', potrosac: 'mladi pup' },
}
const FLOEM = d => [
  ['Unos šećera', `Izvor je ${d.izvor}. Saharoza se uz utrošak energije unosi u sitaste cijevi.`],
  ['Ulazak vode', 'Otopina u floemu postaje koncentriranija. Voda iz ksilema ulazi osmozom i tlak raste.'],
  ['Tok pod tlakom', `Otopina teče od višega prema nižem tlaku, prema potrošaču. To je ${d.potrosac}.`],
  ['Izlazak šećera', 'Potrošač prima šećer. Voda izlazi iz floema, tlak pada, a dio vode vraća se u ksilem.'],
]
function Floem() {
  const [doba, setDoba] = useState('ljeto')
  const [i, setI] = useState(0)
  const d = DOBA[doba], gore = doba === 'ljeto', koraci = FLOEM(d)
  const yi = gore ? 76 : 284, yp = gore ? 284 : 76, sm = gore ? 1 : -1
  const boja = j => j <= i
  return <div>
    <svg viewBox="0 0 400 360" role="img" aria-label={`${d.naziv}: šećer putuje floemom, izvor je ${d.izvor}, a potrošač ${d.potrosac}. Korak ${i + 1}: ${koraci[i][0]}.`}>
      <rect width="400" height="360" rx="14" fill={POZ} />
      <rect x="12" y="44" width="104" height="66" rx="14" fill={TZ} stroke={Z} strokeWidth="2" /><rect x="12" y="250" width="104" height="66" rx="14" fill="#6f6250" stroke="#d6c3a5" strokeWidth="2" />
      <rect x="156" y="36" width="60" height="288" rx="12" fill="#3f2d0c" stroke={ZU} strokeWidth="3" />{n(3, j => <path key={j} d={`M160 ${108 + j * 72}h52`} stroke={ZU} strokeWidth="3" strokeDasharray="7 5" />)}
      <rect x="296" y="36" width="60" height="288" rx="12" fill="#0c4a6e" stroke={S} strokeWidth="3" />
      <Natpis x={186} y={26}>floem</Natpis><Natpis x={326} y={26}>ksilem</Natpis>
      <Natpis x={64} y={66}>{gore ? 'odrasli list' : 'mladi pup'}</Natpis><Natpis x={64} y={272}>korijen</Natpis>
      <Natpis x={64} y={134} boja={gore ? '#fde68a' : '#cbd5e1'}>{gore ? 'izvor' : 'potrošač'}</Natpis><Natpis x={64} y={338} boja={gore ? '#cbd5e1' : '#fde68a'}>{gore ? 'potrošač' : 'izvor'}</Natpis>
      <Strelica x1={326} y1={300} x2={326} y2={60} w={5} />
      {n(5, j => <circle key={j} cx={30 + j * 14} cy={yi + 14} r="4.5" fill={ZU} />)}
      {boja(0) && <><Strelica x1={106} y1={yi} x2={166} y2={yi} boja={ZU} w={5} />{n(6, j => <circle key={j} cx={176 + (j % 3) * 12} cy={yi - 8 + Math.floor(j / 3) * 16} r="4.5" fill={ZU} />)}</>}
      {boja(1) && <Strelica x1={292} y1={yi} x2={222} y2={yi} w={5} />}
      {boja(2) && <><Strelica x1={186} y1={yi + sm * 32} x2={186} y2={yp - sm * 28} boja="#fff" w={6} /><Natpis x={223} y={yi + sm * 34 + 5} a="start" v={14}>viši tlak</Natpis><Natpis x={223} y={yp - sm * 34 + 5} a="start" v={14}>niži tlak</Natpis></>}
      {boja(3) && <><Strelica x1={166} y1={yp} x2={106} y2={yp} boja={ZU} w={5} /><Strelica x1={220} y1={yp} x2={290} y2={yp} w={5} />{n(3, j => <circle key={j} cx={30 + j * 14} cy={yp + 14} r="4.5" fill={ZU} />)}</>}
      <circle cx="152" cy="344" r="4.5" fill={ZU} /><Natpis x={163} y={349} a="start" v={14}>saharoza</Natpis><Strelica x1={250} y1={344} x2={274} y2={344} w={3} /><Natpis x={282} y={349} a="start" v={14}>voda</Natpis>
    </svg>
    <div className={s.gumbi}>{Object.entries(DOBA).map(([k, x]) => <button key={k} type="button" aria-pressed={doba === k} onClick={() => { setDoba(k); setI(0) }}>{x.naziv}</button>)}</div>
    <Koraci i={i} setI={setI} od={4} />
    <p className={s.opis} aria-live="polite"><strong>{i + 1}. {koraci[i][0]}.</strong> {koraci[i][1]}</p>
  </div>
}

// [naziv, stil starih listova, stil mladih listova, veličina, opis]; stil: [ploha, žile, rub]
const ZD = ['#22c55e', '#14532d', '#15803d'], ZUTI = ['#facc15', '#ca8a04', '#ca8a04']
const MANJAK = {
  zdrava: ['bez manjka', ZD, ZD, 1, 'Svi su listovi zeleni, a rast je ujednačen.'],
  n: ['N', ZUTI, ZD, .8, 'Dušik: stariji listovi jednoliko žute, jer biljka dušik premješta u mlade. Rast je slab.'],
  p: ['P', ['#6b3f7d', '#3b0764', '#581c87'], ['#166534', '#052e16', '#14532d'], .72, 'Fosfor: stariji listovi postaju tamni ili ljubičasti, a biljka ostaje niska.'],
  k: ['K', ['#22c55e', '#14532d', '#a16207'], ZD, .9, 'Kalij: rubovi starijih listova žute, a zatim posmeđe i osuše se.'],
  mg: ['Mg', ['#fde047', '#15803d', '#ca8a04'], ZD, .9, 'Magnezij: stariji listovi žute između žila, a žile ostaju zelene.'],
  fe: ['Fe', ZD, ['#fde047', '#15803d', '#ca8a04'], .9, 'Željezo: mladi listovi žute između žila, jer se željezo slabo premješta iz starih listova.'],
}
const LISNA = 'M0 0C18-34 66-38 104-4C66 28 18 28 0 0z'
function ListManjak({ x, y, p, m, stil, zile, rub }) {
  return <g transform={`translate(${x} ${y}) scale(${p * m} ${m})`}><path d={LISNA} fill={stil[0]} stroke={rub ? stil[2] : stil[1]} strokeWidth={rub ? 9 : 2} strokeLinejoin="round" />
    <path d="M0 0Q50-6 96-4M26-3 42-22M26-2 42 14M50-5 66-22M50-4 66 13M72-5 84-14M72-4 84 6" stroke={stil[1]} strokeWidth={zile ? 5 : 2.5} fill="none" strokeLinecap="round" /></g>
}
function Manjak() {
  const [e, setE] = useState('zdrava')
  const [ime, st, ml, vel, opis] = MANJAK[e]
  const y = h => 286 - h * vel
  return <div>
    <svg viewBox="0 0 400 320" role="img" aria-label={`Biljka, ${e === 'zdrava' ? ime : 'manjak ' + ime}. ${opis}`}>
      <rect width="400" height="320" rx="14" fill={POZ} /><path d="M0 284h400v22a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14z" fill={TLO} />
      <path d={`M200 288V${y(236)}`} stroke={TZ} strokeWidth="8" strokeLinecap="round" />
      {[[40, 1.05], [104, .95]].flatMap(([h, m]) => [-1, 1].map(p => <ListManjak key={h + '-' + p} x={200} y={y(h)} p={p} m={m * vel} stil={st} rub={e === 'k'} zile={e === 'mg'} />))}
      {[[174, .7], [224, .5]].flatMap(([h, m]) => [-1, 1].map(p => <ListManjak key={h + '-' + p} x={200} y={y(h)} p={p} m={m * vel} stil={ml} zile={e === 'fe'} />))}
      <Natpis x={12} y={32} a="start">mlađi listovi</Natpis><Natpis x={12} y={310} a="start">stariji listovi</Natpis>
      <Natpis x={388} y={32} a="end" boja="#fde68a">{e === 'zdrava' ? ime : 'manjak: ' + ime}</Natpis>
    </svg>
    <div className={s.gumbi}>{Object.entries(MANJAK).map(([k, x]) => <button key={k} type="button" aria-pressed={e === k} aria-label={k === 'zdrava' ? 'Biljka bez manjka' : `Manjak ${x[0]}`} onClick={() => setE(k)}>{x[0]}</button>)}</div>
    <p className={s.opis} aria-live="polite">{opis}</p>
  </div>
}

const MER = {
  1: ['Vršni meristem izdanka', 'Stvara stanice za rast u visinu, nove listove i pupove. Vršni pup auksinom koči bočne pupove.'],
  2: ['Meristem bočnoga pupa', 'Dok vršni pup djeluje, uglavnom miruje. Može stvoriti novu granu.'],
  3: ['Kambij', 'Prsten u stabljici. Prema unutra stvara ksilem, a prema van floem, pa stabljika deblja.'],
  4: ['Vršni meristem korijena', 'Produljuje korijen. Korijenska kapa štiti ga dok prodire kroz tlo.'],
}
const ListIc = ({ x, y, p, m = 1 }) => <path transform={`translate(${x} ${y}) scale(${p * m} ${m})`} d="M0 0C10-24 40-28 66-10C44 10 14 12 0 0z" fill={TZ} stroke={Z} strokeWidth="2" />
function Meristemi() {
  const [b, setB] = useState('1')
  const [rez, setRez] = useState(false)
  const bira = k => setB(k)
  const boja = k => b === k ? '#f472b6' : '#be185d'
  return <div>
    <svg viewBox="0 0 400 390" role="img" aria-label={rez ? 'Biljka odrezana vrha: bočni pupovi izrasli su u grane' : 'Biljka s vršnim pupom, bočnim pupovima, kambijem i vrhom korijena; bočni pupovi miruju'}>
      <rect width="400" height="390" rx="14" fill={POZ} /><path d="M0 262h400v114a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14z" fill={TLO} />
      <path d={`M130 262V${rez ? 78 : 44}`} stroke={TZ} strokeWidth="12" />
      <path d="M124 258h12l-3 92q-3 8-6 0zM128 286q-30 8-44 36M132 298q28 8 42 34" fill="#d6c3a5" stroke="#d6c3a5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M121 340q9 28 18 0z" fill="#fde68a" /><ellipse cx="130" cy="338" rx="6" ry="8" fill={boja('4')} />
      {[[196, 1], [150, .9], [104, .75]].flatMap(([y, m]) => [-1, 1].map(p => <ListIc key={y + '-' + p} x={130 + p * 5} y={y} p={p} m={m} />))}
      {[182, 136].flatMap(y => [-1, 1].map(p => rez
        ? <g key={y + '-' + p}><path d={`M${130 + p * 5} ${y}Q${130 + p * 28} ${y - 8} ${130 + p * 32} ${y - 40}`} stroke={Z} strokeWidth="6" fill="none" strokeLinecap="round" /><ListIc x={130 + p * 32} y={y - 30} p={p} m={.45} /><circle cx={130 + p * 32} cy={y - 42} r="6" fill={boja('2')} /></g>
        : <ellipse key={y + '-' + p} cx={130 + p * 10} cy={y - 2} rx="6" ry="8" fill={boja('2')} />))}
      {rez ? <path d="M116 76h28" stroke="#fff" strokeWidth="4" /> : <><ellipse cx="130" cy="40" rx="8" ry="13" fill={boja('1')} /><ListIc x={134} y={62} p={1} m={.45} /><ListIc x={126} y={62} p={-1} m={.45} /></>}
      {!rez && [76, 120, 166].map(y => <Strelica key={y} x1={130} y1={y - 12} x2={130} y2={y + 14} boja={ZU} w={3} />)}
      <path d="M136 232 248 160M136 240l112 24" stroke={S} strokeWidth="2" strokeDasharray="4 4" />
      <circle cx="306" cy="206" r="70" fill={TZ} stroke={Z} strokeWidth="3" /><circle cx="306" cy="206" r="54" fill="#a16207" /><circle cx="306" cy="206" r="42" fill={V} fillOpacity=".75" stroke={boja('3')} strokeWidth="7" /><circle cx="306" cy="206" r="14" fill="#14532d" />
      <Natpis x={306} y={126}>presjek stabljike</Natpis>
      <Natpis x={306} y={188} v={14} boja={POZ}>ksilem</Natpis>
      <path d="M306 257v32" stroke="#fff" strokeWidth="2" /><Natpis x={306} y={305}>floem</Natpis>
      <Natpis x={390} y={34} a="end" boja="#fde68a">{rez ? 'vrh je odrezan' : 'žuto: auksin iz vrha'}</Natpis>
      {!rez && <Broj k="1" x={96} y={34} ukljucen={b === '1'} onClick={() => bira('1')} />}
      <Broj k="2" x={rez ? 200 : 166} y={rez ? 88 : 128} ukljucen={b === '2'} onClick={() => bira('2')} /><Broj k="3" x={350} y={206} ukljucen={b === '3'} onClick={() => bira('3')} /><Broj k="4" x={158} y={352} ukljucen={b === '4'} onClick={() => bira('4')} />
    </svg>
    <div className={s.gumbi}><button type="button" onClick={() => { setRez(!rez); setB(rez ? '1' : '2') }}>{rez ? 'Vrati vrh' : 'Odreži vrh'}</button>
      {Object.entries(MER).map(([k, [ime]]) => <button key={k} type="button" disabled={rez && k === '1'} aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => bira(k)}>{k}</button>)}</div>
    <p className={s.opis} aria-live="polite"><strong>{MER[b][0]}.</strong> {rez && b === '2' ? 'Bez vršnoga pupa kočenje auksinom popušta. Bočni pupovi rastu u grane, pa biljka postaje gušća.' : MER[b][1]}</p>
  </div>
}

export default { put: Put, puc: Puc, floem: Floem, manjak: Manjak, meristemi: Meristemi }
