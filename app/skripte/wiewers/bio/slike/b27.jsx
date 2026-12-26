'use client'
import { useState } from 'react'
import s from '../../lekcija/slike.module.css'

// Autorski shematski crteži. Baze: A zelena, U i T ružičasta, G žuta, C plava. Promjena je žuta, a STOP i oštećenje crveno.
const T = '#2dd4bf', S = '#94a3b8', ZU = '#fbbf24', R = '#fb7185', P = '#38bdf8', Z = '#4ade80', N = '#fb923c', L = '#a78bfa', TLO = '#04181b'
const BOJA = { A: Z, U: R, T: R, G: ZU, C: P }
const n = (k, f) => Array.from({ length: k }, (_, i) => f(i))
const tekst = (x, y, t, boja = S, sidro = 'middle', jako) => <text x={x} y={y} textAnchor={sidro} fontSize="15" fontWeight={jako ? 700 : 400} fill={boja}>{t}</text>

function Koraci({ k, zadnji, setK }) {
  return <div className={s.gumbi}>
    <button type="button" disabled={k === 0} onClick={() => setK(k - 1)}>Natrag</button>
    <button type="button" disabled={k === zadnji} onClick={() => setK(k + 1)}>Dalje</button>
    {k > 0 && <button type="button" onClick={() => setK(0)}>Ispočetka</button>}
  </div>
}

// Standardna tablica kodona, redoslijed baza U, C, A, G na sva tri mjesta (NCBI, transl_table 1).
const BAZE = 'UCAG', KOD = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG'
const AK = { F: 'Phe', L: 'Leu', S: 'Ser', Y: 'Tyr', C: 'Cys', W: 'Trp', P: 'Pro', H: 'His', Q: 'Gln', R: 'Arg', I: 'Ile', M: 'Met', T: 'Thr', N: 'Asn', K: 'Lys', V: 'Val', A: 'Ala', D: 'Asp', E: 'Glu', G: 'Gly', '*': 'STOP' }
const prevedi = k => AK[KOD[BAZE.indexOf(k[0]) * 16 + BAZE.indexOf(k[1]) * 4 + BAZE.indexOf(k[2])]]
// Prvih 90 nukleotida kodirajućega dijela mRNA za β-lanac hemoglobina čovjeka (NCBI NM_000518.5). Cijeli lanac ima 147 aminokiselina.
const MRNA = 'AUGGUGCAUCUGACUCCUGAGGAGAAGUCUGCCGUUACUGCCCUGUGGGGCAAGGUGAACGUGGAUGAAGUUGGUGGUGAGGCCCUGGGC'
const CIJELI = 147, PRIKAZ = 30
const kodoni = r => n(Math.floor(r.length / 3), i => prevedi(r.slice(3 * i, 3 * i + 3)))
const IZVORNO = kodoni(MRNA)
const RADNJE = [['z', 'Zamijeni'], ['u', 'Umetni iza'], ['g', 'Izbaci 1'], ['g3', 'Izbaci 3']]

