'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Crveno: uzročnik ili bolesni, zeleno: zaštita ili osjetljive bakterije, žuto: otporne bakterije.
const Z = '#4ade80', R = '#fb7185', P = '#38bdf8', ZU = '#fbbf24', S = '#94a3b8', T = '#2dd4bf', TAMNO = '#04181b', SV = '#e2e8f0'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const broj = x => x.toLocaleString('hr-HR', { useGrouping: x >= 10000 }).replaceAll('.', '\u00a0')
const Tx = ({ x, y, children, v = 14, b = SV, a = 'middle', d }) => <text x={x} y={y} textAnchor={a} fontSize={v} fontWeight={d ? 700 : 400} fill={b}>{children}</text>
const Izbor = ({ stavke, b, setB, opis }) => <div className={s.gumbi} role="group" aria-label={opis}>{stavke.map(([k, ime]) =>
  <button key={k} type="button" aria-pressed={b === k} onClick={() => setB(k)}>{ime}</button>)}</div>

/* ---------- 1. Epidemiološki lanac ---------- */
const KARIKE = [['izvor', 'zaraze'], ['put', 'prijenosa'], ['ulazno', 'mjesto'], ['količina i', 'virulencija'], ['osjetljiv', 'domaćin']]
const IMENA = KARIKE.map(k => k.join(' '))
// Za svaku bolest: [što je karika, čime se prekida ili null]. `kraj` je ono što slijedi nakon pete karike.
const BOLESTI = {
  gripa: { ime: 'gripa', karike: [
    ['Bolesna osoba kašljanjem i govorom izbacuje viruse, katkad i prije prvih simptoma.', 'Bolesna osoba ostaje kod kuće, pa oko nje nema novih domaćina.'],
    ['Virus putuje kapljicama i česticama u zraku, a rjeđe rukama i predmetima.', 'Kašljanje u lakat ili maramicu i pranje ruku smanjuju prijenos.'],
    ['Virus ulazi kroz sluznicu nosa, usta i očiju.', 'Lice se ne dodiruje neopranim rukama, a maska pokriva nos i usta.'],
    ['Za zarazu mora stići dovoljno virusa. U neprozračenoj sobi nakupi ih se više.', 'Prozračivanje smanjuje broj virusnih čestica u zraku.'],
    ['Osoba nema prikladnu zaštitu od toga soja, pa se virus umnaža.', 'Cijepljena osoba rjeđe oboli, a ako oboli, bolest je u pravilu blaža.'],
  ], kraj: 'Zaražena osoba postaje novi izvor. Lanac se zatvara i kreće ispočetka.', krug: true },
  kolera: { ime: 'kolera', karike: [
    ['Zaražena osoba izlučuje bakteriju stolicom, i kad nema simptoma.', 'Bolesnik se liječi, a njegova se stolica sigurno zbrinjava.'],
    ['Otpadna voda onečisti vodu za piće ili hranu.', 'Kanalizacija je odvojena od izvora vode za piće.'],
    ['Bakterija ulazi kroz usta.', 'Ruke se peru prije jela, a voda iz sumnjivoga izvora se ne pije.'],
    ['Želučana kiselina ubije dio bakterija, pa bolest uzrokuje tek njihov velik broj.', 'Prokuhavanje ili kloriranje vode ubija bakterije.'],
    ['Osoba nema zaštitu, bakterije se nasele u crijevu i stvaraju toksin.', 'U ugroženim područjima primjenjuje se cjepivo koje se guta.'],
  ], kraj: 'Zaražena osoba stolicom izlučuje bakterije i postaje novi izvor.', krug: true },
  tetanus: { ime: 'tetanus', karike: [
    ['Izvor nije bolesnik. Spore bakterije nalaze se u tlu i životinjskom izmetu.', null],
    ['Spore dospiju na trn, čavao ili alat zaprljan zemljom.', 'Pri radu u vrtu nose se rukavice i čvrsta obuća.'],
    ['Spore ulaze kroz ranu, osobito duboku i prljavu.', 'Neozlijeđena koža je prepreka, a rana se odmah zaštiti.'],
    ['U dubokoj rani s malo kisika spore proklijaju, bakterije se umnože i stvaraju toksin.', 'Rana se temeljito ispere, pa u njoj ostane manje spora.'],
    ['Osoba nije cijepljena ili joj je zaštita oslabjela, pa toksin djeluje na živce.', 'Redovito cijepljenje i docjepljivanje štite od toksina.'],
  ], kraj: 'Osoba je oboljela, ali tetanus ne prelazi s čovjeka na čovjeka. Ovdje niz završava.', krug: false },
}
const X = i => 40 + i * 80

