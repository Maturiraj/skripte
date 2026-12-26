'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'
import { T as Tekst } from '../../lekcija/Tekst'

// Autorski shematski crteži. Boje: tirkizna odabrano, zelena biljka, žuta razlika ili zajednički predak.
const Z = '#4ade80', TZ = '#15803d', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', B = '#e2e8f0', TLO = '#04181b'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const natpis = (x, y, t, boja = B, sidro = 'start', w) => <text key={t + x + y} x={x} y={y} textAnchor={sidro} fontSize="16" fontWeight={w} fill={boja}>{t}</text>

/* ---------- Ugniježđene kategorije ---------- */
const RAZINE = [
  ['domena', 'eukarioti', 'hrast lužnjak', 'Stanice imaju jezgru.'],
  ['carstvo', 'životinje', 'medonosna pčela', 'Heterotrofni su i višestanični, a stanice nemaju stijenku.'],
  ['koljeno', 'svitkoglavci', 'zelembać', 'U razvoju imaju svitak.'],
  ['razred', 'sisavci', 'dobri dupin', 'Imaju dlaku i mliječne žlijezde.'],
  ['red', 'zvijeri', 'mrki medvjed', 'Imaju naglašene očnjake i zube za rezanje mesa.'],
  ['porodica', 'psi', 'lisica', 'Hodaju na prstima, imaju izduženu njušku i pandže koje se ne uvlače.'],
  ['rod', 'Canis', 'zlatni čagalj', 'Vrlo su slične građe i blisko srodni.'],
  ['vrsta', 'Canis lupus', 'vuk', 'Međusobno se razmnožavaju i imaju plodno potomstvo.'],
]
function Kategorije() {
  const [i, setI] = useState(0)
  const [kat, ime, , opis] = RAZINE[i], jos = RAZINE.slice(i).map(r => r[2]), van = RAZINE.slice(0, i).map(r => r[2])
  return <div>
    <svg viewBox="0 0 400 312" role="img" aria-label={`Osam okvira jedan u drugom, od domene do vrste. Istaknuto: ${kat} ${ime}.`}>
      <rect width="400" height="312" rx="14" fill={TLO} />
      {RAZINE.map(([k, v, org], j) => { const u = j >= i
        return <g key={k} opacity={u ? 1 : .45}>
          <rect x={6 + j * 6} y={6 + j * 31} width={388 - j * 12} height={300 - j * 36} rx="10" fill={u ? '#0b3a38' : '#0a2024'} stroke={j === i ? T : '#3f6b6b'} strokeWidth={j === i ? 4 : 1.5} />
          {natpis(16 + j * 6, 28 + j * 31, `${k}: ${v}`, j === i ? T : B, 'start', j === i ? 700 : 400)}
          {natpis(384 - j * 6, 28 + j * 31, org, ZU, 'end')}</g> })}
    </svg>
    <div className={s.kocka} style={{ display: 'block' }}>
      <label>Kategorija: <b>{kat}</b><input type="range" min="0" max="7" value={i} onChange={e => setI(+e.target.value)} aria-label="Sistematska kategorija" aria-valuetext={`${kat} ${ime}`} /></label>
    </div>
    <p className={s.opis} aria-live="polite"><strong>{kat}: <Tekst>{i > 5 ? `*${ime}*` : ime}</Tekst>.</strong> {opis} {jos.length > 1 ? `Od osam prikazanih vrsta ovamo pripada njih ${jos.length}.` : 'Ovamo pripada samo vuk.'}{van.length > 0 && ` Izvan skupine: ${van.join(', ')}.`}</p>
  </div>
}

