'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži uz poglavlje 2. Kisik je ružičast, vodik bijel, vodikova veza isprekidana.
const T = '#2dd4bf', R = '#fb7185', P = '#38bdf8', ZU = '#fbbf24', Z = '#4ade80', S = '#94a3b8', TAMNA = '#04181b'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const RAD = Math.PI / 180, KUT = 104.5
// Zaokruživanje drži iste vrijednosti pri iscrtavanju na poslužitelju i u pregledniku.
const z = x => Math.round(x * 10) / 10
const tocka = (x, y, kut, d) => [z(x + d * Math.cos(kut * RAD)), z(y + d * Math.sin(kut * RAD))]

// Molekula vode: `a` i `b` su smjerovi dvaju atoma vodika u stupnjevima.
function Voda({ x, y, a, b = a + KUT, k = 1 }) {
  return <g>{[a, b].map(kut => { const [hx, hy] = tocka(x, y, kut, 13 * k)
    return <circle key={kut} cx={hx} cy={hy} r={6 * k} fill="#fff" stroke={TAMNA} strokeWidth="1" /> })}
    <circle cx={x} cy={y} r={10 * k} fill={R} stroke={TAMNA} strokeWidth="1" /></g>
}

const DIJELOVI = {
  1: ['atom kisika', 'Jače privlači zajedničke elektrone, pa nosi djelomično negativan naboj (δ−).'],
  2: ['atom vodika', 'Elektroni su mu odmaknuti prema kisiku, pa nosi djelomično pozitivan naboj (δ+).'],
  3: ['polarna kovalentna veza', 'Povezuje atome unutar jedne molekule. Čvrsta je i ne puca kad voda isparava.'],
  4: ['vodikova veza', 'Privlačenje između djelomično pozitivnoga vodika jedne i djelomično negativnoga kisika druge molekule. Slaba je i stalno se prekida i obnavlja.'],
}
const MJESTA = { 1: [105, 125], 2: [87, 193], 3: [146, 72], 4: [226, 72] }

