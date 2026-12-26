'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Boje baza: A zelena, U i T ružičasta, G žuta, C plava. Protein je tirkizan, ribosom siv.
const T = '#2dd4bf', S = '#94a3b8', ZU = '#fbbf24', R = '#fb7185', P = '#38bdf8', Z = '#4ade80', N = '#fb923c', TLO = '#04181b'
const BOJA = { A: Z, U: R, T: R, G: ZU, C: P }
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))

// Standardna tablica kodona, redoslijed baza U, C, A, G na sva tri mjesta (NCBI, transl_table 1). Zvjezdica je STOP.
const BAZE = 'UCAG'
const KOD = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG'
const AK = {
  F: ['Phe', 'fenilalanin'], L: ['Leu', 'leucin'], S: ['Ser', 'serin'], Y: ['Tyr', 'tirozin'], C: ['Cys', 'cistein'], W: ['Trp', 'triptofan'], P: ['Pro', 'prolin'],
  H: ['His', 'histidin'], Q: ['Gln', 'glutamin'], R: ['Arg', 'arginin'], I: ['Ile', 'izoleucin'], M: ['Met', 'metionin'], T: ['Thr', 'treonin'], N: ['Asn', 'asparagin'],
  K: ['Lys', 'lizin'], V: ['Val', 'valin'], A: ['Ala', 'alanin'], D: ['Asp', 'asparaginska kiselina'], E: ['Glu', 'glutaminska kiselina'], G: ['Gly', 'glicin'], '*': ['STOP', 'STOP, nema aminokiseline'],
}
const prevedi = k => AK[KOD[BAZE.indexOf(k[0]) * 16 + BAZE.indexOf(k[1]) * 4 + BAZE.indexOf(k[2])]]
const slovo = (x, y, b, i) => <g key={i}><rect x={x - 9} y={y - 15} width="18" height="20" rx="4" fill={BOJA[b]} fillOpacity=".2" /><text x={x} y={y} textAnchor="middle" fontSize="16" fontWeight="700" fill={BOJA[b]}>{b}</text></g>
const kraj = (x, y, t) => <text x={x} y={y} textAnchor="middle" fontSize="15" fill={S}>{t}</text>

const DIJELOVI = {
  1: ['DNA', 'Ostaje u jezgri. Odsječak s uputom, gen, privremeno se otvori da se jedan lanac može pročitati.'],
  2: ['RNA polimeraza', 'Razdvaja lance DNA i prema nekodirajućem lancu povezuje nukleotide u RNA.'],
  3: ['mRNA', 'Prijepis gena koji kroz jezgrinu poru odlazi u citoplazmu.'],
  4: ['ribosom', 'Dvije podjedinice od rRNA i proteina. Drži mRNA i povezuje aminokiseline.'],
  5: ['tRNA', 'Na jednom kraju nosi aminokiselinu, a na drugom ima antikodon.'],
  6: ['polipeptid', 'Lanac aminokiselina koji raste dok ribosom čita kodone.'],
}
const MJESTA = { 1: [48, 50], 2: [246, 50], 3: [100, 152], 4: [246, 262], 5: [352, 196], 6: [140, 176] }

