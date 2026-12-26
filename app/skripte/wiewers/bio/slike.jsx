'use client'
import { useState } from 'react'
import s from './slike.module.css'

// Autorski shematski crteži. Boje: zelena biljka, ružičasta životinja, plava voda, žuta energija.
const Z = '#4ade80', TZ = '#15803d', R = '#fb7185', TR = '#9f1239', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))

export function Znak() {
  return <svg viewBox="0 0 200 200">
    <defs><clipPath id="bio-leca"><circle cx="86" cy="86" r="70" /></clipPath></defs>
    <circle cx="86" cy="86" r="70" fill="#062a2a" />
    <g clipPath="url(#bio-leca)">
      {n(12, i => { const x = 20 + (i % 4) * 44 + (Math.floor(i / 4) % 2) * -20, y = 24 + Math.floor(i / 4) * 50
        return <g key={i}><rect x={x} y={y} width="40" height="46" rx="8" fill="#0d4a40" stroke={Z} strokeWidth="2.5" />
          <circle cx={x + 14} cy={y + 17} r="6" fill={T} />{n(3, j => <ellipse key={j} cx={x + 12 + j * 9} cy={y + 34 - (j % 2) * 6} rx="4.5" ry="3" fill={Z} />)}</g> })}
    </g>
    <circle cx="86" cy="86" r="70" fill="none" stroke={T} strokeWidth="8" />
    <path d="M138 138 182 182" stroke={T} strokeWidth="15" strokeLinecap="round" />
    <path d="M42 62a50 50 0 0 1 30-26" fill="none" stroke="#fff" strokeOpacity=".55" strokeWidth="5" strokeLinecap="round" />
  </svg>
}

const hrast = (x, y, k = 1) => <g key={x + '-' + y} transform={`translate(${x} ${y}) scale(${k})`}>
  <path d="M-5 0-3-34h6L5 0z" fill="#92643a" /><circle cx="0" cy="-48" r="22" fill={TZ} /><circle cx="-16" cy="-38" r="14" fill="#16a34a" /><circle cx="16" cy="-38" r="14" fill="#16a34a" /></g>
const list = <><path d="M100 24c18 8 16 20 30 24s10 18 22 26-4 20 4 32-14 18-18 30-24 14-38 24c-14-10-34-12-38-24s-26-18-18-30-8-24 4-32 8-22 22-26 12-16 30-24z" fill={TZ} />
  <path d="M100 30v156M100 70l28-14M100 70 72 56M100 104l40-14M100 104 60 90M100 136l32-10M100 136l-32-10" stroke={Z} strokeWidth="3" fill="none" /></>