function Lanac({ bezNaziva }) {
  const [b, setB] = useState('gripa')
  const [k, setK] = useState(0)
  const [prekid, setPrekid] = useState(false)
  const bolest = BOLESTI[b], [opis, mjera] = bolest.karike[Math.min(k, 4)], kraj = k === 5
  const odaberi = x => { setB(x); setK(0); setPrekid(false) }
  const boja = i => bezNaziva ? P : prekid && i === k ? Z : i > k || (prekid && i > k) ? '#475569' : R
  return <div>
    {!bezNaziva && <Izbor stavke={Object.entries(BOLESTI).map(([x, y]) => [x, y.ime])} b={b} setB={odaberi} opis="Bolest" />}
    <svg viewBox="0 0 400 190" role="img" aria-label={bezNaziva ? 'Pet povezanih karika epidemiološkoga lanca označenih brojevima od 1 do 5' : `Epidemiološki lanac, bolest: ${bolest.ime}. ${prekid ? `Lanac je prekinut na karici ${IMENA[k]}.` : kraj ? 'Zaraza je prošla svih pet karika.' : `Zaraza je na karici ${IMENA[k]}.`}`}>
      <rect width="400" height="190" rx="14" fill={TAMNO} />
      {(bezNaziva || (kraj && bolest.krug)) && <><path d="M360 50V22H40v22" fill="none" stroke={bezNaziva ? S : R} strokeWidth="3" strokeDasharray="6 5" /><path d="M33 40l7 11 7-11z" fill={bezNaziva ? S : R} /></>}
      {!bezNaziva && kraj && !bolest.krug && <Tx x={200} y={28} b={Z}>nema prijenosa na drugu osobu</Tx>}
      {n(4, i => <g key={i}><path d={`M${X(i) + 26} 80h28`} stroke={bezNaziva ? S : i < k ? R : '#475569'} strokeWidth="7" strokeLinecap="round" strokeDasharray={!bezNaziva && prekid && i >= k ? '1 12' : undefined} /></g>)}
      {n(5, i => <g key={i} data-oznaka={i + 1}>
        <circle cx={X(i)} cy="80" r="25" fill={!bezNaziva && prekid && i === k ? Z : '#0f2a33'} stroke={boja(i)} strokeWidth="6" />
        <Tx x={X(i)} y={87} v={20} d b={!bezNaziva && prekid && i === k ? TAMNO : '#fff'}>{i + 1}</Tx></g>)}
      {!bezNaziva && KARIKE.map(([a, c], i) => <g key={i}><Tx x={X(i)} y={132} b={i === k ? '#fff' : S} d={i === k}>{a}</Tx><Tx x={X(i)} y={150} b={i === k ? '#fff' : S} d={i === k}>{c}</Tx></g>)}
      {bezNaziva && <>
        <Tx x={40} y={132}>bolesna</Tx><Tx x={40} y={150}>osoba</Tx><Tx x={120} y={132}>kapljice</Tx><Tx x={120} y={150}>i ruke</Tx><Tx x={200} y={132}>sluznica</Tx><Tx x={200} y={150}>nosa</Tx>
        <Tx x={280} y={132}>mnogo</Tx><Tx x={280} y={150}>virusa</Tx><Tx x={360} y={132}>osoba bez</Tx><Tx x={360} y={150}>zaštite</Tx></>}
      {!bezNaziva && prekid && <Tx x={200} y={178} b={Z} d>lanac je prekinut</Tx>}
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi}>
        <button type="button" disabled={kraj || prekid} onClick={() => setK(k + 1)}>sljedeća karika ›</button>
        <button type="button" disabled={kraj || prekid || !mjera} onClick={() => setPrekid(true)}>prekini ovdje</button>
        <button type="button" disabled={k === 0 && !prekid} onClick={() => { setK(0); setPrekid(false) }}>ispočetka</button>
      </div>
      <p className={s.opis} aria-live="polite">{kraj ? bolest.kraj : prekid ? <><strong>Prekid, {IMENA[k]}.</strong> {mjera} Sljedeće se karike ne ostvare.</> : <><strong>{k + 1}. {IMENA[k]}.</strong> {opis}{!mjera && ' Taj se izvor ne može ukloniti, pa se lanac prekida dalje.'}</>}</p>
    </>}
  </div>
}

