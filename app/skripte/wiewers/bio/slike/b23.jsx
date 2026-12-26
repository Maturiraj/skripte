'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Ružičasto: kromosomi od majke, plavo: od oca. Primjer ima 2n = 4 (dug i kratak par).
const M = '#fb7185', O = '#38bdf8', T = '#2dd4bf', ZU = '#fbbf24', S = '#94a3b8', ST = '#0b2b33', TAMNO = '#04181b'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const put = t => 'M' + t.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')
const Gumb = ({ on, children, ...r }) => <button type="button" aria-pressed={on} {...r}>{children}</button>

/* ---------- Kromosomi ---------- */
// Kromatida je { b: boja, v: boja vrha nakon krosingovera }. `d` je odmak krakova od centromere, `h` polovica duljine.
const luk = (h, d, c, a, b) => n(13, i => { const u = a + (b - a) * i / 12, q = 2 * u - 1; return [c + d * q * q, h * q] })
function Kromatida({ k, h, d = 0, c = 0 }) {
  return <g fill="none" strokeLinecap="round" strokeWidth="8">
    <path d={put(luk(h, d, c, 0, 1))} stroke={k.b} />
    {k.v && <path d={put(luk(h, d, c, .72, 1))} stroke={k.v} />}
  </g>
}
// Udvostručeni kromosom: dvije sestrinske kromatide spojene u centromeri.
const Dvojni = ({ x, y, h, a, b, kut = 0 }) => <g transform={`translate(${x} ${y}) rotate(${kut})`}>
  <Kromatida k={a} h={h} d={-5} c={-4} /><Kromatida k={b} h={h} d={5} c={4} /><circle r="4.5" fill="#fff" /></g>
// Jednostruki kromosom koji putuje prema polu: centromera ide prva, a krakovi zaostaju.
const Jednostruki = ({ x, y, h, k, smjer = 0, kut = 0 }) => <g transform={`translate(${x} ${y}) rotate(${kut})`}>
  <Kromatida k={k} h={smjer ? h * .8 : h} d={-smjer * 14} /><circle r="4" fill="#fff" /></g>

const Stanica = ({ x, y, rx, ry, biljna }) => biljna
  ? <rect x={x - rx} y={y - ry} width={2 * rx} height={2 * ry} rx="8" fill={ST} stroke="#4ade80" strokeWidth="6" />
  : <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={ST} stroke={T} strokeWidth="4" />
const Jezgra = ({ x, y, r, puca }) => <circle cx={x} cy={y} r={r} fill="#103f49" stroke={S} strokeWidth="3" strokeDasharray={puca ? '10 9' : undefined} />
const Vreteno = ({ r, ys, sredina = 0, centrosomi = true }) => <g stroke={S} strokeWidth="1.8" fill="none" opacity=".85">
  {ys.map(y => <g key={y}><path d={`M${-r} 0Q${-r / 2} ${y} ${-sredina} ${y}`} /><path d={`M${r} 0Q${r / 2} ${y} ${sredina} ${y}`} /></g>)}
  {centrosomi && <><circle cx={-r} r="6" fill={ZU} stroke="none" /><circle cx={r} r="6" fill={ZU} stroke="none" /></>}</g>

// Rahli kromatin: četiri niti, nakon S-faze svaka udvostručena.
const NITI = [[-25, -20, .9, M], [27, -18, .9, O], [-22, 26, .6, O], [22, 27, .6, M]]
const Niti = ({ x, y, dvostruke, k = 1 }) => <g transform={`translate(${x} ${y}) scale(${k})`} fill="none" strokeWidth="3" strokeLinecap="round">
  {NITI.map(([a, b, m, c]) => <g key={c + a} transform={`translate(${a} ${b}) scale(${m})`} stroke={c}>
    <path d="M-22 -8q8 -18 16 -2t14 0t12 -4q8 10 -6 14t-22 4t-10 10q12 8 34 0" />
    {dvostruke && <path d="M-22 -2q8 -18 16 -2t14 0t12 -4q8 10 -6 14t-22 4t-10 10q12 8 34 0" />}</g>)}</g>

const H = 27, K = 15 // polovica duljine dugoga i kratkoga kromosoma
const cM = { b: M }, cO = { b: O }, cMo = { b: M, v: O }, cOm = { b: O, v: M }

