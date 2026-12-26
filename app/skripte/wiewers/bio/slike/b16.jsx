'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Boje: žuta Na⁺ i osjetni put, ljubičasta K⁺, tirkizna živčana stanica i pokretački put, ružičasta Ca²⁺ i mišić.
// Graf akcijskoga potencijala je shematski, s tipičnim školskim vrijednostima.
const R = '#fb7185', TR = '#9f1239', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', TT = '#0f4f4a', LJ = '#c4b5fd', TLO = '#04181b', SV = '#e2e8f0', Z = '#4ade80'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const natpis = (x, y, t, boja = SV, sidro = 'middle', vel = 15) => <text key={t + x + '-' + y} x={x} y={y} textAnchor={sidro} fontSize={vel} fill={boja}>{t}</text>
// Strelica u bilo kojem smjeru, vrh je u (x2, y2).
const strelica = (x1, y1, x2, y2, boja, w = 4) => {
  const a = Math.atan2(y2 - y1, x2 - x1), k = d => `${(x2 - 10 * Math.cos(a + d)).toFixed(1)} ${(y2 - 10 * Math.sin(a + d)).toFixed(1)}`
  return <path key={[x1, y1, x2, y2].join()} d={`M${x1} ${y1}L${x2} ${y2}M${k(.6)}L${x2} ${y2} ${k(-.6)}`} fill="none" stroke={boja} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
}
const Izbor = ({ stavke, b, setB, naziv }) => <div className={s.gumbi} role="group" aria-label={naziv}>{Object.entries(stavke).map(([k, ime]) =>
  <button key={k} type="button" aria-pressed={b === k} onClick={() => setB(k)}>{ime}</button>)}</div>

function Hod({ koraci, i, setI }) {
  return <>
    <div className={s.gumbi}>
      <button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>‹ prethodni korak</button>
      <button type="button" disabled={i === koraci.length - 1} onClick={() => setI(i + 1)}>sljedeći korak ›</button>
    </div>
    <p className={s.opis} aria-live="polite"><strong>{i + 1}. od {koraci.length}: {koraci[i][0]}.</strong> {koraci[i][1]}</p>
  </>
}

