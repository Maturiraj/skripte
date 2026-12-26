'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Razine hormona i glukoze na grafovima su zamišljene i pokazuju samo oblik promjene.
const R = '#fb7185', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', B = '#e8ecf5', L = '#c4b5fd', TLO = '#04181b'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const br = (x, d = 1) => x.toLocaleString('hr-HR', { minimumFractionDigits: d, maximumFractionDigits: d })
const Vrh = ({ id, boja }) => <marker id={id} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="17" markerHeight="17" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 10 5 0 10z" fill={boja} /></marker>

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

// ── Žlijezde ──
const ZLIJEZDE = {
  1: ['hipotalamus', 'Dio međumozga. Povezuje živčani i hormonski sustav: njegovi hormoni potiču ili koče hipofizu.'],
  2: ['hipofiza', 'Visi na dršku ispod hipotalamusa. Luči hormon rasta te hormone koji upravljaju štitnjačom, korom nadbubrežne žlijezde i spolnim žlijezdama.'],
  3: ['štitnjača', 'Leži ispred dušnika. Hormoni T₃ i T₄ ubrzavaju metabolizam i potrebni su za rast i razvoj mozga.'],
  4: ['nadbubrežna žlijezda', 'Po jedna na vrhu svakoga bubrega. Srž luči adrenalin, a kora kortizol i aldosteron.'],
  5: ['gušterača', 'Mješovita žlijezda iza želuca. Otočići luče inzulin i glukagon u krv, a ostatak probavni sok u crijevo.'],
  6: ['jajnik', 'Luči estrogene i progesteron, a u njemu sazrijevaju jajne stanice.'],
  7: ['sjemenik', 'Luči testosteron, a u njemu nastaju spermiji.'],
}
const OZN = { 1: [200, 30], 2: [200, 72], 3: [200, 122], 4: [200, 212], 5: [200, 258], 6: [200, 338], 7: [200, 396] }
function Tijelo({ x, z, b }) {
  const boja = k => b === k ? '#fff' : ZU, w = z ? 62 : 52
  return <g transform={`translate(${x} 0)`}>
    <g fill="#17424a" stroke="#2b6b75" strokeWidth="2">
      <path d="M-62 142Q-80 220-72 330M62 142Q80 220 72 330" fill="none" strokeWidth="18" strokeLinecap="round" stroke="#17424a" />
      <path d={`M-13 84V104Q-16 116-48 122Q-70 128-64 160Q-56 200-${z ? 42 : 50} 250Q-${w} 290-${w} 330L-${w - 6} 424H-6L0 372 6 424H${w - 6}L${w} 330Q${w} 290 ${z ? 42 : 50} 250Q56 200 64 160Q70 128 48 122Q16 116 13 104V84z`} />
      <ellipse cy="50" rx="33" ry="42" />
    </g>
    <path d="M-26 44Q-26 16 0 16T26 44Q24 58 0 56T-26 44z" fill="#8b5a6b" />
    <ellipse cy="48" rx="9" ry="7" fill={boja('1')} stroke={TLO} strokeWidth="1.5" /><path d="M0 55v7" stroke={ZU} strokeWidth="3" /><circle cy="66" r="5.5" fill={boja('2')} stroke={TLO} strokeWidth="1.5" />
    <path d="M0 78V160" stroke="#5b8b94" strokeWidth="7" />
    <path d="M-3 122Q-6 108-14 108T-15 128-3 126zM3 122Q6 108 14 108T15 128 3 126zM-4 120h8v6h-8z" fill={boja('3')} stroke={TLO} />
    {[-1, 1].map(k => <g key={k} transform={`scale(${k} 1)`}><path d="M24 226q14-2 14 18t-14 20q-8-2-4-19t4-19z" fill="#7f3a4a" /><path d="M14 226q8-16 24-4-10 2-24 4z" fill={boja('4')} stroke={TLO} /></g>)}
    <path d="M-20 274q-4-12 10-14 20 2 40-10 8 4 0 11-20 14-38 14-6 8-12-1z" fill={boja('5')} stroke={TLO} />
    {z ? <><path d="M-9 330q9-8 18 0l-5 24h-8zM-9 332q-14-8-18 2M9 332q14-8 18 2" fill="#8b5a6b" stroke="#8b5a6b" strokeWidth="3" />{[-26, 26].map(k => <ellipse key={k} cx={k} cy="340" rx="8" ry="6" fill={boja('6')} stroke={TLO} />)}</>
      : [-8, 8].map(k => <ellipse key={k} cx={k} cy="394" rx="7" ry="10" fill={boja('7')} stroke={TLO} strokeWidth="1.5" />)}
  </g>
}
const VODI = { 1: 'M200 30 97 47M200 30 303 47', 2: 'M200 72 95 66M200 72 305 66', 3: 'M200 122 104 118M200 122 296 118', 4: 'M200 212 124 220M200 212 276 220', 5: 'M200 258 118 256M200 258 296 262', 6: 'M200 338 122 340', 7: 'M200 396 298 394' }
function Zlijezde({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 452" role="img" aria-label="Shematski položaj sedam žlijezda s unutarnjim lučenjem u ženskom i muškom tijelu">
      <rect width="400" height="452" rx="14" fill={TLO} />
      <Tijelo x={88} z b={b} /><Tijelo x={312} b={b} />
      <text x="88" y="444" textAnchor="middle" fontSize="15" fill={B}>žensko tijelo</text><text x="312" y="444" textAnchor="middle" fontSize="15" fill={B}>muško tijelo</text>
      {Object.entries(OZN).map(([k, [x, y]]) => <g key={k} data-oznaka={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>
        <path d={VODI[k]} stroke={b === k ? T : '#fff'} strokeWidth="2" fill="none" /><circle cx={x} cy={y} r="14" fill={b === k ? T : '#fff'} stroke={TLO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="16" fontWeight="700" fill={TLO}>{k}</text></g>)}
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi}>{Object.entries(ZLIJEZDE).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
      <p className={s.opis} aria-live="polite">{b ? <><strong>{ZLIJEZDE[b][0]}.</strong> {ZLIJEZDE[b][1]}</> : 'Odaberi broj.'}</p>
    </>}
  </div>
}

// ── Dva puta hormonskoga signala ──
const PUTOVI = {
  voda: { ime: 'Topljiv u vodi', koraci: [
    ['U krvi', 'Hormon (npr. glukagon) otopljen je u plazmi. Izlazi iz kapilare i stiže do stanice jetre.'],
    ['Vezanje', 'Ne može kroz lipidni dvosloj, pa se veže na receptor u membrani. Sam ostaje izvan stanice.'],
    ['Prijenos signala', 'Receptor promijeni oblik i u citoplazmi nastane mnogo malih glasničkih molekula. Signal se pojačava.'],
    ['Odgovor', 'Glasnici uključuju enzime koji već postoje. Glikogen se razgrađuje do glukoze. Učinak se vidi za nekoliko minuta.']] },
  mast: { ime: 'Topljiv u mastima', koraci: [
    ['U krvi', 'Hormon (npr. kortizol) slabo je topljiv u vodi, pa ga krvlju prenosi protein plazme.'],
    ['Ulazak i vezanje', 'Hormon se odvoji od proteina, prođe kroz membranu i veže se na receptor unutar stanice.'],
    ['Vezanje na DNA', 'Hormon s receptorom veže se na DNA i mijenja aktivnost određenih gena.'],
    ['Odgovor', 'Nastaje mRNA, a na ribosomima novi protein. Učinak se razvija satima ili danima i traje dulje.']] },
  bez: { ime: 'Bez receptora', koraci: [
    ['U krvi', 'Isti hormon topljiv u vodi stiže i do stanice koja za njega nema receptor.'],
    ['Nema vezanja', 'Na membrani je samo receptor drugoga oblika. Hormon se nema za što vezati.'],
    ['Nema signala', 'U stanici se ništa ne mijenja, premda je hormona oko nje jednako mnogo.'],
    ['Nema odgovora', 'Stanica nije ciljna stanica toga hormona. Hormon odlazi dalje krvlju i na kraju se razgradi.']] },
}
const Trokut = ({ x, y }) => <path d={`M${x - 9} ${y - 8}h18l-9 16z`} fill={ZU} stroke={TLO} />
function Receptor() {
  const [b, setB] = useState('voda')
  const [k, setK] = useState(0)
  const mast = b === 'mast', bez = b === 'bez'
  const hy = bez ? [30, 88, 88, 30][k] : mast ? [30, 156, 214, 214][k] : [30, 97, 97, 97][k], hx = bez ? [200, 200, 200, 330][k] : 200
  const mx = mast && k > 0 ? hx : null
  return <div>
    <Gumbi stavke={Object.fromEntries(Object.entries(PUTOVI).map(([i, x]) => [i, x.ime]))} b={b} setB={v => { setB(v); setK(0) }} />
    <svg viewBox="0 0 400 290" role="img" aria-label={`${PUTOVI[b].ime}, korak ${k + 1}: ${PUTOVI[b].koraci[k][0]}`}>
      <defs><Vrh id="b17-r" boja={T} /></defs>
      <rect width="400" height="290" rx="14" fill={TLO} />
      <path d="M0 8h400v44H0z" fill="#4c1524" /><path d="M0 52h400" stroke={R} strokeWidth="3" strokeDasharray="34 6" /><text x="12" y="36" fontSize="16" fontWeight="700" fill={B}>krv</text>
      <path d="M0 126h400v150q0 14-14 14H14q-14 0-14-14z" fill="#0d3038" />
      {n(34, i => i === 16 || i === 17 ? !mast ? null : <circle key={i} cx={6 + i * 11.8} cy="118" r="5" fill={S} /> : <circle key={i} cx={6 + i * 11.8} cy="118" r="5" fill={S} />)}{n(34, i => (i === 16 || i === 17) && !mast ? null : <circle key={i} cx={6 + i * 11.8} cy="134" r="5" fill={S} />)}
      <text x="12" y="104" fontSize="15" fill={B}>membrana</text>
      {!mast && <><path d={bez ? 'M186 102h28v14h-8v28h-12v-28h-8z' : 'M184 98l16 16 16-16v18h-10v28h-12v-28h-10z'} fill={k > 0 && !bez ? T : P} stroke={TLO} /><text x="226" y="104" fontSize="15" fill={B}>{bez ? 'drugi receptor' : 'receptor'}</text></>}
      <ellipse cx="200" cy="238" rx="86" ry="42" fill="#1e1b4b" stroke={L} strokeWidth="2.5" /><text x="112" y="274" textAnchor="end" fontSize="15" fill={B}>jezgra</text>
      <path d={'M' + n(29, i => `${144 + i * 4} ${240 + 7 * Math.sin(i * .8)}`).join('L')} fill="none" stroke={R} strokeWidth="3" /><path d={'M' + n(29, i => `${144 + i * 4} ${240 - 7 * Math.sin(i * .8)}`).join('L')} fill="none" stroke={P} strokeWidth="3" />
      {mast && (() => { const x = mx ?? 200, y = k > 0 ? hy + 8 : 166; return <g><path d={`M${x - 15} ${y - 6}l15 14 15-14v20h-30z`} fill={k > 0 ? T : P} stroke={TLO} />{k < 2 && <text x="224" y={y + 10} fontSize="15" fill={B}>receptor</text>}</g> })()}
      {mast && k === 0 && <ellipse cx="200" cy="31" rx="22" ry="17" fill="#a16207" />}{mast && k === 0 && <text x="230" y="36" fontSize="15" fill={B}>protein plazme</text>}
      <Trokut x={hx} y={hy + (mast || bez ? 0 : 1)} />{k === 0 && !mast && <text x="218" y="36" fontSize="15" fill={B}>hormon</text>}
      {n(3, i => <g key={i} opacity=".75"><Trokut x={[70, 300, 366][i] + (mast && i === 1 ? 50 : 0)} y={[30, 78, 30][i] + (bez && k === 3 && i ? 4 : 0)} /></g>)}
      {b === 'voda' && k >= 2 && [[180, 160], [206, 166], [230, 156], [164, 178], [246, 176], [214, 184], [188, 184]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill={L} />)}
      {b === 'voda' && k === 2 && <text x="262" y="170" fontSize="15" fill={B}>glasnici</text>}
      {b === 'voda' && k === 3 && <g><path d={'M' + [[296, 160], [312, 152], [328, 160], [344, 152], [360, 160]].map(q => q.join(' ')).join('L')} stroke={Z} strokeWidth="3" fill="none" />{[[296, 160], [312, 152], [328, 160], [344, 152], [360, 160]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" fill={Z} />)}<text x="328" y="183" textAnchor="middle" fontSize="15" fill={B}>glikogen</text><path d="M328 190v18" stroke={T} strokeWidth="3" markerEnd="url(#b17-r)" />{[[306, 224], [328, 220], [350, 224]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" fill={Z} />)}<text x="328" y="250" textAnchor="middle" fontSize="15" fill={B}>glukoza</text></g>}
      {mast && k === 3 && <g><path d="M262 226Q296 212 306 188" stroke={T} strokeWidth="3" fill="none" markerEnd="url(#b17-r)" /><path d="M290 176q10-8 20 0t20 0 20 0 20 0" stroke={ZU} strokeWidth="4" fill="none" /><text x="330" y="158" textAnchor="middle" fontSize="15" fill={B}>mRNA</text><ellipse cx="330" cy="186" rx="15" ry="9" fill={L} />{n(5, i => <circle key={i} cx={334 + (i % 2) * 7} cy={202 + i * 9} r="5.5" fill={Z} />)}<text x="348" y="264" textAnchor="middle" fontSize="15" fill={B}>novi protein</text></g>}
    </svg>
    <p className={s.opis} aria-live="polite"><strong>{k + 1}. {PUTOVI[b].koraci[k][0]}.</strong> {PUTOVI[b].koraci[k][1]}</p>
    <Koraci k={k} max={3} setK={setK} />
  </div>
}
const Z = '#4ade80'

// ── Os hipotalamus, hipofiza, štitnjača ──  [TRH, TSH, T₃ i T₄, veličina štitnjače, opis]; 1 je uobičajena razina
const STANJA = {
  zdravo: { ime: 'Zdrava štitnjača', koraci: [
    [1, 1, 1, 1, 'Sva su tri hormona na uobičajenoj razini. Hormoni štitnjače stalno pomalo koče hipofizu i hipotalamus.'],
    [1, 1, 1.5, 1, 'Zamislimo da se u krvi nađe više T₃ i T₄. Kočenje postaje jače.'],
    [.7, .6, 1.4, 1, 'Hipotalamus luči manje TRH, a hipofiza manje TSH. Štitnjača dobiva slabiji poticaj.'],
    [1, 1, 1, 1, 'Štitnjača luči manje, a stari hormoni se razgrađuju. Razina se vraća. To je negativna povratna sprega.']] },
  jod: { ime: 'Premalo joda', koraci: [
    [1, 1, 1, 1, 'Joda u hrani više nema dovoljno, ali zalihe u štitnjači još traju.'],
    [1, 1, .6, 1, 'Zalihe se potroše. T₃ i T₄ sadrže jod, pa ih nastaje manje. Kočenje slabi.'],
    [1.4, 1.8, .6, 1.2, 'Hipofiza luči više TSH. On potiče štitnjaču na rad i na rast.'],
    [1.4, 1.9, .65, 1.6, 'Štitnjača je sve veća (gušavost), ali bez joda ne može nadoknaditi manjak. Petlja se ne može zatvoriti.']] },
  ostecena: { ime: 'Oštećena štitnjača', koraci: [
    [1, 1, 1, 1, 'Početno je stanje uobičajeno.'],
    [1, 1, .5, .85, 'Imunosni sustav uništava stanice štitnjače. T₃ i T₄ je manje, pa kočenje slabi.'],
    [1.5, 2.1, .4, .8, 'Hipofiza luči mnogo TSH, ali preostale stanice ne mogu dovoljno odgovoriti.'],
    [1.5, 2.1, .4, .75, 'Nalaz: nizak T₄ uz visok TSH. Kvar je u štitnjači, a ne u hipofizi. Manjak se nadoknađuje tabletama hormona.']] },
  protutijela: { ime: 'Protutijela potiču žlijezdu', koraci: [
    [1, 1, 1, 1, 'Početno je stanje uobičajeno.'],
    [1, 1, 1.8, 1.2, 'Protutijela se vežu na receptore za TSH i oponašaju ga. Štitnjača luči previše hormona.'],
    [.4, .15, 1.9, 1.4, 'Visoki T₃ i T₄ jako koče hipofizu, pa TSH gotovo nestane.'],
    [.4, .1, 1.9, 1.5, 'Nalaz: visok T₄ uz nizak TSH. Sprega radi, ali protutijela ne slušaju kočenje, pa se lučenje ne smanjuje.']] },
}
function Stitnjaca() {
  const [b, setB] = useState('zdravo')
  const [k, setK] = useState(0)
  const [trh, tsh, t, vel, opis] = STANJA[b].koraci[k]
  const w = x => 1.5 + x * 4, prot = b === 'protutijela' && k > 0
  const cvor = (ime, y) => <g><rect x="12" y={y} width="122" height="38" rx="10" fill="#123038" stroke={T} strokeWidth="2" /><text x="73" y={y + 25} textAnchor="middle" fontSize="16" fontWeight="700" fill={B}>{ime}</text></g>
  return <div>
    <Gumbi stavke={Object.fromEntries(Object.entries(STANJA).map(([i, x]) => [i, x.ime]))} b={b} setB={v => { setB(v); setK(0) }} />
    <svg viewBox="0 0 400 340" role="img" aria-label={`${STANJA[b].ime}. U odnosu na uobičajenu razinu: TRH ${br(trh)}, TSH ${br(tsh)}, T₃ i T₄ ${br(t)}.`}>
      <defs><Vrh id="b17-p" boja={Z} /></defs>
      <rect width="400" height="340" rx="14" fill={TLO} />
      {cvor('hipotalamus', 12)}{cvor('hipofiza', 96)}
      <path d="M73 54v32" stroke={Z} strokeWidth={w(trh)} markerEnd="url(#b17-p)" /><text x="86" y="78" fontSize="15" fill={Z}>TRH</text>
      <path d="M73 138v34" stroke={Z} strokeWidth={w(tsh)} markerEnd="url(#b17-p)" /><text x="86" y="162" fontSize="15" fill={Z}>TSH</text>
      <g transform={`translate(73 212) scale(${vel})`}><path d="M-5 4Q-8-22-24-22T-28 14-5 10zM5 4Q8-22 24-22T28 14 5 10zM-7 0H7v10H-7z" fill={ZU} /></g>
      <text x="73" y="217" textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO} stroke={ZU} strokeWidth="4" paintOrder="stroke">štitnjača</text>
      {prot && <g stroke={L} strokeWidth="4" fill="none" strokeLinecap="round"><path d="M24 172v10M24 172l-8-9M24 172l8-9M40 158v10M40 158l-8-9M40 158l8-9" /></g>}
      <path d="M73 250v32" stroke={ZU} strokeWidth={w(t)} /><path d="M65 276h16l-8 14z" fill={ZU} />
      <rect x="12" y="292" width="122" height="36" rx="10" fill="#3b2a05" stroke={ZU} strokeWidth="2" /><text x="73" y="316" textAnchor="middle" fontSize="16" fontWeight="700" fill={B}>T₃ i T₄ u krvi</text>
      <path d="M136 310H176V31H146M176 115H146" stroke={R} strokeWidth={w(t)} fill="none" strokeLinejoin="round" />{[31, 115].map(y => <path key={y} d={`M143 ${y - 12}v24`} stroke={R} strokeWidth="5" />)}
      <circle cx="176" cy="212" r="14" fill={R} /><path d="M168 212h16" stroke={TLO} strokeWidth="4" />
      {[['TRH', trh, Z], ['TSH', tsh, Z], ['T₃, T₄', t, ZU]].map(([ime, v, boja], i) => <g key={ime}><rect x={222 + i * 58} y={280 - v * 100} width="38" height={v * 100} rx="5" fill={boja} /><text x={241 + i * 58} y="302" textAnchor="middle" fontSize="15" fill={B}>{ime}</text></g>)}
      <path d="M210 280h180" stroke={S} strokeWidth="2" /><path d="M210 180h180" stroke="#fff" strokeWidth="2" strokeDasharray="6 5" />
      <text x="300" y="28" textAnchor="middle" fontSize="15" fill={B}>razina u krvi</text><text x="300" y="48" textAnchor="middle" fontSize="14" fill={B}>(crtkano: uobičajeno)</text>
    </svg>
    <p className={s.opis} aria-live="polite">{opis}</p>
    <Koraci k={k} max={3} setK={setK} />
  </div>
}

// ── Glukoza nakon obroka ──
const val = (t, vrh) => t <= 0 ? 0 : t / vrh * Math.exp(1 - t / vrh) // 0 → 1 (u trenutku vrh) → 0
const OSOBE = {
  zdrava: { ime: 'Zdrava osoba', g: t => 5 + 2.6 * val(t - 1, .75), i: t => .12 + .85 * val(t - 1, .8), l: t => .5 - .38 * val(t - 1, 1) + (t > 3.5 ? (t - 3.5) * .06 : 0) },
  tip1: { ime: 'Tip 1 bez liječenja', g: t => 11 + 6 * val(t - 1, 1.6), i: () => 0, l: t => .75 + .1 * val(t - 1, 1) },
  tip2: { ime: 'Tip 2 bez liječenja', g: t => 8.2 + 5 * val(t - 1, 1.3), i: t => .3 + .5 * val(t - 1, 1.5), l: t => .62 - .1 * val(t - 1, 1.5) },
}
function Glukoza() {
  const [b, setB] = useState('zdrava')
  const [t, setT] = useState(0)
  const o = OSOBE[b], g = o.g(t), i = o.i(t), l = o.l(t)
  const x = h => 40 + h * 56, y = v => 208 - (v - 2) * 11.5
  const crta = (f, do_) => 'M' + n(Math.round(do_ * 20) + 1, j => `${x(j / 20).toFixed(1)} ${y(f(j / 20)).toFixed(1)}`).join('L')
  const zd = b === 'zdrava'
  const faza = t < 1 ? 0 : t <= 1.75 ? 1 : t < 3.5 ? 2 : 3
  const opis = {
    zdrava: ['Između obroka glukagon potiče jetru da otpušta glukozu. Tako mozak ima gorivo.', 'Glukoza iz crijeva ulazi u krv. Gušterača luči više inzulina, a manje glukagona.', 'Mišići i masno tkivo primaju glukozu, a jetra stvara glikogen. Razina pada, pa slabi i lučenje inzulina.', 'Ravnoteža je opet uspostavljena. Glukagona je sve više, a jetra ponovno otpušta glukozu.'],
    tip1: ['Glukoza je visoka i prije obroka. Bez inzulina jetra je otpušta i kad je ima previše.', 'Glukoza naglo raste, a inzulina nema.', 'Mišići i masno tkivo slabo je primaju. Zato se nakuplja u krvi.', 'Razina ostaje visoka satima, a stanice pojačano troše masti.'],
    tip2: ['Glukoza je povišena i prije obroka, premda inzulina ima.', 'Inzulin raste sporije, a stanice na njega slabije odgovaraju.', 'Glukoza se dugo zadržava visoko. I jetra slabije sluša inzulin.', 'Razina se polako smanjuje, ali ostaje iznad uobičajene.'],
  }[b][faza]
  return <div>
    <Gumbi stavke={Object.fromEntries(Object.entries(OSOBE).map(([k, v]) => [k, v.ime]))} b={b} setB={setB} />
    <svg viewBox="0 0 400 322" role="img" aria-label={`${o.ime}, ${br(t, 2)} h od početka praćenja: glukoza ${br(g)} mmol/L`}>
      <rect width="400" height="322" rx="14" fill={TLO} />
      <text x="40" y="20" fontSize="15" fill={B}>glukoza u krvi (mmol/L)</text>
      {[5, 10, 15].map(v => <g key={v}><path d={`M40 ${y(v)}H376`} stroke={v === 10 ? P : S} strokeOpacity={v === 10 ? 1 : .35} strokeWidth="1.5" strokeDasharray={v === 10 ? '7 5' : undefined} /><text x="33" y={y(v) + 5} textAnchor="end" fontSize="14" fill={B}>{v}</text></g>)}
      <text x="150" y={y(10) + 15} fontSize="14" fill={P}>bubrežni prag</text>
      <path d="M40 30V208H380" stroke={S} strokeWidth="2" fill="none" />{n(7, h => <text key={h} x={x(h)} y="225" textAnchor="middle" fontSize="14" fill={B}>{h}</text>)}<text x="376" y="243" textAnchor="end" fontSize="14" fill={B}>vrijeme (h)</text>
      <path d={`M${x(1)} 208V34`} stroke={Z} strokeWidth="2" strokeDasharray="3 4" /><text x={x(1) - 5} y="46" textAnchor="end" fontSize="14" fill={Z}>obrok</text>
      {!zd && <path d={crta(OSOBE.zdrava.g, 6)} fill="none" stroke={S} strokeWidth="2.5" strokeDasharray="5 5" />}{!zd && <text x="376" y="195" textAnchor="end" fontSize="14" fill={B}>zdrava osoba</text>}
      <path d={crta(o.g, 6)} fill="none" stroke={ZU} strokeOpacity=".3" strokeWidth="3" /><path d={crta(o.g, t)} fill="none" stroke={ZU} strokeWidth="4.5" strokeLinejoin="round" /><circle cx={x(t)} cy={y(g)} r="7" fill={ZU} stroke={TLO} strokeWidth="2" />
      {[['inzulin', i, T, 256], ['glukagon', l, R, 286]].map(([ime, v, boja, yy]) => <g key={ime}><text x="14" y={yy + 15} fontSize="16" fontWeight="700" fill={boja}>{ime}</text><rect x="96" y={yy} width="284" height="20" rx="6" fill="#123038" /><rect x="96" y={yy} width={284 * v} height="20" rx="6" fill={boja} />{v === 0 && <text x="106" y={yy + 15} fontSize="14" fill={B}>nema ga</text>}</g>)}
    </svg>
    <input type="range" min="0" max="6" step="0.25" value={t} onChange={e => setT(+e.target.value)} aria-label="Vrijeme od početka praćenja" aria-valuetext={`${br(t, 2)} sati`} style={{ width: '100%', height: 32, accentColor: 'var(--a)' }} />
    <p className={s.opis} aria-live="polite"><strong>{br(t, 2)} h, glukoza {br(g)} mmol/L.</strong> {opis}{g > 10 ? ' Glukoza prelazi i u mokraću, a s njom i voda.' : ''}</p>
  </div>
}

// ── Rast duge kosti ──
const DOBI = [4, 8, 12, 16, 20, 30, 40]
const RAST = {
  obicno: { ime: 'Uobičajeno', d: [.55, .7, .82, .97, 1, 1, 1], h: [10, 9, 8, 5, 0, 0, 0], hr: [.6, .6, .8, .95, .5, .4, .35], e: [.05, .05, .4, .8, .85, .85, .85], x: 1 },
  manjak: { ime: 'Manjak hormona rasta', d: [.5, .57, .64, .74, .78, .78, .78], h: [10, 9, 8, 5, 0, 0, 0], hr: [.1, .1, .12, .12, .1, .1, .1], e: [.05, .05, .4, .8, .85, .85, .85], x: 1 },
  visakD: { ime: 'Višak od djetinjstva', d: [.6, .82, 1, 1.18, 1.26, 1.26, 1.26], h: [12, 12, 11, 7, 0, 0, 0], hr: [1, 1, 1, 1, 1, 1, 1], e: [.05, .05, .4, .8, .85, .85, .85], x: 1.1 },
  visakO: { ime: 'Višak u odrasloj dobi', d: [.55, .7, .82, .97, 1, 1, 1], h: [10, 9, 8, 5, 0, 0, 0], hr: [.6, .6, .8, .95, .5, 1, 1], e: [.05, .05, .4, .8, .85, .85, .85], x: 1 },
  bezE: { ime: 'Bez estrogena', d: [.55, .7, .82, .94, 1.02, 1.12, 1.16], h: [10, 9, 8, 7, 6, 5, 4], hr: [.6, .6, .75, .8, .5, .4, .35], e: [0, 0, 0, 0, 0, 0, 0], x: 1 },
}
const OPIS_RASTA = {
  obicno: ['Hrskavične ploče rastu blizu krajeva kosti stvaraju novu hrskavicu, a ona se zamjenjuje kosti. Kost se produljuje.', 'Estrogen u pubertetu najprije ubrza rast, a zatim potiče okoštavanje ploča.', 'Ploče su okoštale. Kost se više ne može produljiti, ali se cijeli život pregrađuje.'],
  manjak: ['Ploče postoje, ali dobivaju slab poticaj, pa kost raste sporije.', 'Ni rast u pubertetu ne nadoknadi zaostatak.', 'Ploče su okoštale. Tko nije liječen dok su ploče otvorene, poslije hormonom ne može narasti.'],
  visakD: ['Ploče su otvorene, pa višak hormona jako ubrzava rast u duljinu.', 'Kost je dulja od uobičajene za tu dob.', 'Ploče su okoštale. Osoba je neobično visoka. To je gigantizam.'],
  visakO: ['Do odrasle dobi sve je uobičajeno.', 'Ploče se postupno zatvaraju kao i inače.', 'Ploča više nema, pa se kost ne produljuje. Pod viškom hormona s godinama postaje deblja, osobito u šakama, stopalima i licu. To je akromegalija.'],
  bezE: ['U djetinjstvu je estrogena ionako malo, pa se rast ne razlikuje.', 'Nema signala za zatvaranje ploča ni za uobičajeno ubrzanje rasta.', 'Ploče ostaju otvorene i kost se polako produljuje i u odrasloj dobi. Vrijedi za oba spola.'],
}
function Kost() {
  const [b, setB] = useState('obicno')
  const [k, setK] = useState(0)
  const r = RAST[b], sir = r.d[k] * 290, x0 = 200 - sir / 2, x1 = 200 + sir / 2, deb = b === 'visakO' ? [1, 1, 1, 1, 1, 1.25, 1.5][k] : r.x, h = r.h[k], nor = RAST.obicno.d[k] * 290
  const c = 74, a = 15 * deb, g = 29 * deb
  const glava = (x, m) => <path d={`M${x + m * 52} ${c - a}Q${x + m * 34} ${c - a} ${x + m * 26} ${c - g + 3}Q${x + m * 6} ${c - g - 3} ${x} ${c - g + 12}Q${x + m * 2} ${c} ${x} ${c + g - 12}Q${x + m * 6} ${c + g + 3} ${x + m * 26} ${c + g - 3}Q${x + m * 34} ${c + a} ${x + m * 52} ${c + a}z`} fill="#f5ead2" />
  return <div>
    <Gumbi stavke={Object.fromEntries(Object.entries(RAST).map(([i, v]) => [i, v.ime]))} b={b} setB={setB} />
    <svg viewBox="0 0 400 236" role="img" aria-label={`${r.ime}, dob ${DOBI[k]} godina: ploče rasta su ${h ? 'otvorene' : 'okoštale'}`}>
      <rect width="400" height="236" rx="14" fill={TLO} />
      <rect x={x0 + 50} y={c - a} width={sir - 100} height={2 * a} fill="#f5ead2" />{glava(x0, 1)}{glava(x1, -1)}
      <rect x={x0 + 56} y={c - a * .45} width={sir - 112} height={a * .9} rx="5" fill={R} opacity=".55" />
      {h > 0 ? [x0 + 30, x1 - 30].map(x => <rect key={x} x={x - h / 2} y={c - g + 3} width={h} height={2 * g - 6} rx="2" fill={P} />) : [x0 + 30, x1 - 30].map(x => <path key={x} d={`M${x} ${c - g + 6}V${c + g - 6}`} stroke="#c9b68c" strokeWidth="2" />)}
      <path d={`M${200 - nor / 2} 130H${200 + nor / 2}M${200 - nor / 2} 124v12M${200 + nor / 2} 124v12`} stroke={S} strokeWidth="2.5" /><text x="200" y="149" textAnchor="middle" fontSize="14" fill={B}>uobičajena duljina u toj dobi</text>
      <text x="200" y="20" textAnchor="middle" fontSize="15" fontWeight="700" fill={h ? P : B}>{h ? 'plavo: otvorene ploče rasta' : 'ploče rasta su okoštale'}</text>
      {[['hormon rasta', r.hr[k], Z, 166], ['estrogen', r.e[k], ZU, 198]].map(([ime, v, boja, yy]) => <g key={ime}><text x="14" y={yy + 15} fontSize="15" fontWeight="700" fill={boja}>{ime}</text><rect x="120" y={yy} width="262" height="20" rx="6" fill="#123038" /><rect x="120" y={yy} width={262 * v} height="20" rx="6" fill={boja} /></g>)}
    </svg>
    <input type="range" min="0" max={DOBI.length - 1} value={k} onChange={e => setK(+e.target.value)} aria-label="Dob" aria-valuetext={`${DOBI[k]} godina`} style={{ width: '100%', height: 32, accentColor: 'var(--a)' }} />
    <p className={s.opis} aria-live="polite"><strong>Dob: {DOBI[k]} {DOBI[k] === 4 ? 'godine' : 'godina'}.</strong> {b === 'visakO' && k === 4 ? 'Ploče su okoštale, a hormona rasta još nema previše. Kost je uobičajene duljine i debljine.' : OPIS_RASTA[b][k < 2 ? 0 : k < 4 ? 1 : 2]}</p>
  </div>
}

export default { zlijezde: Zlijezde, receptor: Receptor, stitnjaca: Stitnjaca, glukoza: Glukoza, kost: Kost }
