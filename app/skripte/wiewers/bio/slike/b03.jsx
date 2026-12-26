'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži za B03. Boje kao u ../slike.jsx.
const Z = '#4ade80', R = '#fb7185', TR = '#9f1239', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', TA = '#04181b', LJ = '#c4b5fd'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))

function Opis({ stavke, b, setB }) {
  return <>
    <div className={s.gumbi}>{Object.entries(stavke).map(([k, [ime]]) =>
      <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
    <p className={s.opis} aria-live="polite">{stavke[b] ? <><strong>{stavke[b][0]}.</strong> {stavke[b][1]}</> : 'Odaberi broj.'}</p>
  </>
}

// mjesta: broj -> [x oznake, y oznake, x cilja, y cilja]
function Oznake({ mjesta, b, setB }) {
  return Object.entries(mjesta).map(([k, [x, y, cx, cy]]) =>
    <g key={k} data-oznaka={k} onClick={setB && (() => setB(k))} style={setB && { cursor: 'pointer' }}>
      <path d={`M${x} ${y}L${cx} ${cy}`} stroke="#fff" strokeWidth="2" /><circle cx={cx} cy={cy} r="4" fill="#fff" stroke={TA} strokeWidth="1.5" />
      <circle cx={x} cy={y} r="13" fill={b === k ? T : '#fff'} stroke={TA} strokeWidth="3" />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TA}>{k}</text></g>)
}

const BAKTERIJA = {
  1: ['kapsula', 'Sluzavi ovoj izvan stijenke. Pomaže prianjanju i štiti od isušivanja i fagocitoze. Nemaju je sve bakterije.'],
  2: ['stanična stijenka', 'U većine je bakterija od mureina (peptidoglikana). Daje oblik i sprečava pucanje stanice.'],
  3: ['stanična membrana', 'Nadzire izmjenu tvari. Na njoj se u aerobnih bakterija stvara najveći dio ATP-a.'],
  4: ['nukleoid', 'Područje citoplazme s kružnom molekulom DNA. Nema ovojnice.'],
  5: ['plazmid', 'Mala dodatna kružna DNA. Može nositi gen koji je koristan u posebnim uvjetima.'],
  6: ['ribosom', 'Mjesto sinteze proteina. Manji je od ribosoma u citoplazmi eukariota.'],
  7: ['bič', 'Okreće se poput propelera i pokreće stanicu.'],
  8: ['pili', 'Kratki proteinski izdanci za prianjanje. Posebni pili sudjeluju u prijenosu plazmida.'],
}
const B_MJESTA = { 1: [36, 34, 66, 62], 2: [130, 22, 130, 63], 3: [262, 22, 262, 73], 4: [170, 150, 170, 122], 5: [262, 152, 250, 128], 6: [98, 166, 98, 147], 7: [364, 78, 356, 132], 8: [210, 224, 210, 200] }

function Bakterija({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 240" role="img" aria-label="Shema štapićaste bakterije s osam označenih dijelova">
      <rect width="400" height="240" rx="14" fill={TA} />
      {n(9, i => <path key={i} d={`M${76 + i * 26} 60l${i % 2 ? 5 : -4}-18M${76 + i * 26} 180l${i % 2 ? 5 : -4} 18`} stroke={S} strokeWidth="3" strokeLinecap="round" />)}
      <path d="M314 120q14-24 28 0t28 0 24 0" fill="none" stroke={T} strokeWidth="5" strokeLinecap="round" />
      <rect x="28" y="50" width="286" height="140" rx="70" fill="#1e3a4a" stroke={S} strokeOpacity=".5" strokeWidth="2" />
      <rect x="40" y="63" width="262" height="114" rx="57" fill="#0b2f33" stroke={Z} strokeWidth="7" />
      <rect x="50" y="73" width="242" height="94" rx="47" fill="#0d3b40" stroke={ZU} strokeWidth="4" />
      <path d="M126 112c10-26 34-8 46-18s34 2 26 16 18 22-4 28-26-10-40-2-40-4-28-24zM140 116q16-14 28 0t26-2" fill="none" stroke={P} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="250" cy="116" r="12" fill="none" stroke={P} strokeWidth="4" />
      {[[74, 104], [84, 126], [98, 138], [102, 96], [116, 150], [214, 92], [222, 148], [274, 108], [232, 88], [68, 140], [196, 154], [272, 138]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="4" fill={R} />)}
      <Oznake mjesta={B_MJESTA} b={b} setB={bezNaziva ? undefined : setB} />
    </svg>
    {!bezNaziva && <Opis stavke={BAKTERIJA} b={b} setB={setB} />}
  </div>
}

const DIJELOVI = {
  1: ['stanična stijenka', 'Celulozna i čvrsta. Daje oblik i ne dopušta da stanica pukne kad primi vodu.'],
  2: ['stanična membrana', 'Granica žive stanice. Nadzire što ulazi i izlazi i prima signale.'],
  3: ['jezgra', 'Čuva DNA. Kroz pore ovojnice izlazi mRNA, uputa za sintezu proteina.'],
  4: ['kloroplast', 'Tilakoidi s klorofilom hvataju svjetlost. Ovdje nastaje šećer.'],
  5: ['središnja vakuola', 'Pohranjuje vodu, ione i otpadne tvari. Pritiskom na stijenku održava čvrstoću.'],
  6: ['mitohondrij', 'Nabrana unutarnja membrana velika je površina za stvaranje ATP-a.'],
  7: ['Golgijevo tijelo', 'Dorađuje i razvrstava proteine i lipide te ih šalje u mjehurićima.'],
  8: ['hrapava endoplazmatska mrežica', 'Ribosomi na njoj sintetiziraju proteine za izlučivanje, membrane i lizosome.'],
  9: ['lizosom', 'Mjehurić s probavnim enzimima. Razgrađuje čestice i dotrajale organele.'],
  10: ['centrosom', 'Dva centriola pod pravim kutom. Od njega se pružaju mikrotubuli.'],
}
const ST_MJESTA = {
  biljna: { 1: [142, 46, 142, 12], 2: [50, 166, 27, 166], 3: [66, 92, 82, 104], 4: [252, 238, 220, 238], 5: [255, 145, 285, 145], 6: [330, 52, 304, 52], 7: [122, 206, 94, 214], 8: [156, 116, 138, 100] },
  zivotinjska: { 2: [40, 66, 58, 58], 3: [140, 130, 156, 142], 6: [322, 84, 296, 88], 7: [330, 180, 292, 180], 8: [240, 126, 217, 126], 9: [226, 240, 204, 222], 10: [206, 40, 222, 60] },
}
const mito = (x, y, k = 0) => <g key={'m' + x} transform={`translate(${x} ${y}) rotate(${k})`}><ellipse rx="27" ry="14" fill={TR} stroke={R} strokeWidth="3" /><path d="M-19 0l5-7 5 14 6-15 6 15 6-14 6 9" fill="none" stroke="#fecdd3" strokeWidth="2.5" strokeLinejoin="round" /></g>
const kloro = (x, y, k = 0) => <g key={'k' + x} transform={`translate(${x} ${y}) rotate(${k})`}><ellipse rx="26" ry="14" fill="#14532d" stroke={Z} strokeWidth="3" />{[-14, 0, 14].map(a => n(3, j => <rect key={a + '-' + j} x={a - 5} y={-7 + j * 5} width="10" height="3.5" rx="1.5" fill={Z} />))}</g>
const jezgra = (x, y) => <><circle cx={x} cy={y} r="40" fill="#312e81" stroke={LJ} strokeWidth="4" strokeDasharray="16 4" /><circle cx={x + 12} cy={y - 14} r="9" fill={LJ} />
  {[50, 60].map(r => <g key={r}><path d={`M${x + r * .57} ${y - r * .82}A${r} ${r} 0 0 1 ${x + r * .57} ${y + r * .82}`} fill="none" stroke={P} strokeWidth="5" strokeLinecap="round" />{n(6, i => <circle key={i} cx={x + (r + 4) * Math.cos(-.85 + i * .34)} cy={y + (r + 4) * Math.sin(-.85 + i * .34)} r="2.5" fill="#fff" />)}</g>)}</>
const golgi = (x, y) => <g>{n(4, i => <path key={i} d={`M${x - 24 + i * 3} ${y - 14 + i * 9}q${24 - i * 3} 10 ${48 - i * 6} 0`} fill="none" stroke={ZU} strokeWidth="5" strokeLinecap="round" />)}<circle cx={x + 32} cy={y - 14} r="5" fill={ZU} /><circle cx={x - 28} cy={y + 14} r="5" fill={ZU} /></g>

function Stanica({ bezNaziva }) {
  const [vrsta, setVrsta] = useState('biljna')
  const [b, setB] = useState(null)
  const mjesta = ST_MJESTA[vrsta], biljka = vrsta === 'biljna'
  return <div>
    {!bezNaziva && <div className={s.gumbi} role="group" aria-label="Vrsta stanice">
      {[['biljna', 'Biljna stanica'], ['zivotinjska', 'Životinjska stanica']].map(([k, ime]) => <button key={k} type="button" aria-pressed={vrsta === k} onClick={() => { setVrsta(k); if (!ST_MJESTA[k][b]) setB(null) }}>{ime}</button>)}</div>}
    <svg viewBox="0 0 400 280" role="img" aria-label={`Shema ${biljka ? 'biljne' : 'životinjske'} stanice s označenim dijelovima`}>
      {biljka ? <>
        <rect x="7" y="7" width="386" height="266" rx="22" fill="#0b2f22" stroke={Z} strokeWidth="11" />
        <rect x="27" y="25" width="348" height="230" rx="14" fill="#0d3b33" stroke={ZU} strokeWidth="3" />
        <rect x="180" y="80" width="156" height="128" rx="42" fill="#0c4a6e" stroke={P} strokeWidth="4" />
        {jezgra(82, 104)}{golgi(74, 212)}{mito(294, 52)}{mito(150, 238, -10)}{kloro(206, 52)}{kloro(212, 236)}{kloro(320, 234)}{kloro(357, 140, 90)}
      </> : <>
        <path d="M60 56C120 4 210 14 280 26s110 60 104 124-60 108-150 114S50 268 24 200 20 90 60 56z" fill="#2a0f1b" stroke={ZU} strokeWidth="4" />
        {jezgra(156, 130)}{golgi(290, 182)}{mito(290, 88, -12)}{mito(98, 218, 12)}{mito(62, 130, 80)}
        {[[204, 222], [170, 232], [232, 204]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="11" fill="#581c87" stroke={LJ} strokeWidth="3" />{[[-4, -3], [4, -1], [-1, 5]].map(([a, c]) => <circle key={a} cx={x + a} cy={y + c} r="1.8" fill="#fff" />)}</g>)}
        <g fill={T} stroke={TA} strokeWidth="1.5"><rect x="218" y="54" width="22" height="9" rx="2" /><rect x="243" y="50" width="9" height="22" rx="2" /></g>
      </>}
      <Oznake mjesta={mjesta} b={b} setB={bezNaziva ? undefined : setB} />
    </svg>
    {!bezNaziva && <Opis stavke={Object.fromEntries(Object.keys(mjesta).map(k => [k, DIJELOVI[k]]))} b={b} setB={setB} />}
  </div>
}

const KORACI = [
  ['Prijepis u jezgri', 'Prema genu nastaje mRNA i kroz poru izlazi u citoplazmu.', 66, 118],
  ['Sinteza na ribosomu', 'Ribosom na hrapavoj endoplazmatskoj mrežici povezuje aminokiseline prema uputi iz mRNA.', 132, 88],
  ['Unutar mrežice', 'Protein ulazi u šupljinu mrežice i savija se u pravilan oblik.', 158, 118],
  ['Prvi mjehurić', 'Od mrežice se odvaja mjehurić i nosi protein prema Golgijevu tijelu.', 208, 118],
  ['Golgijevo tijelo', 'Protein se dorađuje i razvrstava prema odredištu.', 262, 118],
  ['Drugi mjehurić', 'Mjehurić putuje uz niti citoskeleta do stanične membrane. Prijevoz troši ATP.', 318, 118],
  ['Izlučivanje', 'Membrana mjehurića spaja se sa staničnom membranom, a protein izlazi iz stanice.', 378, 118],
]
function Put() {
  const [i, setI] = useState(0)
  const [ime, opis, x, y] = KORACI[i]
  return <div>
    <svg viewBox="0 0 400 240" role="img" aria-label={`Put proteina, ${i + 1}. korak: ${ime}`}>
      <rect width="400" height="240" rx="14" fill={TA} /><path d="M0 14a14 14 0 0 1 14-14h334v240H14a14 14 0 0 1-14-14z" fill="#1a1030" />
      <path d={i === 6 ? 'M348 0v98q-22 20 0 40v102' : 'M348 0v240'} fill="none" stroke={ZU} strokeWidth="5" />
      <circle cx="60" cy="118" r="44" fill="#312e81" stroke={LJ} strokeWidth="4" strokeDasharray="16 4" />
      <path d="M38 96q12 12 0 22t0 22M50 96q-12 12 0 22t0 22" fill="none" stroke={P} strokeWidth="3" />
      {i <= 1 && <path d={i === 0 ? 'M60 104q8-8 14 0t14 0' : 'M112 76q8-8 14 0t14 0 14 0'} fill="none" stroke={R} strokeWidth="4" strokeLinecap="round" />}
      <path d="M140 60v116a18 18 0 0 0 36 0V60a18 18 0 0 0-36 0z" fill="#0c4a6e" stroke={P} strokeWidth="4" />
      {n(5, k => <g key={k} fill="#fff"><circle cx="133" cy={66 + k * 28} r="5" /><circle cx="183" cy={66 + k * 28} r="5" /></g>)}
      {n(4, k => <path key={k} d={`M${242 + k * 13} 78q14 40 0 80`} fill="none" stroke={ZU} strokeWidth="6" strokeLinecap="round" />)}
      {(i === 3 || i === 5) && <circle cx={x} cy={y} r="17" fill="#1e293b" stroke={i === 3 ? P : ZU} strokeWidth="4" />}
      {i > 0 && <path d={`M${x - 8} ${y}q4-10 8 0t8 0`} fill="none" stroke={T} strokeWidth="6" strokeLinecap="round" />}
      <g fontSize="15" fill="#e2e8f0" textAnchor="middle"><text x="60" y="222">jezgra</text><text x="158" y="222">mrežica</text><text x="262" y="222">Golgijevo tijelo</text><text x="374" y="30">van</text></g>
    </svg>
    <p className={s.opis} aria-live="polite"><strong>{i + 1}. {ime}.</strong> {opis}</p>
    <div className={s.gumbi}>
      <button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>Prethodni korak</button>
      <button type="button" disabled={i === KORACI.length - 1} onClick={() => setI(i + 1)}>Sljedeći korak</button>
    </div>
  </div>
}

const ULOGE = {
  kretanje: ['kretanje', 'Trepetljike usklađeno udaraju i pokreću stanicu.', 'kostur i mišići'],
  hranjenje: ['uzimanje hrane', 'Trepetljike u usnom žlijebu tjeraju bakterije do staničnih usta.', 'usta i ždrijelo'],
  probava: ['probava', 'U hranidbenim mjehurićima enzimi iz lizosoma razgrađuju hranu.', 'želudac i tanko crijevo'],
  ostatci: ['izbacivanje ostataka', 'Neprobavljeni ostatci izlaze kroz stanični izmetni otvor (citopig).', 'završni dio crijeva'],
  voda: ['izbacivanje viška vode', 'Kanalići skupljaju vodu, a stežljivi mjehurić je istiskuje van.', 'bubrezi i mokraćni sustav'],
  upravljanje: ['upravljanje', 'Velika jezgra upravlja svakodnevnim radom stanice, a mala služi spolnom procesu.', 'živčani i hormonski sustav, ali samo po tome što usklađuju rad cjeline'],
}
function Papucica() {
  const [b, setB] = useState('voda')
  const a = k => ({ opacity: b === k ? 1 : .38 })
  return <div>
    <svg viewBox="0 0 400 220" role="img" aria-label={`Shema papučice, istaknuto: ${ULOGE[b][0]}`}>
      <rect width="400" height="220" rx="14" fill={TA} />
      <g style={a('kretanje')} stroke={T} strokeWidth="3" strokeLinecap="round">{n(44, i => { const t = i * Math.PI / 22, c = Math.cos(t), q = Math.sin(t)
        return <path key={i} d={`M${200 + 172 * c} ${110 + 76 * q}L${(200 + 187 * c - 5).toFixed(1)} ${(110 + 92 * q).toFixed(1)}`} /> })}</g>
      <ellipse cx="200" cy="110" rx="172" ry="76" fill="#12343b" stroke={ZU} strokeWidth="4" />
      <g style={a('hranjenje')}><path d="M150 184Q178 150 214 140" fill="none" stroke={R} strokeWidth="13" strokeLinecap="round" /><circle cx="218" cy="138" r="9" fill={R} />{[[140, 200], [156, 178], [178, 160]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill="#fff" />)}</g>
      <g style={a('probava')}>{[[252, 142], [286, 122], [262, 78], [150, 122]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="14" fill="#5b3f28" stroke={ZU} strokeWidth="3" /><circle cx={x - 4} cy={y - 3} r="3" fill="#fff" /><circle cx={x + 4} cy={y + 4} r="3" fill="#fff" /></g>)}</g>
      <g style={a('ostatci')}><path d="M300 156l14 20" stroke={S} strokeWidth="9" strokeLinecap="round" /><circle cx="322" cy="190" r="4" fill={S} /><circle cx="332" cy="198" r="3" fill={S} /></g>
      <g style={a('voda')}>{[[92, 104], [328, 104]].map(([x, y]) => <g key={x} stroke={P} strokeWidth="4" strokeLinecap="round">{n(8, i => <path key={i} d={`M${x + 16 * Math.cos(i * Math.PI / 4)} ${y + 16 * Math.sin(i * Math.PI / 4)}L${x + 29 * Math.cos(i * Math.PI / 4)} ${y + 29 * Math.sin(i * Math.PI / 4)}`} />)}<circle cx={x} cy={y} r="13" fill="#0c4a6e" /></g>)}</g>
      <g style={a('upravljanje')}><ellipse cx="200" cy="92" rx="38" ry="20" fill="#312e81" stroke={LJ} strokeWidth="4" /><circle cx="200" cy="120" r="8" fill={LJ} /></g>
    </svg>
    <div className={s.gumbi}>{Object.entries(ULOGE).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} onClick={() => setB(k)}>{ime}</button>)}</div>
    <p className={s.opis} aria-live="polite">{ULOGE[b][1]} <strong>U čovjeka sličnu zadaću imaju:</strong> {ULOGE[b][2]}.</p>
  </div>
}