function Laboratorij() {
  const [m, setM] = useState(19)
  const [radnja, setRadnja] = useState('z')
  const [b, setB] = useState(null)
  const nova = radnja === 'z' ? b && b !== MRNA[m] ? MRNA.slice(0, m) + b + MRNA.slice(m + 1) : MRNA
    : radnja === 'u' ? b ? MRNA.slice(0, m + 1) + b + MRNA.slice(m + 1) : MRNA
      : MRNA.slice(0, m) + MRNA.slice(m + (radnja === 'g' ? 1 : 3))
  const mut = nova !== MRNA, ak = kodoni(nova), stop = ak.indexOf('STOP')
  const kod = Math.floor(m / 3), stari = MRNA.slice(3 * kod, 3 * kod + 3), novi = nova.slice(3 * kod, 3 * kod + 3)
  const duljina = stop >= 0 ? stop : CIJELI - (radnja === 'g3' ? 1 : 0)
  const kraj = stop >= 0 ? ` STOP je sada ${stop + 1}. kodon, pa nastaje lanac od ${duljina} aminokiselina umjesto ${CIJELI}.` : ''
  const [vrsta, opis] = !mut ? ['Divlji tip', 'Uputa je nepromijenjena. Odaberi bazu i radnju.']
    : radnja === 'z' ? ak[kod] === IZVORNO[kod] ? ['Tiha mutacija', `Kodon ${stari} postao je ${novi}, ali i dalje znači ${ak[kod]}. Lanac je isti.`]
      : ak[kod] === 'STOP' ? ['Preuranjeni STOP', `Kodon ${stari} (${IZVORNO[kod]}) postao je ${novi}.${kraj}`]
        : ['Promjena smisla', `Kodon ${stari} (${IZVORNO[kod]}) postao je ${novi} (${ak[kod]}). Promijenjena je jedna aminokiselina od ${CIJELI}.`]
      : radnja === 'g3' ? ['Gubitak triju nukleotida', `Okvir čitanja iza toga mjesta ostaje isti.${kraj || ` Lanac ima ${duljina} aminokiselina, jednu manje.`}`]
        : ['Pomak okvira', `Od ${Math.floor((radnja === 'u' ? m + 1 : m) / 3) + 1}. kodona ribosom čita nove trojke.${kraj}`]
  const x = i => 62 + (i % 15) * 20.4 + Math.floor((i % 15) / 3) * 6, y = i => 36 + Math.floor(i / 15) * 102
  const oznaka = radnja === 'u' && mut ? m + 1 : m, praznina = mut && radnja[0] === 'g'
  const pomakni = d => setM(Math.min(PRIKAZ - 1, Math.max(3, m + d)))
  return <div>
    <svg viewBox="0 0 400 206" role="img" aria-label={`Prvih deset kodona mRNA: ${nova.slice(0, PRIKAZ).match(/.../g).join(' ')}. Aminokiseline: ${ak.slice(0, stop >= 0 && stop < 10 ? stop + 1 : 10).join(', ')}.`}>
      <rect width="400" height="206" rx="14" fill={TLO} />
      {[0, 102].map(d => <g key={d}>{tekst(8, 36 + d, 'mRNA', S, 'start')}{tekst(8, 65 + d, 'sada', '#e2e8f0', 'start')}{tekst(8, 87 + d, 'prije', S, 'start')}</g>)}
      {n(PRIKAZ, i => { const c = nova[i], mjesto = i === oznaka, zak = i < 3
        return <g key={i} onClick={zak ? undefined : () => setM(i)} style={zak ? undefined : { cursor: 'pointer' }}>
          <rect x={x(i) - 9.5} y={y(i) - 16} width="19" height="22" rx="4" fill={BOJA[c]} fillOpacity=".2" stroke={mjesto && !praznina ? mut ? ZU : '#fff' : 'none'} strokeWidth="2.5" />
          <text x={x(i)} y={y(i)} textAnchor="middle" fontSize="16" fontWeight="700" fill={BOJA[c]}>{c}</text>
          {mjesto && praznina && <path d={`M${x(i) - 11} ${y(i) - 20}v30`} stroke={R} strokeWidth="4" strokeLinecap="round" />}</g> })}
      {n(PRIKAZ / 3, i => { const X = x(3 * i + 1), Y = y(3 * i), iza = stop >= 0 && i > stop, a = ak[i], boja = iza ? '#475569' : a === 'STOP' ? R : a === IZVORNO[i] ? T : ZU
        return <g key={i}><path d={`M${X - 28} ${Y + 10}v4h56v-4`} fill="none" stroke={boja} strokeWidth="2.5" />{tekst(X, Y + 29, iza ? '–' : a, boja, 'middle', true)}{tekst(X, Y + 51, IZVORNO[i])}</g> })}
    </svg>
    <p>Odabran je {m + 1}. nukleotid ({m % 3 + 1}. mjesto u {kod + 1}. kodonu): <strong>{MRNA[m]}</strong></p>
    <div className={s.gumbi} role="group" aria-label="Mjesto i vrsta promjene">
      <button type="button" aria-label="Prethodni nukleotid" disabled={m === 3} onClick={() => pomakni(-1)}>←</button>
      <button type="button" aria-label="Sljedeći nukleotid" disabled={m === PRIKAZ - 1} onClick={() => pomakni(1)}>→</button>
      {RADNJE.map(([k, ime]) => <button key={k} type="button" aria-pressed={radnja === k} onClick={() => { setRadnja(k); setB(null) }}>{ime}</button>)}
    </div>
    <div className={s.gumbi} role="group" aria-label="Nova baza">
      {[...'AUGC'].map(z => <button key={z} type="button" aria-label={`Nova baza ${z}`} aria-pressed={radnja[0] !== 'g' && b === z} disabled={radnja[0] === 'g' || (radnja === 'z' && MRNA[m] === z)} onClick={() => setB(z)}>{z}</button>)}
      <button type="button" disabled={!mut} onClick={() => { setRadnja('z'); setB(null) }}>Vrati</button>
      <button type="button" onClick={() => { setM(19); setRadnja('z'); setB('U') }}>Pokaži mutaciju HbS</button>
    </div>
    <p className={s.opis} aria-live="polite"><strong>{vrsta}.</strong> {opis}</p>
  </div>
}