/* ---------- Dihotomski ključ ---------- */
const KLJUC = {
  1: [['Listovi su iglice.', 2], ['Listovi su plošni i široki.', 4]],
  2: [['Iglice rastu u čupercima po dvije.', 'bor'], ['Iglice rastu pojedinačno.', 3]],
  3: [['Iglice su plosnate, s dvije bijele pruge na donjoj strani.', 'jela'], ['Iglice su četverobridne i oštre.', 'smreka']],
  4: [['List je sastavljen od više listića.', 5], ['List je jednostavan.', 6]],
  5: [['Listići izlaze iz jedne točke, kao prsti dlana.', 'kesten'], ['Listići su poredani uz zajedničku os, kao pero.', 'jasen']],
  6: [['Plojka je duboko urezana u režnjeve.', 7], ['Plojka nije urezana u režnjeve.', 8]],
  7: [['Režnjevi su zaobljeni.', 'luznjak'], ['Režnjevi su šiljasti i raspoređeni kao prsti.', 'mlijec']],
  8: [['Rub je dvostruko nazubljen.', 'grab'], ['Rub je gotovo cjelovit, blago valovit.', 'bukva']],
}
const VRSTE = {
  luznjak: ['hrast lužnjak', 'Quercus robur', [1, 1, 0, 0]], jela: ['obična jela', 'Abies alba', [0, 1, 0]], grab: ['obični grab', 'Carpinus betulus', [1, 1, 1, 0]],
  jasen: ['poljski jasen', 'Fraxinus angustifolia', [1, 0, 1]], bor: ['crni bor', 'Pinus nigra', [0, 0]], mlijec: ['javor mliječ', 'Acer platanoides', [1, 1, 0, 1]],
  smreka: ['obična smreka', 'Picea abies', [0, 1, 1]], bukva: ['obična bukva', 'Fagus sylvatica', [1, 1, 1, 1]], kesten: ['divlji kesten', 'Aesculus hippocastanum', [1, 0, 0]],
}
// Obris jednostavnoga lista: t ide od baze (0) do vrha (1), a sirina(t) je polovica širine.
const obris = (sirina, k = 160) => {
  const t = n(k + 1, i => i / k), tocka = (x, z) => `${(200 + z * sirina(x)).toFixed(1)} ${(190 - 160 * x).toFixed(1)}`
  return 'M' + [...t.map(x => tocka(x, 1)), ...t.reverse().map(x => tocka(x, -1))].join('L') + 'Z'
}
const zub = x => x - Math.floor(x)
const jajast = t => Math.sin(Math.PI * t ** .85) ** .8
const LIST = { fill: TZ, stroke: Z, strokeWidth: 3, strokeLinejoin: 'round' }, ZILA = { fill: 'none', stroke: '#bbf7d0', strokeWidth: 2.5, strokeLinecap: 'round' }
const zile = (k, d) => <path d={'M200 212V38' + n(k, i => `M200 ${176 - i * 120 / k}l${d(i)} -24M200 ${176 - i * 120 / k}l${-d(i)} -24`).join('')} {...ZILA} />
const listic = (x, y, kut, l, w, k) => <g key={k} transform={`translate(${x} ${y}) rotate(${kut})`}><path d={`M0 0C${-w} ${-l * .4} ${-w} ${-l * .75} 0 ${-l}C${w} ${-l * .75} ${w} ${-l * .4} 0 0Z`} {...LIST} /><path d={`M0 0V${-l * .85}`} {...ZILA} /></g>
const polar = (kut, r) => `${(200 + r * Math.sin(kut * Math.PI / 180)).toFixed(1)} ${(150 - r * Math.cos(kut * Math.PI / 180)).toFixed(1)}`
const POLA = [[7, 88], [13, 90], [18, 62], [25, 44], [32, 66], [36, 94], [44, 92], [50, 122], [57, 92], [66, 90], [70, 62], [78, 42], [86, 60], [92, 78], [100, 72], [108, 94], [118, 66], [135, 50], [160, 30]]
const grancica = <path d="M40 150H270" stroke="#92643a" strokeWidth="9" strokeLinecap="round" />
const CRTEZ = {
  luznjak: <><path d={obris(t => 62 * Math.sin(Math.PI * t ** 1.45) ** .7 * (1 + .27 * Math.sin(2 * Math.PI * 5 * t - 1.2)) + (t < .06 ? 9 * (1 - t / .06) : 0))} {...LIST} />{zile(5, i => 26 + i * 3)}</>,
  grab: <><path d={obris(t => 54 * jajast(t) + (t > .04 && t < .97 ? 8 * (1 - zub(t * 9)) + 4 * (1 - zub(t * 27)) : 0), 324)} {...LIST} />{zile(8, i => 40 - Math.abs(i - 3) * 4)}</>,
  bukva: <><path d={obris(t => 60 * jajast(t) + 1.8 * Math.sin(2 * Math.PI * 7 * t))} {...LIST} />{zile(6, i => 42 - Math.abs(i - 2) * 5)}</>,
  mlijec: <><path d={'M' + [`200 32`, ...POLA.map(([k, r]) => polar(k, r)), '200 140', ...[...POLA].reverse().map(([k, r]) => polar(-k, r))].join('L') + 'Z'} {...LIST} /><path d={'M200 214V46' + [50, -50, 108, -108].map(k => `M200 142L${polar(k, Math.abs(k) > 90 ? 74 : 100)}`).join('')} {...ZILA} /></>,
  kesten: <><path d="M200 214V128" {...ZILA} strokeWidth="5" />{[-108, 108, -72, 72, -36, 36, 0].map((k, i) => listic(200, 130, k, 66 + i * 5, 21, k))}</>,
  jasen: <><path d="M200 216V70" {...ZILA} strokeWidth="5" />{n(4, i => [-1, 1].map(z => listic(200, 186 - i * 34, z * 62, 74 - i * 4, 14, z * (i + 1))))}{listic(200, 74, 0, 56, 14, 'v')}</>,
  bor: <>{grancica}{n(6, i => [-1, 1].map(z => <g key={i * z + '-' + z} stroke={Z} strokeWidth="3.5" strokeLinecap="round"><path d={`M${62 + i * 36} ${150 + z * 4}l16 ${z * 72}M${62 + i * 36} ${150 + z * 4}l30 ${z * 66}`} /><circle cx={62 + i * 36} cy={150 + z * 5} r="5" fill="#92643a" stroke="none" /></g>))}
    <circle cx="340" cy="120" r="46" fill="#0b2a2d" stroke={S} strokeWidth="2" /><path d="M334 156 322 88M338 156l20-66" stroke={Z} strokeWidth="6" strokeLinecap="round" /><path d="M336 160v-16" stroke="#92643a" strokeWidth="11" strokeLinecap="round" /></>,
  jela: <>{grancica}{n(15, i => <path key={i} d={`M${52 + i * 15} 146v-44M${52 + i * 15} 154v44`} stroke={Z} strokeWidth="6" strokeLinecap="round" />)}
    <circle cx="340" cy="120" r="46" fill="#0b2a2d" stroke={S} strokeWidth="2" /><rect x="322" y="84" width="36" height="72" rx="16" fill={TZ} stroke={Z} strokeWidth="3" /><path d="M333 95v50M347 95v50" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></>,
  smreka: <>{grancica}{n(17, i => <path key={i} d={`M${50 + i * 13} 146l12-34M${50 + i * 13} 154l12 34`} stroke={Z} strokeWidth="4" />)}
    <circle cx="340" cy="120" r="46" fill="#0b2a2d" stroke={S} strokeWidth="2" /><path d="M340 88 366 120 340 152 314 120z" fill={TZ} stroke={Z} strokeWidth="4" /></>,
}
const UVECANO = { bor: 'čuperak', jela: 'donja strana', smreka: 'presjek iglice' }