const MITOZA = [
  ['Interfaza: G₁', 'Stanica raste i obavlja svoju ulogu. Kromatin je rahao, a svaki kromosom je jedna nit, jedna molekula DNA.', 4, 4, '2n, 2C', 'u stanici'],
  ['Interfaza: G₂', 'S-faza je završila. Svaka je nit udvostručena, ali obje su kopije i dalje u istom kromosomu. Broj kromosoma nije se promijenio.', 4, 8, '2n, 4C', 'u stanici'],
  ['Profaza', 'Kromatin se zbija pa se kromosomi vide. Nastaje diobeno vreteno, a na kraju se jezgrina ovojnica raspada.', 4, 8, '2n, 4C', 'u stanici'],
  ['Metafaza', 'Kromosomi stoje jedan po jedan u središnjoj ravnini. Niti s obaju polova drže svaki kromosom za centromeru.', 4, 8, '2n, 4C', 'u stanici'],
  ['Anafaza', 'Sestrinske kromatide se razdvajaju i putuju na suprotne polove. Svaka je sada samostalan kromosom, pa ih je u stanici privremeno dvostruko više.', 8, 8, '4n, 4C', 'u stanici'],
  ['Telofaza', 'Oko svake skupine nastaje jezgrina ovojnica, a kromosomi se počinju odmatati. Stanica još nije podijeljena.', 4, 4, '2n, 2C', 'u svakoj jezgri'],
  ['Citokineza', '', 4, 4, '2n, 2C', 'u svakoj novoj stanici'],
]
const CITO = {
  z: 'Prsten aktinskih niti steže membranu izvana prema sredini. Nastaje brazda, a zatim dvije stanice jednake nasljedne upute.',
  b: 'Mjehurići iz Golgijeva tijela spajaju se u sredini u staničnu ploču. Ona raste prema van i postaje pregrada s novom staničnom stijenkom.',
}
const MEJOZA = [
  ['Interfaza: G₁', 'Stanica koja će ući u mejozu ima dva homologna para: dug i kratak. U svakom je paru jedan kromosom od majke, a drugi od oca.', 4, 4, '2n, 2C', 'u stanici'],
  ['Interfaza: G₂', 'DNA se udvostručila jednom. To je jedina replikacija prije objiju dioba.', 4, 8, '2n, 4C', 'u stanici'],
  ['Profaza I', 'Homologni kromosomi se sparuju u bivalente. Nesestrinske kromatide izmjenjuju odgovarajuće odsječke, pa neki krajevi mijenjaju boju.', 4, 8, '2n, 4C', 'u stanici'],
  ['Metafaza I', 'U središnjoj ravnini stoje parovi, a ne pojedinačni kromosomi. Svaki se par okreće neovisno o drugome.', 4, 8, '2n, 4C', 'u stanici'],
  ['Anafaza I', 'Razdvajaju se homologni kromosomi. Sestrinske kromatide ostaju spojene, pa broj kromosoma u stanici još nije porastao.', 4, 8, '2n, 4C', 'u stanici'],
  ['Kraj mejoze I', 'Nakon telofaze I i citokineze svaka stanica ima po jedan kromosom iz svakoga para. Broj je prepolovljen, ali svaki kromosom još ima dvije kromatide.', 2, 4, '1n, 2C', 'u svakoj stanici'],
  ['Metafaza II', 'Prije nje nema S-faze. U objema stanicama nastaje novo vreteno, a kromosomi stoje jedan po jedan u ravnini.', 2, 4, '1n, 2C', 'u svakoj stanici'],
  ['Anafaza II', 'Tek se sada razdvajaju sestrinske kromatide. Svaka postaje samostalan kromosom.', 4, 4, '2n, 2C', 'u svakoj stanici'],
  ['Kraj mejoze II', 'Nakon telofaze II i citokineze postoje četiri haploidne stanice. U ovom su primjeru sve četiri različite.', 2, 2, '1n, 1C', 'u svakoj stanici'],
]