/* ---------- 2. Širenje kroz naraštaje zaraze ---------- */
const UDJELI = [0, 25, 50, 75]
function Sirenje() {
  const [u, setU] = useState(0)
  const [g, setG] = useState(1)
  const r = 2 * (1 - u / 100)
  const novi = n(5, i => 16 * r ** i), zbroj = novi.slice(0, g + 1).reduce((a, x) => a + x, 0)
  return <div>
    <svg viewBox="0 0 400 250" role="img" aria-label={`Broj novozaraženih u naraštajima od 0 do ${g}: ${novi.slice(0, g + 1).map(broj).join(', ')}`}>
      <rect width="400" height="250" rx="14" fill={TAMNO} />
      <Tx x={14} y={24} a="start" b={S}>novozaraženi</Tx>
      <path d="M20 206h364" stroke={S} strokeWidth="2" />
      {novi.map((x, i) => { const h = Math.max(2, 145 * x / 256), cx = 56 + i * 73; return <g key={i} opacity={i <= g ? 1 : 0}>
        <rect x={cx - 22} y={206 - h} width="44" height={h} rx="4" fill={r > 1 ? R : r === 1 ? ZU : Z} /><Tx x={cx} y={198 - h} d>{broj(x)}</Tx></g> })}
      {n(5, i => <Tx key={i} x={56 + i * 73} y={224} b={i === g ? '#fff' : S} d={i === g}>{i}</Tx>)}
      <Tx x={200} y={243} b={S}>naraštaj zaraze</Tx>
    </svg>
    <p>Udio otpornih osoba:</p>
    <Izbor stavke={UDJELI.map(x => [x, x + ' %'])} b={u} setB={setU} opis="Udio otpornih osoba" />
    <div className={s.gumbi}><button type="button" disabled={g === 0} onClick={() => setG(g - 1)}>‹ prethodni naraštaj</button><button type="button" disabled={g === 4} onClick={() => setG(g + 1)}>sljedeći naraštaj ›</button></div>
    <p className={s.opis} aria-live="polite"><strong>Jedna osoba zarazi prosječno {broj(r)}.</strong> {r > 1 ? 'Svaki je naraštaj veći od prethodnoga, pa epidemija raste.' : r === 1 ? 'Broj novozaraženih se ne mijenja.' : 'Svaki je naraštaj manji od prethodnoga, pa se širenje gasi.'} Ukupno zaraženih do sada: {broj(zbroj)}.</p>
  </div>
}