// Kromosom kao niz odsječaka. Točka označava centromeru.
const K1 = [...'ABC•DEFGH'], K2 = [...'KLM•NOP']
const VRSTE = {
  delecija: ['delecija', [[...'ABC•DGH']], 'EF', ['Kromosom ima odsječke od A do H.', 'Lanci DNA pucaju na dvama mjestima, ispred E i iza F.', 'Krajevi se spoje, a odsječak EF bez centromere izgubi se pri diobi. Stanica ima manje gena.']],
  duplikacija: ['duplikacija', [[...'ABC•DEFEFGH']], 'EF', ['Kromosom ima odsječke od A do H.', 'Odsječak EF kopira se jednom više nego što treba ili se pri nejednakom krosingoveru prenese s homolognoga kromosoma.', 'Odsječak EF ponavlja se. Stanica ima više kopija tih gena.']],
  inverzija: ['inverzija', [[...'ABC•DGFEH']], 'EFG', ['Kromosom ima odsječke od A do H.', 'Lanci DNA pucaju ispred E i iza G.', 'Odsječak se ugradi okrenut za 180°. Količina DNA ista je, a redoslijed gena promijenjen.']],
  translokacija: ['translokacija', [[...'ABC•DEOP'], [...'KLM•NFGH']], 'FGHOP', ['Prikazana su dva nehomologna kromosoma.', 'Lom nastaje u obama kromosomima.', 'Kromosomi su zamijenili krajeve. Ništa nije izgubljeno, ali su geni na novim mjestima.']],
}
const kromosom = (niz, x, y, w, istakni = '') => <g key={x + '-' + y}>{niz.map((o, i) => {
  const X = x + niz.slice(0, i).reduce((z, q) => z + (q === '•' ? 14 : w), 0), drugi = K2.includes(o)
  return o === '•' ? <circle key={i} cx={X + 7} cy={y + 14} r="8" fill="#e2e8f0" /> : <g key={i}><rect x={X + 1} y={y} width={w - 2} height="28" rx="5" fill={drugi ? N : P} fillOpacity={istakni.includes(o) ? .95 : .35} stroke={drugi ? N : P} strokeWidth="2" />
    <text x={X + w / 2} y={y + 20} textAnchor="middle" fontSize="16" fontWeight="700" fill={istakni.includes(o) ? TLO : '#e2e8f0'}>{o}</text></g> })}</g>
const lom = (x, y) => <path key={x + '-' + y} d={`M${x} ${y - 8}l-4 11 8 10-8 11 4 12`} fill="none" stroke={R} strokeWidth="3.5" />
const LOMOVI = { delecija: [[5, 74], [7, 74]], duplikacija: [], inverzija: [[5, 74], [8, 74]], translokacija: [[6, 74], [5, 124]] }