function CrtezMitoze({ i, b }) {
  const cen = !b, cijela = <Stanica x={190} y={130} rx={150} ry={112} biljna={b} />
  if (i < 2) return <>{cijela}<Jezgra x={190} y={130} r={72} /><Niti x={190} y={132} dvostruke={i === 1} k={1.05} /></>
  if (i === 2) return <>{cijela}<Jezgra x={190} y={130} r={78} puca /><g transform="translate(190 130)"><Vreteno r={118} ys={[-88, 88]} centrosomi={cen} /></g>
    <Dvojni x={158} y={102} h={H} a={cM} b={cM} kut={-24} /><Dvojni x={218} y={104} h={H} a={cO} b={cO} kut={32} /><Dvojni x={170} y={168} h={K} a={cO} b={cO} kut={50} /><Dvojni x={218} y={166} h={K} a={cM} b={cM} kut={-18} /></>
  if (i === 3) return <>{cijela}<g transform="translate(190 130)"><Vreteno r={122} ys={[-68, -8, 40, 82]} sredina={5} centrosomi={cen} />
    <Dvojni x={0} y={-68} h={H} a={cM} b={cM} /><Dvojni x={0} y={-8} h={H} a={cO} b={cO} /><Dvojni x={0} y={40} h={K} a={cM} b={cM} /><Dvojni x={0} y={80} h={K} a={cO} b={cO} /></g></>
  if (i === 4) return <>{cijela}<g transform="translate(190 130)"><Vreteno r={128} ys={[-60, -12, 30, 66]} sredina={62} centrosomi={cen} />
    {[-1, 1].map(z => <g key={z}><Jednostruki x={z * 62} y={-60} h={H} k={cM} smjer={z} /><Jednostruki x={z * 62} y={-12} h={H} k={cO} smjer={z} /><Jednostruki x={z * 62} y={30} h={K} k={cM} smjer={z} /><Jednostruki x={z * 62} y={66} h={K} k={cO} smjer={z} /></g>)}</g></>
  const jezgre = [100, 280].map(x => <g key={x}><Jezgra x={x} y={130} r={50} /><Niti x={x} y={132} k={.72} /></g>)
  if (i === 5) return <>{cijela}{jezgre}</>
  return b
    ? <>{cijela}{jezgre}{n(9, j => <circle key={j} cx="190" cy={50 + j * 20} r="7" fill={ZU} />)}<path d="M190 48v164" stroke={ZU} strokeWidth="6" /></>
    : <><path d="M190 62C160 6 38 10 38 130S160 254 190 198C220 254 342 250 342 130S220 6 190 62z" fill={ST} stroke={T} strokeWidth="4" /><path d="M190 68v124" stroke={ZU} strokeWidth="5" strokeDasharray="3 7" />{jezgre}</>
}
function CrtezMejoze({ i }) {
  const cijela = <Stanica x={190} y={130} rx={150} ry={112} />, dvije = [98, 282].map(x => <Stanica key={x} x={x} y={130} rx={84} ry={112} />)
  if (i < 2) return <CrtezMitoze i={i} />
  if (i === 2) return <>{cijela}<Jezgra x={190} y={130} r={84} puca />
    <Dvojni x={146} y={106} h={H + 6} a={cM} b={cMo} /><Dvojni x={174} y={106} h={H + 6} a={cOm} b={cO} /><Dvojni x={206} y={166} h={K + 2} a={cO} b={cOm} /><Dvojni x={234} y={166} h={K + 2} a={cMo} b={cM} /></>
  if (i === 3) return <>{cijela}<g transform="translate(190 130)"><Vreteno r={126} ys={[-42, 46]} sredina={18} />
    <Dvojni x={-16} y={-42} h={H + 6} a={cM} b={cMo} /><Dvojni x={16} y={-42} h={H + 6} a={cOm} b={cO} /><Dvojni x={-16} y={46} h={K + 2} a={cO} b={cOm} /><Dvojni x={16} y={46} h={K + 2} a={cMo} b={cM} /></g></>
  if (i === 4) return <>{cijela}<g transform="translate(190 130)"><Vreteno r={132} ys={[-38, 42]} sredina={70} />
    <Dvojni x={-66} y={-38} h={H} a={cM} b={cMo} /><Dvojni x={66} y={-38} h={H} a={cOm} b={cO} /><Dvojni x={-66} y={42} h={K} a={cO} b={cOm} /><Dvojni x={66} y={42} h={K} a={cMo} b={cM} /></g></>
  if (i === 5) return <>{dvije}{[[98, cM, cMo, cO, cOm], [282, cOm, cO, cMo, cM]].map(([x, a, b, c, d]) => <g key={x}><Jezgra x={x} y={130} r={62} /><Dvojni x={x - 16} y={122} h={H} a={a} b={b} kut={-14} /><Dvojni x={x + 24} y={140} h={K} a={c} b={d} kut={20} /></g>)}</>
  const stup = [[98, cM, cMo, cO, cOm], [282, cOm, cO, cMo, cM]]
  if (i === 6) return <>{dvije}{stup.map(([x, a, b, c, d]) => <g key={x} transform={`translate(${x} 130) rotate(90)`}><Vreteno r={92} ys={[-34, 40]} sredina={5} /><Dvojni x={0} y={34} h={H} a={a} b={b} /><Dvojni x={0} y={-36} h={K} a={c} b={d} /></g>)}</>
  if (i === 7) return <>{dvije}{stup.map(([x, a, b, c, d]) => <g key={x} transform={`translate(${x} 130) rotate(90)`}><Vreteno r={98} ys={[-32, 32]} sredina={52} />
    <Jednostruki x={-50} y={32} h={H} k={a} smjer={-1} /><Jednostruki x={50} y={32} h={H} k={b} smjer={1} /><Jednostruki x={-50} y={-34} h={K} k={c} smjer={-1} /><Jednostruki x={50} y={-34} h={K} k={d} smjer={1} /></g>)}</>
  return <>{[[98, 70, cM, cO], [98, 192, cMo, cOm], [282, 70, cOm, cMo], [282, 192, cO, cM]].map(([x, y, a, b]) => <g key={x + '-' + y}><Stanica x={x} y={y} rx={82} ry={54} /><Jezgra x={x} y={y} r={41} /><Jednostruki x={x - 12} y={y} h={24} k={a} kut={-10} /><Jednostruki x={x + 16} y={y + 2} h={13} k={b} kut={16} /></g>)}</>
}

