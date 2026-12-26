'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Boje baza: A zelena, T ružičasta, U ljubičasta, G žuta, C plava.
const T = '#2dd4bf', S = '#94a3b8', TAMNA = '#04181b', STARI = '#fbbf24', NOVI = '#38bdf8', POC = '#fb7185', LIG = '#4ade80', POL = '#c4b5fd', HEL = '#fb923c'
const BOJA = { A: '#4ade80', T: '#fb7185', U: '#c4b5fd', G: '#fbbf24', C: '#38bdf8' }
const PAR = { A: 'T', T: 'A', G: 'C', C: 'G' }
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))

const Broj = ({ k, x, y, b, setB }) => <g data-oznaka={k} onClick={setB && (() => setB(k))} style={setB && { cursor: 'pointer' }}>
  <circle cx={x} cy={y} r="13" fill={b === k ? T : '#fff'} stroke={TAMNA} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TAMNA}>{k}</text></g>

const DIJELOVI = {
  1: ['Fosfatna skupina', 'Sa šećerom gradi kostur. Nosi negativan naboj, pa se DNA dobro veže uz pozitivne histone.'],
  2: ['Deoksiriboza', 'Šećer s pet ugljikovih atoma. Za nju su vezani fosfatna skupina i baza. U RNA je na njezinu mjestu riboza.'],
  3: ['Dušična baza', 'Redoslijed baza je uputa. Purini (A, G) su veći, a pirimidini (T, C) manji, pa su svi parovi jednako široki.'],
  4: ['Vodikove veze', 'Dvije u paru A–T, tri u paru G–C. Drže lance zajedno, a helikaza ih može prekinuti.'],
  5: ['3′-kraj', 'Kraj sa slobodnom –OH skupinom. Samo se ovdje mogu dodavati novi nukleotidi. Drugi lanac ovdje ima 5′-kraj.'],
}

function Lanci({ bezNaziva }) {
  const [b, setB] = useState(null)
  const red = ['A', 'C', 'G', 'T'], Y = i => 70 + i * 62, sir = x => (x === 'A' || x === 'G' ? 62 : 44)
  const klik = bezNaziva ? undefined : setB
  return <div>
    <svg viewBox="0 0 400 320" role="img" aria-label="Shematski odsječak dvolančane DNA s četiri para baza i pet označenih dijelova">
      <rect width="400" height="320" rx="14" fill={TAMNA} />
      <path d={`M80 ${Y(0) - 31}V${Y(3)}M320 ${Y(0)}V${Y(3) + 31}`} stroke={S} strokeWidth="5" />
      {red.map((x, i) => { const y = Y(i), d = PAR[x], l = sir(x), r = sir(d), veza = x === 'A' || x === 'T' ? [-6, 6] : [-9, 0, 9]
        return <g key={x}>
          <path d={`M80 ${y}H110M290 ${y}H320`} stroke={S} strokeWidth="4" />
          <rect x="106" y={y - 16} width={l} height="32" rx="6" fill={BOJA[x]} /><rect x={294 - r} y={y - 16} width={r} height="32" rx="6" fill={BOJA[d]} />
          {veza.map(v => <path key={v} d={`M${108 + l} ${y + v}H${292 - r}`} stroke="#fff" strokeWidth="2.5" strokeDasharray="5 4" />)}
          <text x={106 + l / 2} y={y + 6} textAnchor="middle" fontSize="18" fontWeight="700" fill={TAMNA}>{x}</text><text x={294 - r / 2} y={y + 6} textAnchor="middle" fontSize="18" fontWeight="700" fill={TAMNA}>{d}</text>
          <path d={`M80 ${y - 17}l17 12-6 19H69l-6-19z`} fill="#0f766e" stroke={T} strokeWidth="2.5" /><path d={`M320 ${y + 17}l17-12-6-19h-22l-6 19z`} fill="#0f766e" stroke={T} strokeWidth="2.5" />
          <circle cx="80" cy={y - 31} r="10" fill="#fde68a" /><circle cx="320" cy={y + 31} r="10" fill="#fde68a" /></g> })}
      <g fontSize="17" fontWeight="700" fill="#fff" textAnchor="middle"><text x="80" y="22">5′</text><text x="320" y="49">OH</text><text x="348" y="49">3′</text><text x="80" y="289">OH</text>{!bezNaziva && <text x="80" y="309">3′</text>}<text x="320" y="312">5′</text></g>
      <g stroke="#fff" strokeWidth="1.5"><path d="M42 101H70M42 132H64" /><path d="M200 38V58" /></g>
      <Broj k="1" x={32} y={101} b={b} setB={klik} /><Broj k="2" x={32} y={134} b={b} setB={klik} /><Broj k="4" x={200} y={28} b={b} setB={klik} />
      <path d="M137 296V272" stroke="#fff" strokeWidth="1.5" /><Broj k="3" x={137} y={300} b={b} setB={klik} /><Broj k="5" x={36} y={284} b={b} setB={klik} /><path d="M48 284H64" stroke="#fff" strokeWidth="1.5" />
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi}>{Object.entries(DIJELOVI).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
      <p className={s.opis} aria-live="polite">{b ? <><strong>{DIJELOVI[b][0]}.</strong> {DIJELOVI[b][1]}</> : 'Odaberi broj.'}</p></>}
  </div>
}

