'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži, nisu u mjerilu. Boje: žuta škrob i šećeri, ružičasta proteini, narančasta masti, zelena vlakna i žuč, plava voda.
// Dnevna potrošnja računa se jednostavnim modelom opisanim u tekstu, a ne mjerenjem.
const Z = '#4ade80', R = '#fb7185', TR = '#9f1239', P = '#38bdf8', ZU = '#fbbf24', NA = '#fb923c', S = '#94a3b8', T = '#2dd4bf', TLO = '#04181b', SV = '#e2e8f0', TIH = '#3f5563'
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const natpis = (x, y, t, boja = SV, sidro = 'start') => <text key={t + x + '-' + y} x={x} y={y} textAnchor={sidro} fontSize="15" fill={boja}>{t}</text>
const klizac = { width: '100%', height: 32, accentColor: 'var(--a)' }
const Izbor = ({ stavke, b, setB, naziv }) => <div className={s.gumbi} role="group" aria-label={naziv}>{Object.entries(stavke).map(([k, ime]) =>
  <button key={k} type="button" aria-pressed={b === k} onClick={() => setB(k)}>{ime}</button>)}</div>

/* ---------- Probavni sustav ---------- */
// `boje` je funkcija: ime organa → boja. Lijeva strana crteža desna je strana tijela.
function Organi({ boja }) {
  const cijev = (ime, d, w) => <path d={d} fill="none" stroke={boja(ime)} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  return <g>
    <path d="M78 58Q78 78 50 84Q14 90 14 124V336H190V124Q190 90 154 84Q122 78 122 58" fill="#0b2a30" />
    <ellipse cx="100" cy="35" rx="37" ry="33" fill="#0b2a30" />
    {cijev('jednjak', 'M100 56V126', 9)}
    <ellipse cx="100" cy="45" rx="17" ry="9" fill={boja('usta')} />
    <ellipse cx="74" cy="40" rx="7" ry="11" fill={boja('slinovnice')} /><ellipse cx="126" cy="40" rx="7" ry="11" fill={boja('slinovnice')} />
    {cijev('debelo', 'M50 296V240Q50 230 60 230H144Q154 230 154 240V286Q154 304 130 304Q112 304 108 312', 16)}
    {cijev('zavrsno', 'M106 316V332', 14)}
    {cijev('tanko', 'M106 214Q136 216 132 246H84Q72 246 72 254T84 262H122Q134 262 134 270T122 278H60', 9)}
    <path d="M78 198Q98 188 118 195Q142 202 160 188Q166 195 156 203Q130 216 104 209Q86 208 78 198z" fill={boja('gusteraca')} stroke={TLO} strokeWidth="1.5" />
    {cijev('dvanaesnik', 'M100 181H86Q67 181 67 198T86 214H104', 10)}
    <path d="M97 122C106 130 112 118 128 117C154 116 168 140 158 166C150 187 124 191 98 187V175C116 177 123 165 119 150C116 139 104 140 97 134z" fill={boja('zeludac')} stroke={TLO} strokeWidth="1.5" />
    <path d="M22 156Q22 122 64 120Q104 120 110 136Q96 150 80 160Q54 176 26 172z" fill={boja('jetra')} stroke={TLO} strokeWidth="1.5" />
    <ellipse cx="64" cy="171" rx="7" ry="11" fill={boja('zucni')} stroke={TLO} strokeWidth="1.5" />
  </g>
}

const krug = (x, y, f) => <circle key={x + '-' + y} cx={x} cy={y} r="6.5" fill={f} stroke={TLO} strokeWidth="1.5" />
// Lanac od devet jedinica razdijeljen na komade zadane duljine. Broj jedinica ne mijenja se.
function Lanac({ y, komadi, f }) {
  return <g>{komadi.map((k, i) => { const x0 = komadi.slice(0, i).reduce((a, m) => a + m * 12 + 6, 230)
    return <g key={i}>{k > 1 && <path d={`M${x0} ${y}H${x0 + (k - 1) * 12}`} stroke={SV} strokeWidth="3" />}{n(k, j => krug(x0 + j * 12, y, f))}</g> })}</g>
}
const CIJEL = [9], JEDINICE = n(9, () => 1)
const mastCijela = y => <circle cx="282" cy={y} r="14" fill={NA} />
const mastProdukti = y => <g>{n(4, i => <g key={i}><circle cx={236 + i * 40} cy={y} r="4.5" fill={SV} /><path d={`M${244 + i * 40} ${y - 5}l5 5 5-5 5 5 5-5`} fill="none" stroke={NA} strokeWidth="3" /></g>)}</g>
const uTijelu = y => natpis(230, y + 5, '✓ apsorbirano', T)