function Pregled({ bezNaziva }) {
  const [b, setB] = useState(null)
  return <div>
    <svg viewBox="0 0 400 310" role="img" aria-label="Shema stanice: prepisivanje gena u jezgri i sinteza proteina na ribosomu, sa šest označenih dijelova">
      <rect width="400" height="310" rx="14" fill={TLO} /><rect x="8" y="8" width="384" height="126" rx="26" fill="#2e1065" fillOpacity=".5" />
      <path d="M116 134H366a26 26 0 0 0 26-26V34a26 26 0 0 0-26-26H34A26 26 0 0 0 8 34v74a26 26 0 0 0 26 26H56" fill="none" stroke="#a78bfa" strokeWidth="5" />
      <text x="380" y="122" textAnchor="end" fontSize="15" fill="#c4b5fd">jezgra</text><text x="380" y="298" textAnchor="end" fontSize="15" fill={S}>citoplazma</text>
      {n(23, i => { const x = 28 + i * 15.6; return x > 142 && x < 254 ? null : <path key={i} d={`M${x} 40v20`} stroke={S} strokeWidth="3" /> })}
      <ellipse cx="198" cy="54" rx="64" ry="40" fill={N} fillOpacity=".3" stroke={N} strokeWidth="3" />
      <path d="M20 40H138q30-18 60-18t60 18H380" fill="none" stroke={P} strokeWidth="5" /><path d="M20 60H138q30 18 60 18t60-18H380" fill="none" stroke={P} strokeWidth="5" />
      <path d="M226 68q-26-14-48 0t-34 30" fill="none" stroke={R} strokeWidth="5" strokeLinecap="round" />
      <path d="M86 104c-6 38 10 40-8 58s-46 20-42 44 20 24 40 24H374" fill="none" stroke={R} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="216" cy="210" rx="70" ry="30" fill="#475569" stroke={S} strokeWidth="3" /><ellipse cx="216" cy="258" rx="60" ry="15" fill="#334155" stroke={S} strokeWidth="3" />
      <g fill={T} stroke={TLO} strokeWidth="2">{[[204, 176], [188, 164], [170, 158], [152, 148], [164, 176], [146, 196]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="10" />)}</g>
      <path d="M322 212v-34M322 178q-16-4-16-16t16-12 16 12-16 16M308 212h28" fill="none" stroke={ZU} strokeWidth="6" strokeLinecap="round" /><circle cx="322" cy="150" r="10" fill={T} />
      {Object.entries(MJESTA).map(([k, [x, y]]) => <g key={k} data-oznaka={k} onClick={bezNaziva ? undefined : () => setB(k)} style={bezNaziva ? undefined : { cursor: 'pointer' }}>
        <circle cx={x} cy={y} r="13" fill={b === k ? T : '#fff'} stroke={TLO} strokeWidth="3" /><text x={x} y={y + 5} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{k}</text></g>)}
    </svg>
    {!bezNaziva && <>
      <div className={s.gumbi}>{Object.entries(DIJELOVI).map(([k, [ime]]) => <button key={k} type="button" aria-pressed={b === k} aria-label={`${k}: ${ime}`} onClick={() => setB(k)}>{k}</button>)}</div>
      <p className={s.opis} aria-live="polite">{b ? <><strong>{DIJELOVI[b][0]}.</strong> {DIJELOVI[b][1]}</> : 'Odaberi broj.'}</p>
    </>}
  </div>
}

const POCETAK = 'CGTACCGATTTCCAATTG'
const PAR_DNA = { A: 'T', T: 'A', G: 'C', C: 'G' }, PAR_RNA = { A: 'U', T: 'A', G: 'C', C: 'G' }
const NACINI = [['aug', 'prvoga AUG'], [0, '1. baze'], [1, '2. baze'], [2, '3. baze']]