function Faze() {
  const [v, setV] = useState('mitoza'), [i, setI] = useState(0), [b, setB] = useState(false)
  const mit = v === 'mitoza', niz = mit ? MITOZA : MEJOZA, [naziv, opis, kr, dna, zapis, gdje] = niz[i], biljna = mit && b
  const tekst = opis || CITO[biljna ? 'b' : 'z']
  return <div>
    <div className={s.gumbi}>
      {['mitoza', 'mejoza'].map(x => <Gumb key={x} on={v === x} onClick={() => { setV(x); setI(0) }}>{x}</Gumb>)}
      {mit && <Gumb on={b} onClick={() => setB(!b)}>biljna stanica</Gumb>}
    </div>
    <svg viewBox="0 0 380 260" role="img" aria-label={`${v}, ${naziv}, ${gdje}: kromosoma ${kr}, molekula DNA ${dna}`}>
      <rect width="380" height="260" rx="14" fill={TAMNO} />{mit ? <CrtezMitoze i={i} b={biljna} /> : <CrtezMejoze i={i} />}</svg>
    <div className={s.gumbi}>
      <button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>Natrag</button>
      <button type="button" disabled={i === niz.length - 1} onClick={() => setI(i + 1)}>Dalje</button>
    </div>
    <div aria-live="polite">
      <p className={s.redni}>Korak {i + 1} od {niz.length}</p><p className={s.ime}>{naziv}</p>
      <p><strong>{gdje}:</strong> {kr} kromosoma, {dna} {dna === 8 ? 'molekula' : 'molekule'} DNA ({zapis})</p>
      <p className={s.opis}>{tekst}</p>
    </div>
  </div>
}

