'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Krivulje hormona i sluznice su zamišljene i pokazuju samo oblik promjene.
// Postotci neuspjeha kontracepcije: CDC, Contraception and Birth Control Methods (uobičajena uporaba).
const R = '#fb7185', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', B = '#e8ecf5', L = '#c4b5fd', Z = '#4ade80', TLO = '#04181b'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const RUB = { stroke: TLO, strokeWidth: 4, paintOrder: 'stroke', strokeLinejoin: 'round' }
const Vrh = ({ id, boja }) => <marker id={id} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="16" markerHeight="16" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 10 5 0 10z" fill={boja} /></marker>
const Broj = ({ k, x, y }) => <g data-oznaka={k}><circle cx={x} cy={y} r="13" fill="#fff" stroke={TLO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="16" fontWeight="700" fill={TLO}>{k}</text></g>

function Gumbi({ stavke, b, setB }) {
  return <div className={s.gumbi}>{Object.entries(stavke).map(([k, ime]) =>
    <button key={k} type="button" aria-pressed={b === k} onClick={() => setB(k)}>{ime}</button>)}</div>
}
function Koraci({ k, max, setK }) {
  return <div className={s.gumbi}>
    <button type="button" disabled={k === 0} onClick={() => setK(k - 1)}>Natrag</button>
    <button type="button" disabled={k === max} onClick={() => setK(k + 1)}>Sljedeći korak</button>
    <button type="button" disabled={k === 0} onClick={() => setK(0)}>Ispočetka</button>
  </div>
}

// ── Gametogeneza ── Model s dva para kromosoma: boja je podrijetlo (majka ili otac), duljina je par.
const GAM = {
  spermij: { ime: 'Spermatogeneza', redci: [
    ['spermatogonij', '46 kromosoma', 'Spermatogonij je diploidna stanica u stijenci sjemenoga kanalića. Svaki kromosom sada crtamo s jednom kromatidom.'],
    ['mitoza', '46 i 46', 'Nakon udvostručenja DNA spermatogonij se dijeli mitozom. Jedna stanica ostaje zaliha, a druga nastavlja razvoj. Zato se zaliha ne potroši.'],
    ['primarna spermatocita', '46 (dvostruki)', 'Stanica raste i udvostručuje DNA. Broj kromosoma ostaje 46, ali svaki ima dvije kromatide.'],
    ['sekundarne spermatocite', '23 (dvostruki)', 'Mejoza I razdvaja homologne kromosome. Nastaju dvije haploidne stanice jednake veličine.'],
    ['spermatide', '23 (jednostruki)', 'Mejoza II razdvaja kromatide. Iz jedne primarne spermatocite nastale su četiri spermatide.'],
    ['spermiji', '23', 'Bez nove diobe spermatide dobivaju bič i gube većinu citoplazme. Iz jedne primarne spermatocite nastaju četiri spermija.']] },
  jajna: { ime: 'Oogeneza', redci: [
    ['oogonij', '46 kromosoma', 'Oogonij je diploidna stanica u jajniku ženskoga ploda, dakle prije rođenja.'],
    ['mitoza', '46 i 46', 'Oogoniji se umnažaju mitozom prije rođenja. Tada nastaje zaliha stanica za cijeli život.'],
    ['primarna oocita', '46 (dvostruki)', 'Još prije rođenja oocita udvostruči DNA, uđe u profazu I i u njoj zastane, godinama ili desetljećima.'],
    ['sekundarna oocita', '23 (dvostruki)', 'Neposredno prije ovulacije završi mejoza I. Citoplazma se dijeli nejednako: velika je sekundarna oocita, a mala prva polocita.'],
    ['jajna stanica', '23 (jednostruki)', 'Mejoza II završi samo ako u oocitu uđe spermij. Nastaju jajna stanica i druga polocita. Prva polocita može se podijeliti ili propasti. Funkcionalna je samo jedna stanica.']] },
}
const Krom = ({ x, y, boja, dug, dvo }) => { const d = dug ? 8 : 5; return dvo
  ? <path d={`M${x - 3} ${y - d}L${x + 3} ${y + d}M${x + 3} ${y - d}L${x - 3} ${y + d}`} stroke={boja} strokeWidth="2.6" strokeLinecap="round" />
  : <path d={`M${x} ${y - d}V${y + d}`} stroke={boja} strokeWidth="2.8" strokeLinecap="round" /> }
// skup: niz [boja, dug]
const Stan = ({ x, y, r = 21, skup, dvo, blijeda }) => <g opacity={blijeda ? .5 : 1}><circle cx={x} cy={y} r={r} fill="#123038" stroke={T} strokeWidth="2.5" />
  {skup.map(([boja, dug], i) => <Krom key={i} x={x + (i - (skup.length - 1) / 2) * (r < 14 ? 7 : 8)} y={y} boja={boja} dug={dug && r > 13} dvo={dvo} />)}</g>
const SVE = [[R, 1], [P, 1], [R, 0], [P, 0]], G1 = [[R, 1], [P, 0]], G2 = [[P, 1], [R, 0]]
function Gametogeneza() {
  const [b, setB] = useState('spermij')
  const [k, setK] = useState(0)
  const g = GAM[b], sp = b === 'spermij', max = g.redci.length - 1
  const Y = [36, 98, 162, 230, 298, 362], v = i => k >= i
  const veza = (a, c) => <path d={`M${a[0]} ${a[1]}L${c[0]} ${c[1]}`} stroke={S} strokeWidth="2" markerEnd="url(#b25-g)" />
  return <div>
    <Gumbi stavke={{ spermij: 'Spermatogeneza', jajna: 'Oogeneza' }} b={b} setB={x => { setB(x); setK(0) }} />
    <svg viewBox={`0 0 400 ${sp ? 396 : 336}`} role="img" aria-label={`${g.ime}, prikazano do koraka: ${g.redci[k][0]}, ${g.redci[k][1]}`}>
      <defs><Vrh id="b25-g" boja={S} /></defs>
      <rect width="400" height={sp ? 396 : 336} rx="14" fill={TLO} />
      {g.redci.map(([ime, br], i) => v(i) && <g key={ime}><text x="10" y={Y[i] - 2} fontSize="15" fontWeight="700" fill={i === k ? T : B}>{ime}</text><text x="10" y={Y[i] + 16} fontSize="14" fill={i === k ? T : S}>{br}</text></g>)}
      <Stan x={280} y={Y[0]} skup={SVE} />
      {v(1) && <>{veza([274, 58], [254, 75])}{veza([286, 58], [306, 75])}<Stan x={245} y={Y[1]} skup={SVE} /><Stan x={318} y={Y[1]} skup={SVE} blijeda /></>}
      {v(2) && <>{veza([250, 120], [264, 137])}<Stan x={272} y={Y[2]} r={sp ? 22 : 25} skup={SVE} dvo /></>}
      {sp && v(3) && <>{veza([264, 184], [234, 209])}{veza([280, 184], [314, 209])}<Stan x={226} y={Y[3]} skup={G1} dvo /><Stan x={324} y={Y[3]} skup={G2} dvo /></>}
      {sp && v(4) && <>{[[226, 201], [226, 251], [324, 299], [324, 349]].map(([a, c], i) => <g key={c}>{veza([a + (c < a ? -6 : 6), 251], [c, 278])}<Stan x={c} y={Y[4]} r={18} skup={i < 2 ? G1 : G2} /></g>)}</>}
      {sp && v(5) && [201, 251, 299, 349].map(c => <g key={c}>{veza([c, 317], [c, 338])}<ellipse cx={c} cy="352" rx="6" ry="9" fill={ZU} /><path d={`M${c} 361q5 6 0 12t0 14`} stroke={ZU} strokeWidth="2.5" fill="none" /></g>)}
      {!sp && v(3) && <>{veza([264, 187], [250, 202])}{veza([284, 185], [326, 217])}<Stan x={243} y={Y[3]} r={25} skup={G1} dvo /><Stan x={336} y={Y[3]} r={12} skup={G2} dvo /><text x="354" y={Y[3] + 28} textAnchor="middle" fontSize="14" fill={B}>1. polocita</text></>}
      {!sp && v(4) && <>{veza([238, 256], [234, 270])}{veza([254, 253], [292, 288])}<Stan x={230} y={Y[4]} r={25} skup={G1} /><Stan x={302} y={Y[4]} r={12} skup={G1} /><text x="320" y={Y[4] + 29} textAnchor="middle" fontSize="14" fill={B}>2. polocita</text></>}
    </svg>
    <p className={s.opis} aria-live="polite"><strong>{k + 1}. {g.redci[k][0]}: {g.redci[k][1]}.</strong> {g.redci[k][2]}</p>
    <Koraci k={k} max={max} setK={setK} />
  </div>
}

// ── Menstruacijski ciklus ──  u = dani od ovulacije
const DULJINE = { d26: [26, '26 dana'], d28: [28, '28 dana'], d34: [34, '34 dana'], usad: [34, 'Zametak se usadio'] }
const zv = (u, m, w) => Math.exp(-(((u - m) / w) ** 2))
const lh = u => .1 + .85 * zv(u, -1, .9)
const fsh = (d, u) => Math.max(.06, .16 + .2 * zv(d, 3, 4) + .26 * zv(u, -1, .9) - .1 / (1 + Math.exp(-2 * (u - 1))))
const est = (u, t) => { const x = .1 + .78 * zv(u, -2, 2.8) + .45 * zv(u, 7.5, 3.6); return t && u > 7.5 ? .55 + .012 * (u - 7.5) : x }
const prog = (u, t) => .05 + .8 * (t && u > 7.5 ? 1 + .004 * (u - 7.5) : zv(u, 7.5, 3.4))
const sluz = (d, o, t) => { const u = d - o; if (d <= 5) return .85 - .65 * (d - 1) / 4; if (u <= 0) return .2 + .5 * (d - 5) / (o - 5); return Math.min(t ? 1.05 : 1, .7 + .3 * u / 7) }
const hcg = u => u < 9 ? 0 : Math.min(1, .03 * (u - 8) ** 1.25)
function stanje(d, o, L0, t) {
  const u = d - o
  if (d <= 5) return ['menstruacija', 'Progesterona i estrogena je malo, pa se površinski sloj sluznice ljušti. FSH već potiče nove folikule: folikulinska je faza počela.']
  if (u < -2) return ['folikulinska faza', 'Folikul raste i luči sve više estrogena. Estrogeni obnavljaju i zadebljavaju sluznicu.']
  if (u < 0) return ['pred ovulaciju', 'Estrogeni su nekoliko dana visoki. Tada više ne koče hipofizu, nego potiču nagli porast LH.']
  if (u === 0) return ['ovulacija', 'Porast LH pokrenuo je pucanje zreloga folikula. Sekundarna oocita izlazi iz jajnika u jajovod.']
  if (t && u >= 9) return ['rana trudnoća', 'Zametak luči hCG, koji održava žuto tijelo. Progesteron ostaje visok, sluznica se ne ljušti i menstruacija izostaje.']
  if (u <= 9) return ['lutealna faza', 'Žuto tijelo luči progesteron i estrogene. Sluznica postaje žljezdana i prokrvljena, a FSH i LH su zakočeni.']
  return ['kraj lutealne faze', d === L0 ? 'Zametka nema, žuto se tijelo raspalo, a hormoni su pali. Sutra počinje nova menstruacija, dakle prvi dan novoga ciklusa.' : 'Bez zametka žuto tijelo propada. Razina progesterona i estrogena pada, a sluznica gubi hormonsku potporu.']
}
function Ciklus({ bezNaziva }) {
  const [b0, setB] = useState('d28')
  const [d0, setD] = useState(14)
  const b = bezNaziva ? 'd28' : b0, L0 = DULJINE[b][0], t = b === 'usad', o = t ? 14 : L0 - 14, d = Math.min(d0, L0), u = d - o
  const x = v => 38 + (v - 1) * 10.4, dani = n((L0 - 1) * 4 + 1, i => 1 + i / 4)
  const crta = (f, dno, vis) => 'M' + dani.map(v => `${x(v).toFixed(1)} ${(dno - vis * f(v)).toFixed(1)}`).join('L')
  const [faza, opis] = stanje(d, o, L0, t)
  return <div>
    {!bezNaziva && <Gumbi stavke={Object.fromEntries(Object.entries(DULJINE).map(([k, v]) => [k, v[1]]))} b={b} setB={setB} />}
    <svg viewBox="0 0 400 412" role="img" aria-label={bezNaziva ? 'Graf menstruacijskoga ciklusa od 28 dana s brojevima umjesto naziva' : `${DULJINE[b][1]}, ${d}. dan: ${faza}`}>
      <rect width="400" height="412" rx="14" fill={TLO} />
      {!bezNaziva && <><rect x={x(1)} y="8" width={x(o) - x(1)} height="22" rx="5" fill="#164e63" /><rect x={x(o)} y="8" width={x(L0) - x(o)} height="22" rx="5" fill="#4c3a0b" />
        <text x={(x(1) + x(o)) / 2} y="24" textAnchor="middle" fontSize="14" fill={B}>{b === 'd26' ? 'folikulinska' : 'folikulinska faza'}</text><text x={(x(o) + x(L0)) / 2} y="24" textAnchor="middle" fontSize="14" fill={B}>{t ? 'žuto tijelo traje' : 'lutealna faza'}</text></>}
      <path d={`M${x(o)} 34V362`} stroke="#fff" strokeOpacity=".45" strokeWidth="1.5" strokeDasharray="3 5" />
      {!bezNaziva && <path d={`M${x(d)} 34V364`} stroke="#fff" strokeWidth="2.5" />}
      <text {...RUB} x="12" y="50" fontSize="14" fill={S}>hormoni hipofize</text>
      <path d={`M38 128H${x(L0)}`} stroke={S} strokeOpacity=".5" /><path d={crta(v => fsh(v, v - o), 128, 74)} fill="none" stroke={Z} strokeWidth="3" /><path d={crta(v => lh(v - o), 128, 74)} fill="none" stroke={P} strokeWidth="3" />
      <text {...RUB} x="44" y="96" fontSize="14" fontWeight="700" fill={Z}>FSH</text>{!bezNaziva && <text {...RUB} x={x(o) + 8} y="68" fontSize="14" fontWeight="700" fill={P}>LH</text>}
      {/* jajnik: folikul, ovulacija, žuto tijelo */}
      {n(3, i => { const v = 3 + i * (o - 8) / 2, r = 5 + i * 3.5; return <g key={i}><circle cx={x(v)} cy="154" r={r} fill="#164e63" stroke={T} strokeWidth="2" /><circle cx={x(v)} cy="154" r="2.6" fill={R} /></g> })}
      <path d={`M${x(o) - 7} 145a12 12 0 1 0 4 17`} fill="#164e63" stroke={T} strokeWidth="2" /><circle cx={x(o) + 7} cy="146" r="4" fill={R} />
      {n(t ? 4 : 3, i => <circle key={i} cx={x(o + 4 + i * (t ? 4.6 : 4))} cy="154" r={t ? 12 : [12, 11, 5][i]} fill={ZU} opacity={!t && i === 2 ? .5 : 1} />)}
      <text {...RUB} x="12" y="188" fontSize="14" fill={S}>hormoni jajnika</text>
      <path d={`M38 272H${x(L0)}`} stroke={S} strokeOpacity=".5" /><path d={crta(v => est(v - o, t), 272, 74)} fill="none" stroke={R} strokeWidth="3" /><path d={crta(v => prog(v - o, t), 272, 74)} fill="none" stroke={ZU} strokeWidth="3" />
      {t && <><path d={crta(v => hcg(v - o), 272, 74)} fill="none" stroke={L} strokeWidth="3" strokeDasharray="7 4" /><text {...RUB} x={x(33)} y="256" textAnchor="end" fontSize="14" fontWeight="700" fill={L}>hCG</text></>}
      {!bezNaziva && <><text {...RUB} x={x(o - 4) - 4} y="222" textAnchor="end" fontSize="14" fontWeight="700" fill={R}>estrogeni</text><text {...RUB} x={x(o + 7.5)} y="202" textAnchor="middle" fontSize="14" fontWeight="700" fill={ZU}>progesteron</text></>}
      <text {...RUB} x="12" y="296" fontSize="14" fill={S}>sluznica maternice</text>
      <path d={`${crta(v => sluz(v, o, t), 362, 50)}L${x(L0)} 362L38 362Z`} fill="#9f1239" opacity=".75" /><path d={`${'M' + dani.filter(v => v <= 5).map(v => `${x(v)} ${362 - 50 * sluz(v, o, t)}`).join('L')}L${x(5)} 362L38 362Z`} fill={R} />
      {[1, 5, 10, 15, 20, 25, 30].filter(v => v <= L0).map(v => <text {...RUB} key={v} x={x(v)} y="380" textAnchor="middle" fontSize="14" fill={B}>{v}</text>)}<text {...RUB} x="38" y="400" fontSize="14" fill={B}>dan ciklusa</text>
      {!bezNaziva && <>{[[128, lh(u), P], [128, fsh(d, u), Z], [272, est(u, t), R], [272, prog(u, t), ZU]].map(([y, v, c]) => <circle key={c} cx={x(d)} cy={y - 74 * v} r="5" fill={c} stroke={TLO} />)}</>}
      {bezNaziva && <><Broj k={1} x={x(o) + 18} y={66} /><Broj k={2} x={x(o)} y={180} /><Broj k={3} x={x(8)} y={214} /><Broj k={4} x={x(o + 7.5)} y={194} /><Broj k={5} x={x(3)} y={342} /></>}
    </svg>
    {!bezNaziva && <>
      <input type="range" min="1" max={L0} step="1" value={d} onChange={e => setD(+e.target.value)} aria-label="Dan ciklusa" aria-valuetext={`${d}. dan od ${L0}`} style={{ width: '100%', height: 32, accentColor: 'var(--a)' }} />
      <p className={s.opis} aria-live="polite"><strong>{d}. dan, {faza}.</strong> {opis}</p></>}
  </div>
}

// ── Put oocite i zametka ──
const PUT = [
  ['Ovulacija', 'sekundarna oocita', '1 stanica', 'Oocita izlazi iz folikula, a trepetljike jajovoda uvlače je u ljevkasti kraj jajovoda. Oplodiva je otprilike jedan dan.'],
  ['Oplodnja, dan 0', 'zigota', '1 stanica', 'Spermij ulazi u oocitu, najčešće u širem dijelu jajovoda. Oocita završi mejozu II, a jezgre s po 23 kromosoma daju zigotu s 46.'],
  ['1. do 2. dan', 'brazdanje', '2 do 4 stanice', 'Zigota se dijeli mitozom. Stanica je sve više, ali su sve manje, jer zametak zasad ne raste.'],
  ['3. do 4. dan', 'morula', 'oko 16 stanica', 'Nastaje zbijena nakupina stanica koja stiže u šupljinu maternice.'],
  ['5. do 6. dan', 'blastocista', 'oko 100 stanica', 'Pojavljuje se šupljina s tekućinom. Vanjski sloj dat će dio posteljice, a unutarnja nakupina stanica tijelo zametka.'],
  ['oko 7. dana', 'usađivanje počinje', 'blastocista u sluznici', 'Blastocista izlazi iz ovojnice i vanjskim slojem urasta u sluznicu. Usađivanje završi sredinom drugoga tjedna. Vanjski sloj luči hCG.'],
  ['3. tjedan', 'zametni listići', 'ektoderm, mezoderm, endoderm', 'Unutarnja nakupina stanica preslaguje se u tri sloja. Od njih nastaju svi organi.'],
]
const MJ = ['322 146', '332 88 308 55', '239 50', '196 74 162 101', '142 118', '160 131', '160 131'].map(v => v.split(' ').map(Number))
const kuglice = (k, r, R0) => n(k, i => { const a = i * 2.4, q = R0 * Math.sqrt((i + .5) / k); return <circle key={i} cx={q * Math.cos(a)} cy={q * Math.sin(a)} r={r} fill="#fda4af" stroke="#9f1239" strokeWidth="1.5" /> })
function Zum({ k }) {
  if (k < 2) return <><circle r="46" fill="none" stroke={P} strokeWidth="6" opacity=".6" /><circle r="38" fill="#fda4af" stroke="#9f1239" strokeWidth="2" />{k === 0 ? <circle cx="4" cy="-22" r="8" fill="#9f1239" /> : <><circle cx="-9" r="10" fill={R} stroke="#fff" /><circle cx="11" r="10" fill={P} stroke="#fff" /></>}</>
  if (k === 2) return <><circle r="46" fill="none" stroke={P} strokeWidth="6" opacity=".6" />{[[-18, -18], [18, -18], [-18, 18], [18, 18]].map(([a, c]) => <g key={`${a}${c}`}><circle cx={a} cy={c} r="17.5" fill="#fda4af" stroke="#9f1239" strokeWidth="2" /><circle cx={a} cy={c} r="5" fill="#9f1239" /></g>)}</>
  if (k === 3) return <><circle r="46" fill="none" stroke={P} strokeWidth="6" opacity=".6" />{kuglice(16, 10, 34)}</>
  if (k < 6) return <><circle r="42" fill="#164e63" />{n(22, i => <circle key={i} cx={43 * Math.cos(i * .2856)} cy={43 * Math.sin(i * .2856)} r="6.4" fill={ZU} stroke={TLO} />)}<g transform="translate(-20 0)">{kuglice(12, 6, 17)}</g></>
  return <>{[[P, -30], [R, -6], [ZU, 18]].map(([c, y]) => n(6, i => <rect key={c + i} x={-46 + i * 15.5} y={y} width="14" height="20" rx="4" fill={c} />))}</>
}
function Put({ bezNaziva }) {
  const [k, setK] = useState(0)
  const [ime, stadij, st, opis] = PUT[k]
  return <div>
    <svg viewBox={`0 0 400 ${bezNaziva ? 262 : 392}`} role="img" aria-label={bezNaziva ? 'Shema maternice, jajovoda i jajnika s brojevima umjesto naziva' : `${ime}: ${stadij}, ${st}`}>
      <rect width="400" height={bezNaziva ? 262 : 392} rx="14" fill={TLO} />
      {/* maternica */}
      <path d="M70 50Q130 22 190 50Q222 66 204 120Q192 160 156 186L154 246H106L104 186Q68 160 56 120Q38 66 70 50Z" fill="#7f3a4a" stroke="#c98a98" strokeWidth="2.5" />
      <path d="M80 82Q130 70 180 82Q190 90 180 116Q166 146 137 172L136 246H124L123 172Q94 146 80 116Q70 90 80 82Z" fill="#e879a0" /><path d="M94 96Q130 88 166 96Q170 104 162 116Q150 140 133 160V246H127V160Q110 140 98 116Q90 104 94 96Z" fill={TLO} />
      {/* jajovod i jajnik */}
      <path d="M196 74Q230 44 270 46Q316 46 332 82" fill="none" stroke="#c98a98" strokeWidth="24" strokeLinecap="round" /><path d="M164 98L196 74Q230 44 270 46Q316 46 332 82" fill="none" stroke={TLO} strokeWidth="7" /><path d="M330 78l-20 26M334 82l-12 30M340 80v32M344 78l10 28" stroke="#c98a98" strokeWidth="6" strokeLinecap="round" />
      <path d="M64 74Q40 52 14 50" stroke="#c98a98" strokeWidth="20" fill="none" strokeLinecap="round" opacity=".5" /><path d="M204 128Q250 170 292 172" stroke="#c98a98" strokeWidth="5" fill="none" />
      <ellipse cx="326" cy="170" rx="36" ry="24" fill="#5b8b94" stroke={B} strokeWidth="2" />{[[306, 172, 6], [320, 182, 8], [344, 178, 7]].map(([a, c, r]) => <circle key={a} cx={a} cy={c} r={r} fill="#164e63" stroke={T} strokeWidth="1.5" />)}<circle cx="326" cy="158" r="10" fill="#164e63" stroke={T} strokeWidth="2" />
      {bezNaziva ? <><Broj k={1} x={362} y={172} /><Broj k={2} x={258} y={48} /><path d="M20 140L84 104" stroke="#fff" strokeWidth="2" /><Broj k={3} x={20} y={142} /><path d="M20 190L88 160" stroke="#fff" strokeWidth="2" /><Broj k={4} x={20} y={192} /><path d="M184 228H146" stroke="#fff" strokeWidth="2" /><Broj k={5} x={190} y={228} /></> : <>
        <text x="326" y="214" textAnchor="middle" fontSize="15" fill={B}>jajnik</text><text x="258" y="24" textAnchor="middle" fontSize="15" fill={B}>jajovod</text><text x="168" y="222" fontSize="15" fill={B}>vrat maternice</text><text x="12" y="222" fontSize="15" fill={B}>maternica</text>
        <path d={'M' + MJ.slice(0, k + 1).map(q => q.join(' ')).join('L')} fill="none" stroke={T} strokeWidth="2.5" strokeDasharray="5 5" /><circle cx={MJ[k].at(-2)} cy={MJ[k].at(-1)} r="7.5" fill={ZU} stroke="#fff" strokeWidth="2" />
        <path d="M0 262H400" stroke={S} strokeOpacity=".4" /><g transform="translate(74 326)"><Zum k={k} /></g>
        <text x="146" y="304" fontSize="17" fontWeight="700" fill={T}>{ime}</text><text x="146" y="330" fontSize="17" fill={B}>{stadij}</text>
        {k === 6 ? [['ektoderm', P], ['mezoderm', R], ['endoderm', ZU]].map(([v, c], i) => <text key={v} x={146 + i * 80} y="356" fontSize="14" fontWeight="700" fill={c}>{v}</text>) : <text x="146" y="356" fontSize="15" fill={B}>{st}</text>}</>}
    </svg>
    {!bezNaziva && <><p className={s.opis} aria-live="polite"><strong>{ime}, {stadij}.</strong> {opis}</p><Koraci k={k} max={6} setK={setK} /></>}
  </div>
}

// ── Izmjena tvari u posteljici ── smjer: 1 prema plodu, -1 prema majci, 0 ne prolazi
const TVARI = {
  o2: ['kisik', 1, P, 'Difuzijom prelazi u krv ploda, u kojoj ga je manje. Hemoglobin ploda veže kisik jače od majčina, pa ga lakše preuzima.'],
  co2: ['ugljikov(IV) oksid', -1, S, 'Nastaje staničnim disanjem ploda. Difuzijom prelazi majci, a ona ga izdahne.'],
  glukoza: ['glukoza', 1, ZU, 'Prenose je prijenosnici olakšanom difuzijom. Plodu je glavni izvor energije.'],
  urea: ['urea', -1, Z, 'Otpadna tvar iz razgradnje aminokiselina. Difuzijom prelazi majci, a izlučuju je njezini bubrezi.'],
  antitijela: ['protutijela IgG', 1, L, 'Prenose se posebnim receptorima, najviše potkraj trudnoće. Dijete prvih mjeseci imaju pasivnu zaštitu (B18).'],
  alkohol: ['alkohol', 1, R, 'Malena molekula lako prolazi. Posteljica ga ne zaustavlja, a jetra ploda slabo ga razgrađuje.'],
  stanice: ['krvne stanice', 0, '#ef4444', 'Krvotoci su odvojeni, pa se krvi majke i ploda u pravilu ne miješaju. Zato majka i dijete mogu imati različite krvne grupe.'],
}
function Posteljica() {
  const [b, setB] = useState('o2')
  const [ime, smjer, boja, opis] = TVARI[b]
  const gore = [[34, 62], [58, 96], [88, 62], [152, 62], [156, 104], [236, 62], [240, 104], [352, 62], [366, 98]], dolje = [[120, 104], [200, 104], [282, 104]]
  const izvor = smjer === -1 ? dolje.flatMap(([x, y]) => [[x, y], [x, y + 34]]) : gore, cilj = smjer === 1 ? dolje : smjer === -1 ? [gore[1], gore[4], gore[7]] : []
  return <div>
    <Gumbi stavke={Object.fromEntries(Object.entries(TVARI).map(([k, v]) => [k, v[0]]))} b={b} setB={setB} />
    <svg viewBox="0 0 400 352" role="img" aria-label={`Posteljica, ${ime}: ${['nema prijelaza', 'od majke prema plodu', 'od ploda prema majci'][smjer < 0 ? 2 : smjer]}`}>
      <defs><Vrh id="b25-p" boja="#fff" /></defs>
      <rect width="400" height="352" rx="14" fill={TLO} />
      <path d="M12 30H388V170H12Z" fill="#5b1220" /><text x="20" y="22" fontSize="15" fontWeight="700" fill={B}>majčina krv (oplakuje resice)</text>
      {[120, 200, 282].map(x => <g key={x}><path d={`M${x - 27} 176V98a27 27 0 0 1 54 0V176Z`} fill="#17424a" stroke="#fda4af" strokeWidth="4" /><path d={`M${x - 11} 196V102`} stroke={P} strokeWidth="7" fill="none" /><path d={`M${x - 11} 102a11 11 0 0 1 22 0V196`} stroke="#ef4444" strokeWidth="7" fill="none" /></g>)}
      <path d="M12 170H93M147 170H173M227 170H255M309 170H388" stroke="#fda4af" strokeWidth="4" /><path d="M12 172H388V200H12Z" fill="#17424a" />
      <path d="M109 190H271M109 190V186M189 190V186" stroke={P} strokeWidth="7" fill="none" /><path d="M131 200H293M211 200V194M131 200V194M293 200V194" stroke="#ef4444" strokeWidth="7" fill="none" />
      <path d="M182 190V286M193 190V286" stroke={P} strokeWidth="6" /><path d="M212 200V286" stroke="#ef4444" strokeWidth="9" />
      <text x="172" y="232" textAnchor="end" fontSize="14" fill={B}>pupčane arterije: od ploda</text><text x="224" y="252" fontSize="14" fill={B}>pupčana vena: k plodu</text>
      <rect x="118" y="284" width="166" height="54" rx="27" fill="#164e63" stroke={T} strokeWidth="2.5" /><text x="201" y="317" textAnchor="middle" fontSize="16" fontWeight="700" fill={B}>krvotok ploda</text>
      <text x="20" y="162" fontSize="14" fill={B}>resica</text>
      {izvor.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="6.5" fill={boja} stroke="#fff" strokeWidth="1.5" />)}{cilj.map(([x, y]) => <circle key={`c${x}`} cx={x} cy={y} r="6.5" fill={boja} stroke="#fff" strokeWidth="1.5" />)}
      {smjer === 0 ? <path d="M340 122l18 18M358 122l-18 18M316 131h18" stroke="#fff" strokeWidth="4" /> : <path d={smjer > 0 ? 'M352 128H302' : 'M296 128H346'} stroke="#fff" strokeWidth="4" markerEnd="url(#b25-p)" />}
    </svg>
    <p className={s.opis} aria-live="polite"><strong>{ime[0].toUpperCase() + ime.slice(1)}: {smjer > 0 ? 'majka → plod' : smjer < 0 ? 'plod → majka' : 'nema prijelaza'}.</strong> {opis}</p>
  </div>
}

