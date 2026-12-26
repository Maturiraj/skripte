// Pretvara podatke poglavlja (../poglavlja/gNN.js) u samostalnu HTML lekciju s istim
// rasporedom kao Sociologija S01: Gradivo, Karte i grafovi, Kartice, Scenariji, Drill,
// Poveži, Kviz i Checkpoint. Sadržaj se mijenja samo u datoteci poglavlja.
import { STIL } from './stil.js'
import { MOTOR } from './motor.js'
import { stupci, klima, linije, crtez } from './grafovi.js'

const KATALOG = 'https://www.ncvvo.hr/wp-content/uploads/2026/09/GEO-2027.pdf'
const ISPITI = 'https://www.ncvvo.hr/kategorija/drzavna-matura/provedeni-ispiti/'
const TABOVI = ['📖 Gradivo', '🗺 Karte i grafovi', '🃏 Kartice', '📍 Scenariji', '⚡ Drill', '🎯 Poveži', '🧠 Kviz', '✅ Checkpoint']

const md = (s) => String(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
const atr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const oznaka = (p) => 'G' + String(p.broj).padStart(2, '0')
const graf = (naslov, sadrzaj) => '<div class="av-canvas"><div class="av-title">' + naslov + '</div>' + sadrzaj + '</div>'

/** Jedan blok gradiva. Vrsta bloka je ime jedinog ključa objekta. */
function blok(b) {
  const [vrsta] = Object.keys(b), v = b[vrsta]
  switch (vrsta) {
    case 'p': return '<div class="prose">' + md(v) + '</div>'
    case 'uvod': return '<div class="box-int"><div class="box-int-lbl">🎯 ' + v[0] + '</div><div class="box-int-txt">' + md(v[1]) + '</div></div>'
    case 'kljuc': return '<div class="box-key"><div class="box-key-lbl">📌 ' + v[0] + '</div><div class="box-key-txt">' + md(v[1]) + '</div></div>'
    case 'savjet': return '<div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">' + v[0] + '</div><div class="bt-txt">' + md(v[1]) + '</div></div></div>'
    case 'greske': return '<div class="box-warn"><div class="bw-ico">⚠️</div><div class="bw-body"><div class="bw-title">Najčešće greške</div><div class="bw-txt">' + v.map((g, i) => i + 1 + '. ' + md(g)).join('<br>') + '</div></div></div>'
    case 'redovi': return '<div class="con">' + v.map(([k, t]) => '<div class="cr"><div class="ck">' + k + '</div><div class="cv">' + md(t) + '</div></div>').join('') + '</div>'
    case 'mreza': return '<div class="sg">' + v.map(([o, n, t], i) => '<div class="sc"><div class="sc-ico ' + ['si-am', 'si-v', 'si-g', 'si-r', 'si-b', 'si-ho'][i % 6] + '">' + o + '</div><div class="sc-name">' + n + '</div><div class="sc-desc">' + md(t) + '</div></div>').join('') + '</div>'
    case 'crta': return '<div class="tl">' + v.map(([g, n, t]) => '<div class="tl-item"><div class="tl-dot"></div><div class="tl-year">' + g + '</div><div class="tl-name">' + n + '</div><div class="tl-desc">' + md(t) + '</div></div>').join('') + '</div>'
    case 'tablica': return '<div class="scroll-hint"><table class="geo-tab"><thead><tr>' + v[0].map((c) => '<th>' + c + '</th>').join('') + '</tr></thead><tbody>' + v.slice(1).map((r) => '<tr>' + r.map((c) => '<td>' + md(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>'
    case 'shema': return graf(v.naslov + ' — klikni za objašnjenje', '<div class="geo-shema">' + v.cvorovi.map(([i, n, t]) => '<button type="button" class="geo-cvor svg-hotspot" data-n="' + atr(n) + '" data-t="' + atr(t) + '" onclick="showSvgTt(event,this.dataset.n,this.dataset.t)"><span>' + i + '</span><b>' + n + '</b></button>').join('') + '</div>')
    case 'stupci': return graf(v.naslov, stupci(v))
    case 'klima': return graf(v.naslov, klima(v))
    case 'linije': return graf(v.naslov, linije(v))
    case 'crtez': return graf(v.naslov, crtez(v))
    case 'pitanje': return '<div class="mat-ex"><div class="mat-ex-body"><div class="mat-ex-q">' + md(v[0]) + '</div><button class="mat-ex-reveal" onclick="this.style.display=\'none\';this.nextElementSibling.classList.add(\'show\')">Prikaži rješenje →</button><div class="mat-ex-analysis"><div class="mat-ex-analysis-txt">' + md(v[1]) + '</div></div></div></div>'
    default: throw new Error('Nepoznat blok: ' + vrsta)
  }
}

const naslovDijela = (t, min) => '<div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">' + t + '</div>' + (min ? '<span class="read-time">⏱ ' + min + ' min</span>' : '') + '<div class="sec-line"></div></div>'

// Točan odgovor je u podacima prvi, pa se u primjeru redoslijed odgovora pomiče.
function primjer(p, i) {
  const opts = p.opts ? p.opts.map((_, k) => p.opts[(k + i + 1) % p.opts.length]) : null
  return '<div class="mat-ex"><div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer ' + (i + 1) + ' — ' + p.tip + '</div><div class="mat-ex-type">' + p.bod + '</div></div><div class="mat-ex-body"><div class="mat-ex-q">' + md(p.q) + '</div>' +
    (opts ? '<div class="mat-ex-opts">' + opts.map((o, k) => '<div class="mat-ex-opt"><span class="opt-letter">' + 'ABCD'[k] + '.</span> ' + o + '</div>').join('') + '</div>' : '') +
    '<button class="mat-ex-reveal" onclick="this.style.display=\'none\';this.nextElementSibling.classList.add(\'show\')">Prikaži rješenje →</button><div class="mat-ex-analysis"><div class="mat-ex-analysis-title">' + (opts ? 'Točno: ' + p.opts[0] : 'Model odgovora') + '</div><div class="mat-ex-analysis-txt">' + md(p.a) + '</div></div></div></div>'
}

const nav = (i) => '<div class="nav-row"><button class="nb" onclick="sw(' + (i - 1) + ')">← ' + TABOVI[i - 1].replace(/^\S+ /, '') + '</button>' + (i < 7 ? '<button class="nb primary" onclick="sw(' + (i + 1) + ')">' + TABOVI[i + 1].replace(/^\S+ /, '') + ' →</button>' : '') + '</div>'
const sloj = (i, t) => '<div class="layer' + (i ? '' : ' on') + '" id="l' + i + '">' + t + (i ? nav(i) : '') + '</div>'
const traka = '<div class="geo-izvor">Prema <a href="' + KATALOG + '" target="_blank" rel="noopener">ispitnom katalogu NCVVO-a 2026./2027.</a> · <a href="' + ISPITI + '" target="_blank" rel="noopener">Provedeni ispiti i ključevi</a></div>'

function bocnaTraka(p, popis) {
  let podrucje = ''
  return popis.map((m) => {
    const naslov = m.kategorija === podrucje ? '' : '<div class="sb-era">// ' + m.kategorija + '</div>'
    podrucje = m.kategorija
    return naslov + '<a class="sb-item' + (m.id === p.id ? ' active' : '') + '" onclick="return idiNa(\'' + m.id + '\')"><span class="sb-dot"></span>' + oznaka(m) + ' · ' + m.naslov + '</a>'
  }).join('')
}

/** @param p podaci poglavlja  @param popis metapodaci svih poglavlja (bočna traka) */
export function renderPoglavlje(p, popis) {
  const o = oznaka(p), iduce = popis[popis.findIndex((m) => m.id === p.id) + 1]
  const podaci = {
    id: p.id,
    scenariji: p.scenariji.map(([text, q, opts, fb]) => ({ text, q, opts, fb })),
    drill: p.drill.map(([q, opts, fb]) => ({ q, opts, fb })),
    parovi: p.parovi.map(([left, right], i) => ({ id: 'm' + i, left, right })),
    kviz: p.kviz.map(([meta, text, opts, c], i) => ({ id: 'q' + i, meta, text, opts, c: '✓ ' + c, w: '✗ ' + c })),
    kartice: p.kartice.map(([e, term, def]) => ({ e, term, def, author: p.potpodrucje })),
    kategorije: p.razvrstaj.kategorije,
    razvrstaj: p.razvrstaj.primjeri.map(([ex, k, fb]) => ({ ex, ok: p.razvrstaj.kategorije[k], fb })),
  }
  const gradivo = '<div class="tags">' + p.oznake.map((t, i) => '<span class="pill ' + ['p-am', 'p-ho', 'p-v', 'p-g', 'p-cr'][i % 5] + '">' + t + '</span>').join('') + '</div>' +
    p.gradivo.map(([t, min, ...b], i) => naslovDijela(String(i + 1).padStart(2, '0') + ' · ' + t, min) + b.map(blok).join('')).join('') +
    blok({ greske: p.greske }) +
    (p.bilo ? naslovDijela('Ovo je već bilo na maturi') + blok({ redovi: p.bilo }) : '') +
    naslovDijela('Kako ovo dolazi na maturi') + '<div class="prose">Zadaci su napisani po uzoru na ispite NCVVO-a. Najprije odgovori sam/a, a zatim otvori rješenje.</div>' + p.primjeri.map(primjer).join('') +
    '<div class="print-header"><h1>Maturiraj.hr — Geografija ' + o + '</h1><p>' + p.naslov + ' · Zapamti u 30 sekundi</p></div>' +
    '<div class="box-20" id="zapamti-box"><div class="b20-lbl"><span>⚡ Zapamti u 30 sekundi</span><button class="print-btn no-print" onclick="printZapamti()">🖨 Isprintaj</button></div><ul class="b20-list">' + p.zapamti.map((z) => '<li class="b20-item"><span class="b20-dot"></span><span>' + md(z) + '</span></li>').join('') + '</ul></div>' +
    traka +
    '<div class="nav-row">' + (iduce ? '<button class="nb" onclick="idiNa(\'' + iduce.id + '\')">Sljedeće: ' + iduce.naslov + '</button>' : '<span></span>') + '<button class="nb primary" onclick="sw(1)">Karte i grafovi →</button></div>'

  const slojevi = [
    gradivo,
    '<div class="slbl">Čitanje karata, dijagrama i shema</div>' + p.prikazi.map(blok).join('') + naslovDijela('Razvrstaj primjere') +
      '<div class="pg-wrap"><div class="pg-hd"><div class="pg-title">🎯 ' + p.razvrstaj.pitanje + '</div><div class="pg-score" id="pg-sc">0 / ' + podaci.razvrstaj.length + '</div></div><div class="pg-body"><div class="pg-example" id="pg-ex"></div><div class="pg-fb" id="pg-fb"></div><div class="pg-opts" id="pg-opts"></div><div style="text-align:center"><button class="pg-next" id="pg-next" onclick="pgNext()">Sljedeće →</button></div><div class="pg-bar"><div class="pg-bar-fill" id="pg-fill" style="width:0%"></div></div></div></div>',
    '<div class="slbl">Kartice s praćenjem znanja</div><div class="fc-controls"><button class="fc-btn" onclick="fcShuffle()">🔀 Promiješaj</button><button class="fc-btn" onclick="fcReset()">🔄 Resetiraj</button><button class="fc-btn" onclick="fcShowAll()">👁 Pokaži sve</button><div class="fc-stats"><span class="fc-knew" id="fc-knew-n">0</span> znam <span class="fc-didnt" id="fc-didnt-n">0</span> ne znam <span style="color:var(--t3)" id="fc-remaining"></span></div></div><div class="fc-grid" id="fc-container"></div><div class="fc-done" id="fc-done"><div class="fc-done-num" id="fc-done-num"></div><div class="fc-done-txt" id="fc-done-txt"></div><div style="margin-top:12px"><button class="fc-btn" onclick="fcReset()">🔄 Ponovi neznane</button></div></div>',
    '<div class="slbl">Primijeni znanje na primjer</div><div class="scenario-box"><div class="sc-hd"><div class="sc-hd-title">🔍 Scenarij</div><div class="sc-hd-sub">Tekst i pitanje, kao u ispitu</div></div><div class="sc-body"><div class="sc-text" id="scn-text"></div><div class="sc-q" id="scn-q"></div><div class="sc-opts" id="scn-opts"></div><div class="sc-fb" id="scn-fb"></div><div class="sc-nav"><button class="sc-next" id="scn-next" onclick="scnNext()">Sljedeći scenarij →</button></div><div class="sc-counter" id="scn-counter"></div><div class="sc-fb" id="scn-score" style="display:none;background:var(--dim-am);border:1px solid var(--bd-am);color:var(--amber-l);text-align:center;padding:16px;margin-top:12px"></div></div></div>',
    '<div class="slbl">Speed drill — odgovori brzo</div><div class="drill-wrap"><div class="drill-hd"><div class="drill-lvl med">⚡ GEOGRAFIJA DRILL</div><div style="display:flex;gap:12px;align-items:center"><div class="drill-timer" id="drill-timer">0:00</div><div class="drill-prog" id="drill-prog"></div></div></div><div class="drill-body"><div class="drill-q" id="drill-q"></div><div id="drill-fb" class="drill-fb"></div><div class="drill-opts" id="drill-opts"></div><button class="drill-next" id="drill-next" onclick="drillNext()">Sljedeće →</button></div><div class="drill-bar"><div class="drill-bar-fill" id="drill-fill" style="width:0%"></div></div><div class="drill-best" id="drill-best"></div><div style="text-align:center"><button class="drill-retry-wrong" id="drill-retry-wrong" onclick="drillRetryWrong()">🎯 Ponovi samo pogrešne</button></div></div>',
    '<div class="slbl">Poveži pojam s opisom</div><div class="mg-diff"><span class="mg-diff-lbl">Težina:</span>' + [[4, 'Lako'], [6, 'Srednje'], [8, 'Teško']].map(([n, t]) => '<button class="mg-diff-btn' + (n === 6 ? ' active' : '') + '" onclick="setMatchDiff(' + n + ')" id="md-' + n + '">' + t + ' (' + n + ')</button>').join('') + '</div><div class="match-game"><div class="mg-head" id="mg-head"><div class="mg-title"></div><div class="mg-score" id="mg-sc"></div></div><div class="mg-body"><div class="mg-cols"><div><div class="mg-col-lbl">Pojam</div><div class="mg-items" id="mg-left"></div></div><div><div class="mg-col-lbl">Opis</div><div class="mg-items" id="mg-right"></div></div></div><div class="mg-fb" id="mg-fb"></div><button class="mg-reset" id="mg-reset" onclick="matchReset()">🔄 Igraj ponovo</button></div></div>',
    '<div class="slbl">Provjera znanja — ' + p.kviz.length + ' pitanja</div><div style="display:flex;gap:8px;margin-bottom:14px"><button class="fc-btn" onclick="shuffleQuiz()">🔀 Promiješaj</button><button class="fc-btn" onclick="restartQuiz()">🔄 Resetiraj</button></div><div class="qh-wrap" id="qh-wrap"><div class="qh-title"><span>📈 Povijest rezultata</span><span class="qh-clear" onclick="clearHistory()">Obriši</span></div><div id="qh-body"><div class="qh-empty" id="qh-empty">Još nema rezultata.</div></div></div><div class="quiz-prog-label"><span id="quiz-prog-txt">0 / ' + p.kviz.length + ' odgovoreno</span></div><div class="quiz-prog-bar"><div class="quiz-prog-fill" id="quiz-prog-fill" style="width:0%"></div></div><div id="quiz-container"></div><div class="score-box" id="score"><div class="score-num" id="snum"></div><div class="score-lbl" id="slbl2">Rezultat</div><div class="score-btns"><button class="nb primary" onclick="restartQuiz()">🔄 Ponovi</button><button class="nb" id="retry-btn" onclick="startRetry()" style="display:none">🎯 Ponovi pogrešne</button></div></div><div class="retry-banner" id="retry-banner"><div class="retry-banner-txt">Ponavljaš samo pogrešne odgovore (<span id="retry-count">0</span>)</div></div>',
    '<div class="slbl">Označi što si svladao/la</div><div class="cp-wrap"><div class="cp-hd"><div class="cp-title">✅ Kontrolna lista — ' + o + '</div><div style="display:flex;gap:8px;align-items:center"><button class="cp-reset" onclick="cpResetAll()">Resetiraj</button><div class="cp-pct" id="cp-pct">0%</div></div></div><div class="cp-body">' + [...p.checkpoint, 'Riješio/la sam kviz s barem 80 % točnih odgovora'].map((c) => '<div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">' + md(c) + '</div></div>').join('') + '</div><div class="cp-footer"><span class="cp-footer-txt" id="cp-footer-txt"></span><div class="cp-bar"><div class="cp-bar-fill" id="cp-bar-fill" style="width:0%"></div></div></div></div>',
  ]

  return '<!DOCTYPE html><html lang="hr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Maturiraj.hr — Geografija · ' + o + ' · ' + p.naslov + '</title><link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Lora:ital,wght@0,400;0,600;0,700;1,400&family=JetBrains+Mono:wght@400;700&family=Outfit:wght@400;600;700;800;900&display=swap" rel="stylesheet"><style>' + STIL + '</style></head><body><div class="shell"><div class="sb-hamburger" onclick="toggleSidebar()"><span></span><span></span><span></span></div><div class="sb-overlay" id="overlay" onclick="closeSidebar()"></div>' +
    '<nav class="sidebar" id="sidebar"><div class="sb-brand"><div class="sb-logo">🌍</div><div><div class="sb-name">Maturiraj.hr</div><div class="sb-sub">geografija</div></div></div><div class="sb-prog-wrap"><div class="sb-prog-label"><span>napredak</span><span id="prog-pct">0%</span></div><div class="sb-prog-track"><div class="sb-prog-bar" id="prog-bar"></div></div></div>' + bocnaTraka(p, popis) + '<div class="sb-footer">' + String(p.broj).padStart(2, '0') + ' / ' + popis.length + ' · maturiraj.hr · geografija</div></nav>' +
    '<main class="main"><div class="content-wrap"><div class="bc"><span>maturiraj.hr</span><span class="bc-sep">/</span><span>geografija</span><span class="bc-sep">/</span><span class="bc-cur">' + o + ' · ' + p.naslov + '</span></div>' +
    '<div class="hero"><div class="hero-orb-a"></div><div class="hero-orb-b"></div><div class="hero-chapter">' + o + ' · ' + p.kategorija + '</div><div class="hero-title">' + p.velikiNaslov[0] + '<br><span>' + p.velikiNaslov[1] + '</span></div><div class="hero-sub">' + p.podnaslov + '</div><div class="hero-meta"><span class="hchip am">⏱ ' + p.trajanje + ' min</span><span class="hchip ho">Katalog ' + p.katalog + '</span></div>' +
    '<div class="hero-progress-row"><div class="hero-ring" id="hero-ring"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" fill="none" stroke="rgba(56,189,248,.12)" stroke-width="4"/><circle cx="26" cy="26" r="22" fill="none" stroke="#38BDF8" stroke-width="4" stroke-linecap="round" stroke-dasharray="138.23" stroke-dashoffset="138.23" id="hero-ring-circle"/></svg><div class="hero-ring-text" id="hero-ring-text">0%</div></div><div style="flex:1"><div id="hero-prog-lbl" style="font-size:12px;color:var(--t2)"></div><div class="pt"><div class="pb" id="hero-pb"></div></div></div></div></div>' +
    '<div class="tabs-wrap" id="tabs-wrap"><div class="tabs" id="tabbar">' + TABOVI.map((t, i) => '<div class="tab' + (i ? '' : ' on') + '" onclick="sw(' + i + ')" id="tab-' + i + '">' + t + '<span class="tab-badge">✓</span></div>').join('') + '</div></div><div class="tabs-spacer"></div>' +
    slojevi.map((t, i) => sloj(i, t)).join('') +
    '</div></main></div><button class="scroll-top" id="scroll-top" onclick="window.scrollTo({top:0,behavior:\'smooth\'})">↑</button><div class="svg-tooltip" id="svg-tt"><div class="svg-tt-title" id="svg-tt-t"></div><div class="svg-tt-body" id="svg-tt-b"></div></div>' +
    '<script>var DATA=' + JSON.stringify(podaci).replace(/</g, '\\u003c') + '</script><script>' + MOTOR + '</script></body></html>'
}