/* ---------- Graf količine DNA i broja kromosoma ---------- */
// [oznaka na osi, naziv, DNA na početku, DNA na kraju, broj kromosoma]; jedinica je 1C, odnosno 1n, po stanici.
const GRAF = {
  mitoza: [['G₁', 'G₁-faza', 2, 2, 2], ['S', 'S-faza', 2, 4, 2], ['G₂', 'G₂-faza', 4, 4, 2], ['P', 'profaza', 4, 4, 2], ['M', 'metafaza', 4, 4, 2], ['A', 'anafaza', 4, 4, 4], ['T', 'telofaza', 4, 4, 4], ['G₁', 'nova stanica nakon citokineze', 2, 2, 2]],
  mejoza: [['G₁', 'G₁-faza', 2, 2, 2], ['S', 'S-faza', 2, 4, 2], ['G₂', 'G₂-faza', 4, 4, 2], ['P', 'profaza I', 4, 4, 2], ['M', 'metafaza I', 4, 4, 2], ['A', 'anafaza I', 4, 4, 2], ['T', 'telofaza I', 4, 4, 2], ['P', 'profaza II', 2, 2, 1], ['M', 'metafaza II', 2, 2, 1], ['A', 'anafaza II', 2, 2, 2], ['T', 'telofaza II', 2, 2, 2], ['1n', 'haploidna stanica nakon citokineze', 1, 1, 1]],
}
function Graf() {
  const [v, setV] = useState('mitoza'), [i, setI] = useState(0)
  const g = GRAF[v], x0 = 46, sir = 344 / g.length, y = k => 226 - k * 46, X = j => x0 + j * sir
  const [, naziv, d0, d1, kr] = g[i], s1 = X(i) + sir / 2, dd = (d0 + d1) / 2
  const dna = put(g.flatMap(([, , a, b], j) => [[X(j), y(a)], [X(j + 1), y(b)]])), kro = put(g.flatMap(([, , , , c], j) => [[X(j), y(c) + 6], [X(j + 1), y(c) + 6]]))
  return <div>
    <div className={s.gumbi}>{['mitoza', 'mejoza'].map(x => <Gumb key={x} on={v === x} onClick={() => { setV(x); setI(0) }}>{x}</Gumb>)}</div>
    <svg viewBox="0 0 400 296" role="img" aria-label={`Graf za jednu stanicu, ${v}: količina DNA i broj kromosoma po fazama. Odabrano: ${naziv}`}>
      <rect width="400" height="296" rx="14" fill={TAMNO} /><rect x={X(i)} y="34" width={sir} height="192" fill={T} opacity=".16" />
      {[1, 2, 4].map(k => <g key={k}><path d={`M${x0} ${y(k)}H390`} stroke={S} strokeOpacity=".3" /><text x="40" y={y(k) - 1} textAnchor="end" fontSize="14" fill={ZU}>{k}C</text><text x="40" y={y(k) + 15} textAnchor="end" fontSize="14" fill={T}>{k}n</text></g>)}
      <path d={`M${x0} 34V226H390`} fill="none" stroke={S} strokeWidth="2" />
      <path d={kro} fill="none" stroke={T} strokeWidth="4" strokeDasharray="8 5" /><path d={dna} fill="none" stroke={ZU} strokeWidth="4.5" strokeLinejoin="round" />
      <circle cx={s1} cy={y(dd)} r="7" fill={ZU} stroke="#fff" strokeWidth="2" /><circle cx={s1} cy={y(kr) + 6} r="6" fill={T} stroke="#fff" strokeWidth="2" />
      {g.map(([o], j) => <text key={j} x={X(j) + sir / 2} y="246" textAnchor="middle" fontSize="14" fontWeight={j === i ? 700 : 400} fill={j === i ? '#fff' : S}>{o}</text>)}
      {v === 'mejoza' && [['mejoza I', 3], ['mejoza II', 7]].map(([t, j]) => <g key={t}><path d={`M${X(j) + 3} 256H${X(j + 4) - 3}`} stroke={S} strokeWidth="2" /><text x={X(j + 2)} y="274" textAnchor="middle" fontSize="14" fill={S}>{t}</text></g>)}
      {v === 'mitoza' && <g><path d={`M${X(3) + 3} 256H${X(7) - 3}`} stroke={S} strokeWidth="2" /><text x={X(5)} y="274" textAnchor="middle" fontSize="14" fill={S}>mitoza</text></g>}
      <path d="M52 20h22" stroke={ZU} strokeWidth="4.5" /><text x="80" y="25" fontSize="14" fill="#fff">količina DNA</text><path d="M206 20h24" stroke={T} strokeWidth="4" strokeDasharray="8 5" /><text x="236" y="25" fontSize="14" fill="#fff">broj kromosoma</text>
    </svg>
    <input type="range" min="0" max={g.length - 1} value={i} onChange={e => setI(+e.target.value)} aria-label="Faza" aria-valuetext={naziv} style={{ width: '100%', height: 32, accentColor: 'var(--a)' }} />
    <div aria-live="polite"><p className={s.ime}>{naziv}</p>
      <p className={s.opis}>U jednoj stanici čovjeka: <strong>{kr * 23}</strong> kromosoma i {d0 === d1 ? <><strong>{d0 * 23}</strong> {d0 === 2 ? 'molekula' : 'molekule'} DNA.</> : <>količina DNA koja raste s 2C na 4C. Na kraju faze postoje <strong>92</strong> molekule DNA.</>}</p></div>
  </div>
}