// ── Kontracepcija ── [ime, broj trudnoća na 100, natpis, gdje djeluje, zaštita od SPI]
const METODE = {
  nista: ['Bez zaštite', 85, '85', 'Ništa ne sprečava susret spermija i oocite.', 'ne'],
  dani: ['Praćenje plodnih dana', 23, '2 do 23', 'Izbjegava se odnos u plodnim danima. Raspon ovisi o metodi i dosljednosti, a prikazana je gornja granica.', 'ne'],
  kondom: ['Muški kondom', 13, '13', 'Barijera: spermiji ne ulaze u rodnicu.', 'da'],
  pilula: ['Pilula', 7, '7', 'Kombinirana pilula hormonima koči FSH i LH, pa nema ovulacije. Zgušnjava i sluz vrata maternice.', 'ne'],
  bakar: ['Bakreni uložak', 1, 'manje od 1', 'Ioni bakra u maternici ometaju spermije i oplodnju. Djeluje godinama, bez hormona.', 'ne'],
  implantat: ['Hormonski implantat', 1, 'manje od 1', 'Štapić pod kožom ravnomjerno otpušta hormon koji koči ovulaciju.', 'ne'],
}
function Kontracepcija() {
  const [b, setB] = useState('kondom')
  const [ime, br, nat, opis, spi] = METODE[b]
  return <div>
    <Gumbi stavke={Object.fromEntries(Object.entries(METODE).map(([k, v]) => [k, v[0]]))} b={b} setB={setB} />
    <svg viewBox="0 0 400 236" role="img" aria-label={`${ime}: ${nat} od 100 korisnica zatrudni u prvoj godini uobičajene uporabe. Zaštita od spolno prenosivih infekcija: ${spi}.`}>
      <rect width="400" height="236" rx="14" fill={TLO} />
      {n(100, i => <circle key={i} cx={24 + (i % 10) * 21} cy={24 + Math.floor(i / 10) * 21} r="7.5" fill={i < br ? R : '#1f5a64'} opacity={nat.startsWith('manje') && i === 0 ? .55 : 1} />)}
      <text x="240" y="50" fontSize={nat.length > 7 ? 22 : 32} fontWeight="700" fill={R}>{nat}</text><text x="240" y="76" fontSize="15" fill={B}>od 100 zatrudni</text><text x="240" y="96" fontSize="15" fill={B}>u prvoj godini</text>
      <text x="240" y="146" fontSize="15" fill={B}>štiti od spolno</text><text x="240" y="166" fontSize="15" fill={B}>prenosivih infekcija?</text><text x="240" y="198" fontSize="17" fontWeight="700" fill={spi === 'da' ? Z : ZU}>{spi === 'da' ? 'da, smanjuje rizik' : 'ne'}</text>
    </svg>
    <p className={s.opis} aria-live="polite"><strong>{ime}.</strong> {opis}</p>
  </div>
}

export default { gametogeneza: Gametogeneza, ciklus: Ciklus, put: Put, posteljica: Posteljica, kontracepcija: Kontracepcija }