// [naziv, veličina u nm, prikaz]
const PREDMETI = [['molekula vode', .3, '0,3 nm'], ['molekula glukoze', 1, '1 nm'], ['molekula hemoglobina', 5, '5 nm'], ['ribosom', 25, '25 nm'], ['bakterija', 2000, '2 µm'], ['eritrocit čovjeka', 8000, '8 µm'], ['jajna stanica čovjeka', 100000, '100 µm']]
const hr = x => x.toLocaleString('hr-HR', { maximumSignificantDigits: 3, maximumFractionDigits: 9, useGrouping: 'always' }).replace(/\./g, ' ')
const mjera = mm => mm >= 1000 ? `${hr(mm / 1000)} m` : mm >= .1 ? `${hr(mm)} mm` : mm >= 1e-4 ? `${hr(mm * 1e3)} µm` : `${hr(mm * 1e6)} nm`
function Povecanje() {
  const [p, setP] = useState(5)
  const [e, setE] = useState(3)
  const [ime, nm, prikaz] = PREDMETI[p], M = 10 ** e, mm = nm * M / 1e6, w = mm * 3.4, vece = mm > 100
  const poruka = vece ? 'Slika je šira od ravnala od 100 mm, pa vidiš samo njezin dio.' : mm < .1 ? 'Slika je manja od 0,1 mm, pa je golim okom ne možeš razabrati.' : mm < 1 ? 'Sliku možeš uočiti, ali je premala za točno mjerenje ravnalom.' : 'Sliku možeš izmjeriti ravnalom.'
  return <div>
    <svg viewBox="0 0 400 210" role="img" aria-label={`${ime} povećana ${hr(M)} puta široka je ${mjera(mm)}`}>
      <defs><clipPath id="b03-okvir"><rect x="30" y="10" width="362" height="134" /></clipPath></defs>
      <rect width="400" height="210" rx="14" fill={TA} />
      <g clipPath="url(#b03-okvir)">{vece ? <><path d="M30 77q0-61 60-61h310v122H90q-60 0-60-61z" fill="#0f766e" stroke={T} strokeWidth="4" /></>
        : <ellipse cx={30 + w / 2} cy="77" rx={Math.max(w / 2, .4)} ry={Math.max(Math.min(w / 2, 62), .4)} fill="#0f766e" stroke={T} strokeWidth={Math.min(4, w / 8)} />}</g>
      <path d="M30 152h340" stroke="#fff" strokeWidth="2" />{n(21, i => <path key={i} d={`M${30 + i * 17} 152v${i % 2 ? 7 : 13}`} stroke="#fff" strokeWidth="2" />)}
      <g fontSize="15" fill="#e2e8f0" textAnchor="middle">{[0, 20, 40, 60, 80, 100].map(x => <text key={x} x={30 + x * 3.4} y="184">{x}</text>)}<text x="200" y="203">milimetri na slici</text></g>
    </svg>
    <div className={s.gumbi} role="group" aria-label="Što povećavaš">{PREDMETI.map(([x], i) => <button key={x} type="button" aria-pressed={p === i} onClick={() => setP(i)}>{x}</button>)}</div>
    <div className={s.kocka} style={{ gridTemplateColumns: '1fr' }}>
      <label>Povećanje: <b>{hr(M)} ×</b><input type="range" min="0" max="6" value={e} onChange={x => setE(+x.target.value)} aria-label="Povećanje" aria-valuetext={`${hr(M)} puta`} /></label>
      <dl aria-live="polite"><dt>Stvarna veličina</dt><dd>oko {prikaz}</dd><dt>Veličina slike</dt><dd>{prikaz} · {hr(M)} = {mjera(mm)}</dd></dl>
    </div>
    <p className={s.opis}>{poruka}{e > 3 ? ' Ovoliko korisno povećanje ne daje svjetlosni mikroskop.' : ''}</p>
  </div>
}

