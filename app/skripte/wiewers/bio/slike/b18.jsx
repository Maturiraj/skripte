'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Boje: crvena virus, ljubičasta dendritička stanica, narančasta makrofag,
// plava T-limfocit, zelena B-limfocit i plazma-stanica, žuta protutijela.
const R = '#fb7185', LJ = '#c4b5fd', N = '#fdba74', P = '#38bdf8', Z = '#4ade80', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', TAMNO = '#04181b'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const Tx = ({ x, y, children, boja = '#fff', a = 'middle', v = 15 }) => <text x={x} y={y} textAnchor={a} fontSize={v} fill={boja}>{children}</text>
const Strelica = ({ d, boja = '#fff' }) => <path d={d} fill="none" stroke={boja} strokeWidth="3" markerEnd="url(#b18-vrh)" />
const Vrh = () => <defs><marker id="b18-vrh" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="#fff" /></marker></defs>

const Virus = ({ x, y, k = 1 }) => <g transform={`translate(${x} ${y}) scale(${k})`}>
  {n(8, i => <path key={i} d="M0-8V-14" stroke={R} strokeWidth="3" strokeLinecap="round" transform={`rotate(${i * 45})`} />)}<circle r="9" fill="#9f1239" stroke={R} strokeWidth="2.5" /></g>
// Protutijelo: vrhovi krakova su u (±13, -18), a držak ide prema dolje.
const Y = ({ x, y, kut = 0, k = 1, boja = ZU }) => <path transform={`translate(${x} ${y}) rotate(${kut}) scale(${k})`} d="M0 16V0M0 0-13-18M0 0 13-18" fill="none" stroke={boja} strokeWidth="4.5" strokeLinecap="round" />
const Stanica = ({ x, y, r = 28, boja, tamna = '#0b2530', jezgra = .48, children }) => <g><circle cx={x} cy={y} r={r} fill={tamna} stroke={boja} strokeWidth="3.5" /><circle cx={x} cy={y} r={r * jezgra} fill={boja} fillOpacity=".55" />{children}</g>
const Dendriticka = ({ x, y }) => <g transform={`translate(${x} ${y})`}><path d="M-14-22-24-42-4-28 8-46 16-24 40-28 26-8 44 10 22 14 18 38 2 24-18 38-20 14-42 10-26-6-40-26z" fill="#2e1f52" stroke={LJ} strokeWidth="3.5" strokeLinejoin="round" /><circle r="11" fill={LJ} fillOpacity=".55" /></g>
// Komadić antigena na držaču (molekuli MHC); otvor gleda udesno.
const Prikaz = ({ x, y }) => <g><path d={`M${x} ${y}h10M${x + 10} ${y - 9}v18`} stroke="#fff" strokeWidth="4" strokeLinecap="round" /><circle cx={x + 17} cy={y} r="5.5" fill={R} /></g>
const Rec = ({ x, y, boja = P }) => <path d={`M${x} ${y}h-9M${x - 18} ${y - 9}q14 0 9 9q5 9-9 9`} fill="none" stroke={boja} strokeWidth="4" strokeLinecap="round" />
const epitel = (zar = []) => n(6, i => <g key={i}><rect x={14 + i * 63} y="70" width="58" height="56" rx="9" fill={zar.includes(i) ? '#4c1024' : '#1b3a3f'} stroke={zar.includes(i) ? R : S} strokeWidth="2.5" /><circle cx={43 + i * 63} cy="106" r="9" fill={zar.includes(i) ? R : S} fillOpacity=".6" /></g>)

