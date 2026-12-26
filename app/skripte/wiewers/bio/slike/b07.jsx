'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Boje: žuta probava, ružičasta optjecaj, tamnocrvena mišići, plava disanje i tekućina, ljubičasta živci, siva potpora.
const Z = '#4ade80', R = '#fb7185', TR = '#9f1239', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', LJ = '#c4b5fd', TLO = '#04181b', KOST = '#e7e0cf', OBRUB = '#a8788f'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const f1 = x => x.toFixed(1)
const hr = x => x.toFixed(1).replace('.', ',')
const natpis = (x, y, t, boja = '#e2e8f0', sidro = 'middle') => <text key={t + x} x={x} y={y} textAnchor={sidro} fontSize="16" fill={boja}>{t}</text>
const Izbor = ({ stavke, b, setB }) => <div className={s.gumbi}>{Object.entries(stavke).map(([k, ime]) =>
  <button key={k} type="button" aria-pressed={b === k} onClick={() => setB(k)}>{ime}</button>)}</div>

/* ---------- Planovi građe ---------- */
const tocka = (x, y, boja, r = 6) => <circle key={x + '-' + y} cx={x} cy={y} r={r} fill={boja} />
const PLANOVI = {
  zarnjak: ['žarnjak', 'Hidra odozgo: lovke zrakasto okružuju jedini otvor. Živčane stanice čine mrežu bez glavnoga središta. Tijelo ima dva sloja stanica.', false, <g key="a">
    {n(8, i => <path key={i} d="M125 82q-10-26 0-56" transform={`rotate(${i * 45} 125 125)`} fill="none" stroke="#7c4a63" strokeWidth="13" strokeLinecap="round" />)}
    <circle cx="125" cy="125" r="50" fill="#7c4a63" /><circle cx="125" cy="125" r="37" fill="#4c2a3d" /><circle cx="125" cy="125" r="23" fill={ZU} />
    {n(8, i => <g key={i} transform={`rotate(${i * 45} 125 125)`}>
      <path d={`M120 44 121 63 ${i % 2 ? 128 : 122} 81 137 96 153 93${i % 3 ? '' : 'L128 81'}`} fill="none" stroke={LJ} strokeWidth="1.8" />
      <circle cx="120" cy="44" r="3" fill={LJ} /><circle cx="121" cy="63" r="3" fill={LJ} /><circle cx={i % 2 ? 128 : 122} cy="81" r="3.5" fill={LJ} /><circle cx="137" cy="96" r="3.5" fill={LJ} /></g>)}</g>],
  plosnjak: ['plošnjak', 'Presjek virnjaka: plosnato tijelo bez tjelesne šupljine. Tvari difundiraju na kratkom putu, pa nema srca. Razgranato crijevo ima jedan otvor.', true, <g key="b">
    <ellipse cx="125" cy="125" rx="108" ry="30" fill="#7c4a63" stroke={OBRUB} strokeWidth="4" />
    {[62, 125, 188].map(x => <ellipse key={x} cx={x} cy="120" rx="17" ry="11" fill={ZU} />)}{tocka(94, 143, LJ)}{tocka(156, 143, LJ)}</g>],
  kolutic: ['kolutićavac', 'Presjek gujavice: crijevo je u tjelesnoj šupljini s tekućinom, koja daje potporu. Žila je iznad crijeva, a živčana vrpca s trbušne strane.', true, <g key="c">
    <circle cx="125" cy="125" r="82" fill={TR} stroke={OBRUB} strokeWidth="4" /><circle cx="125" cy="125" r="62" fill="#0c4a6e" />
    <circle cx="125" cy="123" r="27" fill={ZU} /><path d="M117 97v15q8 12 16 0V97" fill="#b45309" />{tocka(125, 85, R, 8)}{tocka(125, 160, R, 5)}{tocka(125, 175, LJ, 8)}</g>],
  clanko: ['člankonožac', 'Presjek kukca: vanjski kostur obuhvaća tijelo, a mišići se za njega hvataju iznutra. Srce je s leđne, a živčana vrpca s trbušne strane.', true, <g key="d">
    <path d="M65 150 34 160 22 208M185 150l31 10 12 48" fill="none" stroke={S} strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" />
    <ellipse cx="125" cy="122" rx="78" ry="64" fill="#0c4a6e" stroke={S} strokeWidth="11" /><path d="M66 96q-10 26 0 50M184 96q10 26 0 50" stroke={TR} strokeWidth="13" fill="none" />
    <circle cx="125" cy="122" r="23" fill={ZU} />{tocka(125, 77, R, 11)}{tocka(125, 168, LJ, 9)}</g>],
  bodljikas: ['bodljikaš', 'Zvjezdača odozgo: pet krakova oko središnje osi, unutarnje vapnenačke pločice i živčani prsten s ograncima. Ličinka je dvobočno simetrična.', false, <g key="e">
    {n(5, i => <g key={i} transform={`rotate(${i * 72} 125 128)`}><path d="M97 128 116 34q9-14 18 0l19 94z" fill="#7c4a63" stroke={OBRUB} strokeWidth="3" />{n(3, j => <g key={j} fill={S}><rect x={108 - j * -3} y={92 - j * 19} width="8" height="9" rx="2" /><rect x={134 - j * 3} y={92 - j * 19} width="8" height="9" rx="2" /></g>)}<path d="M125 110V44" stroke={LJ} strokeWidth="4" /></g>)}
    <circle cx="125" cy="128" r="30" fill="#7c4a63" /><circle cx="125" cy="128" r="21" fill="none" stroke={LJ} strokeWidth="4" /><circle cx="125" cy="128" r="12" fill={ZU} /></g>],
  kralj: ['kralježnjak', 'Presjek trupa: leđna moždina zaštićena je kralježnicom s leđne strane. Srce je s trbušne strane, a mišići okružuju unutarnji kostur.', true, <g key="f">
    <ellipse cx="125" cy="125" rx="84" ry="94" fill={TR} stroke={OBRUB} strokeWidth="4" /><ellipse cx="125" cy="148" rx="60" ry="58" fill="#0c4a6e" />
    <path d="M125 40v14M108 66 84 60M142 66l24-6" stroke={S} strokeWidth="8" strokeLinecap="round" /><circle cx="125" cy="65" r="17" fill={S} />{tocka(125, 65, LJ, 9)}<circle cx="125" cy="91" r="13" fill={S} />
    {tocka(125, 114, R, 7)}<circle cx="125" cy="145" r="18" fill={ZU} /><path d="M125 199q-25-15-16-26 9-8 16 2 7-10 16-2 9 11-16 26z" fill={R} /></g>],
}
const LEGENDA = [['probavilo', ZU], ['živci', LJ], ['srce i žile', R], ['mišići', TR], ['potpora', S], ['tekućina', '#0369a1']]