function Radionica() {
  const [dna, setDna] = useState(POCETAK)
  const [m, setM] = useState(2)
  const [nacin, setNacin] = useState('aug')
  const rna = [...dna].map(b => PAR_RNA[b]).join('')
  const start = nacin === 'aug' ? rna.indexOf('AUG') : nacin
  const kodoni = []
  if (start >= 0) for (let i = start; i + 3 <= rna.length; i += 3) {
    kodoni.push([i, rna.slice(i, i + 3), prevedi(rna.slice(i, i + 3))])
    if (nacin === 'aug' && kodoni.at(-1)[2][0] === 'STOP') break
  }
  const stop = kodoni.findIndex(k => k[2][0] === 'STOP')
  const lanac = kodoni.map(k => k[2][0]).filter(x => x !== 'STOP').join('–')
  const poruka = start < 0 ? 'U mRNA nema kodona AUG, pa ribosom nema gdje započeti.'
    : nacin !== 'aug' ? `Kodoni u ovom okviru: ${kodoni.map(k => k[2][0]).join(', ')}. Ista mRNA, a poruka je druga ako se promijeni okvir.`
      : `Polipeptid: ${lanac}. ` + (stop >= 0 ? `Sinteza završava kodonom ${kodoni[stop][1]}.` : 'U prikazanom odsječku nema kodona STOP u istom okviru, pa bi se čitanje nastavilo dalje.')
  const x = i => 36 + i * 19.4
  return <div>
    <svg viewBox="0 0 400 196" role="img" aria-label={`Nekodirajući lanac DNA od 3′ prema 5′: ${dna}. mRNA od 5′ prema 3′: ${rna}.`}>
      <rect width="400" height="196" rx="14" fill={TLO} />
      <text x="12" y="20" fontSize="14" fill={S}>kodirajući lanac DNA</text>{kraj(14, 41, '5′')}{kraj(388, 41, '3′')}
      {[...dna].map((b, i) => <path key={i} d={`M${x(i)} 47v9`} stroke={S} strokeWidth="2" />)}{[...dna].map((b, i) => slovo(x(i), 41, PAR_DNA[b], i))}
      {kraj(14, 73, '3′')}{kraj(388, 73, '5′')}
      {[...dna].map((b, i) => <g key={i} onClick={() => setM(i)} style={{ cursor: 'pointer' }}>{slovo(x(i), 73, b, i)}<rect x={x(i) - 9.5} y="57" width="19" height="22" rx="4" fill="transparent" stroke={i === m ? '#fff' : 'none'} strokeWidth="2.5" /></g>)}
      <text x="12" y="97" fontSize="14" fill={S}>nekodirajući lanac DNA (mijenjaš njega)</text>
      <text x="12" y="126" fontSize="14" fill={S}>mRNA</text>{kraj(14, 147, '5′')}{kraj(388, 147, '3′')}{[...rna].map((b, i) => slovo(x(i), 147, b, i))}
      {kodoni.map(([i, k, a]) => { const c = a[0] === 'STOP' ? R : k === 'AUG' && i === start && nacin === 'aug' ? Z : T
        return <g key={i}><path d={`M${x(i) - 8} 156v6h${x(2) - x(0) + 16}v-6`} fill="none" stroke={c} strokeWidth="3" /><text x={x(i + 1)} y="181" textAnchor="middle" fontSize="16" fontWeight="700" fill={c}>{a[0]}</text></g> })}
    </svg>
    <p aria-live="polite">Odabrana je {m + 1}. baza nekodirajućega lanca: <strong>{dna[m]}</strong>. U mRNA joj odgovara <strong>{rna[m]}</strong>.</p>
    <div className={s.gumbi} role="group" aria-label="Odabir i promjena baze">
      <button type="button" aria-label="Prethodna baza" disabled={m === 0} onClick={() => setM(m - 1)}>←</button>
      <button type="button" aria-label="Sljedeća baza" disabled={m === dna.length - 1} onClick={() => setM(m + 1)}>→</button>
      {[...'ATGC'].map(b => <button key={b} type="button" aria-label={`Postavi bazu ${b}`} aria-pressed={dna[m] === b} onClick={() => setDna(dna.slice(0, m) + b + dna.slice(m + 1))}>{b}</button>)}
      <button type="button" disabled={dna === POCETAK} onClick={() => setDna(POCETAK)}>Vrati početni slijed</button>
    </div>
    <p>Čitaj mRNA od:</p>
    <div className={s.gumbi} role="group" aria-label="Početak čitanja mRNA">{NACINI.map(([k, ime]) => <button key={k} type="button" aria-pressed={nacin === k} onClick={() => setNacin(k)}>{ime}</button>)}</div>
    <p className={s.opis} aria-live="polite">{poruka}</p>
  </div>
}