/* ---------- Bivalent i krosingover ---------- */
const STADIJI = {
  prije: ['Prije izmjene', 'Homologni kromosomi leže usporedno. Sestrinske su kromatide jednake: jedan kromosom nosi samo A i B, a drugi samo a i b.'],
  hijazma: ['Hijazma', 'Dvije nesestrinske kromatide prekinute su na istome mjestu i unakrsno spojene. Prati nit od slova A u sredini: nastavlja se u plavi odsječak sa slovom b. Vidljivo mjesto križanja je hijazma.'],
  poslije: ['Poslije izmjene', 'Nakon razdvajanja svaki kromosom ima jednu nepromijenjenu i jednu rekombiniranu kromatidu. Nastale su nove kombinacije: A s b te a s B.'],
}
function Bivalent({ bezNaziva }) {
  const [k, setK] = useState('hijazma'), st = bezNaziva ? 'hijazma' : k
  const c = (d, b) => <path d={d} stroke={b} strokeWidth="17" fill="none" strokeLinecap="round" />
  const L = 100, R = 156, L2 = 244, R2 = 300, cY = 118
  // Unutarnje kromatide: gornji dio, zatim donji dio nakon izmjene.
  const van = (x, sm) => `M${x} 54Q${x + sm * 14} 86 ${x + sm * 19} ${cY}Q${x + sm * 14} 160 ${x} 236`
  const gore = (x, sm) => `M${x} 54Q${x - sm * 14} 86 ${x - sm * 19} ${cY}`
  const slovo = (x, y, t) => <text key={x + '-' + y} x={x} y={y} textAnchor="middle" fontSize="15" fontWeight="700" fill={TAMNO}>{t}</text>
  const broj = (x, y, t) => <g data-oznaka={t}><circle cx={x} cy={y} r="13" fill="#fff" stroke={TAMNO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TAMNO} stroke="none">{t}</text></g>
  return <div>
    <svg viewBox="0 0 400 300" role="img" aria-label={bezNaziva ? 'Shema dvaju sparenih kromosoma s pet označenih dijelova' : `Bivalent: ${STADIJI[st][0]}`}>
      <rect width="400" height="300" rx="14" fill={TAMNO} />
      {c(van(L, 1), M)}{c(van(R2, -1), O)}
      {st === 'prije' && <>{c(van(R, -1), M)}{c(van(L2, 1), O)}</>}
      {st === 'hijazma' && <>{c(`${gore(L2, -1)}Q${L2 + 14} 150 200 184`, O)}{c(`M200 184L${R} 236`, M)}
        <path d={`M178 160L222 210`} stroke={TAMNO} strokeWidth="23" />{c(`M200 184L${L2} 236`, O)}{c(`${gore(R, 1)}Q${R - 14} 150 200 184`, M)}</>}
      {st === 'poslije' && <>{c(van(R, -1), M)}{c(van(L2, 1), O)}{c(`M${R - 6} 194Q${R - 3} 214 ${R} 236`, O)}{c(`M${L2 + 6} 194Q${L2 + 3} 214 ${L2} 236`, M)}</>}
      <circle cx="128" cy={cY} r="11" fill="#fff" /><circle cx="272" cy={cY} r="11" fill="#fff" />
      {!bezNaziva && <>{slovo(L, 62, 'A')}{slovo(R, 62, 'A')}{slovo(L2, 62, 'a')}{slovo(R2, 62, 'a')}{slovo(L, 236, 'B')}{slovo(R2, 236, 'b')}{slovo(R, 236, st === 'poslije' ? 'b' : 'B')}{slovo(L2, 236, st === 'poslije' ? 'B' : 'b')}
        <text x="128" y="28" textAnchor="middle" fontSize="15" fill={M}>od majke</text><text x="272" y="28" textAnchor="middle" fontSize="15" fill={O}>od oca</text>
        <text x="200" y="282" textAnchor="middle" fontSize="15" fill={S}>{st === 'poslije' ? 'razdvojeni homologni kromosomi' : 'bivalent'}</text></>}
      {bezNaziva && <g stroke="#fff" strokeWidth="2" fill="none">
        <path d={`M40 ${cY}H116`} strokeDasharray="4 4" />{broj(34, cY, 1)}<path d="M290 170H352" strokeDasharray="4 4" />{broj(362, 170, 2)}<path d="M200 184V92" strokeDasharray="4 4" />{broj(200, 82, 3)}
        <path d="M88 42V34H168V42M128 34V28" />{broj(128, 18, 4)}<path d="M84 254V264H316V254M200 264V268" />{broj(200, 280, 5)}</g>}
    </svg>
    {!bezNaziva && <><div className={s.gumbi}>{Object.entries(STADIJI).map(([x, [ime]]) => <Gumb key={x} on={k === x} onClick={() => setK(x)}>{ime}</Gumb>)}</div><p className={s.opis} aria-live="polite">{STADIJI[k][1]}</p></>}
  </div>
}