const RAZINE = [
  ['molekula', 'klorofil', 'oko 1 nm', 'apsorbira svjetlost', <g key="a" stroke={S} strokeWidth="4">
    <path d="M100 56 138 82v44l-38 24-38-24V82zM100 56v28M138 126l-24-14M62 126l24-14" fill="none" />
    {[[100, 56], [138, 82], [138, 126], [100, 150], [62, 126], [62, 82]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="9" fill={P} stroke="none" />)}<circle cx="100" cy="102" r="14" fill={Z} stroke="none" /></g>],
  ['makromolekula', 'DNA hrasta', 'širina oko 2 nm', 'čuva uputu za građu i rad', <g key="b" strokeWidth="5" fill="none">
    {n(9, i => <path key={i} d={`M${100 - 28 * Math.sin(i * .7 + .4)} ${34 + i * 16}H${100 + 28 * Math.sin(i * .7 + .4)}`} stroke={i % 2 ? ZU : P} strokeWidth="4" />)}
    <path d={'M' + n(29, i => `${100 - 28 * Math.sin(i * .175 + .22)} ${30 + i * 4.9}`).join('L')} stroke={T} /><path d={'M' + n(29, i => `${100 + 28 * Math.sin(i * .175 + .22)} ${30 + i * 4.9}`).join('L')} stroke={R} /></g>],
  ['organel', 'kloroplast', 'oko 5 µm', 'stvara šećer iz ugljikova(IV) oksida i vode', <g key="c">
    <ellipse cx="100" cy="100" rx="76" ry="44" fill="#14532d" stroke={Z} strokeWidth="5" />
    {[56, 90, 124].map((x, i) => n(4, j => <rect key={x + '-' + j} x={x} y={(i === 1 ? 74 : 82) + j * 11} width="24" height="8" rx="4" fill={Z} />))}<path d="M80 98h10M114 98h10" stroke={Z} strokeWidth="3" /></g>],
  ['stanica', 'stanica palisadnoga parenhima', 'oko 50 µm', 'živi: hrani se, raste i odgovara na podražaje', <g key="d">
    <rect x="62" y="26" width="76" height="148" rx="14" fill="#0d3b33" stroke={Z} strokeWidth="6" /><rect x="80" y="52" width="40" height="92" rx="16" fill={P} opacity=".35" />
    {n(5, i => <g key={i}><ellipse cx="72" cy={44 + i * 28} rx="6" ry="10" fill={Z} /><ellipse cx="128" cy={44 + i * 28} rx="6" ry="10" fill={Z} /></g>)}<circle cx="100" cy="158" r="9" fill={T} /></g>],
  ['tkivo', 'palisadni parenhim', 'debljina oko 0,1 mm', 'mnogo stanica zajedno hvata većinu svjetlosti', <g key="e">
    {n(6, i => <g key={i}><rect x={22 + i * 27} y="46" width="23" height="108" rx="8" fill="#0d3b33" stroke={Z} strokeWidth="3.5" />{n(4, j => <ellipse key={j} cx={29 + i * 27 + (j % 2) * 9} cy={62 + j * 24} rx="4" ry="7" fill={Z} />)}</g>)}</g>],
  ['organ', 'list', 'oko 10 cm', 'spaja svjetlost, vodu i plinove na jednom mjestu', <g key="f">{list}</g>],
  ['organski sustav', 'izdanak: stabljika i listovi', 'više metara', 'nosi listove prema svjetlosti i opskrbljuje ih vodom', <g key="g">
    <path d="M100 186C96 140 104 90 100 26M100 140 56 106M100 110l46-34M100 78 66 50" stroke="#92643a" strokeWidth="7" fill="none" strokeLinecap="round" />
    {[[56, 106], [146, 76], [66, 50], [100, 30]].map(([x, y]) => <g key={x} transform={`translate(${x - 24} ${y - 28}) scale(.24)`}>{list}</g>)}</g>],
  ['organizam (jedinka)', 'jedan hrast lužnjak', 'do nekoliko desetaka metara', 'samostalno raste i razmnožava se', <g key="h">
    <path d="M20 172h160" stroke="#92643a" strokeWidth="5" />{hrast(100, 172, 1.9)}</g>],
  ['populacija', 'svi lužnjaci jedne šume', 'jedna šuma', 'čuva zajedničku zalihu gena', <g key="i"><path d="M14 164h172" stroke="#92643a" strokeWidth="5" />{hrast(48, 128, .75)}{hrast(150, 128, .75)}{hrast(100, 132, .8)}{hrast(40, 164)}{hrast(100, 166, 1.1)}{hrast(158, 164)}</g>],
  ['životna zajednica', 'lužnjak, žabe, gljive, ptice, bakterije…', 'jedna šuma', 'vrste se hrane, natječu i pomažu jedna drugoj', <g key="j"><path d="M14 162h172" stroke="#92643a" strokeWidth="5" />{hrast(54, 162, 1.2)}{hrast(140, 162, 1.1)}
    <path d="M92 60q8-9 14 0q8-9 14 0" fill="none" stroke="#fff" strokeWidth="4" /><path d="M94 162v-14" stroke="#fde8d0" strokeWidth="7" /><path d="M80 150a14 12 0 0 1 28 0z" fill={R} /><ellipse cx="112" cy="174" rx="10" ry="6" fill={Z} /><circle cx="119" cy="168" r="3.5" fill={Z} /></g>],
  ['ekosustav', 'poplavna šuma s vodom, tlom i zrakom', 'jedna šuma', 'kruženje tvari između živoga i neživoga', <g key="k"><circle cx="148" cy="46" r="15" fill={ZU} /><path d="M10 146h180v44H10z" fill="#5b3f28" /><path d="M96 146h94v18q-47 14-94 0z" fill={P} />{hrast(52, 148, 1.2)}{hrast(98, 146, .8)}
    <path d="M150 134c6-16-6-22 0-38" stroke={P} strokeWidth="4" fill="none" strokeDasharray="6 5" /></g>],
  ['biom', 'listopadne šume umjerenoga pojasa', 'dio kontinenta', 'slična klima daje sličan izgled vegetacije', <g key="l"><path d="M10 120q45-34 90-10t90-14v90H10z" fill="#166534" />{n(8, i => hrast(28 + i * 21, 138 + (i % 3) * 16, .5))}<path d="M10 78q50-40 90 0t90-8" fill="none" stroke={S} strokeWidth="6" /></g>],
  ['biosfera', 'svi živi dijelovi Zemlje', 'cijeli planet', 'povezuje ekosustave zrakom i vodom', <g key="m"><circle cx="100" cy="100" r="68" fill="#0c4a6e" /><path d="M58 62q24-22 46-10t10 28-24 14-8 26-22-4-2-54zM122 104q24-10 32 6t-14 38-24-16z" fill="#16a34a" /><circle cx="100" cy="100" r="76" fill="none" stroke={T} strokeWidth="4" strokeOpacity=".6" /></g>],
]