function MolekulaVode({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 240" role="img" aria-label="Dvije molekule vode s četiri označena dijela">
      <rect width="400" height="240" rx="14" fill={TAMNA} />
      <path d="M105 125H175M105 125 87 193M290 125l43-55M290 125l43 55" stroke={S} strokeWidth="9" />
      <path d="M197 125h60" stroke={P} strokeWidth="5" strokeDasharray="9 7" />
      <path d="M146 85v35M226 85v35" stroke="#fff" strokeWidth="2" />
      <circle cx="105" cy="125" r="31" fill={R} /><circle cx="290" cy="125" r="31" fill={R} />
      {[[175, 125], [87, 193], [333, 70], [333, 180]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="19" fill="#e2e8f0" />)}
      {!bezNaziva && <g fontSize="17" fontWeight="700" textAnchor="middle">
        <g fill={TAMNA}><text x="290" y="131">O</text><text x="175" y="131">H</text><text x="333" y="76">H</text><text x="333" y="186">H</text></g>
        <g fill="#fff"><text x="282" y="182">δ−</text><text x="374" y="76">δ+</text><text x="374" y="186">δ+</text><text x="178" y="168">δ+</text><text x="54" y="112">δ−</text></g></g>}
      {Object.entries(MJESTA).map(([k, [x, y]]) => <g key={k} data-oznaka={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>
        <circle cx={x} cy={y} r="13" fill={b === k ? T : '#fff'} stroke={TAMNA} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TAMNA}>{k}</text></g>)}
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi}>{Object.entries(DIJELOVI).map(([k, [ime]]) =>
        <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
      <p className={s.opis} aria-live="polite">{b ? <><strong>{DIJELOVI[b][0]}.</strong> {DIJELOVI[b][1]}</> : 'Odaberi broj.'}</p>
    </>}
  </div>
}

// Svaka molekula: [x, y, smjer prvoga vodika, smjer drugoga]. Veze: [od, do], uvijek od vodika prema kisiku.
const smjer = ([x1, y1], [x2, y2]) => Math.atan2(y2 - y1, x2 - x1) / RAD
const LED = n(6, i => tocka(200, 118, i * 60 - 90, 72))
const TEK = [[122, 84], [191, 72], [261, 86], [144, 150], [213, 142], [283, 154]]
const PARA = [[44, 48], [190, 36], [352, 62], [92, 178], [238, 140], [346, 196]]
const STANJA = {
  led: ['Led', 'Molekule samo titraju na stalnim mjestima, a vodikove veze drže ih u rešetki s prazninama. Zato je led rjeđi od tekuće vode i pluta.',
    LED.map((m, i) => { const a = smjer(m, LED[(i + 1) % 6]); return [...m, a, a - KUT] }), n(6, i => [i, (i + 1) % 6])],
  tekuca: ['Tekuća voda', 'Vodikove veze stalno se prekidaju i obnavljaju. Molekule klize jedna uz drugu i u prosjeku su zbijenije nego u ledu.',
    TEK.map((m, i) => { const a = smjer(m, TEK[[1, 2, 5, 0, 3, 4][i]]); return [...m, a, a + [-1, -1, 1, -1, 1, 1][i] * KUT] }), [[0, 1], [1, 2], [3, 0], [4, 3], [5, 4]]],
  para: ['Vodena para', 'Molekule su dobile dovoljno energije da raskinu vodikove veze i udalje se. Kovalentne veze ostale su cijele: to je i dalje H₂O.',
    PARA.map((m, i) => [...m, i * 67, i * 67 + KUT]), []],
}
function Stanja() {
  const [b, setB] = useState('tekuca')
  const [ime, opis, mol, veze] = STANJA[b]
  return <div>
    <svg viewBox="0 0 400 236" role="img" aria-label={`${ime}: raspored šest molekula vode`}>
      <rect width="400" height="236" rx="14" fill={TAMNA} />
      {veze.map(([i, j]) => { const [x1, y1] = tocka(mol[i][0], mol[i][1], mol[i][2], 22), kraj = smjer(mol[j], mol[i]), [x2, y2] = tocka(mol[j][0], mol[j][1], kraj, 12)
        return <path key={i + '-' + j} d={`M${x1} ${y1}L${x2} ${y2}`} stroke={P} strokeWidth="3.5" strokeDasharray="6 4" /> })}
      {b === 'led' && mol.map(([x, y, , h], i) => { const [x1, y1] = tocka(x, y, h, 22), [x2, y2] = tocka(x, y, h, 36)
        return <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} stroke={P} strokeWidth="3.5" strokeDasharray="6 4" /> })}
      {mol.map(([x, y, a, c], i) => <Voda key={i} x={x} y={y} a={a} b={c} />)}
    </svg>
    <div className={s.gumbi}>{Object.entries(STANJA).map(([k, [naziv]]) => <button key={k} type="button" aria-pressed={b === k} onClick={() => setB(k)}>{naziv}</button>)}</div>
    <p className={s.opis} aria-live="polite">{opis}</p>
  </div>
}

function Ion({ x, y, plus }) {
  return <g><circle cx={x} cy={y} r={plus ? 17 : 21} fill={plus ? ZU : Z} stroke={TAMNA} strokeWidth="2" />
    <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={TAMNA}>{plus ? 'Na⁺' : 'Cl⁻'}</text></g>
}
// Kisik je okrenut prema Na⁺, a vodici prema Cl⁻.
const omotac = (x, y, plus, kutovi) => kutovi.map(k => { const [vx, vy] = tocka(x, y, k, plus ? 30 : 41)
  return <Voda key={k} x={vx} y={vy} a={(plus ? k : k + 180) - KUT / 2} k={.85} /> })