const KALUP = 'TACGCATTG'
function Slaganje() {
  const [rna, setRna] = useState(false)
  const [k, setK] = useState(0)
  const [krivo, setKrivo] = useState(null)
  const par = x => (rna && x === 'A' ? 'U' : PAR[x])
  const gotovo = k === KALUP.length, X = i => 33 + i * 38
  const kreni = r => { setRna(r); setK(0); setKrivo(null) }
  const dodaj = x => { if (x === par(KALUP[k])) { setK(k + 1); setKrivo(null) } else setKrivo(x) }
  const slozeno = [...KALUP].slice(0, k).map(par).join('')
  const poruka = gotovo ? <><strong>Gotovo:</strong> 5′-{slozeno}-3′. Pet parova s dvjema i četiri para s trima vezama: 5 · 2 + 4 · 3 = 22 vodikove veze.</>
    : krivo ? <><strong>{krivo} ne odgovara.</strong> Nasuprot {KALUP[k]} pristaje samo jedna baza. {rna && krivo === 'T' ? 'RNA nema timin.' : 'Purin se sparuje s određenim pirimidinom.'}</>
      : k ? <><strong>{slozeno}</strong> · Novi nukleotid dolazi na 3′-kraj. Na redu je baza nasuprot {KALUP[k]}.</> : <>Kalup čitaš od 3′ prema 5′, a novi lanac raste od 5′ prema 3′. Počni nasuprot T.</>
  return <div>
    <div className={s.gumbi}><button type="button" aria-pressed={!rna} onClick={() => kreni(false)}>novi lanac DNA</button><button type="button" aria-pressed={rna} onClick={() => kreni(true)}>RNA</button></div>
    <svg viewBox="0 0 400 200" role="img" aria-label={`Kalup 3′-${KALUP}-5′. Složeno: ${k ? `5′-${slozeno}` : 'još ništa'}`}>
      <rect width="400" height="200" rx="14" fill={TAMNA} />
      <text x="200" y="20" textAnchor="middle" fontSize="14" fill="#cbd5e1">kalup (stari lanac DNA)</text><text x="200" y="190" textAnchor="middle" fontSize="14" fill="#cbd5e1">{rna ? 'RNA' : 'novi lanac DNA'}</text>
      <path d="M31 40H369" stroke={STARI} strokeWidth="7" />{k > 0 && <path d={`M31 163H${X(k - 1) + 32}`} stroke={rna ? POL : NOVI} strokeWidth="7" />}
      <g fontSize="16" fontWeight="700" fill="#fff" textAnchor="middle"><text x="15" y="46">3′</text><text x="385" y="46">5′</text><text x="15" y="169">5′</text>{k > 0 && <text x={gotovo ? 385 : X(k) + 16} y={gotovo ? 169 : 147}>3′</text>}</g>
      {[...KALUP].map((x, i) => { const d = par(x), v = x === 'A' || x === 'T' ? [-6, 6] : [-9, 0, 9], ima = i < k
        return <g key={i} fontSize="17" fontWeight="700" textAnchor="middle">
          <rect x={X(i)} y="43" width="32" height="38" rx="5" fill={BOJA[x]} /><text x={X(i) + 16} y="68" fill={TAMNA}>{x}</text>
          {ima ? <>{v.map(q => <path key={q} d={`M${X(i) + 16 + q} 84V119`} stroke="#fff" strokeWidth="2.5" strokeDasharray="5 4" />)}<rect x={X(i)} y="122" width="32" height="38" rx="5" fill={BOJA[d]} /><text x={X(i) + 16} y="147" fill={TAMNA}>{d}</text></>
            : <rect x={X(i) + 1} y="123" width="30" height="36" rx="5" fill="none" stroke={i === k ? '#fff' : '#334155'} strokeWidth="2" strokeDasharray="4 4" />}</g> })}
    </svg>
    <div className={s.gumbi}>{['A', rna ? 'U' : 'T', 'G', 'C', ...(rna ? ['T'] : [])].map(x => <button key={x} type="button" disabled={gotovo} aria-label={`Dodaj ${x}`} onClick={() => dodaj(x)}>{x}</button>)}
      <button type="button" disabled={!k && !krivo} onClick={() => kreni(rna)}>ispočetka</button></div>
    <p className={s.opis} aria-live="polite">{poruka}</p>
  </div>
}