function Struktura({ bezNaziva }) {
  const [v, setV] = useState('delecija')
  const [k, setK] = useState(0)
  if (bezNaziva) return <svg viewBox="0 0 400 330" role="img" aria-label="Dva polazna kromosoma i četiri promjene građe, označene brojevima od 1 do 4">
    <rect width="400" height="330" rx="14" fill={TLO} />{tekst(12, 24, 'polazni kromosomi', S, 'start')}
    {kromosom(K1, 12, 34, 24)}{kromosom(K2, 232, 34, 24)}<path d="M12 80h376" stroke={S} strokeOpacity=".5" />
    {[['inverzija', 96], ['delecija', 146], ['translokacija', 196], ['duplikacija', 286]].map(([ime, y], i) => <g key={ime} data-oznaka={i + 1}>
      <circle cx="26" cy={y + (ime === 'translokacija' ? 36 : 14)} r="13" fill="#fff" /><text x="26" y={y + (ime === 'translokacija' ? 41 : 19)} textAnchor="middle" fontSize="15" fontWeight="700" fill={TLO}>{i + 1}</text>
      {VRSTE[ime][1].map((c, j) => kromosom(c, 54, y + j * 44, 30))}</g>)}
  </svg>
  const [ime, poslije, dio, opisi] = VRSTE[v], dva = v === 'translokacija'
  const mjesto = i => 44 + (i > 3 ? (i - 1) * 32 + 14 : i * 32)
  return <div>
    <div className={s.gumbi} role="group" aria-label="Vrsta promjene građe">{Object.keys(VRSTE).map(x => <button key={x} type="button" aria-pressed={v === x} onClick={() => { setV(x); setK(0) }}>{x}</button>)}</div>
    <svg viewBox="0 0 400 176" role="img" aria-label={`${ime}, ${k + 1}. korak: ${opisi[k]}`}>
      <rect width="400" height="176" rx="14" fill={TLO} />{tekst(200, 30, ['prije', v === 'duplikacija' ? 'višak kopije' : 'lom', 'poslije'][k], '#e2e8f0', 'middle', true)}
      {k < 2 ? <>{kromosom(K1, 44, dva ? 60 : 74, 32, k ? dio : '')}{dva && kromosom(K2, 44, 116, 32, k ? dio : '')}</> : poslije.map((c, j) => kromosom(c, c.length > 10 ? 18 : 44, dva ? 60 + j * 56 : 74, c.length > 10 ? 34 : 32, dio))}
      {k === 1 && LOMOVI[v].map(([i], j) => lom(mjesto(i), dva ? 60 + j * 56 : 74))}
      {k === 1 && v === 'duplikacija' && <path d={`M${mjesto(5) + 2} 114v10h60v-10M${mjesto(6)} 124v14`} fill="none" stroke={ZU} strokeWidth="3" />}{k === 1 && v === 'duplikacija' && tekst(mjesto(6), 156, 'još jedna kopija', ZU)}
      {!dva && tekst(12, 164, k === 1 && v === 'duplikacija' ? '' : 'bijela točka: centromera', S, 'start')}
    </svg>
    <p className={s.opis} aria-live="polite">{opisi[k]}</p>
    <Koraci k={k} zadnji={2} setK={setK} />
  </div>
}