/* ---------- Nezavisno razvrstavanje ---------- */
const DULJINE = [26, 18, 11]
const kljuc = r => r.map(x => x ? 'O' : 'M').join('')
function Raspored() {
  const [r, setR] = useState([0, 0, 0]), [vidjeno, setV] = useState(['MMM', 'OOO']), [p, setP] = useState(3)
  const okreni = j => { const q = r.map((x, i) => i === j ? 1 - x : x), a = kljuc(q), b = kljuc(q.map(x => 1 - x)); setR(q); setV([...new Set([...vidjeno, a, b])]) }
  const boja = x => x ? cO : cM, ys = [66, 128, 178]
  return <div>
    <svg viewBox="0 0 400 260" role="img" aria-label={`Metafaza I s trima parovima. Nastaju spolne stanice ${kljuc(r)} i ${kljuc(r.map(x => 1 - x))}; do sada nađeno kombinacija: ${vidjeno.length} od 8`}>
      <rect width="400" height="260" rx="14" fill={TAMNO} />
      <Stanica x={200} y={122} rx={92} ry={106} /><g transform="translate(200 122)"><Vreteno r={82} ys={[-56, 6, 56]} sredina={16} /></g>
      <path d="M200 24V220" stroke="#fff" strokeOpacity=".4" strokeWidth="2" strokeDasharray="5 6" />
      {r.map((x, j) => <g key={j}><Dvojni x={184} y={ys[j]} h={DULJINE[j]} a={boja(x)} b={boja(x)} /><Dvojni x={216} y={ys[j]} h={DULJINE[j]} a={boja(1 - x)} b={boja(1 - x)} /></g>)}
      {[[48, r], [352, r.map(x => 1 - x)]].map(([x, q]) => <g key={x}><Stanica x={x} y={122} rx={40} ry={62} />{q.map((z, j) => <Jednostruki key={j} x={x - 18 + j * 18} y={122} h={DULJINE[j]} k={boja(z)} />)}</g>)}
      <path d="M106 122H92m6-6-6 6 6 6M294 122h14m-6-6 6 6-6 6" stroke="#fff" strokeWidth="2.5" fill="none" />
      <text x="200" y="248" textAnchor="middle" fontSize="15" fill={S}>metafaza I</text><text x="48" y="208" textAnchor="middle" fontSize="14" fill={S}>gameta 1</text><text x="352" y="208" textAnchor="middle" fontSize="14" fill={S}>gameta 2</text>
    </svg>
    <div className={s.gumbi}>{['dugi', 'srednji', 'kratki'].map((x, j) => <button key={x} type="button" onClick={() => okreni(j)}>Okreni {x} par</button>)}</div>
    <p className={s.opis} aria-live="polite">Nađeno je <strong>{vidjeno.length} od 8</strong> mogućih kombinacija. Svaki raspored daje dvije: ono što ode na jednu stranu i njezinu suprotnost.</p>
    <label>Broj parova kromosoma: <strong>{p}</strong><input type="range" min="1" max="23" value={p} onChange={e => setP(+e.target.value)} aria-label="Broj parova kromosoma" style={{ width: '100%', height: 32, accentColor: 'var(--a)' }} /></label>
    <p aria-live="polite">Broj kombinacija: 2 na potenciju {p} = <strong>{String(2 ** p).replace(/\B(?=(\d{3})+$)/g, '\u00a0')}</strong></p>
  </div>
}