function Planovi() {
  const [b, setB] = useState('kolutic')
  const [ime, opis, dvobocno, crtez] = PLANOVI[b]
  return <div>
    <svg viewBox="0 0 400 260" role="img" aria-label={`Shematski plan građe: ${ime}. ${opis}`}>
      <rect width="400" height="260" rx="14" fill={TLO} />
      <g transform="translate(4 4)">{crtez}</g>
      {LEGENDA.map(([t, boja], i) => <g key={t}><circle cx="282" cy={61 + i * 28} r="8" fill={boja} />{natpis(298, 66 + i * 28, t, '#e2e8f0', 'start')}</g>)}
      {dvobocno && <>{natpis(129, 20, 'leđna strana', S)}{natpis(129, 252, 'trbušna strana', S)}</>}
    </svg>
    <Izbor stavke={Object.fromEntries(Object.entries(PLANOVI).map(([k, v]) => [k, v[0]]))} b={b} setB={setB} />
    <p className={s.opis} aria-live="polite"><strong>{ime}.</strong> {opis}</p>
  </div>
}

/* ---------- Isti sustavi u četiriju životinja ---------- */
const TIJELO = '#1e293b', RUB = '#475569'
const ZIVOTINJE = [
  ['gujavica', <g key="t"><rect x="10" y="56" width="172" height="40" rx="20" fill={TIJELO} stroke={RUB} strokeWidth="3" />{n(11, i => <path key={i} d={`M${30 + i * 13} 57v38`} stroke={RUB} strokeWidth="1.5" />)}</g>, {
    disanje: <rect x="10" y="56" width="172" height="40" rx="20" fill="none" stroke={P} strokeWidth="6" />,
    optjecaj: <path d="M24 64H168M24 88H168M36 64v24M46 64v24M56 64v24M168 64q8 12 0 24M24 64q-8 12 0 24" fill="none" stroke={R} strokeWidth="4" />,
    probava: <path d="M12 77H180" stroke={ZU} strokeWidth="10" />,
    izlucivanje: <>{n(9, i => <path key={i} d={`M${39 + i * 13} 68q7 4 0 9t2 13`} fill="none" stroke={Z} strokeWidth="3" />)}</>,
    zivci: <><path d="M24 66q-6 12 4 22H170" fill="none" stroke={LJ} strokeWidth="3.5" /><circle cx="26" cy="66" r="5.5" fill={LJ} />{n(11, i => <circle key={i} cx={36 + i * 13} cy="88" r="3.5" fill={LJ} />)}</>,
  }],
  ['skakavac', <g key="t" stroke={RUB} strokeWidth="3"><path d="M62 88 50 116M82 90l-4 26M104 88l30-42 26 70M26 56 8 38" fill="none" strokeWidth="4" /><ellipse cx="104" cy="76" rx="70" ry="18" fill={TIJELO} /><circle cx="32" cy="70" r="16" fill={TIJELO} /></g>, {
    disanje: <g stroke={P} fill="none" strokeWidth="3"><path d="M46 80H164" />{n(8, i => <path key={i} d={`M${56 + i * 14} 90V80l-5-13M${56 + i * 14} 80l6-12`} />)}{n(8, i => <circle key={i} cx={56 + i * 14} cy="91" r="3" fill={P} />)}</g>,
    optjecaj: <><path d="M44 66H160" stroke={R} strokeWidth="6" strokeLinecap="round" />{n(12, i => <circle key={i} cx={48 + i * 10} cy={77 + (i % 3) * 5} r="2.5" fill={R} />)}<path d="M44 66 30 72" stroke={R} strokeWidth="3" strokeDasharray="3 3" /></>,
    probava: <path d="M24 82q6-6 18-5H78q12-8 24 0H172" fill="none" stroke={ZU} strokeWidth="8" />,
    izlucivanje: <><path d="M42 77H172" stroke={ZU} strokeOpacity=".35" strokeWidth="6" />{n(4, i => <path key={i} d={`M126 77q${-14 + i * 9}-18 ${-20 + i * 13}-10M126 77q${-14 + i * 9} 18 ${-20 + i * 13} 9`} fill="none" stroke={Z} strokeWidth="3" />)}</>,
    zivci: <><path d="M30 64 34 84 46 88H158" fill="none" stroke={LJ} strokeWidth="3.5" /><circle cx="30" cy="63" r="7" fill={LJ} />{n(7, i => <circle key={i} cx={54 + i * 16} cy="88" r="4" fill={LJ} />)}</>,
  }],
  ['riba', <g key="t" stroke={RUB} strokeWidth="3"><path d="M146 76l36-26v52z M78 50l22-14 20 18" fill={TIJELO} /><ellipse cx="86" cy="76" rx="70" ry="30" fill={TIJELO} /><circle cx="34" cy="68" r="3" fill="#fff" stroke="none" /></g>, {
    disanje: <g fill="none" stroke={P} strokeWidth="4">{n(4, i => <path key={i} d={`M${48 + i * 7} 60q-9 16 0 32`} />)}</g>,
    optjecaj: <><path d="M69 60H132q14 15-4 30L82 94" fill="none" stroke={R} strokeWidth="4" /><g fill="none" stroke={P} strokeWidth="3"><path d="M80 94 69 92H48M48 60H70" />{n(4, i => <path key={i} d={`M${48 + i * 7} 60q-9 16 0 32`} />)}</g><circle cx="82" cy="94" r="7" fill={R} /></>,
    probava: <path d="M18 80H54q14-6 24 4t26 2 10 18" fill="none" stroke={ZU} strokeWidth="8" />,
    izlucivanje: <path d="M58 61H124q8 6 0 42" fill="none" stroke={Z} strokeWidth="5" />,
    zivci: <><path d="M44 58q40-8 98 14" fill="none" stroke={LJ} strokeWidth="5" /><ellipse cx="44" cy="59" rx="9" ry="6" fill={LJ} /></>,
  }],
  ['miš', <g key="t" stroke={RUB} strokeWidth="3"><path d="M158 84q22 4 24-20M80 98v18M134 98v18" fill="none" strokeWidth="5" /><circle cx="50" cy="42" r="11" fill={TIJELO} /><path d="M12 76Q26 44 60 52 84 40 116 44q46 6 46 36 0 24-50 24-40 0-54-16-30 0-46-12z" fill={TIJELO} /></g>, {
    disanje: <><path d="M14 74q26-6 60 0" fill="none" stroke={P} strokeWidth="4" /><ellipse cx="86" cy="66" rx="15" ry="9" fill={P} /><ellipse cx="86" cy="83" rx="15" ry="9" fill={P} fillOpacity=".7" /></>,
    optjecaj: <><path d="M88 80q-22-6-12-20t22 0-6 18" fill="none" stroke={P} strokeWidth="4" /><path d="M94 82q10-26 44-22t10 32-52-4" fill="none" stroke={R} strokeWidth="4" /><circle cx="90" cy="84" r="8" fill={R} /></>,
    probava: <><path d="M14 77H84M108 82q10-22 20-16t-8 26q8 8 14-6t10-22q8-4 6 8t-6 16q4 6 11-2" fill="none" stroke={ZU} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /><ellipse cx="96" cy="78" rx="15" ry="9" fill={ZU} /></>,
    izlucivanje: <><ellipse cx="122" cy="62" rx="11" ry="7" fill={Z} /><path d="M126 68q8 10 14 18" stroke={Z} strokeWidth="3" fill="none" /><circle cx="143" cy="89" r="8" fill={Z} /></>,
    zivci: <><path d="M46 62q30-14 70-10 30 2 40 24" fill="none" stroke={LJ} strokeWidth="5" /><ellipse cx="42" cy="62" rx="13" ry="8" fill={LJ} /></>,
  }],
]
const SUSTAVI = { disanje: 'disanje', optjecaj: 'prijenos tvari', probava: 'probava', izlucivanje: 'izlučivanje', zivci: 'živčani sustav' }
const OPISI = {
  disanje: ['cijela vlažna koža', 'uzdušnice, zrak ide do stanica', 'škrge, kisik iz vode', 'pluća s mjehurićima'],
  optjecaj: ['zatvoren, krv je u žilama', 'otvoren, tekućina oplakuje organe', 'zatvoren, jedan krug kroz škrge', 'zatvoren, plućni i tjelesni krug'],
  probava: ['ravna cijev s dvama otvorima', 'cijev podijeljena na prednje, srednje i stražnje crijevo', 'cijev sa želucem i crijevom', 'želudac i dugo zavijeno crijevo'],
  izlucivanje: ['par cjevčica u većini kolutića', 'Malpighijeve cjevčice uz crijevo', 'bubrezi uz kralježnicu, amonijak i škrgama', 'bubrezi i mokraćni mjehur'],
  zivci: ['ganglij sprijeda i trbušna vrpca', 'mozak i trbušna vrpca s ganglijima', 'mozak i leđna moždina', 'veći mozak i leđna moždina'],
}