const ZADATCI = [['GAU', 'Glu', 'Asp', 'Val', 'Tyr'], ['CUG', 'Leu', 'Val', 'Pro', 'Arg'], ['UGG', 'Cys', 'STOP', 'Trp', 'Gly'], ['AAC', 'Lys', 'Thr', 'Gln', 'Asn'], ['UAG', 'STOP', 'Tyr', 'Asp', 'Trp'], ['AGU', 'Arg', 'Ser', 'Asp', 'Trp'], ['CAG', 'His', 'Asp', 'Gln', 'Arg'], ['AUA', 'Met', 'Ile', 'Asn', 'Tyr']]

function Tablica() {
  const [k, setK] = useState('AUG')
  const [z, setZ] = useState(-1)
  const [odg, setOdg] = useState(null)
  const vjezba = z >= 0, [i1, i2, i3] = [...k].map(b => BAZE.indexOf(b)), a = prevedi(k)
  const sx = 26, sy = 44, w = 87, h = 74
  const idi = i => { setZ(i); setOdg(null) }
  const tocan = vjezba && prevedi(ZADATCI[z][0])
  return <div>
    <svg viewBox="0 0 400 346" role="img" aria-label={vjezba ? 'Standardna tablica kodona sa 64 kodona' : `Standardna tablica kodona. Odabran je kodon ${k}: ${a[1]}`}>
      <rect width="400" height="346" rx="14" fill={TLO} />
      <text x={sx + 2 * w} y="16" textAnchor="middle" fontSize="14" fill={S}>druga baza</text>
      <text x="6" y="16" fontSize="14" fill={S}>prva</text><text x="394" y="16" textAnchor="end" fontSize="14" fill={S}>treća</text>
      {!vjezba && <><rect x={sx} y={sy + i1 * h} width={4 * w} height={h - 2} fill="#fff" fillOpacity=".09" /><rect x={sx + i2 * w} y={sy} width={w} height={4 * h - 2} fill="#fff" fillOpacity=".09" /></>}
      {[...BAZE].map((b, i) => <g key={b} fontSize="17" fontWeight="700" textAnchor="middle" fill={BOJA[b]}><text x={sx + i * w + w / 2} y="36">{b}</text><text x="13" y={sy + i * h + 41}>{b}</text></g>)}
      {n(5, i => <g key={i} stroke={S} strokeOpacity=".5"><path d={`M${sx} ${sy - 1 + i * h}h${4 * w}`} /><path d={`M${sx + i * w} ${sy - 1}v${4 * h}`} /></g>)}
      {[...BAZE].flatMap((p, i) => [...BAZE].flatMap((d, j) => [...BAZE].map((t, l) => {
        const kod = p + d + t, ime = prevedi(kod)[0], on = !vjezba && kod === k, boja = ime === 'STOP' ? R : kod === 'AUG' ? Z : '#e2e8f0', X = sx + j * w, Y = sy + i * h + l * 18
        return <g key={kod} data-kodon={kod} onClick={vjezba ? undefined : () => setK(kod)} style={vjezba ? undefined : { cursor: 'pointer' }}>
          <rect x={X + 1} y={Y} width={w - 2} height="18" rx="4" fill={on ? T : 'transparent'} /><text x={X + 5} y={Y + 14} fontSize="14" fill={on ? TLO : boja}>{kod}</text><text x={X + w - 5} y={Y + 14} textAnchor="end" fontSize="14" fontWeight="700" fill={on ? TLO : boja}>{ime}</text></g>
      })))}
      {n(4, i => [...BAZE].map((b, l) => <text key={i + b} x="386" y={sy + i * h + l * 18 + 14} textAnchor="middle" fontSize="14" fill={BOJA[b]}>{b}</text>))}
    </svg>
    <div className={s.gumbi}><button type="button" aria-pressed={!vjezba} onClick={() => idi(-1)}>Istraži tablicu</button><button type="button" aria-pressed={vjezba} onClick={() => idi(0)}>Vježbaj očitavanje</button></div>
    {vjezba ? <div>
      <p>{z + 1}. od {ZADATCI.length}. Što znači kodon <strong>{ZADATCI[z][0]}</strong>?</p>
      <div className={s.gumbi}>{ZADATCI[z].slice(1).map(o => <button key={o} type="button" disabled={odg !== null} aria-pressed={odg === o} onClick={() => setOdg(o)}>{o}</button>)}</div>
      <p className={s.opis} aria-live="polite">{odg ? <>{odg === tocan[0] ? 'Točno. ' : 'Nije točno. '}{ZADATCI[z][0]} je {tocan[0] === 'STOP' ? 'kodon STOP' : `${tocan[1]} (${tocan[0]})`}: redak {ZADATCI[z][0][0]}, stupac {ZADATCI[z][0][1]}, treća baza {ZADATCI[z][0][2]}.</> : 'Prvo nađi redak, zatim stupac, pa treću bazu.'}</p>
      {odg && <div className={s.gumbi}><button type="button" onClick={() => idi((z + 1) % ZADATCI.length)}>{z + 1 < ZADATCI.length ? 'Sljedeći kodon' : 'Ispočetka'}</button></div>}
    </div> : <div>
      {['Prva', 'Druga', 'Treća'].map((ime, j) => <div key={ime} className={s.gumbi} role="group" aria-label={`${ime} baza kodona`} style={{ alignItems: 'center' }}>
        <span style={{ minWidth: 52 }}>{ime}</span>{[...BAZE].map(b => <button key={b} type="button" aria-label={`${ime} baza ${b}`} aria-pressed={k[j] === b} onClick={() => setK(k.slice(0, j) + b + k.slice(j + 1))}>{b}</button>)}</div>)}
      <p className={s.opis} aria-live="polite"><strong>{k}</strong>: {a[0] === 'STOP' ? 'STOP, kraj sinteze. Nema odgovarajuće tRNA ni aminokiseline.' : `${a[1]} (${a[0]})${k === 'AUG' ? ', a prvi AUG poruke ujedno je START' : ''}.`}</p>
    </div>}
  </div>
}