const val = (x0, x1, y, a, f, k) => 'M' + n(41, i => `${x0 + (x1 - x0) * i / 40} ${y + a * Math.sin(i / 40 * f * Math.PI * 2 + k)}`).join('L')
const nukleosom = (x, y, r = 15) => <g key={`${x}-${y}`}><circle cx={x} cy={y} r={r} fill={POC} /><ellipse cx={x} cy={y - r * .35} rx={r + 3} ry={r * .45} fill="none" stroke={T} strokeWidth={r / 4} /><ellipse cx={x} cy={y + r * .4} rx={r + 3} ry={r * .45} fill="none" stroke={T} strokeWidth={r / 4} /></g>
const krak = (x, k) => <path key={x + '-' + k} d={`M${x} 34C${x + 14 * k} 34 ${x + 14 * k} 84 ${x + 3 * k} 92C${x + 14 * k} 100 ${x + 14 * k} 166 ${x} 166C${x - 14 * k} 166 ${x - 14 * k} 104 ${x - 5 * k} 92C${x - 14 * k} 82 ${x - 14 * k} 34 ${x} 34z`} fill="#9f1239" stroke={POC} strokeWidth="4" />
const PAKIRANJE = [
  ['dvostruka uzvojnica', 'širina oko 2 nm', 'gola DNA, dva komplementarna lanca', 'Redoslijed baza je uputa, a gen je jedan odsječak te molekule.', <g key="a" fill="none" strokeWidth="6">
    {n(15, i => { const t = (i + 1) / 16, q = 26 * Math.sin(t * 2 * Math.PI * 2); return <path key={i} d={`M${14 + 172 * t} ${100 - q}V${100 + q}`} stroke={S} strokeWidth="3" /> })}<path d={val(14, 186, 100, 26, 2, 0)} stroke={T} /><path d={val(14, 186, 100, -26, 2, 0)} stroke={NOVI} /></g>],
  ['nukleosomi', 'širina oko 11 nm', 'DNA omotana oko skupina od osam histona', 'Pozitivno nabijeni histoni drže negativno nabijenu DNA.', <g key="b"><path d="M8 112Q30 60 50 94T100 100T150 96T192 82" fill="none" stroke={T} strokeWidth="5" />{nukleosom(46, 92, 20)}{nukleosom(102, 104, 20)}{nukleosom(156, 92, 20)}</g>],
  ['rahli kromatin', 'niti u cijeloj jezgri', 'nizovi nukleosoma u petljama', 'Enzimi mogu doći do gena. Tako je DNA uređena veći dio života stanice.', <g key="c"><circle cx="100" cy="100" r="80" fill="#0b2a3a" stroke={S} strokeWidth="4" strokeDasharray="16 5" /><g fill="none" strokeWidth="4" strokeLinecap="round"><path d="M44 84q22-42 44-8t36-14 28 26-34 22" stroke={POC} /><path d="M40 118q26-26 40 6t38-6 34 14-28 24" stroke={T} /><path d="M66 154q10-28 28-8t28-2M88 40q24 4 40 20" stroke={STARI} /></g></g>],
  ['zbijeni kromosom, jedna molekula DNA', 'duljina nekoliko µm', 'petlje kromatina gusto složene uz proteine', 'Takav je kromosom u diobi nakon razdvajanja kromatida.', <g key="d">{krak(100, 1)}</g>],
  ['kromosom nakon replikacije', 'duljina nekoliko µm', 'dvije sestrinske kromatide spojene u centromeri', 'Dvije jednake molekule DNA. U mitozi svaka odlazi u svoju stanicu.', <g key="e">{krak(84, -1)}{krak(116, 1)}<ellipse cx="100" cy="92" rx="15" ry="8" fill={STARI} /></g>],
]
function Pakiranje() {
  const [i, setI] = useState(0)
  const [ime, velicina, gradja, znacenje, crtez] = PAKIRANJE[i]
  return <div className={s.zoom}>
    <svg viewBox="0 0 200 200" role="img" aria-label={`${ime}: ${gradja}`}>
      <defs><clipPath id="b21-okular"><circle cx="100" cy="100" r="92" /></clipPath></defs>
      <circle cx="100" cy="100" r="92" fill={TAMNA} /><g clipPath="url(#b21-okular)" key={i} className={s.uplov}>{crtez}</g><circle cx="100" cy="100" r="94" fill="none" stroke={T} strokeWidth="5" />
    </svg>
    <div>
      <div aria-live="polite"><p className={s.redni}>{i + 1}. od {PAKIRANJE.length}</p><p className={s.ime}>{ime}</p>
        <dl><dt>Veličina</dt><dd>{velicina}</dd><dt>Građa</dt><dd>{gradja}</dd><dt>Značenje</dt><dd>{znacenje}</dd></dl></div>
      <input type="range" min="0" max={PAKIRANJE.length - 1} value={i} onChange={e => setI(+e.target.value)} aria-label="Stupanj pakiranja DNA" aria-valuetext={ime} />
      <div className={s.gumbi}><button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>‹ natrag</button><button type="button" disabled={i === PAKIRANJE.length - 1} onClick={() => setI(i + 1)}>dalje ›</button></div>
    </div>
  </div>
}