const PUT = [
  ['usta', ['usta', 'slinovnice'], [100, 45], 'pH približno 7', 'Zubi usitnjuju hranu, a slina je vlaži. **Amilaza sline** počinje razgrađivati škrob na kraće lance i maltozu. Proteini i masti ostaju gotovo nepromijenjeni.',
    y => <Lanac y={y} f={ZU} komadi={[4, 3, 2]} />, y => <Lanac y={y} f={R} komadi={CIJEL} />, mastCijela],
  ['jednjak', ['jednjak'], [100, 92], 'bez probavnih enzima', '**Peristaltika**, val stezanja glatkoga mišićja, potiskuje zalogaj prema želucu. Jednjak ne luči probavne enzime.',
    y => <Lanac y={y} f={ZU} komadi={[4, 3, 2]} />, y => <Lanac y={y} f={R} komadi={CIJEL} />, mastCijela],
  ['želudac', ['zeludac'], [138, 150], 'pH 1,5 do 3,5', 'Mišići miješaju hranu u kašu (himus). Klorovodična kiselina denaturira proteine i aktivira **pepsin**, koji ih cijepa na polipeptide. Amilaza sline u kiselini prestaje djelovati. Masti se razgrade tek malim dijelom.',
    y => <Lanac y={y} f={ZU} komadi={[4, 3, 2]} />, y => <Lanac y={y} f={R} komadi={[5, 4]} />, mastCijela],
  ['dvanaesnik', ['dvanaesnik', 'gusteraca', 'jetra', 'zucni'], [68, 198], 'kiselina se neutralizira', 'Ovamo stižu gušteračin sok i žuč. Hidrogenkarbonati neutraliziraju kiselinu. **Amilaza** nastavlja razgradnju škroba, a **tripsin** proteina. Žuč raspršuje mast u kapljice, a **lipaza** je razgrađuje.',
    y => <Lanac y={y} f={ZU} komadi={[2, 2, 2, 2, 1]} />, y => <Lanac y={y} f={R} komadi={[3, 2, 2, 2]} />, y => <g>{n(7, i => <circle key={i} cx={234 + i * 22} cy={y} r="7" fill={NA} stroke={Z} strokeWidth="2" />)}</g>],
  ['tanko crijevo nakon dvanaesnika', ['tanko'], [128, 262], 'pH približno 7 do 8', 'Enzimi crijevne sluznice (**maltaza, saharaza, laktaza, peptidaze**) dovršavaju razgradnju. Nastaju monosaharidi, aminokiseline te masne kiseline i monogliceridi. Ovdje se apsorbira najveći dio hranjivih tvari i vode.',
    y => <Lanac y={y} f={ZU} komadi={JEDINICE} />, y => <Lanac y={y} f={R} komadi={JEDINICE} />, mastProdukti],
  ['debelo crijevo', ['debelo'], [50, 262], 'žive crijevne bakterije', 'Apsorbira se dio preostale vode i iona. Bakterije razgrađuju dio **vlakana** i stvaraju, među ostalim, vitamin K. Čovjek sam nema enzim za celulozu.',
    uTijelu, uTijelu, uTijelu],
  ['završno crijevo', ['zavrsno'], [106, 322], 'izmet', 'Neprobavljeni ostatci, bakterije, odljuštene stanice, voda i žučne boje izlaze kao **izmet**. Neprobavljena hrana pritom nikad nije ušla u stanice tijela.',
    uTijelu, uTijelu, uTijelu],
]
const podebljaj = t => t.split('**').map((x, i) => i % 2 ? <strong key={i}>{x}</strong> : x)