// Kromosom u stanici: udvostručen (dvije kromatide) ili jednostruk.
const dupli = (x, y, b) => <g key={x} stroke={b} strokeWidth="6" fill="none" strokeLinecap="round"><path d={`M${x - 6} ${y - 17}q5 17 0 34M${x + 6} ${y - 17}q-5 17 0 34`} /></g>
const jedan = (x, y, b) => <path key={x} d={`M${x} ${y - 14}v28`} stroke={b} strokeWidth="6" strokeLinecap="round" />
const uStanici = (niz, x, y, f, raz) => niz.map((b, i) => <g key={i}>{f(x + (i - (niz.length - 1) / 2) * raz, y, b)}</g>)
const NACIN = {
  bez: ['Bez pogreške', [[P], [R]], [[P], [P], [R], [R]], ['Stanica prije mejoze ima par homolognih kromosoma. Svaki ima dvije kromatide.', 'U mejozi I razdvajaju se homologni kromosomi.', 'U mejozi II razdvajaju se kromatide. Svaka gameta ima po jedan kromosom (n).', 'Nakon oplodnje običnom gametom sve zigote imaju par kromosoma.']],
  prva: ['Pogreška u mejozi I', [[P, R], []], [[P, R], [P, R], [], []], ['Stanica prije mejoze ima par homolognih kromosoma. Svaki ima dvije kromatide.', 'Homologni kromosomi nisu se razdvojili: oba su otišla u istu stanicu.', 'Kromatide se razdvajaju uredno, ali su sve četiri gamete neobične: dvije n + 1 i dvije n − 1.', 'Nakon oplodnje običnom gametom dvije zigote imaju trisomiju, a dvije monosomiju.']],
  druga: ['Pogreška u mejozi II', [[P], [R]], [[P, P], [], [R], [R]], ['Stanica prije mejoze ima par homolognih kromosoma. Svaki ima dvije kromatide.', 'Mejoza I prošla je uredno.', 'U lijevoj stanici kromatide se nisu razdvojile. Nastaju jedna gameta n + 1, jedna n − 1 i dvije obične.', 'Nakon oplodnje običnom gametom jedna zigota ima trisomiju, jedna monosomiju, a dvije su obične.']],
}

function Nerazdvajanje() {
  const [v, setV] = useState('bez')
  const [k, setK] = useState(0)
  const [, l1, l2, opisi] = NACIN[v], X1 = [104, 296], X2 = [54, 152, 248, 346]
  const broj = c => ['n − 1', 'n', 'n + 1'][c.length], ishod = c => ['monosomija', 'uobičajeno', 'trisomija'][c.length], neob = c => c.length !== 1
  return <div>
    <div className={s.gumbi} role="group" aria-label="Tijek mejoze">{Object.entries(NACIN).map(([x, [ime]]) => <button key={x} type="button" aria-pressed={v === x} onClick={() => { setV(x); setK(0) }}>{ime}</button>)}</div>
    <svg viewBox="0 0 400 412" role="img" aria-label={`${NACIN[v][0]}. ${opisi[k]}`}>
      <rect width="400" height="412" rx="14" fill={TLO} />
      <circle cx="200" cy="44" r="35" fill="#134e4a" stroke={T} strokeWidth="2.5" />{uStanici([P, R], 200, 44, dupli, 30)}{tekst(244, 50, 'prije mejoze', S, 'start')}
      {k > 0 && l1.map((c, i) => <g key={i}><path d={`M${200 + (i ? 26 : -26)} 70L${X1[i] + (i ? -22 : 22)} 112`} stroke={S} strokeWidth="2.5" /><circle cx={X1[i]} cy="140" r="34" fill="#134e4a" stroke={neob(c) ? N : T} strokeWidth="2.5" />{uStanici(c, X1[i], 140, dupli, 30)}</g>)}
      {k > 0 && tekst(200, 145, 'mejoza I')}
      {k > 1 && l2.map((c, i) => <g key={i}><path d={`M${X1[i >> 1] + (i % 2 ? 16 : -16)} 170L${X2[i]} 200`} stroke={S} strokeWidth="2.5" /><circle cx={X2[i]} cy="228" r="28" fill="#134e4a" stroke={neob(c) ? N : T} strokeWidth="2.5" />{uStanici(c, X2[i], 228, jedan, 18)}{tekst(X2[i], 276, broj(c), neob(c) ? N : '#e2e8f0', 'middle', true)}</g>)}
      {k > 1 && tekst(200, 192, 'mejoza II')}
      {k > 2 && <>{tekst(200, 304, 'oplodnja gametom s jednim kromosomom (ljubičast)')}{l2.map((c, i) => <g key={i}><circle cx={X2[i]} cy="348" r="33" fill="#134e4a" stroke={neob(c) ? N : T} strokeWidth="2.5" />{uStanici([...c, L], X2[i], 348, jedan, 17)}{tekst(X2[i], 401, ishod(c), neob(c) ? N : '#e2e8f0')}</g>)}</>}
    </svg>
    <p className={s.opis} aria-live="polite">{opisi[k]}</p>
    <Koraci k={k} zadnji={3} setK={setK} />
  </div>
}