function Sustavi() {
  const [b, setB] = useState('disanje')
  return <div>
    <Izbor stavke={SUSTAVI} b={b} setB={setB} />
    <svg viewBox="0 0 400 264" role="img" aria-label={`${SUSTAVI[b]}: ${ZIVOTINJE.map(([ime], i) => `${ime}, ${OPISI[b][i]}`).join('; ')}`}>
      {ZIVOTINJE.map(([ime, tijelo, organi], i) => <g key={ime} transform={`translate(${4 + (i % 2) * 200} ${4 + Math.floor(i / 2) * 130})`}>
        <rect width="192" height="124" rx="12" fill={TLO} stroke="#1f3b40" strokeWidth="2" />{natpis(12, 22, ime, '#e2e8f0', 'start')}
        {tijelo}{organi[b]}</g>)}
    </svg>
    <ul aria-live="polite">{ZIVOTINJE.map(([ime], i) => <li key={ime}><strong>{ime}:</strong> {OPISI[b][i]}</li>)}</ul>
    {b === 'optjecaj' && <p>Plavo je označen put krvi kroz škrge ili pluća.</p>}
  </div>
}

/* ---------- Zglob ---------- */
const DIJELOVI = {
  1: ['kost', 'Daje oslonac i služi kao poluga.'],
  2: ['zglobna hrskavica', 'Glatka obloga na krajevima kostiju. Smanjuje trenje i ublažava udarce.'],
  3: ['zglobna šupljina s tekućinom', 'Tekućina podmazuje zglob i hrani hrskavicu.'],
  4: ['zglobna čahura', 'Vezivni ovoj koji zatvara zglob. Unutarnji joj sloj stvara tekućinu.'],
  5: ['sveza (ligament)', 'Čvrsto vezivo koje povezuje kost s kosti.'],
}
// oznaka: [x, y broja, x, y dijela]
const MJESTA = { 1: [60, 40, 176, 40], 2: [60, 92, 164, 114], 3: [60, 144, 172, 131], 4: [340, 92, 270, 112], 5: [340, 170, 302, 150] }