function Zoom() {
  const [i, setI] = useState(3)
  const [razina, primjer, velicina, novo, crtez] = RAZINE[i]
  return <div className={s.zoom}>
    <svg viewBox="0 0 200 200" role="img" aria-label={`${razina}: ${primjer}`}>
      <defs><clipPath id="bio-okular"><circle cx="100" cy="100" r="92" /></clipPath></defs>
      <circle cx="100" cy="100" r="92" fill="#04181b" /><g clipPath="url(#bio-okular)" key={i} className={s.uplov}>{crtez}</g>
      <circle cx="100" cy="100" r="94" fill="none" stroke={T} strokeWidth="5" />
    </svg>
    <div>
      <div aria-live="polite">
        <p className={s.redni}>{i + 1}. razina od {RAZINE.length}</p>
        <p className={s.ime}>{razina}</p>
        <dl><dt>Primjer</dt><dd>{primjer}</dd><dt>Veličina</dt><dd>{velicina}</dd><dt>Novo svojstvo</dt><dd>{novo}</dd></dl>
      </div>
      <input type="range" min="0" max={RAZINE.length - 1} value={i} onChange={e => setI(+e.target.value)} aria-label="Razina organizacije" aria-valuetext={razina} />
      <div className={s.gumbi}>
        <button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>− manje</button>
        <button type="button" disabled={i === RAZINE.length - 1} onClick={() => setI(i + 1)}>+ veće</button>
      </div>
    </div>
  </div>
}

const DIJELOVI = {
  1: ['gornja epiderma', 'Prozirna je i prekrivena kutikulom. Propušta svjetlost i smanjuje gubitak vode.'],
  2: ['palisadni parenhim', 'Uspravne, zbijene stanice s mnogo kloroplasta. Ovdje se odvija najveći dio fotosinteze.'],
  3: ['provodna žila', 'Ksilem dovodi vodu i mineralne tvari, a floem odnosi šećere.'],
  4: ['spužvasti parenhim', 'Između stanica su zračni prostori kojima se šire plinovi i vodena para.'],
  5: ['puč', 'Dvije stanice zapornice otvaraju i zatvaraju otvor za izmjenu plinova.'],
}
const MJESTA = { 1: [38, 38], 2: [96, 94], 3: [212, 150], 4: [324, 158], 5: [105, 193] }