// 1 mm na slici = 4,6 jedinica crteža.
function Mjerenje() {
  const mm = x => 16 + x * 4.6
  const red = (y, granice) => granice.slice(1).map((g, i) => {
    const a = Math.max(0, mm(granice[i])), b = Math.min(400, mm(g)), glavna = y === 74 && i === 1
    return <g key={y + '-' + i}><rect x={a} y={y} width={b - a} height="54" fill={glavna ? '#14532d' : '#0b2a26'} stroke={glavna ? ZU : Z} strokeWidth="3" />
      <circle cx={a + (b - a) * (y === 132 && i ? .15 : .7)} cy={y + 42} r="7" fill={LJ} /></g> })
  return <svg viewBox="0 0 400 246" role="img" aria-label="Slika pokožice luka s ravnalom u milimetrima. Srednja stanica ide od 10. do 70. milimetra, a crta mjerila od 50. do 70. milimetra i označava 50 mikrometara.">
    <rect width="400" height="246" rx="14" fill={TA} />
    {red(16, [-10, 32, 92])}{red(74, [-10, 10, 70, 92])}{red(132, [-10, 25, 92])}
    <rect x={mm(44)} y="138" width={mm(76) - mm(44)} height="42" rx="6" fill={TA} /><path d={`M${mm(50)} 170H${mm(70)}m0-6v12M${mm(50)} 164v12`} stroke="#fff" strokeWidth="4" /><text x={mm(60)} y="158" textAnchor="middle" fontSize="16" fill="#fff">50 µm</text>
    <path d={Array.from({ length: 81 }, (_, i) => `M${mm(i)} 204v${i % 10 ? i % 5 ? 6 : 10 : 15}`).join('') + `M${mm(0)} 204H${mm(80)}`} stroke="#fff" strokeWidth="1.5" />
    {Array.from({ length: 9 }, (_, i) => <text key={i} x={i ? mm(i * 10) : 4} y="236" textAnchor={i ? 'middle' : 'start'} fontSize="14" fill="#fff">{i ? i * 10 : '0 mm'}</text>)}
  </svg>
}

export default { bakterija: Bakterija, stanica: Stanica, put: Put, papucica: Papucica, povecanje: Povecanje, mjerenje: Mjerenje }