const RESETKA = n(6, i => [(i % 3) * 39, Math.floor(i / 3) * 39, (i % 3 + Math.floor(i / 3)) % 2 === 0])
const SLOBODNI = n(6, i => [68 + (i % 3) * 132, 64 + Math.floor(i / 3) * 118, (i % 3 + Math.floor(i / 3)) % 2 === 0])
const SVI = n(6, i => i * 60)
const KORACI = [
  'Suhi kristal: ioni Na⁺ i Cl⁻ drže se privlačenjem suprotnih naboja, odnosno ionskom vezom.',
  'Voda prilazi kristalu. Prema Na⁺ okreće kisik (δ−), a prema Cl⁻ vodik (δ+).',
  'Mnogo molekula vode zajedno nadjača privlačenje među ionima. Ioni s ruba odvajaju se s omotačem od vode.',
  'Kristala više nema. Svaki je ion okružen vodom (hidratiziran) i slobodno se kreće. Nastala je otopina.',
]
function Otapanje() {
  const [k, setK] = useState(0)
  const kristal = k < 2 ? RESETKA.map(([x, y, p]) => [161 + x, 102 + y, p]) : k === 2 ? RESETKA.filter((_, i) => i % 3 < 2).map(([x, y, p]) => [70 + x, 102 + y, p]) : []
  const slobodni = k === 2 ? [[320, 62, true], [300, 178, false]] : k === 3 ? SLOBODNI : []
  return <div>
    <svg viewBox="0 0 400 244" role="img" aria-label={`Otapanje kuhinjske soli, korak ${k + 1} od 4`}>
      <rect width="400" height="244" rx="14" fill={k ? '#062b3d' : TAMNA} />
      {kristal.map(([x, y, p]) => <Ion key={x + '-' + y} x={x} y={y} plus={p} />)}
      {k === 1 && kristal.map(([x, y, p], i) => <g key={i}>{omotac(x, y, p, [i < 3 ? 270 : 90, ...(i % 3 === 0 ? [180] : i % 3 === 2 ? [0] : [])])}</g>)}
      {k === 2 && kristal.map(([x, y, p], i) => <g key={i}>{omotac(x, y, p, [i < 2 ? 270 : 90, i % 2 ? 0 : 180])}</g>)}
      {slobodni.map(([x, y, p]) => <g key={x + '-' + y}><Ion x={x} y={y} plus={p} />{omotac(x, y, p, SVI)}</g>)}
    </svg>
    <div className={s.gumbi}>
      <button type="button" disabled={k === 0} onClick={() => setK(k - 1)}>← Natrag</button>
      <button type="button" disabled={k === 3} onClick={() => setK(k + 1)}>Sljedeći korak →</button>
    </div>
    <p className={s.opis} aria-live="polite"><strong>{k + 1}/4.</strong> {KORACI[k]}</p>
  </div>
}