// Rašlje se otvaraju udesno. Gornji kalup ide 3′ → 5′ slijeva nadesno, pa vodeći lanac raste prema rašljama.
const KORACI = [
  ['Dvostruka uzvojnica', 'Lanci su spareni i antiparalelni. Baze su okrenute prema unutra, pa se kalup još ne može čitati.'],
  ['Helikaza razdvaja lance', 'Uz potrošnju ATP-a prekida vodikove veze. Kostur obaju lanaca ostaje cijel.'],
  ['Nastaju početnice', 'Primaza slaže kratke odsječke RNA. Oni daju slobodan 3′-kraj, bez kojega DNA-polimeraza ne može početi.'],
  ['DNA-polimeraza slaže nove lance', 'Oba rastu 5′ → 3′. Gore je to prema rašljama, a dolje od njih. Dolje je nastao prvi Okazakijev ulomak.'],
  ['Rašlje se otvaraju dalje', 'Vodeći lanac samo se produljuje. Na donjem kalupu otvorio se nov dio, pa treba nova početnica.'],
  ['Nastaje drugi ulomak', 'Polimeraza ga produljuje dok ne stigne do početnice prvoga ulomka.'],
  ['Početnica se zamjenjuje', 'RNA između ulomaka uklonjena je, a na njezino mjesto ugrađeni su DNA-nukleotidi. U kosturu je ostao prekid.'],
  ['Ligaza spaja ulomke', 'Fosfodiesterska veza zatvara prekid. Preostale dvije početnice poslije će se zamijeniti na isti način.'],
]
const kuglica = (x, y) => <ellipse cx={x} cy={y} rx="15" ry="22" fill={POL} fillOpacity=".55" stroke={POL} strokeWidth="3" />
function Raslje({ bezNaziva }) {
  const [stanje, setK] = useState(0)
  const k = bezNaziva ? 7 : stanje
  const F = k === 0 ? 0 : k < 4 ? 180 : 310, kraj = F - 50
  const novi = (x0, x1, y, boja) => <path d={`M${x0} ${y}H${x1}`} stroke={boja} strokeWidth="8" />
  const strelica = (x, y, d) => <path d={`M${x} ${y - 9}l${12 * d} 9 ${-12 * d} 9z`} fill={NOVI} />
  const precke = (x0, x1, y0, y1, boje = [0, 1, 2, 3]) => n(Math.max(0, Math.floor((x1 - x0) / 13)), i => <path key={`${y0}-${x0}-${i}`} d={`M${x0 + 7 + i * 13} ${y0}V${y1}`} stroke={['#4ade80', '#fbbf24', '#fb7185', '#38bdf8'][boje[i % 4]]} strokeOpacity=".7" strokeWidth="3" />)
  const vodeci = k >= 3, ulomak1 = k >= 3, ulomak2 = k >= 5
  return <div>
    <svg viewBox="0 0 400 300" role="img" aria-label={bezNaziva ? 'Replikacijske rašlje s pet označenih dijelova' : `Replikacijske rašlje, korak ${k + 1}: ${KORACI[k][0]}`}>
      <rect width="400" height="300" rx="14" fill={TAMNA} />
      {k === 0 ? precke(30, 372, 132, 168) : precke(F + 14, 372, 132, 168)}
      <g fill="none" stroke={STARI} strokeWidth="8" strokeLinejoin="round">{k === 0 ? <path d="M28 130H372M28 170H372" /> : <><path d={`M372 130H${F}C${F - 25} 130 ${F - 25} 70 ${kraj} 70H28`} /><path d={`M372 170H${F}C${F - 25} 170 ${F - 25} 230 ${kraj} 230H28`} /></>}</g>
      <g fontSize="16" fontWeight="700" fill="#fff" textAnchor="middle"><text x="13" y={k ? 75 : 135}>3′</text><text x="13" y={k ? 235 : 175}>5′</text><text x="387" y="135">5′</text><text x="387" y="175">3′</text>
        {k >= 2 && <text x="13" y="103">5′</text>}{ulomak1 && <text x="13" y="208">3′</text>}</g>
      {k >= 2 && <>{precke(28, vodeci ? kraj : 54, 74, 92)}{novi(28, 54, 96, POC)}</>}
      {vodeci && <>{novi(54, kraj - 6, 96, NOVI)}{strelica(kraj - 6, 96, 1)}{kuglica(kraj - 8, 84)}</>}
      {k >= 2 && <>{precke(ulomak1 ? 28 : 104, k >= 6 ? 260 : 130, 208, 226)}{novi(104, 130, 204, k >= 6 ? NOVI : POC)}</>}
      {ulomak1 && <>{novi(38, 101, 204, NOVI)}{strelica(40, 204, -1)}{k === 3 && kuglica(42, 216)}</>}
      {k >= 4 && <>{k < 6 && precke(ulomak2 ? 134 : 234, 260, 208, 226)}{novi(234, 260, 204, POC)}</>}
      {ulomak2 && <>{novi(k >= 6 ? 130 : 146, 234, 204, NOVI)}{k === 5 && <>{strelica(146, 204, -1)}{kuglica(150, 216)}</>}</>}
      {k === 6 && <path d="M102.5 194v20" stroke="#fff" strokeWidth="2" />}{k === 7 && <>{novi(98, 108, 204, NOVI)}<ellipse cx="103" cy="204" rx="16" ry="12" fill={LIG} fillOpacity=".6" stroke={LIG} strokeWidth="3" /></>}
      {k > 0 && <circle cx={F} cy="150" r="20" fill={HEL} stroke={TAMNA} strokeWidth="3" />}
      {!bezNaziva && <g fontSize="14" fill="#fff">
        {vodeci && <text x="30" y="126">vodeći lanac</text>}{ulomak1 && <text x="30" y="186">zaostajući lanac</text>}
        <text x="200" y="36" textAnchor="middle" fill={STARI}>stari lanci (kalupi)</text>
        {[[HEL, 'helikaza', 14], [POL, 'DNA-polimeraza', 96], [POC, 'početnica', 228], [LIG, 'ligaza', 322]].map(([c, t, x]) => <g key={t}><circle cx={x} cy="277" r="7" fill={c} /><text x={x + 12} y="282">{t}</text></g>)}</g>}
      {bezNaziva && <><g stroke="#fff" strokeWidth="1.5"><path d="M150 100V122M252 40V62M247 200V178M103 192V176" /></g>
        <Broj k="1" x={310} y={150} /><Broj k="2" x={150} y={132} /><Broj k="3" x={252} y={32} /><Broj k="4" x={247} y={172} /><Broj k="5" x={103} y={168} /></>}
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi}><button type="button" disabled={k === 0} onClick={() => setK(k - 1)}>‹ natrag</button>
        <button type="button" onClick={() => setK(k === 7 ? 0 : k + 1)}>{k === 7 ? 'ispočetka' : 'sljedeći korak ›'}</button></div>
      <p className={s.opis} aria-live="polite"><strong>{k + 1}/{KORACI.length} {KORACI[k][0]}.</strong> {KORACI[k][1]}</p></>}
  </div>
}