/* ---------- 3. Krivulja rasta ---------- */
// Model: 1000 stanica, 2 h prilagodbe, zatim udvostručenje svakih 30 min do 8. sata, stalan broj do 14. sata, pa opadanje.
const zive = t => t <= 2 ? 1000 : t <= 8 ? 1000 * 2 ** ((t - 2) * 2) : t <= 14 ? 4096000 : 4096000 * 10 ** (-(t - 14) * .3)
const FAZE = [
  [0, 2, 'faza prilagodbe', 'Broj stanica se gotovo ne mijenja. Bakterije stvaraju enzime potrebne za nove uvjete i pripremaju se za diobu.'],
  [2, 8, 'eksponencijalna faza', 'Hrane i prostora ima dovoljno. Broj se udvostručuje u jednakim razmacima, ovdje svakih 30 minuta.'],
  [8, 14, 'stacionarna faza', 'Hrane je sve manje, a otpadnih tvari sve više. Nastaje podjednako stanica koliko ih i ugiba.'],
  [14, 20, 'faza odumiranja', 'Hrana je potrošena, a otpadne tvari štete. Ugiba više stanica nego što nastaje.'],
]
const gx = t => 46 + t * 17, gy = N => 206 - (Math.log10(N) - 2) * 32
function Rast({ bezNaziva }) {
  const [t, setT] = useState(5)
  const f = FAZE.findIndex(x => t <= x[1] && (t > x[0] || t === 0)), N = zive(t)
  return <div>
    <svg viewBox="0 0 400 260" role="img" aria-label={bezNaziva ? 'Krivulja rasta populacije bakterija podijeljena na četiri dijela označena brojevima' : `Krivulja rasta populacije bakterija. Nakon ${t} sati: ${FAZE[f][2]}, oko ${broj(Math.round(N / 100) * 100)} živih stanica.`}>
      <rect width="400" height="260" rx="14" fill={TAMNO} />
      {FAZE.map(([a, b], i) => <rect key={i} x={gx(a)} y="40" width={gx(b) - gx(a)} height="166" fill={!bezNaziva && i === f ? T : '#fff'} fillOpacity={!bezNaziva && i === f ? .2 : i % 2 ? .07 : .03} />)}
      <Tx x={14} y={24} a="start" b={S}>broj živih stanica (logaritamska ljestvica)</Tx>
      {[[3, '10³'], [4, '10⁴'], [5, '10⁵'], [6, '10⁶'], [7, '10⁷']].map(([e, o]) => <g key={e}><path d={`M46 ${gy(10 ** e)}h340`} stroke="#fff" strokeOpacity=".12" /><Tx x={34} y={gy(10 ** e) + 5} a="end" b={S}>{o}</Tx></g>)}
      <path d="M46 40v166h340" fill="none" stroke={S} strokeWidth="2" />
      <path d={'M' + [0, 2, 8, 14, 20].map(x => `${gx(x)} ${gy(zive(x))}`).join('L')} fill="none" stroke={Z} strokeWidth="5" strokeLinejoin="round" />
      {[0, 4, 8, 12, 16, 20].map(x => <Tx key={x} x={gx(x)} y={224} b={S}>{x}</Tx>)}
      <Tx x={216} y={245} b={S}>vrijeme u satima</Tx>
      {FAZE.map(([a, b], i) => { const cx = (gx(a) + gx(b)) / 2; return <g key={i} data-oznaka={i + 1}><circle cx={cx} cy="190" r="13" fill={!bezNaziva && i === f ? T : '#fff'} /><Tx x={cx} y={195} v={15} d b={TAMNO}>{i + 1}</Tx></g> })}
      {!bezNaziva && <circle cx={gx(t)} cy={gy(N)} r="8" fill={ZU} stroke={TAMNO} strokeWidth="3" />}
    </svg>
    {!bezNaziva && <>
      <input type="range" min="0" max="20" value={t} onChange={e => setT(+e.target.value)} aria-label="Vrijeme u satima" aria-valuetext={`${t} sati, ${FAZE[f][2]}`} style={{ width: '100%', height: 32, accentColor: 'var(--a)' }} />
      <p className={s.opis} aria-live="polite"><strong>{t}. sat, {f + 1}. {FAZE[f][2]}: oko {broj(Math.round(N / 100) * 100)} živih stanica.</strong> {FAZE[f][3]}</p>
    </>}
  </div>
}