function Put() {
  const [i, setI] = useState(0)
  const [ime, aktivni, [x, y], uvjet, opis, skrob, protein, mast] = PUT[i]
  return <div>
    <svg viewBox="0 0 400 342" role="img" aria-label={`Put hrane, ${i + 1}. postaja: ${ime}. ${opis.replaceAll('**', '')}`}>
      <rect width="400" height="342" rx="14" fill={TLO} />
      <Organi boja={k => aktivni.includes(k) ? (k === 'zucni' ? Z : k === 'gusteraca' ? ZU : T) : TIH} />
      <circle cx={x} cy={y} r="8" fill="#fff" stroke={TLO} strokeWidth="3" />
      {natpis(218, 32, uvjet, P)}
      {[['škrob', skrob, ZU], ['proteini', protein, R], ['masti', mast, NA]].map(([t, f, b], j) => <g key={t}>{natpis(218, 70 + j * 66, t, b)}{f(92 + j * 66)}</g>)}
      {natpis(218, 268, 'vlakna (celuloza)', Z)}
      <Lanac y={290} f={Z} komadi={i < 5 ? CIJEL : [5]} />
      {i >= 5 && natpis(218, 320, 'dio su razgradile bakterije', S)}
    </svg>
    <div className={s.gumbi}>
      <button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>‹ natrag</button>
      <button type="button" disabled={i === PUT.length - 1} onClick={() => setI(i + 1)}>dalje niz probavni sustav ›</button>
    </div>
    <p className={s.opis} aria-live="polite"><strong>{i + 1}. od {PUT.length}: {ime}.</strong> {podebljaj(opis)}</p>
  </div>
}