function Zglob({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 260" role="img" aria-label="Shematski presjek pokretnoga zgloba s pet označenih dijelova">
      <rect width="400" height="260" rx="14" fill={TLO} />
      <path d="M150 72Q116 130 150 188H250Q284 130 250 72z" fill={P} fillOpacity=".55" stroke={ZU} strokeWidth="7" />
      <path d="M172 10h56v50q36 14 30 46-8 18-58 18t-58-18q-6-32 30-46z" fill={KOST} />
      <path d="M172 250h56v-46q36-10 30-44-6-12-58-12t-58 12q-6 34 30 44z" fill={KOST} />
      <path d="M145 100q8 20 55 20t55-20" fill="none" stroke={T} strokeWidth="10" strokeLinecap="round" /><path d="M145 164q8-14 55-14t55 14" fill="none" stroke={T} strokeWidth="10" strokeLinecap="round" />
      <path d="M232 46Q374 130 232 218" fill="none" stroke={S} strokeWidth="10" strokeLinecap="round" />
      {Object.entries(MJESTA).map(([k, [x, y, a, c]]) => <g key={k} data-oznaka={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>
        <path d={`M${x} ${y}L${a} ${c}`} stroke={TLO} strokeWidth="5" /><path d={`M${x} ${y}L${a} ${c}`} stroke="#fff" strokeWidth="2" /><circle cx={a} cy={c} r="4" fill="#fff" stroke={TLO} strokeWidth="1.5" />
        <circle cx={x} cy={y} r="14" fill={b === k ? T : '#fff'} stroke={TLO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{k}</text></g>)}
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi}>{Object.entries(DIJELOVI).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
      <p className={s.opis} aria-live="polite">{b ? <><strong>{DIJELOVI[b][0]}.</strong> {DIJELOVI[b][1]}</> : 'Odaberi broj.'}</p>
    </>}
  </div>
}

/* ---------- Pregibač i opružač ---------- */
const LAKAT = [170, 180]
// Mišić stalnoga obujma: kraći je deblji. `strana` je smjer izbočenja.
function Misic({ od, na, strana, radi }) {
  const [x1, y1] = od, [x2, y2] = na, d = Math.hypot(x2 - x1, y2 - y1), w = 13 * (125 / d) ** 2
  const nx = strana * (y2 - y1) / d, ny = -strana * (x2 - x1) / d
  const t = (k, o) => `${f1(x1 + (x2 - x1) * k + nx * o)} ${f1(y1 + (y2 - y1) * k + ny * o)}`
  return <g>
    <path d={`M${x1} ${y1}Q${t(.5, 14)} ${x2} ${f1(y2)}`} fill="none" stroke="#f1f5f9" strokeWidth="5" />
    <path d={`M${t(.12, 4)}C${t(.35, 8 + 1.6 * w)} ${t(.65, 8 + 1.6 * w)} ${t(.84, 4)}C${t(.65, 6 - w * .5)} ${t(.35, 6 - w * .5)} ${t(.12, 4)}Z`} fill={radi ? R : '#6b2a3c'} stroke={radi ? '#fff' : R} strokeWidth="2.5" />
  </g>
}

function Ruka() {
  const [kut, setKut] = useState(110)
  const [smjer, setSmjer] = useState(null)
  const pomak = novi => { if (novi === kut) return; setSmjer(novi < kut ? 'savijanje' : 'ispružanje'); setKut(novi) }
  const r = kut * Math.PI / 180, dx = Math.sin(r), dy = -Math.cos(r), [ex, ey] = LAKAT
  const naPodlaktici = k => [ex + dx * k, ey + dy * k]
  const [sx, sy] = naPodlaktici(112), [hx, hy] = naPodlaktici(126)
  const pregibac = smjer === 'savijanje', opruzac = smjer === 'ispružanje'
  return <div>
    <svg viewBox="0 0 400 330" role="img" aria-label={`Ruka savijena u laktu pod kutom ${kut} stupnjeva. ${pregibac ? 'Steže se pregibač.' : opruzac ? 'Steže se opružač.' : 'Podlaktica miruje.'}`}>
      <rect width="400" height="330" rx="14" fill={TLO} />
      <g stroke={KOST} strokeLinecap="round"><path d={`M${ex} 50V${ey}`} strokeWidth="15" /><path d={`M${ex} ${ey}L${f1(sx)} ${f1(sy)}`} strokeWidth="13" /><path d={`M${ex} ${ey}L${f1(ex - 14 * dx - 8)} ${f1(ey - 14 * dy)}`} strokeWidth="11" /></g>
      <circle cx={ex} cy="44" r="17" fill={KOST} /><circle cx={ex} cy={ey} r="12" fill={KOST} stroke={T} strokeWidth="4" /><circle cx={f1(hx)} cy={f1(hy)} r="15" fill={KOST} />
      <Misic od={[ex + 13, 48]} na={naPodlaktici(28)} strana={1} radi={pregibac} />
      <Misic od={[ex - 14, 52]} na={[ex - 14 * dx - 8, ey - 14 * dy]} strana={-1} radi={opruzac} />
      {natpis(388, 28, 'pregibač (dvoglavi)', pregibac ? R : '#e2e8f0', 'end')}{natpis(388, 48, pregibac ? 'steže se' : opruzac ? 'opušta se' : 'miruje', S, 'end')}
      {natpis(12, 296, 'opružač (troglavi)', opruzac ? R : '#e2e8f0', 'start')}{natpis(12, 316, opruzac ? 'steže se' : pregibac ? 'opušta se' : 'miruje', S, 'start')}
      {natpis(388, 316, `kut u laktu: ${kut}°`, T, 'end')}
    </svg>
    <div className={s.kocka} style={{ display: 'block' }}>
      <label>Položaj podlaktice<input type="range" min="50" max="170" step="10" value={kut} onChange={e => pomak(+e.target.value)} aria-label="Kut u laktu" aria-valuetext={`${kut} stupnjeva`} /></label>
    </div>
    <div className={s.gumbi}>
      <button type="button" disabled={kut <= 50} onClick={() => pomak(Math.max(50, kut - 20))}>savij lakat</button>
      <button type="button" disabled={kut >= 170} onClick={() => pomak(Math.min(170, kut + 20))}>ispruži lakat</button>
    </div>
    <p className={s.opis} aria-live="polite">{pregibac ? 'Pregibač se skraćuje i deblja te povlači podlakticu prema ramenu. Opružač se opušta i izdužuje.' : opruzac ? 'Opružač se skraćuje i povlači stražnji kraj lakatne kosti, pa se ruka ispruža. Pregibač se opušta i izdužuje.' : 'Savij ili ispruži lakat.'}</p>
  </div>
}

/* ---------- Sarkomera ---------- */
const MJERILO = 120 // px po mikrometru
function Sarkomera() {
  const [d, setD] = useState(28) // desetinke mikrometra
  const L = d / 10, pol = L * MJERILO / 2, lijevo = 200 - pol, desno = 200 + pol, aktin = MJERILO, miozin = 1.6 * MJERILO
  const preklop = 1 - (L - 1.6) / 2
  return <div>
    <svg viewBox="0 0 400 210" role="img" aria-label={`Sarkomera duljine ${hr(L)} mikrometara. Aktin je dug 1,0, a miozin 1,6 mikrometara.`}>
      <rect width="400" height="210" rx="14" fill={TLO} />
      {n(3, i => { const y = 62 + i * 36
        return <g key={i}>
          <path d={`M${lijevo} ${y}h${aktin}M${desno} ${y}h${-aktin}`} stroke={P} strokeWidth="5" />
          {i < 2 && <g><path d={`M${200 - miozin / 2} ${y + 18}h${miozin}`} stroke={R} strokeWidth="9" strokeLinecap="round" />
            {n(6, j => [-1, 1].map(k => <path key={j + '-' + k} d={`M${200 + k * (22 + j * 13)} ${y + 18}l${k * 5}-11M${200 + k * (22 + j * 13)} ${y + 18}l${k * 5} 11`} stroke={R} strokeWidth="3" strokeLinecap="round" />))}</g>}
        </g> })}
      <path d={`M${lijevo} 46V150M${desno} 46V150`} stroke={ZU} strokeWidth="6" strokeLinecap="round" />
      <path d={`M${lijevo} 166H${desno}M${lijevo} 160v12M${desno} 160v12`} stroke={S} strokeWidth="2" />
      {natpis(200, 190, `sarkomera ${hr(L)} µm`)}{natpis(20, 28, 'aktin 1,0 µm', P, 'start')}{natpis(380, 28, 'miozin 1,6 µm', R, 'end')}
    </svg>
    <div className={s.kocka} style={{ display: 'block' }}>
      <label>Stezanje<input type="range" min="0" max="10" value={30 - d} onChange={e => setD(30 - e.target.value)} aria-label="Stezanje sarkomere" aria-valuetext={`duljina ${hr(L)} mikrometara`} /></label>
      <dl aria-live="polite"><dt>Duljina sarkomere</dt><dd>{hr(L)} µm</dd><dt>Preklapanje aktina i miozina sa svake strane</dt><dd>{preklop.toFixed(2).replace('.', ',')} µm</dd><dt>Duljina niti</dt><dd>nepromijenjena</dd></dl>
    </div>
  </div>
}

export default { planovi: Planovi, sustavi: Sustavi, zglob: Zglob, ruka: Ruka, sarkomera: Sarkomera }