/* ---------- Kariogram ---------- */
// Približna duljina kromosoma i položaj centromere u milijunima parova baza (ljudski referentni genom).
const KAR = [[248, 123], [242, 94], [198, 91], [190, 50], [182, 48], [171, 60], [159, 60], [145, 45], [138, 43], [134, 40], [135, 53], [133, 36], [114, 17], [107, 17], [102, 19], [90, 37], [83, 25], [80, 18], [59, 26], [64, 28], [47, 12], [51, 15]]
const XK = [156, 60], YK = [57, 10]
const REDCI = [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11, 12], [13, 14, 15, 16, 17, 18], [19, 20, 21, 22, 'spol']]
function Mali({ x, y, m, boja, kut = 0, k = 1 }) { // y je položaj centromere
  const [d, c] = m, f = .3
  return <g transform={`translate(${x} ${y}) rotate(${kut}) scale(${k})`} stroke={boja} strokeWidth="4" strokeLinecap="round">
    {[-2.6, 2.6].map(o => <path key={o} d={`M${o * 1.3} ${-c * f + 2}L${o * .6} 0L${o * 1.3} ${(d - c) * f - 2}`} fill="none" />)}<circle r="2.6" fill="#fff" stroke="none" /></g>
}
function Kariogram() {
  const [spol, setSpol] = useState('z'), [red, setRed] = useState(true)
  const par = k => k === 'spol' ? [XK, spol === 'z' ? XK : YK] : [KAR[k - 1], KAR[k - 1]]
  const svi = REDCI.flat().flatMap(k => par(k).map((m, j) => [k, m, j]))
  const cy = [58, 146, 218, 291]
  return <div>
    <div className={s.gumbi}><Gumb on={spol === 'z'} onClick={() => setSpol('z')}>žena</Gumb><Gumb on={spol === 'm'} onClick={() => setSpol('m')}>muškarac</Gumb><Gumb on={!red} onClick={() => setRed(!red)}>nesređeno, kao pod mikroskopom</Gumb></div>
    <svg viewBox="0 0 400 346" role="img" aria-label={red ? `Shematski kariogram: 22 para tjelesnih kromosoma i spolni kromosomi ${spol === 'z' ? 'XX' : 'XY'}` : 'Shematski prikaz 46 nesređenih kromosoma u metafazi'}>
      <rect width="400" height="346" rx="14" fill={TAMNO} />
      {red ? REDCI.map((r, i) => r.map((k, j) => {
        const x = 200 + (j - (r.length - 1) / 2) * (i === 0 ? 74 : i === 1 ? 54 : i === 2 ? 62 : 74), [a, b] = par(k)
        return <g key={k}><Mali x={x - 9} y={cy[i]} m={a} boja={k === 'spol' ? ZU : T} /><Mali x={x + 9} y={cy[i]} m={b} boja={k === 'spol' ? ZU : T} />
          <text x={x} y={[119, 196, 263, 337][i]} textAnchor="middle" fontSize="14" fill="#fff">{k === 'spol' ? (spol === 'z' ? 'XX' : 'XY') : k}</text></g> }))
        : svi.map(([k, m, j], i) => { const q = (i * 19) % 48; return <Mali key={k + '-' + j} k={.68} x={32 + (q % 8) * 48} y={34 + Math.floor(q / 8) * 53} m={m} boja={S} kut={(i * 67) % 180} /> })}
    </svg>
    <p className={s.opis} aria-live="polite">{red ? `22 para tjelesnih kromosoma i ${spol === 'z' ? 'dva kromosoma X' : 'kromosomi X i Y'}: ukupno 46 kromosoma. Svaki je udvostručen jer je snimljen u metafazi.` : 'Isti kromosomi, ali bez reda. Teško je vidjeti nedostaje li koji. Zato se slažu u parove prema veličini, položaju centromere i prugama.'}</p>
  </div>
}

export default { faze: Faze, graf: Graf, bivalent: Bivalent, raspored: Raspored, kariogram: Kariogram }