/* ---------- 4. Antibiogram ---------- */
// Zamišljene granice u mm: zona jednaka granici ili veća znači osjetljivost.
const GRANICE = { A: 18, B: 14, C: 15, D: 26, E: 15 }
const SOJEVI = { 1: { A: 21, B: 10, C: 17, D: 23, E: 6 }, 2: { A: 12, B: 19, C: 11, D: 20, E: 6 } }
const MM = 2.75
function Antibiogram() {
  const [soj, setSoj] = useState('1')
  const [d, setD] = useState('A')
  const z = SOJEVI[soj][d], g = GRANICE[d], osj = z >= g
  const mjesto = i => [138 + 72 * Math.sin(i * 1.2566), 146 - 72 * Math.cos(i * 1.2566)]
  return <div>
    <p>Uzorak bolesnika:</p>
    <Izbor stavke={[['1', 'bakterija 1'], ['2', 'bakterija 2']]} b={soj} setB={setSoj} opis="Uzorak" />
    <svg viewBox="0 0 400 290" role="img" aria-label={`Antibiogram bakterije ${soj}. Promjeri zona u milimetrima: ${Object.entries(SOJEVI[soj]).map(([k, x]) => `${k} ${x}`).join(', ')}.`}>
      <rect width="400" height="290" rx="14" fill={TAMNO} />
      <circle cx="138" cy="146" r="127" fill="#a3b18a" stroke={SV} strokeWidth="4" />
      {Object.entries(SOJEVI[soj]).map(([k, x], i) => { const [cx, cy] = mjesto(i); return <g key={k} onClick={() => setD(k)} style={{ cursor: 'pointer' }}>
        {x > 6 && <circle cx={cx} cy={cy} r={x * MM / 2} fill="#1f2a1c" />}
        <circle cx={cx} cy={cy} r="10" fill="#fff" stroke={d === k ? '#0f766e' : '#64748b'} strokeWidth={d === k ? 4 : 1.5} /><Tx x={cx} y={cy + 5} d b={TAMNO}>{k}</Tx>
        {d === k && x > 6 && <path d={`M${cx - x * MM / 2} ${cy + 15}h${x * MM}m0-5v10m${-x * MM}-10v10`} stroke={ZU} strokeWidth="3" fill="none" />}</g> })}
      <Tx x={334} y={44} v={18} d>disk {d}</Tx>
      <Tx x={334} y={78} b={S}>izmjereno</Tx><Tx x={334} y={102} v={20} d b={ZU}>{z} mm</Tx>
      <Tx x={334} y={136} b={S}>granica</Tx><Tx x={334} y={160} v={20} d>{g} mm</Tx>
      <rect x="276" y="184" width="116" height="34" rx="8" fill={osj ? '#14532d' : '#881337'} /><Tx x={334} y={206} d b="#fff">{osj ? 'osjetljiva' : 'otporna'}</Tx>
    </svg>
    <Izbor stavke={Object.keys(GRANICE).map(k => [k, 'disk ' + k])} b={d} setB={setD} opis="Disk s antibiotikom" />
    <p className={s.opis} aria-live="polite">{z === 6 ? `Bakterije rastu do ruba diska ${d}. Zone nema, a 6 mm je promjer samoga diska.` : osj ? `Zona oko diska ${d} doseže granicu (${z} mm prema ${g} mm).` : `Zona oko diska ${d} postoji, ali je manja od granice (${z} mm prema ${g} mm).`} Bakterija je {osj ? 'osjetljiva, pa taj antibiotik dolazi u obzir' : 'otporna, pa se od toga antibiotika ne očekuje učinak'}.</p>
  </div>
}