function Kljuc() {
  const [nalaz, setNalaz] = useState('luznjak')
  const [put, setPut] = useState([])
  const imena = Object.keys(VRSTE), broj = imena.indexOf(nalaz) + 1
  const tragovi = []
  let korak = 1
  for (const o of put) { tragovi.push(korak + 'ab'[o]); korak = KLJUC[korak][o][1] }
  const kraj = typeof korak === 'string', tocan = VRSTE[nalaz][2]
  const krivi = put.findIndex((o, i) => o !== tocan[i])
  return <div>
    <div className={s.gumbi} role="group" aria-label="Odabir nalaza">{imena.map((k, i) => <button key={k} type="button" aria-pressed={k === nalaz} aria-label={`Nalaz ${i + 1}`} onClick={() => { setNalaz(k); setPut([]) }}>{i + 1}</button>)}</div>
    <svg viewBox="0 0 400 230" role="img" aria-label={`Crtež nalaza ${broj}: ${tocan.map((o, i) => { let k = 1; for (const x of tocan.slice(0, i)) k = KLJUC[k][x][1]; return KLJUC[k][o][0] }).join(' ')}`}>
      <rect width="400" height="230" rx="14" fill={TLO} />{CRTEZ[nalaz]}
      {UVECANO[nalaz] && natpis(340, 190, UVECANO[nalaz], S, 'middle')}{natpis(16, 28, `nalaz ${broj}`, T, 'start', 700)}
    </svg>
    <div aria-live="polite">
      {kraj ? <p className={s.opis}><strong>Ključ daje: {VRSTE[korak][0]} (<i>{VRSTE[korak][1]}</i>).</strong> Put: {tragovi.join(' → ')}. {krivi < 0 ? 'Obilježja se podudaraju s crtežom.' : `Ne podudara se s crtežom. Vrati se na korak ${tragovi[krivi].slice(0, -1)} i ponovno usporedi obje tvrdnje.`}</p>
        : <p className={s.opis}><strong>Korak {korak}.</strong> Koja tvrdnja vrijedi za ovaj nalaz?{tragovi.length > 0 && ` Dosadašnji put: ${tragovi.join(' → ')}.`}</p>}
    </div>
    <div className={s.gumbi}>
      {!kraj && KLJUC[korak].map(([t], o) => <button key={korak + t} type="button" style={{ textAlign: 'left' }} onClick={() => setPut([...put, o])}><b>{korak}{'ab'[o]}</b> {t}</button>)}
      <button type="button" disabled={!put.length} onClick={() => setPut(put.slice(0, -1))}>‹ korak natrag</button>
    </div>
  </div>
}