function List({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 250" role="img" aria-label="Shematski poprečni presjek lista s pet označenih dijelova">
      <rect width="400" height="250" rx="14" fill="#04181b" /><path d="M10 20h380" stroke={ZU} strokeWidth="4" />
      {n(10, i => <rect key={i} x={10 + i * 38} y="24" width="36" height="24" rx="5" fill="#d9f99d" fillOpacity=".25" stroke="#bef264" strokeWidth="2" />)}
      {n(17, i => <g key={i}><rect x={11 + i * 22.4} y="52" width="19" height="66" rx="7" fill="#14532d" stroke={Z} strokeWidth="2" />{n(4, j => <ellipse key={j} cx={17 + i * 22.4 + (j % 2) * 7} cy={63 + j * 14} rx="3" ry="5" fill={Z} />)}</g>)}
      {[[34, 138], [72, 150], [40, 176], [84, 186], [132, 140], [140, 178], [268, 140], [282, 180], [312, 148], [326, 186], [356, 138], [366, 174]].map(([x, y]) =>
        <g key={x + '-' + y}><circle cx={x} cy={y} r="17" fill="#14532d" stroke={Z} strokeWidth="2" /><ellipse cx={x - 6} cy={y - 6} rx="4" ry="3" fill={Z} /><ellipse cx={x + 7} cy={y + 5} rx="4" ry="3" fill={Z} /></g>)}
      <circle cx="205" cy="156" r="35" fill="#1e293b" stroke={S} strokeWidth="3" />
      {n(6, i => <circle key={i} cx={186 + (i % 3) * 19} cy={138 + Math.floor(i / 3) * 14} r="6" fill="none" stroke={P} strokeWidth="3.5" />)}{n(5, i => <circle key={i} cx={187 + i * 9} cy={174 + (i % 2) * 6} r="4" fill={ZU} />)}
      {n(10, i => i === 2 ? null : <rect key={i} x={10 + i * 38} y="208" width="36" height="20" rx="5" fill="#d9f99d" fillOpacity=".25" stroke="#bef264" strokeWidth="2" />)}
      <path d="M86 208q18 4 14 22q-14 0-14-22zM122 208q-18 4-14 22q14 0 14-22z" fill={Z} /><path d="M104 214v24" stroke="#fff" strokeWidth="2" strokeDasharray="3 3" />
      {Object.entries(MJESTA).map(([k, [x, y]]) => <g key={k} data-oznaka={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>
        <circle cx={x} cy={y} r="13" fill={b === k ? T : '#fff'} stroke="#04181b" strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill="#04181b">{k}</text></g>)}
    </svg>
    {!bezNaziva && <Odabir stavke={DIJELOVI} b={b} setB={setB} />}
  </div>
}

function Odabir({ stavke, b, setB }) {
  const brojevi = Object.keys(stavke).every(k => /^\d+$/.test(k))
  return <>
    <div className={s.gumbi}>{Object.entries(stavke).map(([k, [ime]]) =>
      <button key={k} type="button" aria-pressed={b === k} aria-label={brojevi ? `${k}: ${ime}` : ime} onClick={() => setB(k)}>{brojevi ? k : ime}</button>)}</div>
    <p className={s.opis} aria-live="polite">{b ? <><strong>{stavke[b][0]}.</strong> {stavke[b][1]}</> : brojevi ? 'Odaberi broj.' : 'Odaberi tkivo.'}</p>
  </>
}

const TKIVA = {
  epitelno: ['epitelno', 'Stanice se dodiruju, pa čine neprekinut sloj koji leži na tankoj podlozi.'],
  vezivno: ['vezivno', 'Stanice su razmaknute, a prostor ispunjava međustanična tvar s vlaknima.'],
  misicno: ['mišićno', 'Prugasto skeletno vlakno ima mnogo jezgara uz rub i pravilno poredane niti.'],
  zivcano: ['živčano', 'Neuron prima podražaje kratkim izdancima, a šalje ih dugim.'],
}
function Tkiva() {
  const [b, setB] = useState(null)
  const okvir = (k, x, y, crtez) => <g key={k} transform={`translate(${x} ${y})`} onClick={() => setB(k)} style={{ cursor: 'pointer' }}>
    <rect width="190" height="116" rx="12" fill="#1d0b14" stroke={b === k ? T : '#3b2030'} strokeWidth="3" />{crtez}</g>
  return <div>
    <svg viewBox="0 0 400 252" role="img" aria-label="Shematski prikaz epitelnoga, vezivnoga, mišićnoga i živčanoga tkiva">
      {okvir('epitelno', 4, 4, <>{n(7, i => <g key={i}><rect x={11 + i * 24} y="26" width="23" height="56" rx="4" fill={TR} stroke={R} strokeWidth="2" /><circle cx={22 + i * 24} cy="62" r="6" fill="#fecdd3" /></g>)}<path d="M10 88h170" stroke={S} strokeWidth="5" /></>)}
      {okvir('vezivno', 206, 4, <>{n(6, i => <path key={i} d={`M8 ${18 + i * 16}q45 ${i % 2 ? 18 : -14} 88 0t86 2`} fill="none" stroke={ZU} strokeOpacity=".55" strokeWidth="3" />)}{[[34, 34], [100, 56], [152, 28], [62, 88], [138, 92]].map(([x, y]) => <g key={x}><path d={`M${x - 16} ${y}q16-14 32 0q-16 14-32 0z`} fill={R} /><circle cx={x} cy={y} r="4" fill={TR} /></g>)}</>)}
      {okvir('misicno', 4, 130, <>{n(3, i => <g key={i}><rect x="10" y={14 + i * 32} width="170" height="26" rx="10" fill={TR} stroke={R} strokeWidth="2" />{n(18, j => <path key={j} d={`M${20 + j * 8.8} ${17 + i * 32}v20`} stroke="#fecdd3" strokeOpacity=".5" strokeWidth="3" />)}{[40, 100, 150].map(x => <ellipse key={x} cx={x + i * 6} cy={17 + i * 32} rx="8" ry="3.5" fill="#fff" />)}</g>)}</>)}
      {okvir('zivcano', 206, 130, <g stroke={P} strokeWidth="4" fill="none" strokeLinecap="round"><path d="M44 58 20 30M44 58 14 62M44 58 24 92M44 58l8-36M20 30l-6-12M24 92l-10 8" /><path d="M56 58h92M148 58l22-18M148 58l26 2M148 58l20 24" /><circle cx="46" cy="58" r="16" fill="#0c4a6e" /><circle cx="46" cy="58" r="5" fill="#fff" stroke="none" />{n(4, i => <rect key={i} x={68 + i * 20} y="52" width="15" height="12" rx="5" fill="#e0f2fe" stroke="none" />)}</g>)}
    </svg>
    <Odabir stavke={TKIVA} b={b} setB={setB} />
  </div>
}

function Kocka() {
  const [a, setA] = useState(2)
  const [rez, setRez] = useState(false)
  const k = rez ? a : 1, P1 = 6 * a * a, V = a ** 3, Puk = P1 * k
  const j = 26, d = rez ? 5 : 0, kut = 0.5
  const kocke = []
  // Od stražnjih prema prednjima, da se prednje iscrtaju preko njih.
  for (let z = k - 1; z >= 0; z--) for (let y = k - 1; y >= 0; y--) for (let x = 0; x < k; x++) kocke.push([x, y, z])
  const br = j * a / k, korak = br + d
  const sir = (k - 1) * korak * (1 + kut) + br * (1 + kut)
  return <div className={s.kocka}>
    <svg viewBox="0 0 220 210" role="img" aria-label={rez ? `${k ** 3} kockica brida 1` : `Kocka brida ${a}`}>
      <g transform={`translate(${110 - sir / 2} ${105 - sir / 2 + ((k - 1) * korak + br) * kut})`}>
        {kocke.filter(([x, y, z]) => z === 0 || y === 0 || x === k - 1).map(([x, y, z]) => {
          const X = x * korak + z * korak * kut, Y = y * korak - z * korak * kut, h = br * kut
          return <g key={`${x}-${y}-${z}`} stroke="#04181b" strokeWidth="1.5" strokeLinejoin="round">
            <path d={`M${X} ${Y}h${br}v${br}h${-br}z`} fill={T} /><path d={`M${X} ${Y}l${h} ${-h}h${br}l${-h} ${h}z`} fill="#99f6e4" /><path d={`M${X + br} ${Y}l${h} ${-h}v${br}l${-h} ${h}z`} fill="#0f766e" /></g> })}
      </g>
    </svg>
    <div>
      <label>Brid: <b>{a}</b><input type="range" min="1" max="4" value={a} onChange={e => setA(+e.target.value)} aria-label="Duljina brida" /></label>
      <div className={s.gumbi}><button type="button" aria-pressed={rez} disabled={a === 1} onClick={() => setRez(!rez)}>{rez && a > 1 ? 'Spoji u jednu kocku' : 'Razreži na jedinične'}</button></div>
      <dl aria-live="polite"><dt>Površina</dt><dd>{Puk}</dd><dt>Volumen</dt><dd>{V}</dd><dt>P : V</dt><dd className={s.omjer}>{(Puk / V).toLocaleString('hr-HR')} : 1</dd></dl>
      <div className={s.stupac} aria-hidden="true"><i style={{ width: `${100 * Puk / V / 6}%` }} /></div>
    </div>
  </div>
}

export const SLIKE = { zoom: Zoom, list: List, tkiva: Tkiva, kocka: Kocka }