/* ---------- 5. Selekcija otpornih bakterija ---------- */
// Redci: [osjetljive, otporne]. Prostor prima najviše 40 stanica.
const TIJEK = {
  s: [[38, 2, 'Prije liječenja gotovo su sve bakterije osjetljive. Dvije su otporne zbog ranije, slučajne promjene DNA.'], [9, 2, 'Antibiotik ubija osjetljive bakterije. Otporne preživljavaju.'], [0, 2, 'Ostale su samo otporne. Nestali su im suparnici za hranu i prostor.'], [0, 16, 'Otporne se dijele. Nakon triju dioba od 2 ih nastaje 16.'], [0, 40, 'Populacija je opet velika, ali je sada otporna. Isti antibiotik više ne pomaže.']],
  b: [[38, 2, 'Početak je jednak: 38 osjetljivih i 2 otporne bakterije.'], [38, 2, 'Bez antibiotika otpornost ne donosi prednost.'], [38, 2, 'Nastaju nove stanice, a druge ugibaju. Udio otpornih ovdje se ne mijenja.'], [38, 2, 'Osjetljive bakterije zauzimaju prostor i troše hranu.'], [38, 2, 'Otporne su i dalje malobrojne: 2 od 40.']],
}
const RED = n(40, i => (i * 17 + 5) % 40) // stalan raspored mjesta, da otporne ne stoje jedna do druge
function Selekcija() {
  const [v, setV] = useState('s')
  const [i, setI] = useState(0)
  const [os, ot, opis] = TIJEK[v][i]
  return <div>
    <Izbor stavke={[['s', 's antibiotikom'], ['b', 'bez antibiotika']]} b={v} setB={x => { setV(x); setI(0) }} opis="Uvjeti" />
    <svg viewBox="0 0 400 230" role="img" aria-label={`${i + 1}. korak: ${os} osjetljivih i ${ot} otpornih bakterija`}>
      <rect width="400" height="230" rx="14" fill={TAMNO} /><rect x="10" y="10" width="380" height="172" rx="12" fill={v === 's' && (i === 1 || i === 2) ? '#312e81' : '#0f2a33'} />
      {RED.map((m, j) => { const x = 37 + (m % 10) * 36.2, y = 34 + Math.floor(m / 10) * 41
        if (j < ot) return <g key={j}><rect x={x - 14} y={y - 8} width="28" height="16" rx="8" fill={ZU} /><path d={`M${x - 6} ${y}h12M${x} ${y - 6}v12`} stroke={TAMNO} strokeWidth="3" /></g>
        if (j < ot + os) return <rect key={j} x={x - 14} y={y - 8} width="28" height="16" rx="8" fill={Z} />
        return v === 's' && i === 1 ? <rect key={j} x={x - 14} y={y - 8} width="28" height="16" rx="8" fill="none" stroke={S} strokeWidth="2" strokeDasharray="4 4" /> : null })}
      <rect x="22" y="199" width="24" height="14" rx="7" fill={Z} /><Tx x={54} y={211} a="start">osjetljive: {os}</Tx>
      <rect x="212" y="199" width="24" height="14" rx="7" fill={ZU} /><path d="M219 206h10M224 201v10" stroke={TAMNO} strokeWidth="3" /><Tx x={244} y={211} a="start">otporne: {ot}</Tx>
    </svg>
    <div className={s.gumbi}><button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>‹ prethodni korak</button><button type="button" disabled={i === 4} onClick={() => setI(i + 1)}>sljedeći korak ›</button></div>
    <p className={s.opis} aria-live="polite"><strong>{i + 1}. korak od 5.</strong> {opis}</p>
  </div>
}

export default { lanac: Lanac, sirenje: Sirenje, rast: Rast, antibiogram: Antibiogram, selekcija: Selekcija }