// [mjesto ribosoma, tRNA: [kodon, lanac], opis]. Zadnji je korak otpuštanje.
const PORUKA = ['AUG', 'CAU', 'UGG', 'AAG', 'UGA'], ANTI = ['UAC', 'GUA', 'ACC', 'UUC']
const KORACI = [
  [0, [[0, 1]], 'Početak. Ribosom se sastavi na kodonu START. Prva tRNA donosi metionin, a njezin antikodon UAC sparen je s kodonom AUG.'],
  [0, [[0, 1], [1, -1]], 'Na slobodno mjesto dolazi tRNA s antikodonom GUA. On odgovara kodonu CAU, pa ona nosi histidin.'],
  [0, [[0, 0], [1, 2]], 'Nastaje peptidna veza. Metionin se odvaja od prve tRNA i veže na histidin, pa lanac sada nosi druga tRNA.'],
  [1, [[0, 0], [1, 2]], 'Ribosom se pomiče za točno jedan kodon prema 3′ kraju. Prazna tRNA odlazi po novu aminokiselinu.'],
  [1, [[1, 0], [2, 3]], 'Kodonu UGG odgovara antikodon ACC. Njegova je tRNA donijela triptofan i nastala je nova peptidna veza.'],
  [2, [[1, 0], [2, 3]], 'Ribosom se opet pomiče za jedan kodon. Slobodno je mjesto iznad kodona AAG.'],
  [2, [[2, 0], [3, 4]], 'Stiže lizin. Lanac ima četiri aminokiseline, u redoslijedu kodona.'],
  [3, [[2, 0], [3, 4]], 'Na slobodnom je mjestu kodon STOP, UGA. Za njega nema tRNA, nego se veže protein koji prekida sintezu.'],
  [null, [], 'Kraj. Polipeptid Met–His–Trp–Lys se otpušta, a podjedinice ribosoma razdvajaju se i mogu se ponovno upotrijebiti.'],
]
const IMENA = PORUKA.slice(0, 4).map(k => prevedi(k)[0])
const kuglica = (x, y, i) => <g key={i}><circle cx={x} cy={y} r="17" fill={T} stroke={TLO} strokeWidth="2" /><text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={TLO}>{IMENA[i]}</text></g>