/* ---------- Tri domene ---------- */
const DOMENE = {
  bakterije: ['bakterije', 'Prokarioti. Većina ima stijenku s peptidoglikanom. Prvo se odvajaju od grane koja vodi do arheja i eukariota.'],
  arheje: ['arheje', 'Prokarioti bez peptidoglikana. S eukariotima dijele mlađega zajedničkog pretka nego s bakterijama.'],
  protisti: ['protisti', 'Eukarioti s više razdvojenih grana. Neke su bliže biljkama, a druge gljivama i životinjama, pa protisti nisu jedna cjelovita razvojna skupina.'],
  biljke: ['biljke', 'Eukarioti s celuloznom stijenkom i kloroplastima. Najbliži su srodnici zelenim algama.'],
  gljive: ['gljive', 'Eukarioti sa stijenkom od hitina. Srodnije su životinjama nego biljkama.'],
  zivotinje: ['životinje', 'Višestanični eukarioti bez stanične stijenke. Od prikazanih su im carstava najsrodnije gljive.'],
}
function Domene() {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 320" role="img" aria-label="Stablo života: prvo se odvajaju bakterije, zatim arheje, a eukarioti se granaju na protiste, biljke, gljive i životinje.">
      <rect width="400" height="320" rx="14" fill={TLO} /><rect x="112" y="108" width="280" height="204" rx="12" fill="#0b2a2d" />
      <g fill="none" stroke={S} strokeWidth="4" strokeLinejoin="round">
        <path d="M8 104H30M30 36V170M30 170H80M80 84V206M80 206H130M130 132V234M130 180H175M175 160V188M130 234H200M200 234V262M200 262H240M240 236V286" />
        <path d="M280 36H30M280 84H80M280 132H130M280 160H175M280 188H175M200 234V212H280M280 236H240M280 286H240" />
      </g>
      {b && <path d={{ bakterije: 'M30 36H280', arheje: 'M80 84H280', protisti: 'M130 132H280M175 160H280M200 234V212H280', biljke: 'M175 188H280', gljive: 'M240 236H280', zivotinje: 'M240 286H280' }[b]} fill="none" stroke={T} strokeWidth="7" />}
      {[['bakterije', 41], ['arheje', 89], ['protisti', 137], ['protisti', 165], ['biljke', 193], ['protisti', 217], ['gljive', 241], ['zivotinje', 291]].map(([k, y]) =>
        <g key={k + y} onClick={() => setB(k)} style={{ cursor: 'pointer' }}>{natpis(290, y, DOMENE[k][0], b === k ? T : B, 'start', b === k ? 700 : 400)}</g>)}
      {natpis(122, 302, 'eukarioti', P)}{natpis(100, 28, 'prokarioti', P)}{natpis(100, 76, 'prokarioti', P)}
      <circle cx="30" cy="104" r="8" fill={ZU} />{natpis(12, 264, 'zajednički', ZU)}{natpis(12, 284, 'predak svih', ZU)}<circle cx="20" cy="236" r="8" fill={ZU} />
    </svg>
    <div className={s.gumbi}>{Object.entries(DOMENE).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} onClick={() => setB(k)}>{ime}</button>)}</div>
    <p className={s.opis} aria-live="polite">{b ? <><strong>{DOMENE[b][0]}.</strong> {DOMENE[b][1]}</> : 'Odaberi skupinu.'}</p>
  </div>
}