const IONI = {
  Na: ['Na⁺', 'natrij', [470, 142, 10], 'Glavni je pozitivni ion morske vode i krvne plazme. U citoplazmi ga je malo jer ga stanica izbacuje.'],
  K: ['K⁺', 'kalij', [10, 4, 140], 'Obrnuta slika: kalij je glavni pozitivni ion citoplazme, i životinjske i biljne.'],
  Cl: ['Cl⁻', 'klorid', [550, 103, 10], 'Prati natrij. Prevladava izvan stanice i u moru.'],
  Mg: ['Mg²⁺', 'magnezij', [53, 0.9, 0.5], 'U moru ga je mnogo, a u plazmi malo. Za citoplazmu je prikazan samo slobodni ion; većina je vezana, primjerice uz ATP.'],
  Ca: ['Ca²⁺', 'kalcij', [10, 1.3, 0.0001], 'Za plazmu i citoplazmu prikazan je slobodni ion. Slobodnoga kalcija u citoplazmi gotovo nema, pa i mali ulazak služi kao signal.'],
}
const TEKUCINE = [['morska voda', P], ['krvna plazma čovjeka', R], ['citoplazma životinjske stanice', ZU]]
function Tekucine() {
  const [b, setB] = useState('Na')
  const [znak, ime, v, opis] = IONI[b], najvise = Math.max(...v)
  const zapis = x => x < .001 ? 'oko 0,0001' : x.toLocaleString('hr-HR')
  return <div>
    <svg viewBox="0 0 400 214" role="img" aria-label={`Koncentracija iona ${znak} u mmol/L: ${TEKUCINE.map(([t], i) => `${t} ${zapis(v[i])}`).join(', ')}`}>
      <rect width="400" height="214" rx="14" fill={TAMNA} />
      <text x="16" y="28" fontSize="16" fontWeight="700" fill="#fff">{znak} · mmol/L</text>
      {TEKUCINE.map(([t, boja], i) => <g key={t} transform={`translate(16 ${46 + i * 54})`}>
        <text y="13" fontSize="15" fill="#e2e8f0">{t}</text>
        <rect y="20" width="280" height="20" rx="4" fill="#fff" fillOpacity=".07" /><rect y="20" width={z(Math.max(2, 280 * v[i] / najvise))} height="20" rx="4" fill={boja} />
        <text x="290" y="36" fontSize="16" fontWeight="700" fill="#fff">{zapis(v[i])}</text></g>)}
    </svg>
    <div className={s.gumbi}>{Object.entries(IONI).map(([k, [oznaka, naziv]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${naziv}, ${oznaka}`} onClick={() => setB(k)}>{oznaka}</button>)}</div>
    <p className={s.opis} aria-live="polite"><strong>{ime[0].toUpperCase() + ime.slice(1)}.</strong> {opis}</p>
  </div>
}

function Polimer() {
  const [v, setV] = useState(0)
  const [smjerRada, setSmjer] = useState(null)
  const x = i => 46 + i * 98
  const opis = smjerRada === 'spoji' ? 'Kondenzacija: nastala je jedna veza i oslobodila se jedna molekula vode.'
    : smjerRada === 'razgradi' ? 'Hidroliza: jedna je veza prekinuta, a pritom je utrošena jedna molekula vode.' : 'Četiri zasebna monomera. Spoji prva dva.'
  return <div>
    <svg viewBox="0 0 400 190" role="img" aria-label={`Četiri monomera, broj veza: ${v}, broj oslobođenih molekula vode: ${v}`}>
      <rect width="400" height="190" rx="14" fill={TAMNA} />
      {n(3, i => i < v ? <g key={i}><path d={`M${x(i) + 20} 62H${x(i + 1) - 20}`} stroke={R} strokeWidth="5" /><circle cx={x(i) + 49} cy="62" r="12" fill={R} /><text x={x(i) + 49} y="67" textAnchor="middle" fontSize="15" fontWeight="700" fill={TAMNA}>O</text></g>
        : <g key={i} fontSize="15" fontWeight="700" fill="#fff"><text x={x(i) + 26} y="67">OH</text><text x={x(i + 1) - 26} y="67" textAnchor="end">H</text></g>)}
      <g fontSize="15" fontWeight="700" fill="#fff"><text x="20" y="67" textAnchor="end">H</text><text x="366" y="67">OH</text></g>
      {n(4, i => <path key={i} d={`M${x(i) - 22} 62l11-20h22l11 20-11 20h-22z`} fill="#14532d" stroke={Z} strokeWidth="4" strokeLinejoin="round" />)}
      <text x="16" y="124" fontSize="15" fill="#e2e8f0">oslobođena voda: {v}</text>
      {n(v, i => <g key={i}><Voda x={36 + i * 84} y={150} a={38} /><text x={56 + i * 84} y="156" fontSize="15" fill="#fff">H₂O</text></g>)}
    </svg>
    <div className={s.gumbi}>
      <button type="button" disabled={v === 3} onClick={() => { setV(v + 1); setSmjer('spoji') }}>Spoji (kondenzacija)</button>
      <button type="button" disabled={v === 0} onClick={() => { setV(v - 1); setSmjer('razgradi') }}>Razgradi (hidroliza)</button>
    </div>
    <p className={s.opis} aria-live="polite">{opis} <strong>Veza: {v}.</strong></p>
  </div>
}

export default { molekulaVode: MolekulaVode, stanja: Stanja, otapanje: Otapanje, tekucine: Tekucine, polimer: Polimer }