function Ribosom() {
  const [i, setI] = useState(0)
  const [mj, trna, opis] = KORACI[i]
  const c = k => 80 + k * 60
  const kraj2 = mj === null
  return <div>
    <svg viewBox="0 0 400 300" role="img" aria-label={`Translacija, korak ${i + 1}: ${opis}`}>
      <rect width="400" height="300" rx="14" fill={TLO} />
      {kraj2 ? <g fill="#475569" stroke={S} strokeWidth="3"><rect x="220" y="70" width="136" height="90" rx="34" /><rect x="60" y="256" width="132" height="34" rx="16" fill="#334155" /></g>
        : <g stroke={S} strokeWidth="3"><rect x={c(mj) - 36} y="130" width="132" height="92" rx="30" fill="#475569" /><rect x={c(mj) - 34} y="222" width="128" height="34" rx="15" fill="#334155" /></g>}
      <path d="M34 246H372" stroke={R} strokeWidth="3" />{kraj(18, 246, '5′')}{kraj(386, 246, '3′')}
      {[...PORUKA.join('')].map((b, j) => <g key={j}><rect x={51 + j * 20} y="226" width="18" height="21" fill={TLO} />{slovo(60 + j * 20, 242, b, j)}</g>)}
      <g fontSize="14" textAnchor="middle" fontWeight="700"><text x={c(0)} y="274" fill={kraj2 ? 'none' : Z}>START</text><text x={c(4)} y="274" fill={R}>STOP</text></g>
      {trna.map(([k, lanac]) => {
        const van = mj !== null && k < mj, X = c(k), Y = van ? -12 : 0
        const niz = lanac === -1 ? [k] : n(lanac, j => lanac - 1 - j)
        return <g key={k} opacity={van ? .55 : 1} transform={`translate(${van ? -16 : 0} ${Y})`}>
          <path d={`M${X - 27} 218v-22h15v-26q-9-4-9-13t21-11 21 11-9 13v26h15v22z`} fill="#713f12" stroke={ZU} strokeWidth="2.5" />
          {[...ANTI[k]].map((b, j) => <text key={j} x={X - 20 + j * 20} y="214" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">{b}</text>)}
          {niz.map((q, j) => kuglica(X, 130 - j * 32, q))}</g>
      })}
      {kraj2 && n(4, j => kuglica(56 + j * 33, 60 + (j % 2) * 14, j))}
    </svg>
    <div className={s.gumbi}><button type="button" disabled={i === 0} onClick={() => setI(i - 1)}>Natrag</button><button type="button" disabled={i === KORACI.length - 1} onClick={() => setI(i + 1)}>Dalje</button>
      <button type="button" disabled={i === 0} onClick={() => setI(0)}>Ispočetka</button></div>
    <p className={s.opis} aria-live="polite"><strong>{i + 1}. od {KORACI.length}.</strong> {opis}</p>
  </div>
}

function Lac() {
  const [l, setL] = useState(false)
  const [g, setG] = useState(true)
  const jako = l ? g ? 1 : 3 : 0
  const opis = !l ? 'Represor je vezan za operator i zaprječuje put RNA polimerazi. Prepisivanja gotovo nema: enzimi za laktozu ne bi imali što razgrađivati.'
    : g ? 'Represor je otpao, ali aktivator nije vezan jer glukoze ima dovoljno. Geni se prepisuju slabo: bakterija prvo troši glukozu.'
      : 'Represor je otpao, a aktivator pomaže vezanje RNA polimeraze. Geni se prepisuju snažno i nastaje mnogo enzima za laktozu.'
  const dio = (x, w, t, boja) => <g key={t}><rect x={x} y="112" width={w} height="26" rx="3" fill={TLO} /><rect x={x} y="112" width={w} height="26" rx="3" fill={boja} fillOpacity=".3" stroke={boja} strokeWidth="2" /><text x={x + w / 2} y="130" textAnchor="middle" fontSize="14" fill="#fff" fontStyle={t.startsWith('lac') ? 'italic' : undefined}>{t}</text></g>
  return <div>
    <svg viewBox="0 0 400 236" role="img" aria-label={`Operon lac, laktoza ${l ? 'prisutna' : 'odsutna'}, glukoza ${g ? 'prisutna' : 'odsutna'}. ${opis}`}>
      <rect width="400" height="236" rx="14" fill={TLO} /><path d="M6 125H394" stroke={P} strokeWidth="5" />
      {dio(62, 74, 'promotor', N)}{dio(138, 70, 'operator', '#a78bfa')}{dio(212, 58, 'lacZ', P)}{dio(272, 58, 'lacY', P)}{dio(332, 58, 'lacA', P)}
      {!g && <><circle cx="33" cy="94" r="24" fill="#14532d" stroke={Z} strokeWidth="3" /><text x="33" y="99" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">CAP</text><text x="8" y="40" fontSize="14" fill={Z}>aktivator</text></>}
      <ellipse cx={jako ? 232 : 97} cy={jako ? 92 : 94} rx="33" ry="19" fill="#7c2d12" stroke={N} strokeWidth="3" />
      <text x={jako ? 232 : 97} y={jako ? 62 : 64} textAnchor="middle" fontSize="14" fill={N}>RNA polimeraza</text>
      <g transform={l ? 'translate(-20 -74)' : undefined}><path d="M150 110V84q0-8 8-8h32q8 0 8 8v26h-14V96h-20v14z" fill="#4c1d95" stroke="#a78bfa" strokeWidth="3" />{l && <circle cx="174" cy="104" r="7" fill="#fff" />}</g>
      <text x={l ? 186 : 206} y={l ? 26 : 92} fontSize="14" fill="#c4b5fd">{l ? 'represor s oblikom laktoze' : 'represor'}</text>
      {n(jako, i => <path key={i} d={`M${216 + i * 8} ${156 + i * 16}q14-9 28 0t28 0 28 0 28 0 28 0`} fill="none" stroke={R} strokeWidth="4" strokeLinecap="round" />)}
      <text x="12" y="166" fontSize="14" fill={R}>{jako === 3 ? 'mnogo mRNA' : jako ? 'malo mRNA' : 'gotovo bez mRNA'}</text>
      {n(jako * 3, i => <circle key={i} cx={222 + i * 19} cy="214" r="8" fill={T} />)}<text x="12" y="219" fontSize="14" fill={T}>{jako === 3 ? 'mnogo enzima za laktozu' : jako ? 'malo enzima za laktozu' : 'enzimi u tragovima'}</text>
    </svg>
    <div className={s.gumbi}><button type="button" aria-pressed={l} onClick={() => setL(!l)}>Laktoza: {l ? 'ima' : 'nema'}</button><button type="button" aria-pressed={g} onClick={() => setG(!g)}>Glukoza: {g ? 'ima' : 'nema'}</button></div>
    <p className={s.opis} aria-live="polite">{opis}</p>
  </div>
}

export default { pregled: Pregled, radionica: Radionica, tablica: Tablica, ribosom: Ribosom, lac: Lac }