function Brojevi({ mjesta, b, setB, bezNaziva }) {
  return Object.entries(mjesta).map(([k, [x, y, cx, cy]]) => <g key={k} data-oznaka={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>
    <path d={`M${x} ${y}L${cx} ${cy}`} stroke="#fff" strokeWidth="2" /><circle cx={cx} cy={cy} r="3.5" fill="#fff" />
    <circle cx={x} cy={y} r="13" fill={b === k ? T : '#fff'} stroke={TLO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{k}</text></g>)
}
const Dijelovi = ({ stavke, b, setB }) => <>
  <div className={s.gumbi}>{Object.entries(stavke).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
  <p className={s.opis} aria-live="polite">{b ? <><strong>{stavke[b][0]}.</strong> {stavke[b][1]}</> : 'Odaberi broj.'}</p>
</>

/* ---------- Građa neurona ---------- */
const NEURON = {
  1: ['dendriti', 'Kratki, razgranati izdanci. Primaju signale od drugih stanica i vode ih prema tijelu.'],
  2: ['tijelo stanice', 'Sadrži jezgru i većinu organela. Ovdje se zbrajaju primljeni signali.'],
  3: ['akson', 'Dugi izdanak koji impuls vodi od tijela prema sljedećoj stanici.'],
  4: ['mijelinska ovojnica', 'Slojevi membrane potpornih stanica omotani oko aksona. Izoliraju ga i ubrzavaju vođenje.'],
  5: ['Ranvierovo suženje', 'Kratak prekid mijelina s mnogo ionskih kanala. Ovdje se akcijski potencijal obnavlja.'],
  6: ['aksonski završetci', 'Završni ogranci s mjehurićima prijenosnika. Tvore sinapse sa sljedećom stanicom.'],
}
const N_MJESTA = { 1: [30, 24, 40, 60], 2: [92, 30, 82, 88], 3: [130, 156, 130, 104], 4: [211, 58, 211, 93], 5: [234.5, 156, 234.5, 104], 6: [366, 26, 366, 62] }
function Neuron({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 214" role="img" aria-label="Shematski crtež neurona sa šest označenih dijelova">
      <rect width="400" height="214" rx="14" fill={TLO} />
      <g fill="none" stroke={T} strokeLinecap="round">
        <path d="M78 102C62 84 52 74 40 60M46 68 22 70M40 60 36 46M72 112C50 112 34 106 12 112M36 108 20 94M76 118C62 134 50 146 34 156M52 144 56 166M84 122C86 142 92 152 88 172M88 152 106 166" strokeWidth="6" />
        <path d="M100 104H336M336 104C350 100 352 74 366 62M336 104C352 104 358 106 378 104M336 104C350 108 352 134 366 146" strokeWidth="5" />
      </g>
      <path d="M58 100C60 80 84 76 98 92L122 103 98 118C84 132 60 126 58 100z" fill={TT} stroke={T} strokeWidth="4" /><circle cx="80" cy="104" r="10" fill={P} />
      {n(4, i => <rect key={i} x={144 + i * 47} y="93" width="40" height="22" rx="10" fill="#e0f2fe" stroke={P} strokeWidth="2" />)}
      {[[368, 60], [382, 104], [368, 148]].map(([x, y]) => <circle key={y} cx={x} cy={y} r="8" fill={T} />)}
      {strelica(232, 196, 350, 196, ZU, 3)}{natpis(222, 201, 'smjer impulsa', ZU, 'end')}
      <Brojevi mjesta={N_MJESTA} b={b} setB={setB} bezNaziva={bezNaziva} />
    </svg>
    {!bezNaziva && <Dijelovi stavke={NEURON} b={b} setB={setB} />}
  </div>
}

/* ---------- Akcijski potencijal ---------- */
const TOCKE = [[0, -70], [.5, -70], [1, -70], [1.25, -64], [1.5, -55], [1.65, -25], [1.8, 10], [2, 35], [2.2, 15], [2.5, -30], [2.8, -66], [3.2, -80], [3.8, -74], [4.4, -70], [5, -70]]
const gx = t => 52 + t * 66, gy = v => 60 - v
// Glatka krivulja kroz točke (Catmull-Rom), od prve do točke s rednim brojem k.
const krivulja = k => { const q = TOCKE.map(([t, v]) => [gx(t), gy(v)])
  return `M${q[0]}` + n(k, i => { const a = q[Math.max(0, i - 1)], b = q[i], c = q[i + 1], d = q[Math.min(q.length - 1, i + 2)]
    return `C${b.map((x, j) => (x + (c[j] - a[j]) / 6).toFixed(1))} ${c.map((x, j) => (x - (d[j] - b[j]) / 6).toFixed(1))} ${c}` }).join('') }
// naziv, opis, točka na krivulji, Na⁺ kanal, K⁺ kanal
const AP = [
  ['mirovanje', 'Naponski kanali su zatvoreni. Unutarnja strana membrane negativna je prema vanjskoj, oko −70 mV.', 1, 'zatvoren', 'zatvoren'],
  ['prag', 'Podražaj je smanjio razliku naboja do oko −55 mV. Na toj se vrijednosti naglo otvara mnogo naponskih Na⁺ kanala.', 4, 'otvara se', 'zatvoren'],
  ['depolarizacija', 'Na⁺ naglo ulazi u stanicu. Unutarnja strana postaje pozitivna, a to otvara još Na⁺ kanala.', 6, 'otvoren', 'zatvoren'],
  ['vrh', 'Potencijal je dosegnuo najveću vrijednost. Na⁺ kanali se inaktiviraju pa Na⁺ više ne ulazi, a sporiji K⁺ kanali se otvaraju.', 7, 'inaktiviran', 'otvara se'],
  ['repolarizacija', 'K⁺ izlazi i odnosi pozitivan naboj, pa unutarnja strana ponovno postaje negativna.', 9, 'inaktiviran', 'otvoren'],
  ['hiperpolarizacija', 'K⁺ kanali zatvaraju se sporo. Zato izađe još malo K⁺ i potencijal nakratko padne ispod −70 mV.', 11, 'zatvoren', 'zatvara se'],
  ['povratak u mirovanje', 'Naponski kanali su zatvoreni i spremni za novi impuls. Na⁺/K⁺ crpka radi cijelo vrijeme i održava gradijente.', 14, 'zatvoren', 'zatvoren'],
]
const kanal = (x, boja, stanje) => {
  const r = stanje === 'otvoren' || stanje === 'inaktiviran' ? 9 : stanje === 'zatvoren' ? 0 : 4
  return <g><rect x={x - 28} y="224" width="56" height="44" rx="10" fill={TLO} />
    <path d={`M${x - 26} 226H${x - 12}Q${x - 12} 240 ${x - r} 246Q${x - 12} 252 ${x - 12} 266H${x - 26}zM${x + 26} 226H${x + 12}Q${x + 12} 240 ${x + r} 246Q${x + 12} 252 ${x + 12} 266H${x + 26}z`} fill={boja} stroke={boja} strokeWidth="1.5" strokeLinejoin="round" />
    {stanje === 'inaktiviran' && <><path d={`M${x + 19} 266q4 14-10 10`} fill="none" stroke={R} strokeWidth="3" /><circle cx={x} cy="267" r="11" fill={R} /></>}</g>
}
function Akcijski() {
  const [i, setI] = useState(0)
  const [ime, , tocka, na, k] = AP[i], [t, v] = TOCKE[tocka], obrnuto = v > 0
  const ion = (x, y, boja) => <circle key={x + '-' + y} cx={x} cy={y} r="6" fill={boja} />
  return <div>
    <svg viewBox="0 0 400 334" role="img" aria-label={`Graf membranskoga potencijala i stanje kanala. ${ime}: ${v < 0 ? 'minus ' : 'plus '}${Math.abs(v)} milivolta. Na⁺ kanal: ${na}. K⁺ kanal: ${k}.`}>
      <rect width="400" height="334" rx="14" fill={TLO} />
      <path d={`M52 14V150H388`} fill="none" stroke={S} strokeWidth="2" />
      {[[0, '0'], [-55, '−55'], [-70, '−70']].map(([y, o]) => <g key={o}><path d={`M52 ${gy(y)}H388`} stroke={y === -55 ? ZU : S} strokeOpacity=".6" strokeDasharray="4 5" /><text x="46" y={gy(y) + 5} textAnchor="end" fontSize="14" fill={y === -55 ? ZU : SV}>{o}</text></g>)}
      {natpis(46, 25, '+40', SV, 'end', 14)}{natpis(58, 24, 'mV', S, 'start', 14)}{natpis(386, 109, 'prag', ZU, 'end', 14)}
      {n(6, j => natpis(gx(j), 166, String(j), S, 'middle', 14))}{natpis(gx(4.5), 166, 'ms', S, 'middle', 14)}
      <path d={krivulja(14)} fill="none" stroke={S} strokeOpacity=".45" strokeWidth="3" /><path d={krivulja(tocka)} fill="none" stroke={T} strokeWidth="5" strokeLinecap="round" />
      <circle cx={gx(t)} cy={gy(v)} r="8" fill="#fff" stroke={TLO} strokeWidth="3" />
      {natpis(386, 34, `${v < 0 ? '−' : '+'}${Math.abs(v)} mV`, '#fff', 'end', 22)}{natpis(386, 54, ime, T, 'end')}
      {natpis(10, 196, 'izvan', S, 'start', 14)}{natpis(10, 304, 'unutra', S, 'start', 14)}
      <rect x="0" y="230" width="400" height="32" fill="#334155" />{n(40, j => <g key={j} fill={S}><circle cx={5 + j * 10} cy="232" r="4" /><circle cx={5 + j * 10} cy="260" r="4" /></g>)}
      {kanal(130, ZU, na)}{kanal(280, LJ, k)}
      {[20, 60, 180, 220, 330, 370].map(x => <g key={x} fontSize="20" fontWeight="700" textAnchor="middle"><text x={x} y="222" fill={obrnuto ? P : R}>{obrnuto ? '−' : '+'}</text><text x={x} y="286" fill={obrnuto ? R : P}>{obrnuto ? '+' : '−'}</text></g>)}
      {[[76, 192], [98, 206], [150, 190], [172, 200], [206, 188], [342, 192]].map(([x, y]) => ion(x, y, ZU))}{ion(246, 206, LJ)}
      {[[210, 296], [236, 288], [258, 302], [312, 290], [336, 302], [362, 292]].map(([x, y]) => ion(x, y, LJ))}{ion(82, 296, ZU)}
      {(na === 'otvoren' || na === 'otvara se') && strelica(130, na === 'otvoren' ? 204 : 214, 130, na === 'otvoren' ? 296 : 284, '#fff', na === 'otvoren' ? 5 : 2.5)}
      {k !== 'zatvoren' && strelica(280, k === 'otvoren' ? 296 : 284, 280, k === 'otvoren' ? 200 : 212, '#fff', k === 'otvoren' ? 5 : 2.5)}
      {natpis(112, 325, `Na⁺ kanal: ${na}`, ZU)}{natpis(292, 325, `K⁺ kanal: ${k}`, LJ)}
    </svg>
    <Hod koraci={AP} i={i} setI={setI} />
  </div>
}

/* ---------- Kemijska sinapsa ---------- */
const SIN = [
  ['završetak miruje', 'Prijenosnik je pohranjen u mjehurićima. Kanali za Ca²⁺ su zatvoreni.'],
  ['stiže impuls', 'Akcijski potencijal otvara naponske Ca²⁺ kanale, pa Ca²⁺ ulazi u završetak.'],
  ['egzocitoza', 'Ca²⁺ potiče spajanje mjehurića s membranom. Prijenosnik izlazi u pukotinu.'],
  ['vezanje na receptore', 'Prijenosnik difundira kroz usku pukotinu i veže se na receptore iduće stanice.'],
  ['odgovor iduće stanice', 'U ovoj ekscitacijskoj sinapsi otvaraju se kanali, ulazi Na⁺ i membrana se depolarizira. Dosegne li se prag, nastaje novi impuls.'],
  ['uklanjanje prijenosnika', 'Prijenosnik se razgrađuje, vraća u završetak ili se rasprši. Kanali se zatvaraju i signal prestaje.'],
]
const REC = [140, 200, 260]
function Sinapsa() {
  const [i, setI] = useState(0)
  const zrnca = (x, y) => [[-6, -4], [5, -6], [0, 5], [-7, 6], [8, 4]].map(([a, c]) => <circle key={a + '-' + c + x} cx={x + a} cy={y + c} r="3" fill={ZU} />)
  return <div>
    <svg viewBox="0 0 400 312" role="img" aria-label={`Kemijska sinapsa. ${SIN[i][0]}: ${SIN[i][1]}`}>
      <rect width="400" height="312" rx="14" fill={TLO} />
      <path d="M174 0V34C172 62 84 58 84 104V134Q84 160 110 160H290Q316 160 316 134V104C316 58 228 62 226 34V0" fill={TT} stroke={i === 1 ? '#fff' : T} strokeWidth={i === 1 ? 6 : 4} />
      <path d="M40 312V244Q40 222 62 222H338Q360 222 360 244V312" fill={i === 4 ? '#5b2136' : '#3b1626'} stroke={i === 4 ? '#fff' : R} strokeWidth={i === 4 ? 6 : 4} />
      {i === 1 && strelica(200, 6, 200, 50, '#fff', 5)}
      {[84, 316].map((x, j) => <g key={x}><rect x={x - 9} y="106" width="18" height="30" rx="5" fill={LJ} />{i === 1 && <><path d={`M${x - 9} 121H${x + 9}`} stroke={TLO} strokeWidth="6" />{j ? strelica(362, 121, 286, 121, LJ) : strelica(38, 121, 114, 121, LJ)}</>}</g>)}
      {natpis(30, 104, 'Ca²⁺', LJ)}{natpis(370, 104, 'Ca²⁺', LJ)}
      {(i === 2 ? [[170, 92], [228, 92]] : [[150, 100], [200, 88], [250, 100], [170, 130], [230, 130]]).map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="14" fill={TLO} stroke={ZU} strokeWidth="2.5" />{zrnca(x, y)}</g>)}
      {i === 2 && REC.map(x => <g key={x}><path d={`M${x - 16} 160Q${x - 18} 134 ${x} 134T${x + 16} 160`} fill={TLO} stroke={ZU} strokeWidth="2.5" /><path d={`M${x - 13} 160H${x + 13}`} stroke={TLO} strokeWidth="6" />{zrnca(x, 154)}{zrnca(x + 6, 176)}</g>)}
      {REC.map(x => { const o = i === 3 || i === 4
        return <g key={x}><rect x={x - 17} y="216" width="34" height="36" fill={TLO} /><path d={`M${x - 18} 212q8 0 8 8L${x - (o ? 7 : 1)} 234 ${x - 8} 254H${x - 18}zM${x + 18} 212q-8 0-8 8L${x + (o ? 7 : 1)} 234 ${x + 8} 254H${x + 18}z`} fill={P} />
          {o && [-14, 14].map(d => <circle key={d} cx={x + d} cy="207" r="5" fill={ZU} />)}{i === 4 && strelica(x, 196, x, 276, '#fff')}</g> })}
      {i === 4 && natpis(170, 194, 'Na⁺', '#fff')}
      {i === 5 && <>{strelica(172, 204, 172, 166, ZU)}{strelica(228, 204, 228, 166, ZU)}{[[110, 196], [122, 204], [286, 192], [300, 202]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.5" fill={ZU} />)}<path d="M108 186a10 10 0 1 0 16 2l-8 2z" fill={Z} /><path d="M284 182a10 10 0 1 0 16 2l-8 2z" fill={Z} /></>}
      {natpis(10, 24, 'aksonski završetak', T, 'start')}{natpis(6, 184, 'sinaptička', S, 'start')}{natpis(6, 202, 'pukotina', S, 'start')}{natpis(200, 300, 'iduća stanica', R)}
      {natpis(350, 184, 'enzim', i === 5 ? Z : 'transparent')}
    </svg>
    <Hod koraci={SIN} i={i} setI={setI} />
  </div>
}

/* ---------- Refleksni luk ---------- */
const REF = [
  ['receptor', 'Vrući predmet podraži receptore za toplinu i bol u koži prsta. Nastaju živčani impulsi.'],
  ['osjetni neuron', 'Impuls putuje prema leđnoj moždini. Tijelo osjetnoga neurona je u gangliju, a neuron ulazi sa stražnje strane.'],
  ['interneuron', 'U sivoj tvari leđne moždine impuls preko sinapsi prelazi na interneuron, a s njega na pokretački neuron.'],
  ['pokretački neuron', 'Impuls izlazi s prednje strane leđne moždine i putuje prema mišiću.'],
  ['efektor', 'Mišić pregibač se steže i ruka se odmiče. To je refleksna reakcija.'],
  ['obavijest mozgu', 'Druge grane istodobno šalju impulse prema mozgu. Osjećaj boli obično nastane tek kad je ruka već krenula.'],
]
function Refleks() {
  const [i, setI] = useState(0)
  const put = (k, d, boja) => <path d={d} fill="none" stroke={boja} strokeWidth={i === k ? 8 : 4} strokeOpacity={i === k ? 1 : .55} strokeLinecap="round" />
  const oznaka = (k, x, y) => <g key={k}><circle cx={x} cy={y} r="13" fill={i === k - 1 ? T : '#fff'} stroke={TLO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{k}</text></g>
  const m = i >= 4
  return <div>
    <svg viewBox="0 0 400 300" role="img" aria-label={`Refleksni luk pri dodiru vrućega predmeta. ${REF[i][0]}: ${REF[i][1]}`}>
      <rect width="400" height="300" rx="14" fill={TLO} />
      <ellipse cx="302" cy="128" rx="84" ry="66" fill="#e2e8f0" /><path d="M296 118C284 104 276 80 264 78S248 96 262 112 254 140 256 160 282 172 296 142H308C322 172 346 178 348 160S328 128 342 112 352 80 340 78 320 104 308 118z" fill="#64748b" /><circle cx="302" cy="130" r="4" fill={TLO} />
      {natpis(302, 216, 'leđna moždina')}{natpis(302, 234, '(presjek)', S)}
      {natpis(388, 20, 'stražnja strana', S, 'end', 14)}
      <path d="M12 236Q4 226 12 218H74C110 196 160 196 206 216V262C160 268 110 262 74 250H20Q10 246 12 236z" fill="#7c4a3a" stroke="#d6a58f" strokeWidth="3" transform={m ? 'rotate(10 206 240)' : undefined} />
      <path d={m ? 'M110 214C124 176 172 180 190 228C168 236 132 230 110 214z' : 'M88 232C116 212 164 212 192 236C160 248 116 246 88 232z'} fill={i === 4 ? R : TR} stroke={R} strokeWidth="3" />
      <path d="M8 272H64" stroke={S} strokeWidth="7" strokeLinecap="round" />{n(3, j => <path key={j} d={`M${18 + j * 18} 266q-5-5 0-9`} fill="none" stroke={ZU} strokeWidth="3" />)}
      {natpis(72, 288, 'vrući predmet', ZU, 'start')}{natpis(238, 262, 'mišić', R)}
      {put(1, m ? 'M25 210C28 125 70 58 168 58' : 'M22 240C26 130 70 58 168 58', ZU)}{put(1, 'M168 58C206 58 232 78 262 92', ZU)}<path d="M168 58v14" stroke={ZU} strokeWidth="4" /><ellipse cx="168" cy="78" rx="14" ry="10" fill={ZU} />
      {natpis(168, 108, 'ganglij', ZU)}
      <circle cx={m ? 25 : 22} cy={m ? 210 : 240} r={i === 0 ? 9 : 6} fill={ZU} stroke="#fff" strokeWidth={i === 0 ? 3 : 0} />
      {put(2, 'M266 95 270 118 268 136', '#fff')}<circle cx="270" cy="117" r={i === 2 ? 8 : 5} fill="#fff" />
      {put(3, m ? 'M268 154C226 180 190 176 152 192' : 'M268 154C226 180 176 180 146 222', T)}<circle cx="268" cy="153" r="9" fill={T} />
      {i === 5 && <>{strelica(262, 92, 262, 36, P, 5)}{natpis(272, 42, 'prema mozgu', P, 'start')}</>}
      {oznaka(1, 56, m ? 178 : 196)}{oznaka(2, 80, 88)}{oznaka(3, 302, 98)}{oznaka(4, 212, 158)}{oznaka(5, 204, 196)}
    </svg>
    <Hod koraci={REF} i={i} setI={setI} />
  </div>
}

/* ---------- Oko ---------- */
const OKO = {
  1: ['rožnica', 'Proziran prednji dio vanjske ovojnice. Lomi svjetlost najviše od svih dijelova oka.'],
  2: ['šarenica', 'Obojeni prsten s mišićima. Mijenja širinu zjenice, otvora u svojoj sredini.'],
  3: ['leća', 'Mijenja debljinu i tako izoštrava sliku bližih i daljih predmeta.'],
  4: ['staklasto tijelo', 'Prozirna želatinozna tvar koja ispunjava unutrašnjost i čuva oblik oka.'],
  5: ['mrežnica', 'Sloj s osjetnim stanicama, štapićima i čunjićima. Pretvara svjetlost u električne signale.'],
  6: ['vidni živac', 'Vodi impulse u mozak. Na mjestu izlaza nema osjetnih stanica, pa je to slijepa pjega.'],
}
const O_MJESTA = { 1: [96, 66, 123, 101], 2: [130, 24, 161, 82], 3: [178, 216, 178, 148], 4: [250, 74, 250, 92], 5: [312, 24, 290, 67], 6: [376, 132, 356, 172] }
const VID = {
  daleko: 'Gledaš daleko: cilijarni mišić (ružičasto) je opušten, niti su napete, a leća je tanja.',
  blizu: 'Gledaš blizu: cilijarni mišić (ružičasto) je stegnut, niti popuštaju, a leća je deblja i jače lomi svjetlost.',
}
const SVJ = { jako: 'Svjetlost je jaka, pa je zjenica sužena.', slabo: 'Svjetlost je slaba, pa je zjenica proširena.' }
function Oko({ bezNaziva }) {
  const [b, setB] = useState(null), [d, setD] = useState('daleko'), [j, setJ] = useState('jako')
  const blizu = d === 'blizu', p = j === 'jako' ? 8 : 20, rx = blizu ? 17 : 10, ry = blizu ? 27 : 31, z = p - 3
  return <div>
    <svg viewBox="0 0 400 244" role="img" aria-label={bezNaziva ? 'Shematski presjek oka sa šest označenih dijelova' : `Shematski presjek oka. ${VID[d]} ${SVJ[j]}`}>
      <rect width="400" height="244" rx="14" fill={TLO} />
      <path d="M316 146 384 176M308 172 372 200" stroke="#e2e8f0" strokeWidth="5" /><path d="M308 158 380 190" stroke={ZU} strokeWidth="20" />
      <circle cx="235" cy="125" r="92" fill="#0c2a3a" stroke="#e2e8f0" strokeWidth="7" />
      <path d="M205 44A86 86 0 1 1 205 206" fill="none" stroke={TR} strokeWidth="5" /><path d="M212 48A81 81 0 1 1 212 202" fill="none" stroke={ZU} strokeWidth="5" />
      <path d="M306 153l9 16" stroke={TLO} strokeWidth="7" />
      <path d="M164 66C104 82 104 168 164 184z" fill="#0c2a3a" /><path d="M164 66C104 82 104 168 164 184" fill="none" stroke={P} strokeWidth="6" />
      {[-1, 1].map(k => { const y = v => 125 + k * v, m = blizu ? 46 : 53
        return <g key={k}><path d={`M161 ${y(58)}V${y(p)}`} stroke={Z} strokeWidth="7" strokeLinecap="round" /><path d={`M170 ${y(68)}L198 ${y(80)}L180 ${y(m)}z`} fill={R} />
          <path d={blizu ? `M180 ${y(m)}q9 ${-k * 5} 1 ${-k * 10}T178 ${y(ry)}` : `M180 ${y(m)}L178 ${y(ry)}`} fill="none" stroke="#fff" strokeWidth="2" /></g> })}
      <ellipse cx="178" cy="125" rx={rx} ry={ry} fill="#bae6fd" fillOpacity=".75" stroke="#fff" strokeWidth="2.5" />
      {!bezNaziva && <>{[-1, 1].map(k => <path key={k} d={blizu ? `M24 125L121 ${125 + k * z}L178 ${125 + k * z}L314 125` : `M6 ${125 + k * z}H121L178 ${125 + k * z * .8}L314 125`} fill="none" stroke={ZU} strokeWidth="2.5" />)}
        {blizu ? <><circle cx="24" cy="125" r="7" fill={Z} />{natpis(8, 158, 'blizak predmet', Z, 'start', 14)}</> : <>{natpis(6, 158, 'zrake s dalekoga', Z, 'start', 14)}{natpis(6, 175, 'predmeta', Z, 'start', 14)}</>}</>}
      <circle cx="315" cy="125" r="4" fill="#fff" />
      <Brojevi mjesta={O_MJESTA} b={b} setB={setB} bezNaziva={bezNaziva} />
    </svg>
    {!bezNaziva && <>
      <Izbor naziv="Udaljenost predmeta" stavke={{ daleko: 'gleda daleko', blizu: 'gleda blizu' }} b={d} setB={setD} />
      <Izbor naziv="Jakost svjetlosti" stavke={{ jako: 'jako svjetlo', slabo: 'slabo svjetlo' }} b={j} setB={setJ} />
      <p className={s.opis} aria-live="polite">{VID[d]} {SVJ[j]}</p>
      <Dijelovi stavke={OKO} b={b} setB={setB} />
    </>}
  </div>
}

/* ---------- Uho ---------- */
const UHO = {
  1: ['zvukovod', 'Vodi zvučne valove od uške do bubnjića.'],
  2: ['bubnjić', 'Tanka opna između vanjskoga i srednjega uha. Zvuk je zatitra.'],
  3: ['slušne koščice', 'Čekić, nakovanj i stremen pojačavaju titranje i prenose ga na tekućinu unutarnjega uha.'],
  4: ['pužnica', 'Titranje tekućine savija dlačice osjetnih stanica, a one ga pretvaraju u električni signal.'],
  5: ['slušni živac', 'Vodi impulse iz pužnice u mozak. Pridružuje mu se ogranak iz dijelova za ravnotežu.'],
  6: ['Eustahijeva cijev', 'Spaja srednje uho sa ždrijelom i izjednačuje tlak s obiju strana bubnjića.'],
  7: ['polukružni kanalići', 'Tri međusobno okomita kanalića bilježe okretanje glave. Služe ravnoteži, a ne sluhu.'],
  8: ['predvorje', 'U njemu su mješinica i vrećica. One bilježe položaj glave i pravocrtno ubrzanje.'],
}
const U_MJESTA = { 1: [104, 74, 104, 132], 2: [150, 60, 163, 116], 3: [196, 54, 196, 113], 4: [316, 222, 316, 182], 5: [376, 98, 372, 137], 6: [204, 232, 232, 204], 7: [306, 28, 281, 52], 8: [264, 200, 256, 142] }
// Zavojnica pužnice: od predvorja prema sredini.
const PUZ = `M262 142C266 166 278 178 294.7 175.9${n(50, i => { const a = 2.3 - i * .29, q = 32 - i * .56; return `L${(316 + q * Math.cos(a)).toFixed(1)} ${(152 + q * Math.sin(a)).toFixed(1)}` }).join('')}`
function Uho({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 262" role="img" aria-label="Shematski presjek uha s osam označenih dijelova">
      <rect width="400" height="262" rx="14" fill={TLO} />
      <path d="M60 118C62 70 44 44 26 52C6 62 8 104 18 128C26 150 24 186 42 188C56 188 58 168 60 148" fill="#7c4a3a" stroke="#d6a58f" strokeWidth="4" strokeLinejoin="round" /><path d="M46 112C46 82 36 70 28 76M34 128C32 144 34 162 42 168" fill="none" stroke="#d6a58f" strokeWidth="3" strokeLinecap="round" />
      <path d="M56 118C90 112 124 116 160 104L176 160C130 154 92 156 56 148z" fill="#33211c" /><path d="M58 118C90 112 124 116 160 104M58 148C92 156 130 154 176 160" fill="none" stroke="#d6a58f" strokeWidth="4" />
      <path d="M160 104C176 84 222 84 238 108V152C236 164 226 168 220 172L262 236H242L200 176C190 172 182 168 176 160z" fill="#0c2a3a" stroke={S} strokeWidth="3" strokeLinejoin="round" />
      <path d="M160 104L176 160" stroke={R} strokeWidth="6" strokeLinecap="round" />
      <g fill="none" stroke={SV} strokeLinecap="round" strokeLinejoin="round"><path d="M170 138L184 108" strokeWidth="6" /><path d="M192 108L204 112L208 132" strokeWidth="6" /><path d="M211 134L234 124M211 134L234 144M236 122V146" strokeWidth="3.5" /></g><circle cx="184" cy="106" r="7" fill={SV} /><circle cx="196" cy="111" r="6" fill={SV} />
      <path d="M276 126C310 112 340 118 392 134M336 156C352 154 366 142 392 138" fill="none" stroke={ZU} strokeWidth="9" />
      <g fill="none" stroke={LJ} strokeWidth="7"><path d="M252 116C228 84 240 44 264 50C286 56 280 92 264 116" /><path d="M258 116C258 74 292 48 306 68C318 88 292 112 270 122" /><path d="M262 122C282 96 326 90 326 106C326 122 292 126 268 130" /></g>
      <path d="M242 118C250 106 276 108 280 126C282 146 268 156 254 152C242 148 238 130 242 118z" fill={T} />
      <path d={PUZ} fill="none" stroke={P} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      {strelica(66, 133, 92, 133, Z)}{natpis(8, 214, 'vanjsko uho', S, 'start', 14)}{natpis(100, 190, 'srednje uho', S, 'start', 14)}{natpis(392, 250, 'unutarnje uho', S, 'end', 14)}
      <Brojevi mjesta={U_MJESTA} b={b} setB={setB} bezNaziva={bezNaziva} />
    </svg>
    {!bezNaziva && <Dijelovi stavke={UHO} b={b} setB={setB} />}
  </div>
}

export default { neuron: Neuron, akcijski: Akcijski, sinapsa: Sinapsa, refleks: Refleks, oko: Oko, uho: Uho }