// [gornji lanac, donji lanac, opis, oznake]. Točka je prazno mjesto.
const GORE = 'AGATCGAT', DOLJE = 'TCTAGCTA'
const DA = [
  [GORE, DOLJE, 'Ispravna DNA. Svaka baza ima svoj par.', ''],
  [GORE, DOLJE, 'UV zračenje poveže dvije susjedne pirimidinske baze, ovdje T i C. Nastao je dimer koji iskrivljuje DNA.', 'd'],
  ['AG....AT', DOLJE, 'Enzimi prepoznaju izobličenje i izrežu odsječak oštećenoga lanca. U stanici je on dulji nego na crtežu.', 'r'],
  [GORE, DOLJE, 'DNA polimeraza popuni prazninu prema neoštećenom lancu, a ligaza spoji krajeve. Slijed je opet ispravan.', 'n'],
]
const NE = [DA[0], DA[1],
  [GORE, 'TCTAACTA', 'Oštećenje je ostalo do replikacije. Nasuprot oštećenom C polimeraza je u novi lanac ugradila A umjesto G.', 'dk'],
  ['AGATTGAT', 'TCTAACTA', 'U sljedećoj replikaciji novi lanac s A služi kao kalup, pa nasuprot dolazi T. Par C–G trajno je postao T–A. To je mutacija.', 'm'],
]

function Popravak() {
  const [radi, setRadi] = useState(true)
  const [k, setK] = useState(0)
  const [g, d, opis, o] = (radi ? DA : NE)[k], x = i => 50 + i * 43
  const baza = (b, i, y, istakni) => b === '.' ? null : <g key={i + '-' + y}><rect x={x(i) - 15} y={y - 15} width="30" height="30" rx="6" fill={istakni || BOJA[b]} fillOpacity={istakni ? .95 : .2} /><text x={x(i)} y={y + 6} textAnchor="middle" fontSize="18" fontWeight="700" fill={istakni ? TLO : BOJA[b]}>{b}</text></g>
  return <div>
    <div className={s.gumbi} role="group" aria-label="Rad popravka"><button type="button" aria-pressed={radi} onClick={() => { setRadi(true); setK(0) }}>Popravak radi</button><button type="button" aria-pressed={!radi} onClick={() => { setRadi(false); setK(0) }}>Popravak ne radi</button></div>
    <svg viewBox="0 0 400 190" role="img" aria-label={`Gornji lanac ${g.replaceAll('.', '–')}, donji lanac ${d}. ${opis}`}>
      <rect width="400" height="190" rx="14" fill={TLO} />
      {k === 1 && <path d="M178 6l16 22-10 2 14 20M222 6l16 22-10 2 14 20" fill="none" stroke={L} strokeWidth="4" />}{k === 1 && tekst(160, 26, 'UV', L, 'end', true)}
      {o === 'r' ? <path d="M22 64H112M288 64H378" stroke={S} strokeWidth="6" strokeLinecap="round" /> : <path d="M22 64H378" stroke={S} strokeWidth="6" strokeLinecap="round" />}<path d="M22 154H378" stroke={S} strokeWidth="6" strokeLinecap="round" />
      {n(8, i => g[i] !== '.' && !(o.includes('d') && (i === 3 || i === 4)) && <path key={i} d={`M${x(i)} 102v14`} stroke={S} strokeWidth="3" strokeDasharray="4 2" />)}
      {[...g].map((b, i) => baza(b, i, 86, o.includes('d') && (i === 3 || i === 4) ? R : o === 'n' && i > 1 && i < 6 ? T : o === 'm' && i === 4 ? ZU : null))}
      {[...d].map((b, i) => baza(b, i, 132, (o === 'dk' || o === 'm') && i === 4 ? ZU : null))}
      {o.includes('d') && <path d={`M${x(3) + 10} 74h23M${x(3) + 10} 98h23`} stroke="#fff" strokeWidth="5" />}
      {o === 'r' && tekst(200, 72, 'izrezani odsječak', R)}{o === 'n' && tekst(200, 40, 'novi odsječak', T)}{o === 'dk' && tekst(x(4), 180, 'pogrešna baza', ZU)}{o === 'm' && tekst(x(4), 40, 'trajna promjena', ZU)}{o.includes('d') && k > 1 && tekst(x(3) + 21, 40, 'dimer', R)}
    </svg>
    <p className={s.opis} aria-live="polite">{opis}</p>
    <Koraci k={k} zadnji={3} setK={setK} />
  </div>
}