const KORACI = [
  ['Virus ulazi', 'Virus prolazi sloj sluzi i ulazi u stanice sluznice. Prva razina obrane je probijena.', <g key="0">
    <rect x="8" y="50" width="384" height="16" rx="8" fill={P} fillOpacity=".25" />{epitel([1, 2])}<Virus x={105} y={28} /><Virus x={170} y={26} /><Virus x={300} y={28} /><Virus x={100} y={84} k={.6} /><Virus x={172} y={84} k={.6} />
    <Tx x={300} y={158}>sluznica dišnoga puta</Tx><Tx x={137} y={186} boja={R}>zaražene stanice</Tx><path d="M128 168 110 132M147 168l18-36" stroke={R} strokeWidth="2" /></g>],
  ['Urođeni odgovor', 'Zaražene stanice otpuštaju interferone, a makrofagi gutaju virusne čestice. To počinje brzo, ali nije usmjereno samo na ovaj virus.', <g key="1">
    {epitel([1, 2])}<path d="M200 60q30-30 60 0M190 50q44-40 84 0" fill="none" stroke={ZU} strokeWidth="3" strokeDasharray="5 5" /><Tx x={232} y={20} boja={ZU}>interferoni</Tx>
    <path d="M92 156c40-20 78 0 70 34-8 30-64 36-82 14-14-18-8-36 12-48z" fill="#4a2a10" stroke={N} strokeWidth="3.5" /><circle cx="108" cy="192" r="12" fill={N} fillOpacity=".55" /><circle cx="140" cy="180" r="15" fill={TAMNO} stroke={N} strokeWidth="2" /><Virus x={140} y={180} k={.7} /><Virus x={184} y={164} k={.8} /><Tx x={176} y={214} a="start" boja={N}>makrofag guta virus</Tx></g>],
  ['Prikaz antigena', 'Dendritička stanica razgradi virus, ode u limfni čvor i na membrani prikaže komadić njegova proteina.', <g key="2">
    <Virus x={34} y={48} /><Dendriticka x={90} y={92} /><Virus x={112} y={96} k={.55} /><Strelica d="M146 92H222" /><Tx x={184} y={78}>putuje</Tx><Tx x={90} y={158}>u tkivu</Tx>
    <Dendriticka x={280} y={92} /><Prikaz x={322} y={92} /><Tx x={286} y={158}>u limfnom čvoru</Tx><Tx x={390} y={30} a="end" boja={R}>prikazani antigen</Tx><path d="M345 38 340 82" stroke={R} strokeWidth="2" /><Tx x={200} y={200} boja={LJ}>dendritička stanica</Tx></g>],
  ['Pomoćnički T-limfocit', 'Aktivira se samo T-limfocit čiji receptor odgovara prikazanom antigenu. Dijeli se i otpušta citokine, signale drugim stanicama.', <g key="3">
    <Dendriticka x={74} y={92} /><Prikaz x={116} y={92} /><Rec x={164} y={92} /><Stanica x={194} y={92} r={29} boja={P} /><Tx x={70} y={160} boja={LJ}>dendritička</Tx><Tx x={194} y={146} boja={P}>pomoćnički T</Tx>
    <Strelica d="M232 74 288 50" /><Strelica d="M232 108 288 130" /><Stanica x={318} y={44} r={20} boja={P} /><Stanica x={318} y={132} r={20} boja={P} />{[[244, 88], [256, 98], [268, 84], [280, 95], [292, 86]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" fill={ZU} />)}<Tx x={332} y={94} boja={ZU}>citokini</Tx></g>],
  ['B-limfocit se dijeli', 'B-limfocit koji je svojim receptorom vezao isti virus prima citokine i dijeli se. Potomci postaju plazma-stanice i memorijske stanice.', <g key="4">
    <Y x={76} y={56} kut={0} k={.8} boja={Z} /><Virus x={76} y={24} k={.9} /><Stanica x={76} y={98} r={29} boja={Z} /><Tx x={76} y={148} boja={Z}>B-limfocit</Tx>{[18, 30, 24].map((x, i) => <circle key={i} cx={x} cy={78 + i * 18} r="4" fill={ZU} />)}
    <Strelica d="M116 84 190 54" /><Strelica d="M116 112 190 146" />{n(3, i => <Stanica key={i} x={220 + i * 52} y={52} r={22} boja={T} jezgra={.35} />)}<Tx x={272} y={98} boja={T}>plazma-stanice</Tx><Stanica x={226} y={152} r={20} boja={Z} /><Stanica x={274} y={152} r={20} boja={Z} /><Tx x={250} y={194} boja={Z}>memorijske stanice</Tx></g>],
  ['Protutijela vežu virus', 'Plazma-stanice izlučuju protutijela. Ona prekriju virus izvan stanica, pa on ne može ući u nove, a fagociti ga lakše prepoznaju.', <g key="5">
    <Stanica x={66} y={90} r={38} boja={T} jezgra={.32}><path d="M40 78q8-14 26-14M44 106q10 12 28 10M92 76q6 14 0 28" fill="none" stroke={T} strokeWidth="3" /></Stanica><Tx x={72} y={154} boja={T}>plazma-stanica</Tx><Strelica d="M112 90H168" />
    <Y x={150} y={48} kut={30} k={.8} /><Y x={156} y={130} kut={80} k={.8} />
    <Virus x={278} y={92} k={1.7} />{[0, 72, 144, 216, 288].map(k => <g key={k} transform={`rotate(${k} 278 92)`}><Y x={278} y={48} kut={180} k={.9} /></g>)}<Tx x={278} y={172} boja={ZU}>protutijela prekrivaju virus</Tx></g>],
  ['Ubijanje zaraženih stanica', 'Istodobno citotoksični T-limfociti prepoznaju virusni komadić na zaraženoj stanici, otvaraju joj pore i pokreću njezinu smrt.', <g key="6">
    <rect x="40" y="46" width="110" height="96" rx="14" fill="#4c1024" stroke={R} strokeWidth="3" strokeDasharray="9 6" /><circle cx="78" cy="112" r="14" fill={R} fillOpacity=".5" /><Virus x={76} y={72} k={.7} /><Virus x={114} y={116} k={.7} /><Prikaz x={152} y={94} /><Rec x={200} y={94} /><Stanica x={234} y={94} r={33} boja={P} />
    {[[206, 60], [188, 54], [170, 58]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="4.5" fill={ZU} />)}<Tx x={96} y={168} boja={R}>zaražena stanica</Tx><Tx x={258} y={152} boja={P}>citotoksični T</Tx><Tx x={204} y={34} boja={ZU}>tvari koje otvaraju pore</Tx></g>],
  ['Smirivanje i pamćenje', 'Virus je uklonjen i većina limfocita odumire. Ostaju memorijske B i T-stanice, spremne za isti antigen.', <g key="7">
    {epitel([])}<Stanica x={90} y={168} r={21} boja={Z} /><Stanica x={150} y={168} r={21} boja={Z} /><Stanica x={250} y={168} r={21} boja={P} /><Stanica x={310} y={168} r={21} boja={P} /><Tx x={120} y={212} boja={Z}>memorijske B</Tx><Tx x={280} y={212} boja={P}>memorijske T</Tx><Tx x={200} y={48}>oporavljena sluznica</Tx></g>],
]

function Odgovor() {
  const [i, setI] = useState(0)
  const [ime, opis, crtez] = KORACI[i], kraj = i === KORACI.length - 1
  return <div>
    <svg viewBox="0 0 400 226" role="img" aria-label={`Imunosni odgovor, korak ${i + 1}: ${ime}`}><Vrh /><rect width="400" height="226" rx="14" fill={TAMNO} />{crtez}</svg>
    <p className={s.opis} aria-live="polite" style={{ minHeight: '6em' }}><strong>{i + 1}/{KORACI.length} {ime}.</strong> {opis}</p>
    <div className={s.gumbi}>
      <button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>‹ natrag</button>
      <button type="button" onClick={() => setI(kraj ? 0 : i + 1)}>{kraj ? 'ispočetka' : 'sljedeći korak ›'}</button>
    </div>
  </div>
}

const DIJELOVI = {
  1: ['antigen', 'Dio površine uzročnika koji protutijelo prepoznaje. Ovdje je to protein na površini virusa.'],
  2: ['mjesto za vezanje antigena', 'Oblikom odgovara jednomu antigenu. Protutijelo oblika slova Y ima dva jednaka mjesta.'],
  3: ['laki lanac', 'Kraći polipeptidni lanac s vanjske strane kraka. Zajedno s teškim oblikuje mjesto vezanja.'],
  4: ['teški lanac', 'Dulji polipeptidni lanac. Dva teška lanca tvore držak za koji se vežu fagociti i komplement.'],
  5: ['disulfidni most', 'Kovalentna veza između atoma sumpora. Drži lance zajedno.'],
}
const MJESTA = { 1: [98, 44], 2: [312, 74], 3: [286, 142], 4: [232, 236], 5: [166, 186] }

function Protutijelo({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 290" role="img" aria-label="Shema protutijela vezanoga za antigen na površini virusa, s pet označenih dijelova"><rect width="400" height="290" rx="14" fill={TAMNO} />
      <circle cx="30" cy="10" r="74" fill="#4c1024" stroke={R} strokeWidth="4" />
      <g transform="translate(83 62) rotate(-45)"><path d="M-7 0V20L0 32 7 20V0z" fill={R} /></g>
      <g transform="translate(20 84)"><path d="M-7 0V20L0 32 7 20V0z" fill={R} /></g>
      <g fill="none" strokeWidth="13" strokeLinecap="butt" strokeLinejoin="round">
        <path d="M191 276V172L112 88M209 276V172L288 88" stroke={ZU} /><path d="M160 164 96 98M240 164 304 98" stroke={T} />
      </g>
      <path d="M184 194H216M184 208H216M171 160 163 168M229 160 237 168" stroke="#fff" strokeWidth="4" />
      {Object.entries(MJESTA).map(([k, [x, y]]) => <g key={k} data-oznaka={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>
        <circle cx={x} cy={y} r="13" fill={b === k ? T : '#fff'} stroke={TAMNO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TAMNO}>{k}</text></g>)}
    </svg>
    {!bezNaziva && <><div className={s.gumbi}>{Object.entries(DIJELOVI).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
      <p className={s.opis} aria-live="polite">{b ? <><strong>{DIJELOVI[b][0]}.</strong> {DIJELOVI[b][1]}</> : 'Odaberi broj.'}</p></>}
  </div>
}

// Zamišljeni model: porast od `kasni` do `vrh` dana nakon susreta, zatim polagan pad.
const porast = (d, kasni, vrh, visina, pad) => {
  if (d <= kasni) return 0
  if (d >= vrh) return visina * Math.exp(-(d - vrh) / pad)
  const u = (d - kasni) / (vrh - kasni)
  return visina * u * u * (3 - 2 * u)
}
const DRUGI = 40, prva = d => porast(d, 5, 14, 10, 22), druga = d => porast(d - DRUGI, 2, 9, 100, 70)
const gx = d => 50 + d * 4.2, gy = v => 200 - v * 1.6
const put = f => 'M' + n(161, i => `${gx(i / 2).toFixed(1)} ${gy(f(i / 2)).toFixed(1)}`).join('L')

function Graf() {
  const [d, setD] = useState(20)
  const [isti, setIsti] = useState(true)
  const A = x => prva(x) + (isti ? druga(x) : 0), B = x => isti ? 0 : prva(x - DRUGI)
  const br = v => v.toLocaleString('hr-HR', { maximumFractionDigits: 0 })
  const faza = d < 5 ? 'Prvi susret je bio, ali protutijela još nema: limfociti se tek aktiviraju i dijele.'
    : d <= 14 ? 'Primarna reakcija: plazma-stanice počinju izlučivati protutijela.'
      : d < DRUGI ? 'Protutijela se polako razgrađuju, a memorijske stanice ostaju.'
        : isti ? (d < 43 ? 'Drugi susret s A: memorijske stanice se aktiviraju.' : d <= 49 ? 'Sekundarna reakcija: protutijela anti-A brzo rastu do mnogo višega vrha.' : 'Nakon vrha anti-A polako pada, ali ga je i dalje mnogo više nego nakon prvoga susreta.')
          : d < 46 ? 'B je nov antigen, pa odgovor tek počinje. Anti-A se i dalje smanjuje.' : 'Reakcija na B je primarna. Pamćenje na A ovdje ne pomaže.'
  return <div>
    <div className={s.gumbi} role="group" aria-label="Antigen pri drugom susretu"><button type="button" aria-pressed={isti} onClick={() => setIsti(true)}>isti antigen A</button><button type="button" aria-pressed={!isti} onClick={() => setIsti(false)}>drugi antigen B</button></div>
    <svg viewBox="0 0 400 262" role="img" aria-label={`Količina protutijela u krvi tijekom 80 dana. Prvi susret s antigenom A je 0. dana, a 40. dana susret s antigenom ${isti ? 'A' : 'B'}.`}><rect width="400" height="262" rx="14" fill={TAMNO} /><Vrh />
      {[0, 50, 100].map(v => <g key={v}><path d={`M50 ${gy(v)}H386`} stroke="#fff" strokeOpacity={v ? .15 : .6} strokeWidth="1.5" /><Tx x={44} y={gy(v) + 5} a="end" v={14}>{v}</Tx></g>)}
      {[0, 20, 40, 60, 80].map(v => <Tx key={v} x={gx(v)} y={220} v={14}>{v}</Tx>)}<Tx x={218} y={246} v={14}>dani od prvoga susreta</Tx><Tx x={14} y={18} a="start" v={14}>protutijela (zamišljene jedinice)</Tx>
      <Strelica d={`M${gx(0)} 142V192`} /><Tx x={56} y={132} a="start" v={14}>1. susret: A</Tx><Strelica d={`M${gx(DRUGI)} 92V192`} /><Tx x={gx(DRUGI) - 6} y={84} a="end" v={14}>{isti ? '2. susret: A' : '1. susret: B'}</Tx>
      <path d={put(A)} fill="none" stroke={ZU} strokeWidth="4" />{!isti && <path d={put(B)} fill="none" stroke={P} strokeWidth="4" strokeDasharray="7 4" />}
      {isti ? <Tx x={368} y={118} a="end" boja={ZU}>anti-A</Tx> : <><Tx x={150} y={172} boja={ZU}>anti-A</Tx><Tx x={318} y={172} boja={P}>anti-B</Tx></>}
      <path d={`M${gx(d)} 30V200`} stroke={T} strokeWidth="2" strokeDasharray="4 4" /><circle cx={gx(d)} cy={gy(A(d))} r="6" fill={ZU} stroke="#fff" strokeWidth="2" />{!isti && d >= DRUGI && <circle cx={gx(d)} cy={gy(B(d))} r="6" fill={P} stroke="#fff" strokeWidth="2" />}
    </svg>
    <label style={{ display: 'block' }}>Dan: <b>{d}</b><input type="range" min="0" max="80" value={d} onChange={e => setD(+e.target.value)} aria-label="Dan" aria-valuetext={`${d}. dan`} style={{ width: '100%', height: 32, accentColor: 'var(--a)' }} /></label>
    <p className={s.opis} aria-live="polite" style={{ minHeight: '4.6em' }}><strong>anti-A: {br(A(d))}{!isti && `, anti-B: ${br(B(d))}`}.</strong> {faza}</p>
  </div>
}

const MJ = [[142, 134], [196, 134], [250, 134]]
const Pelud = ({ x, y }) => <g transform={`translate(${x} ${y})`}>{n(8, i => <path key={i} d="M0-11V-16" stroke={N} strokeWidth="4" transform={`rotate(${i * 45})`} />)}<circle r="12" fill="#7c4a12" stroke={N} strokeWidth="2.5" /></g>

function Alergija() {
  const [opet, setOpet] = useState(false)
  return <div>
    <div className={s.gumbi} role="group" aria-label="Susret s alergenom"><button type="button" aria-pressed={!opet} onClick={() => setOpet(false)}>prvi susret</button><button type="button" aria-pressed={opet} onClick={() => setOpet(true)}>ponovljeni susret</button></div>
    <svg viewBox="0 0 400 270" role="img" aria-label={opet ? 'Pelud povezuje IgE na mastocitu, a mastocit otpušta histamin' : 'Nakon prvoga susreta plazma-stanica stvara IgE koji se veže za mastocit'}><rect width="400" height="270" rx="14" fill={TAMNO} /><Vrh />
      {!opet ? <>
        <Pelud x={34} y={56} /><Tx x={34} y={96}>pelud</Tx><Strelica d="M58 56H92" /><Stanica x={124} y={56} r={24} boja={Z} /><Tx x={124} y={100} boja={Z}>B-limfocit</Tx><Strelica d="M154 56H190" /><Stanica x={224} y={56} r={26} boja={T} jezgra={.35} /><Tx x={226} y={100} boja={T}>plazma-stanica</Tx><Strelica d="M258 56H292" /><Y x={318} y={58} /><Y x={352} y={58} /><Tx x={336} y={100} boja={ZU}>IgE</Tx>
        <ellipse cx="180" cy="196" rx="92" ry="34" fill="#3b1d3f" stroke={LJ} strokeWidth="3.5" />{n(9, i => <circle key={i} cx={112 + i * 17} cy={190 + (i % 3) * 9} r="5" fill={R} />)}{[120, 180, 240].map(x => <Y key={x} x={x} y={150} k={.95} />)}<Strelica d="M326 112Q312 146 262 146" /><Tx x={180} y={254} boja={LJ}>mastocit s histaminom</Tx>
      </> : <>
        <ellipse cx="196" cy="196" rx="112" ry="34" fill="#3b1d3f" stroke={LJ} strokeWidth="3.5" />{MJ.map(([x]) => <Y key={x} x={x} y={148} />)}<Pelud x={169} y={114} /><Pelud x={223} y={114} /><Tx x={196} y={84}>pelud povezuje IgE</Tx>
        {n(5, i => <circle key={i} cx={140 + i * 26} cy={196 + (i % 2) * 10} r="5" fill={R} />)}{[[318, 170], [336, 186], [322, 206], [348, 204], [354, 170], [74, 172], [56, 190], [72, 210], [44, 210], [40, 174]].map(([x, y]) => <circle key={x + '-' + y} cx={x} cy={y} r="5" fill={R} />)}
        <Tx x={352} y={152} a="end" boja={R}>histamin</Tx><Tx x={196} y={254} boja={LJ}>mastocit</Tx><Tx x={200} y={32}>simptomi: svrbež, kihanje, curenje nosa</Tx></>}
    </svg>
    <p className={s.opis} aria-live="polite" style={{ minHeight: '4.6em' }}>{opet ? 'IgE je već na mastocitima. Pelud poveže susjedna protutijela i mastocit u nekoliko minuta otpusti histamin.' : 'Nema simptoma. Nastaju protutijela IgE i vežu se za mastocite. Osoba je postala osjetljiva na pelud.'}</p>
  </div>
}

const GRUPE = ['0', 'A', 'B', 'AB']
const antigeni = (g, rh) => [...(g === '0' ? [] : g.split('')), ...(rh ? ['D'] : [])]
const anti = g => ['A', 'B'].filter(x => !g.includes(x))
const BOJE = { A: ZU, B: P, D: Z }
const Oblik = ({ v, x, y, k = 1 }) => <path transform={`translate(${x} ${y}) scale(${k})`} d={{ A: 'M0-8 8 6H-8z', B: 'M-7-7H7V7H-7z', D: 'M-7 0A7 7 0 1 0 7 0A7 7 0 1 0-7 0z' }[v]} fill={BOJE[v]} stroke={TAMNO} strokeWidth="1.5" />
const naziv = (g, rh) => g + (rh ? '\u00a0Rh⁺' : '\u00a0Rh⁻')
const popis = (a, prazno) => a.length ? a.join(' i ') : prazno

/** Ishod za davatelja i primatelja: antigeni s kojima se protutijela sudare. */
function sudar(dav, prim, plazma) {
  if (plazma) return { protiv: anti(dav[0]).filter(x => prim[0].includes(x)), rh: false }
  return { protiv: anti(prim[0]).filter(x => dav[0].includes(x)), rh: dav[1] && !prim[1] }
}

const Izbor = ({ ime, v, set }) => <div className={s.gumbi} role="group" aria-label={ime} style={{ alignItems: 'center', gap: 6 }}><span style={{ width: '100%' }}>{ime}: <b>{naziv(...v)}</b></span>
  {GRUPE.map(g => <button key={g} type="button" aria-pressed={v[0] === g} aria-label={`${ime}: grupa ${g}`} onClick={() => set([g, v[1]])}>{g}</button>)}
  {[true, false].map(r => <button key={String(r)} type="button" aria-pressed={v[1] === r} aria-label={`${ime}: Rh ${r ? 'pozitivan' : 'negativan'}`} onClick={() => set([v[0], r])}>{r ? 'Rh⁺' : 'Rh⁻'}</button>)}</div>

function Krv() {
  const [dav, setDav] = useState(['A', true])
  const [prim, setPrim] = useState(['0', true])
  const [plazma, setPlazma] = useState(false)
  const { protiv, rh } = sudar(dav, prim, plazma)
  const lose = protiv.length > 0
  const er = plazma ? prim : dav, ag = antigeni(...er), at = anti((plazma ? dav : prim)[0])
  const polozaji = lose ? [[150, 66], [250, 66], [200, 152]] : [[80, 72], [320, 72], [200, 140]]
  const slobodna = [[148, 40], [252, 40], [118, 148], [286, 148]]
  const mogu = GRUPE.flatMap(g => [false, true].map(r => [g, r])).filter(d => { const x = sudar(d, prim, plazma); return !x.protiv.length && !x.rh })
  const primaju = plazma ? 'plazmu ' + GRUPE.filter(g => mogu.some(m => m[0] === g)).join(', ') : 'eritrocite ' + mogu.map(m => naziv(...m)).join(', ')
  const ishod = lose ? 'Ne odgovara.' : rh ? 'U pravilu se ne daje.' : 'Odgovara.'
  const zasto = lose ? `Protutijela ${popis(protiv.map(x => 'anti-' + x))} (${plazma ? 'davatelj' : 'primatelj'}) vežu ${plazma ? 'primateljeve' : 'davateljeve'} eritrocite i sljepljuju ih.`
    : rh ? 'Primatelj nema antigen D, pa može stvoriti protutijela anti-D. Sljedeći bi takav susret bio opasan.'
      : `Nijedno AB0 protutijelo iz ${plazma ? 'plazme davatelja' : 'plazme primatelja'} nema svoj antigen na ovim eritrocitima.`
  return <div>
    <div className={s.gumbi} role="group" aria-label="Što se daje"><button type="button" aria-pressed={!plazma} onClick={() => setPlazma(false)}>daju se eritrociti</button><button type="button" aria-pressed={plazma} onClick={() => setPlazma(true)}>daje se plazma</button></div>
    <Izbor ime="Davatelj" v={dav} set={setDav} /><Izbor ime="Primatelj" v={prim} set={setPrim} />
    <svg viewBox="0 0 400 262" role="img" aria-label={`Davatelj ${naziv(...dav)}, primatelj ${naziv(...prim)}, daje se ${plazma ? 'plazma' : 'koncentrat eritrocita'}. ${ishod}`}>
      <defs><radialGradient id="b18-eritrocit"><stop offset="0" stopColor="#d9466b" /><stop offset=".45" stopColor="#c02a50" /><stop offset="1" stopColor="#9f1239" /></radialGradient></defs><rect width="400" height="262" rx="14" fill={TAMNO} /><rect x="6" y="6" width="388" height="190" rx="12" fill="#3a1f0f" fillOpacity=".55" stroke={lose ? R : rh ? ZU : Z} strokeWidth="3" />
      {polozaji.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="36" fill="url(#b18-eritrocit)" stroke={R} strokeWidth="3" />
        {ag.flatMap((v, j) => n(2, m => { const kut = lose ? [-150, -30, 90][i] * Math.PI / 180 + ((j * 2 + m) / (ag.length * 2 - 1) - .5) * 2.5 : (j * 2 + m) * Math.PI / ag.length + .5; return <Oblik key={v + m} v={v} x={x + 36 * Math.cos(kut)} y={y + 36 * Math.sin(kut)} /> }))}</g>)}
      {lose ? [[200, 66, 180], [225, 109, -60], [175, 109, 60]].map(([x, y, kut], i) => { const v = protiv[i % protiv.length]; return <g key={i} transform={`translate(${x} ${y}) rotate(${kut})`}><Y x={0} y={19} k={1.05} boja="#fff" /><Oblik v={v} x={-15} y={0} /><Oblik v={v} x={15} y={0} /></g> })
        : at.length > 0 && slobodna.map(([x, y], i) => { const v = at[i % at.length]; return <g key={i}><Y x={x} y={y} boja="#fff" /><Oblik v={v} x={x - 13} y={y - 20} k={.65} /><Oblik v={v} x={x + 13} y={y - 20} k={.65} /></g> })}
      <Oblik v="A" x={26} y={216} /><Tx x={40} y={221} a="start" v={14}>antigen A</Tx><Oblik v="B" x={136} y={216} /><Tx x={150} y={221} a="start" v={14}>antigen B</Tx><Oblik v="D" x={246} y={216} /><Tx x={260} y={221} a="start" v={14}>antigen D (Rh)</Tx>
      <Y x={24} y={246} k={.55} boja="#fff" /><Tx x={40} y={248} a="start" v={14}>protutijelo, na vrhu je znak njegova antigena</Tx>
    </svg>
    <p className={s.opis} aria-live="polite" style={{ minHeight: '7.6em' }}><strong>{ishod}</strong> {zasto} Primatelj {naziv(...prim)} prema ovom pravilu može primiti {primaju}.{plazma && ' Rh se ovdje ne računa jer davatelj obično nema anti-D.'}</p>
  </div>
}

export default { odgovor: Odgovor, protutijelo: Protutijelo, graf: Graf, alergija: Alergija, krv: Krv }