const DIJELOVI = {
  1: ['žlijezde slinovnice', 'Luče slinu s amilazom. Slina vlaži zalogaj i počinje razgradnju škroba.', [44, 40], [74, 40], R],
  2: ['jednjak', 'Peristaltikom potiskuje zalogaj u želudac. Ne luči probavne enzime.', [160, 78], [100, 90], S],
  3: ['jetra', 'Luči žuč i prerađuje hranjive tvari koje krv donosi iz crijeva.', [22, 116], [50, 145], '#b45309'],
  4: ['želudac', 'Luči klorovodičnu kiselinu i pepsinogen te miješa hranu.', [182, 124], [142, 145], R],
  5: ['žučni mjehur', 'Pohranjuje i ugušćuje žuč između obroka. Ne stvara je.', [22, 194], [64, 172], Z],
  6: ['gušterača', 'U dvanaesnik luči enzime za škrob, proteine i masti te hidrogenkarbonate.', [184, 182], [150, 199], ZU],
  7: ['tanko crijevo', 'Dovršava razgradnju i apsorbira najveći dio hranjivih tvari i vode.', [184, 262], [130, 262], T],
  8: ['debelo crijevo', 'Apsorbira dio preostale vode i iona. U njemu žive crijevne bakterije.', [22, 264], [50, 264], '#a78bfa'],
}
const KOJI = { slinovnice: 1, jednjak: 2, jetra: 3, zeludac: 4, zucni: 5, gusteraca: 6, tanko: 7, dvanaesnik: 7, debelo: 8 }
function Zlijezde({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 342" role="img" aria-label="Shematski prikaz probavnoga sustava čovjeka s osam označenih dijelova">
      <rect width="400" height="342" rx="14" fill={TLO} />
      <g transform="translate(97 0)">
        <Organi boja={k => KOJI[k] ? DIJELOVI[KOJI[k]][4] : TIH} />
        {Object.entries(DIJELOVI).map(([k, [, , [x, y], [cx, cy]]]) => <g key={k} data-oznaka={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>
          <path d={`M${x} ${y}L${cx} ${cy}`} stroke="#fff" strokeWidth="2" /><circle cx={cx} cy={cy} r="3" fill="#fff" />
          <circle cx={x} cy={y} r="13" fill={b === k ? T : '#fff'} stroke={TLO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{k}</text></g>)}
      </g>
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi}>{Object.entries(DIJELOVI).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
      <p className={s.opis} aria-live="polite">{b ? <><strong>{DIJELOVI[b][0]}.</strong> {DIJELOVI[b][1]}</> : 'Odaberi broj.'}</p>
    </>}
  </div>
}

/* ---------- Emulgiranje: isti volumen, veća površina ---------- */
function Zuc() {
  const [k, setK] = useState(1)
  const N = k ** 3, r = 52 / k, st = Math.ceil(Math.sqrt(N)), red = Math.ceil(N / st)
  const korak = Math.min(260 / st, 2 * r + 12)
  return <div>
    <svg viewBox="0 0 400 268" role="img" aria-label={`Mast raspodijeljena u ${N} kapljica jednakoga ukupnog volumena. Ukupna površina ${k} puta je veća nego kod jedne kapi.`}>
      <rect width="400" height="268" rx="14" fill={TLO} />
      <g>{n(N, i => { const x = 146 + (i % st - (st - 1) / 2) * korak, y = 134 + (Math.floor(i / st) - (red - 1) / 2) * Math.min(korak, 250 / red)
        return <g key={i}><circle cx={x} cy={y} r={r} fill={NA} />{k > 1 && <circle cx={x} cy={y} r={r} fill="none" stroke={Z} strokeWidth={k > 3 ? 3 : 4} strokeDasharray="3 3" />}</g> })}</g>
      {natpis(338, 26, 'površina', SV, 'middle')}
      <rect x="316" y="36" width="44" height="184" rx="8" fill="#0b2a30" /><rect x="316" y={220 - 46 * k} width="44" height={46 * k} rx="8" fill={T} />
      {natpis(338, 246, `${k} ×`, T, 'middle')}
    </svg>
    <label>Broj kapljica: <b>{N}</b><input type="range" min="1" max="4" value={k} onChange={e => setK(+e.target.value)} style={klizac} aria-label="Stupanj raspršenosti masti" aria-valuetext={`${N} kapljica`} /></label>
    <p className={s.opis} aria-live="polite">{k === 1 ? 'Bez žuči: velika kap masti. Lipaza je topljiva u vodi, pa djeluje samo na površini kapi.' : `Uz žuč (zeleno): ${N} kapljica istoga ukupnog volumena, a površina na kojoj lipaza djeluje ${k} puta je veća. Molekule masti još nisu razgrađene.`}</p>
  </div>
}

/* ---------- Apsorpcija u crijevnoj resici ---------- */
const TVARI = {
  glukoza: ['glukoza', ZU, 'krv', 'Ulazi u stanicu epitela uglavnom zajedno s natrijevim ionima, a zatim u krvnu kapilaru. Portalna vena nosi je u jetru.'],
  amino: ['aminokiseline', R, 'krv', 'Ulaze u stanicu epitela pomoću prijenosnika, a zatim u krvnu kapilaru i portalnom venom u jetru.'],
  mast: ['masne kiseline', NA, 'limfa', 'Zajedno s monogliceridima ulaze u epitel. Tamo se ponovno slože u masti, obaviju proteinima i odlaze u limfnu žilicu. Limfa se u krv ulijeva tek blizu srca.'],
  vitC: ['vitamin C', P, 'krv', 'Topljiv je u vodi, pa prelazi u krv. Tako prolazi i većina vitamina skupine B.'],
  vitA: ['vitamin A', '#a78bfa', 'limfa', 'Topljiv je u mastima, pa se apsorbira zajedno s njima i odlazi u limfu. Isto vrijedi za vitamine D, E i K.'],
}
function Resica() {
  const [b, setB] = useState('glukoza')
  const [ime, boja, kamo, opis] = TVARI[b], krv = kamo === 'krv'
  return <div>
    <svg viewBox="0 0 400 304" role="img" aria-label={`Shematski presjek crijevne resice. Odabrano: ${ime}. ${opis}`}>
      <rect width="400" height="304" rx="14" fill={TLO} />
      <path d="M92 270V96Q92 26 172 26T252 96V270" fill="#4c1d2b" stroke="#fda4af" strokeWidth="18" />
      {n(9, i => <g key={i} stroke={TLO} strokeWidth="2"><path d={`M83 ${100 + i * 20}h18M243 ${100 + i * 20}h18`} /></g>)}
      <path d="M130 270V104Q130 62 172 62T214 104V270" fill="none" stroke={krv ? '#ef4444' : '#7f1d1d'} strokeWidth="13" />
      <path d="M172 270V112" stroke={krv ? '#6b5a1f' : '#fde68a'} strokeWidth="17" strokeLinecap="round" />
      <path d={krv ? 'M46 170H122' : 'M46 170H160'} stroke={boja} strokeWidth="4" strokeDasharray="7 5" />
      <path d={krv ? 'M214 172V262m-7-10 7 10 7-10' : 'M172 172V262m-7-10 7 10 7-10'} stroke={boja} strokeWidth="4" fill="none" strokeLinecap="round" />
      {[[30, 150], [22, 172], [38, 190], [54, 156], [krv ? 130 : 172, 170]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="8" fill={boja} stroke={TLO} strokeWidth="2" />)}
      {natpis(12, 28, 'šupljina', S)}{natpis(12, 46, 'crijeva', S)}
      <path d="M262 74H282M214 128H282M180 196H282" stroke={S} strokeWidth="2" />
      {natpis(288, 79, 'epitel', '#fda4af')}{natpis(288, 125, 'krvna', krv ? '#f87171' : S)}{natpis(288, 143, 'kapilara', krv ? '#f87171' : S)}{natpis(288, 193, 'limfna', krv ? S : '#fde68a')}{natpis(288, 211, 'žilica', krv ? S : '#fde68a')}
      {natpis(172, 294, krv ? 'krvlju prvo u jetru' : 'limfom, zatim u krvotok', boja, 'middle')}
    </svg>
    <Izbor naziv="Tvar koja se apsorbira" stavke={Object.fromEntries(Object.entries(TVARI).map(([k, v]) => [k, v[0]]))} b={b} setB={setB} />
    <p className={s.opis} aria-live="polite"><strong>{ime}.</strong> {opis}</p>
  </div>
}

/* ---------- Bazalni i radni metabolizam ---------- */
// Potrošnja = masa · 4,2 kJ/(kg h) · zbroj (sati · višekratnik bazalne potrošnje).
const hr = x => String(Math.round(x)).replace(/^(\d{2})(\d{3})$/, '$1\u00a0$2')
function Dan() {
  const [m, setM] = useState(60), [hod, setHod] = useState(1), [sport, setSport] = useState(0)
  const sjed = 16 - hod - sport, sat = m * 4.2, baz = sat * 24
  const dio = [['mirne aktivnosti', sjed * .5 * sat, P], ['hodanje', hod * 2.5 * sat, Z], ['sport', sport * 6 * sat, NA]]
  const radni = dio.reduce((a, d) => a + d[1], 0), sir = x => x / 21400 * 376
  let x = 12 + sir(baz)
  const polje = (ime, v, set, min, max, j) => <label style={{ display: 'block' }}>{ime}: <b>{v} {j}</b><input type="range" min={min} max={max} value={v} onChange={e => set(+e.target.value)} style={klizac} aria-label={ime} aria-valuetext={`${v} ${j}`} /></label>
  return <div>
    <svg viewBox="0 0 400 178" role="img" aria-label={`Bazalni metabolizam ${hr(baz)} kJ, radni ${hr(radni)} kJ, ukupno ${hr(baz + radni)} kJ na dan`}>
      <rect width="400" height="178" rx="14" fill={TLO} />
      {natpis(12, 28, `bazalni: ${hr(baz)} kJ`, T)}{natpis(388, 28, `radni: ${hr(radni)} kJ`, ZU, 'end')}
      <rect x="12" y="40" width={sir(baz)} height="40" fill={T} />
      {dio.map(([t, e, f]) => { const x0 = x; x += sir(e); return <rect key={t} x={x0} y="40" width={sir(e)} height="40" fill={f} /> })}
      {natpis(12, 106, `ukupno: ${hr(baz + radni)} kJ na dan`)}
      {dio.map(([t, , f], i) => <g key={t}><rect x={[12, 172, 292][i]} y="126" width="14" height="14" rx="3" fill={f} />{natpis([32, 192, 312][i], 139, t)}</g>)}
      {natpis(12, 164, `omjer ukupno : bazalno = ${((baz + radni) / baz).toLocaleString('hr-HR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, S)}
    </svg>
    {polje('Masa tijela', m, setM, 40, 90, 'kg')}{polje('Hodanje', hod, setHod, 0, 4, 'h')}{polje('Sport', sport, setSport, 0, 3, 'h')}
    <p className={s.opis}>Pojednostavnjen model, a ne mjerenje: 8 sati sna, a ostatak dana ({sjed} h) mirne aktivnosti poput sjedenja i stajanja.</p>
  </div>
}

export default { put: Put, zlijezde: Zlijezde, zuc: Zuc, resica: Resica, dan: Dan }