function Generacije() {
  const [g, setG] = useState(1)
  const broj = 2 ** g, stari = g ? 2 : 1, X = (r, i) => 56 + 330 * (i + .5) / 2 ** r, Y = r => 14 + r * 68
  // Molekule sa starim lancem su prva i posljednja u svakom retku.
  const boje = (r, i) => (r === 0 ? [STARI, STARI] : i === 0 ? [STARI, NOVI] : i === 2 ** r - 1 ? [NOVI, STARI] : [NOVI, NOVI])
  return <div>
    <svg viewBox="0 0 400 270" role="img" aria-label={`Nakon ${g}. replikacije: ${broj} molekula, od toga ${stari} sa starim lancem`}>
      <rect width="400" height="270" rx="14" fill={TAMNA} />
      {n(g + 1, r => n(2 ** r, i => { const x = X(r, i), y = Y(r), [a, b] = boje(r, i)
        return <g key={`${r}-${i}`}>{r > 0 && <path d={`M${X(r - 1, Math.floor(i / 2)) + (i % 2 ? 5 : -5)} ${Y(r - 1) + 42}L${x} ${y - 3}`} stroke={S} strokeWidth="1.5" />}
          <path d={`M${x - 5} ${y}v40`} stroke={a} strokeWidth="6" /><path d={`M${x + 5} ${y}v40`} stroke={b} strokeWidth="6" /><path d={`M${x - 2} ${y + 8}h4M${x - 2} ${y + 20}h4M${x - 2} ${y + 32}h4`} stroke="#fff" strokeWidth="2" /></g> }))}
      <g fontSize="15" fontWeight="700" fill="#cbd5e1">{n(g + 1, r => <text key={r} x="12" y={Y(r) + 26}>{r}.</text>)}</g>
    </svg>
    <div className={s.gumbi}>{n(4, i => <button key={i} type="button" aria-pressed={g === i} aria-label={i ? `Nakon ${i}. replikacije` : 'Početna molekula'} onClick={() => setG(i)}>{i ? `${i}. replikacija` : 'početak'}</button>)}</div>
    <p className={s.opis} aria-live="polite">{g === 0 ? <><strong>Jedna molekula</strong> s dvama starim lancima.</> : <><strong>{broj} {broj === 2 || broj === 4 ? 'molekule' : 'molekula'}.</strong> Stari lanac imaju 2, dakle {(200 / broj).toLocaleString('hr-HR')} %. {g === 1 ? 'Nijedna molekula nije sasvim nova, a nijedna ni sasvim stara.' : `Samo nove lance ${broj - 2 === 2 ? 'imaju 2 molekule' : `ima ${broj - 2} molekula`}. Stari lanci nisu nestali, samo ih je sve manji udio.`}</>}</p>
  </div>
}

export default { lanci: Lanci, slaganje: Slaganje, pakiranje: Pakiranje, raslje: Raslje, generacije: Generacije }