const DULJ = { a: [P, 54], b: [P, 36], c: [N, 62], d: [N, 46], e: [N, 30] }
const skup = (niz, x, y, raz = 14) => [...niz].map((o, i) => <path key={i} d={`M${x + (i - (niz.length - 1) / 2) * raz} ${y - DULJ[o][1] / 2}v${DULJ[o][1]}`} stroke={DULJ[o][0]} strokeWidth="7" strokeLinecap="round" />)
const stan = (niz, x, y, r, t, raz) => <g key={x}><circle cx={x} cy={y} r={r} fill="#134e4a" stroke={T} strokeWidth="2.5" />{skup(niz, x, y, raz)}{t && tekst(x, y + r + 20, t)}</g>
const KRIZ = [
  ['Dvije zamišljene srodne vrste. Vrsta A ima 2n = 4 (gameta 2), a vrsta B 2n = 6 (gameta 3).', <g key="0">{stan('aabb', 100, 90, 52, 'vrsta A, 2n = 4')}{stan('ccddee', 300, 90, 56, 'vrsta B, 2n = 6')}</g>],
  ['Križanac dobije jedan skup od svake vrste: 2 + 3 = 5 kromosoma. Mitoza radi uredno, pa može narasti.', <g key="1">{stan('abcde', 200, 90, 56, 'križanac, 5 kromosoma')}</g>],
  ['U mejozi se homologni kromosomi moraju spariti, a ovdje ih nema. Kromosomi se raspodijele nasumce, pa su gamete nepotpune i križanac je neplodan.', <g key="2">{stan('ac', 100, 90, 48, '2 kromosoma')}{stan('bde', 300, 90, 48, '3 kromosoma')}{tekst(200, 95, 'gamete')}</g>],
  ['Ako se skup kromosoma udvostruči, svaki kromosom dobije svoj par. Nastao je poliploid s 10 kromosoma.', <g key="3">{stan('aabbccddee', 200, 88, 70, '5 parova, 10 kromosoma', 11.5)}</g>],
  ['Parovi se pravilno razdvajaju, pa svaka gameta ima svih pet kromosoma. Takva biljka opet može imati potomke.', <g key="4">{stan('abcde', 100, 90, 54, '5 kromosoma')}{stan('abcde', 300, 90, 54, '5 kromosoma')}{tekst(200, 95, 'gamete')}</g>],
]
function Krizanac() {
  const [k, setK] = useState(0)
  return <div>
    <svg viewBox="0 0 400 190" role="img" aria-label={`${k + 1}. korak. ${KRIZ[k][0]}`}><rect width="400" height="190" rx="14" fill={TLO} />{KRIZ[k][1]}</svg>
    <p className={s.opis} aria-live="polite">{KRIZ[k][0]}</p>
    <Koraci k={k} zadnji={4} setK={setK} />
  </div>
}

export default { laboratorij: Laboratorij, struktura: Struktura, nerazdvajanje: Nerazdvajanje, popravak: Popravak, krizanac: Krizanac }