/* ---------- Čitanje stabla ---------- */
const VRHOVI = { paklara: 'paklara', pastrva: 'pastrva', dazdevnjak: 'daždevnjak', vuk: 'vuk', golub: 'golub', zelembac: 'zelembać' }
const STABLO = { A: ['paklara', 'B'], B: ['pastrva', 'C'], C: ['dazdevnjak', 'D'], D: ['vuk', 'E'], E: ['golub', 'zelembac'] }
const X = { A: 30, B: 80, C: 130, D: 180, E: 230 }, KRAJ = 288
const OBILJEZJA = { 1: 'čeljusti', 2: 'četiri noge', 3: 'jaje s ovojnicama (amnion)', 4: 'dlaka i mliječne žlijezde', 5: 'perje' }
const potomci = k => STABLO[k] ? STABLO[k].flatMap(potomci) : [k]
const mrca = (a, b) => Object.keys(STABLO).reverse().find(c => potomci(c).includes(a) && potomci(c).includes(b))

function Stablo({ bezNaziva }) {
  const [par, setPar] = useState(['dazdevnjak', 'vuk'])
  const [okr, setOkr] = useState({})
  const djeca = k => okr[k] ? [...STABLO[k]].reverse() : STABLO[k]
  const red = k => STABLO[k] ? djeca(k).flatMap(red) : [k]
  const niz = red('A'), y = k => STABLO[k] ? (y(STABLO[k][0]) + y(STABLO[k][1])) / 2 : 32 + niz.indexOf(k) * 46
  const cvor = !bezNaziva && par.length === 2 ? mrca(...par) : null
  const istaknut = k => cvor && k !== cvor && potomci(cvor).includes(potomci(k)[0]) && par.some(p => potomci(k).includes(p))
  const grana = (r, k) => `M${X[r]} ${y(r)}V${y(k)}H${X[k] || KRAJ}`
  const veze = Object.entries(STABLO).flatMap(([r, d]) => d.map(k => [r, k]))
  const biraj = k => setPar(par.includes(k) ? par.filter(x => x !== k) : [...par.slice(-1), k])
  const mjesto = { 1: [55, y('B')], 2: [105, y('C')], 3: [155, y('D')], 4: [258, y('vuk')], 5: [260, y('golub')] }
  return <div>
    <svg viewBox="0 0 400 290" role="img" aria-label={bezNaziva ? 'Stablo šest kralježnjaka s pet brojeva na granama. Redom se odvajaju paklara, pastrva, daždevnjak i vuk, a posljednji se razdvajaju golub i zelembać.' : `Stablo šest kralježnjaka. Redoslijed imena odozgo: ${niz.map(k => VRHOVI[k]).join(', ')}.${cvor ? ` Istaknut je najbliži zajednički predak: ${par.map(k => VRHOVI[k]).join(' i ')}.` : ''}`}>
      <rect width="400" height="290" rx="14" fill={TLO} />
      <g fill="none" stroke={S} strokeWidth="4" strokeLinejoin="round"><path d={`M8 ${y('A')}H${X.A}`} />{veze.map(([r, k]) => <path key={k} d={grana(r, k)} />)}</g>
      {veze.filter(([, k]) => istaknut(k)).map(([r, k]) => <path key={k} d={grana(r, k)} fill="none" stroke={ZU} strokeWidth="7" strokeLinejoin="round" />)}
      {niz.map(k => <g key={k} onClick={bezNaziva ? undefined : () => biraj(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>{natpis(KRAJ + 8, y(k) + 5, VRHOVI[k], !bezNaziva && par.includes(k) ? ZU : B, 'start', !bezNaziva && par.includes(k) ? 700 : 400)}</g>)}
      {cvor && <circle cx={X[cvor]} cy={y(cvor)} r="10" fill={ZU} stroke={TLO} strokeWidth="3" />}
      {Object.entries(mjesto).map(([b, [x, v]]) => <g key={b} data-oznaka={b}><circle cx={x} cy={v} r="13" fill="#fff" stroke={TLO} strokeWidth="3" /><text x={x} y={v + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{b}</text></g>)}
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi} role="group" aria-label="Odabir dviju vrsta">{Object.entries(VRHOVI).map(([k, ime]) => <button key={k} type="button" aria-pressed={par.includes(k)} onClick={() => biraj(k)}>{ime}</button>)}</div>
      <div className={s.gumbi}><button type="button" disabled={!cvor} onClick={() => setOkr({ ...okr, [cvor]: !okr[cvor] })}>Okreni grane u žutom čvoru</button></div>
      <p className={s.opis} aria-live="polite">{cvor
        ? <><strong>{par.map(k => VRHOVI[k]).join(' i ')}:</strong> najbliži zajednički predak je žuti čvor. Od njega potječu {red(cvor).map(k => VRHOVI[k]).join(', ')}.</>
        : 'Odaberi dvije vrste.'}</p>
      <p>Pojava obilježja: {Object.entries(OBILJEZJA).map(([b, t]) => `${b} ${t}`).join(' · ')}</p>
    </>}
  </div>
}

/* ---------- Slijed citokroma c ---------- */
// Položaji 41–60 zreloga proteina (bez početnoga metionina), UniProt. Broj razlika odnosi se na cijeli protein.
const SLIJED = {
  covjek: ['čovjek', 'GQAPGYSYTAANKNKGIIWG'], rezus: ['rezus-majmun', 'GQAPGYSYTAANKNKGITWG'], konj: ['konj', 'GQAPGFTYTDANKNKGITWK'],
  govedo: ['govedo', 'GQAPGFSYTDANKNKGITWG'], kokos: ['kokoš', 'GQAEGFSYTDANKNKGITWG'], tuna: ['tuna', 'GQAEGYSYTDANKSKGIVWN'],
}
const UKUPNO = {
  covjek: { rezus: 1, konj: 12, govedo: 10, kokos: 13, tuna: 20 }, rezus: { konj: 11, govedo: 9, kokos: 12, tuna: 20 },
  konj: { govedo: 3, kokos: 11, tuna: 18 }, govedo: { kokos: 9, tuna: 16 }, kokos: { tuna: 16 },
}
function Slijed() {
  const [a, setA] = useState('covjek')
  const [b, setB] = useState('konj')
  const [ia, sa] = SLIJED[a], [ib, sb] = SLIJED[b]
  const razl = [...sa].map((c, i) => c !== sb[i]), k = razl.filter(Boolean).length
  const uk = a === b ? 0 : UKUPNO[a]?.[b] ?? UKUPNO[b][a]
  const niz = (t, y) => [...t].map((c, i) => <g key={i}><rect x={11 + i * 19} y={y} width="17" height="28" rx="4" fill={razl[i] ? ZU : '#12343a'} /><text x={19.5 + i * 19} y={y + 20} textAnchor="middle" fontSize="16" fontWeight="700" fontFamily="monospace" fill={razl[i] ? TLO : B}>{c}</text></g>)
  const izbor = (v, set, ime) => <label>{ime} <select value={v} onChange={e => set(e.target.value)} style={{ minHeight: 44, font: 'inherit', fontSize: 16, padding: '6px 10px', borderRadius: 10, background: TLO, color: B, border: `1px solid ${S}` }}>{Object.entries(SLIJED).map(([q, [t]]) => <option key={q} value={q}>{t}</option>)}</select></label>
  return <div>
    <svg viewBox="0 0 400 190" role="img" aria-label={`Dvadeset aminokiselina citokroma c, ${ia} i ${ib}. Broj različitih mjesta u odsječku: ${k}.`}>
      <rect width="400" height="190" rx="14" fill={TLO} />
      {natpis(12, 26, ia, T, 'start', 700)}{niz(sa, 36)}
      {razl.map((r, i) => r ? <path key={i} d={`M${19.5 + i * 19} 68v20`} stroke={ZU} strokeWidth="3" /> : <path key={i} d={`M${19.5 + i * 19} 74v8`} stroke={S} strokeWidth="2" />)}
      {niz(sb, 92)}{natpis(12, 140, ib, T, 'start', 700)}
      {natpis(12, 174, `odsječak: ${k}`, ZU)}{natpis(388, 174, `cijeli protein: ${uk}`, B, 'end')}
    </svg>
    <div className={s.gumbi}>{izbor(a, setA, 'Prva vrsta')}{izbor(b, setB, 'Druga vrsta')}</div>
    <p className={s.opis} aria-live="polite">{a === b ? 'Odaberi dvije različite vrste.' : <>Broj razlika u odsječku: <strong>{k}</strong>, u cijelom proteinu: <strong>{uk}</strong>. Kratak odsječak može dati drukčiji poredak od cijeloga proteina, zato se uspoređuje što duži slijed.</>}</p>
  </div>
}

export default { kategorije: Kategorije, kljuc: Kljuc, domene: Domene, stablo: Stablo, slijed: Slijed }
