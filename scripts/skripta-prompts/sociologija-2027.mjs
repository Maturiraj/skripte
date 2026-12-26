const izvor = '<a href="https://www.enciklopedija.hr/clanak/demografska-tranzicija" target="_blank" rel="noopener noreferrer" style="color:var(--honey)">Hrvatska enciklopedija · Demografska tranzicija</a>'
const etape = 'Tri etape razvoja stanovništva su predtranzicijska (visoka rodnost i smrtnost), tranzicijska (prvo pada smrtnost, zatim rodnost) i posttranzicijska (niska rodnost i smrtnost).'
const hrvatska = 'Hrvatska je u posttranzicijsku etapu ušla 1980-ih. Kad broj umrlih premaši broj živorođenih, bilježimo prirodni pad. Ukupna promjena stanovništva ovisi i o migracijama.'
const tekst = '<p>' + etape + '</p><p>' + hrvatska + '</p><p>Izvor · ' + izvor + '</p>'

function fontovi() {
  const css = []
  for (const [family, file, weight] of [['Instrument Sans', 'instrument-sans', '400 700'], ['DM Serif Display', 'dm-serif-display', '400']]) {
    for (const style of ['normal', 'italic']) {
      for (const subset of ['latin', 'latin-ext']) {
        const range = subset === 'latin-ext' ? 'unicode-range:U+0100-024F,U+1E00-1EFF;' : ''
        css.push(`@font-face{font-family:"${family}";src:url("/fonts/${file}-${style}-${subset}.woff2") format("woff2");font-style:${style};font-weight:${weight};font-display:swap;${range}}`)
      }
    }
  }
  return css.join('\n')
}

function demografija(h, n) {
  if (n === 1) return h.replace(/3 faze: \(1\) visoki natalitet\/mortalitet, [^"<]+/g, etape + ' Hrvatska je u trećoj etapi.')
  if (![3,12].includes(n)) return h
  if (n === 3) {
    h = h.replace(/📊 Moderni 4-fazni model i Hrvatska[\s\S]*?(?=\n +<\/div>)/, 'Tri etape razvoja stanovništva</div>\n      <div class="box-key-body">\n        ' + tekst)
      .replace(/Faza 2 — Populacijska eksplozija.*?&#39;\)/, 'Tranzicijska etapa&#39;,&#39;Najprije se snizuje smrtnost. Dok je rodnost još visoka, prirodni prirast raste. Kad se i ona smanji, prirast se usporava.&#39;)')
      .replace('>Visoki natalitet</text>\n          <text x="339"', '>Prvo pada mortalitet</text>\n          <text x="339"')
      .replace('>Nagli pad mortaliteta</text>', '>Zatim pada natalitet</text>')
      .replace('>Populacijska eksplozija!</text>', '>Prirast raste pa se smanjuje</text>')
      .replace(/Znam 4 faze demografske tranzicije[^<]*/, 'Mogu objasniti tri etape razvoja stanovništva i položaj Hrvatske')
      .replace(/<strong>Demografska tranzicija<\/strong>: 4 faze[^<]*/, '<strong>Prirodni pad</strong> znači da je umrlih više nego živorođenih.')
      .replace(/term:'Demografska tranzicija',def:'[^']*'/, "term:'Demografska tranzicija',def:'" + etape + "'")
      .replace(/\{q:"Demografska tranzicija — faza 4 =".*/, '{q:"Koja etapa slijedi nakon tranzicijske?",opts:["Industrijska","Predtranzicijska","Posttranzicijska","Urbanizacija"],ok:2,fb:"' + hrvatska + '"},')
      .replaceAll('Demografska tranzicija u 2. fazi označava', 'Početak tranzicijske etape obilježava')
      .replaceAll('Demografska tranzicija 2. faza', 'Početak tranzicijske etape')
      .replaceAll('Demografska tranzicija — faza 2 znači', 'Početak tranzicijske etape znači')
  } else {
    h = h.replace(/Demografska tranzicija — 3 faze<\/div><div class="bt-txt">.*/, 'Tri etape razvoja stanovništva</div><div class="bt-txt">' + tekst + '</div></div></div>')
  }
  h = h.replace(/<strong>Demografska tranzicija<\/strong>:[^\n]*?<\/li>/, '<strong>Demografska tranzicija</strong> · ' + etape + '</li>')
    .replace(/\{text:'Hrvatska 2024\.: nizak natalitet.*?(,?)$/m, (_, comma) =>
      "{text:'U zemlji se u jednoj godini rodilo 35 000 djece, a umrlo je 49 000 osoba. Ne znamo koliko se ljudi doselilo ili odselilo.',q:'Koji zaključak sigurno slijedi?',opts:['Ukupan broj stanovnika pao je točno za 14 000.','Migracijski saldo je negativan.','Prirodni pad iznosi 14 000.','Stopa fertiliteta je porasla.'],ok:2,fb:'Prirodna promjena iznosi 35 000 − 49 000 = −14 000. Za ukupnu promjenu treba znati i migracijski saldo.'}" + comma)
    .replace(/\{id:'(q\d+)',meta:'Demografska tranzicija'.*?(,?)$/m, (_, id, comma) =>
      "{id:'" + id + "',meta:'Demografska tranzicija',text:'U koju je etapu razvoja stanovništva Hrvatska ušla 1980-ih prema Hrvatskoj enciklopediji?',opts:[{t:'Predtranzicijsku',ok:false},{t:'Tranzicijsku',ok:false},{t:'Posttranzicijsku',ok:true},{t:'Ranu tranzicijsku podetapu',ok:false}],c:'" + hrvatska + "',w:'U trećoj su etapi stope rodnosti i smrtnosti niske. Prirodni pad može se javiti unutar te etape.'}" + comma)
  h = h.replaceAll('Populacijska implozija','Porast smrtnosti uz pad rodnosti')
    .replace(/Faza 2: visoki natalitet \+ nagli pad mortaliteta → populacijska eksplozija\./, 'Smrtnost počinje padati prije rodnosti pa se prirodni prirast privremeno povećava.')
    .replace(/c:'✓ Faza 2: visoki natalitet[^']*',w:'✗ Faza 2 =[^']*'/, "c:'Pad smrtnosti prethodi padu rodnosti. Zato se prirodni prirast najprije povećava.',w:'Razlikuj početak tranzicije od njezina kraja. Na kraju su obje stope niske.'")
    .replace(/Faza 3 demografske tranzicije:[^"]+/, 'U posttranzicijskoj etapi obje su stope niske. Njihova razlika određuje prirodnu promjenu.')
  if (!h.includes(izvor) || /[Ff]az[ai] 4|4 faze demografske|[Ii]mplozija\)/.test(h)) throw Error('Provjeri demografiju S' + n)
  return h
}

function samoPrimjena(h) {
  const start = h.indexOf('<div class="layer" id="l1">')
  const theme = h.indexOf('<div class="sec-hdr">', start)
  const end = h.indexOf('<div class="layer" id="l2">', theme)
  if (!(start > 0 && theme > start && end > theme)) throw Error('Nedostaju primjeri perspektiva')
  // Zajednička tablica ostaje u S01. Lokalni primjeri iz druge tablice postaju tri kartice.
  let local = h.slice(theme, end)
  const cells = [...local.matchAll(/<div class="cmp-cell(?: cmp-hd)?">([\s\S]*?)<\/div>/g)].map(m => m[1])
  if (cells.length < 12 || cells.length % 4) throw Error('Promijenjen oblik usporedbe ' + cells.length)
  const cards = cells.slice(1,4).map((title,i) => {
    const rows = []
    for (let j=4;j<cells.length;j+=4) rows.push('<p>' + cells[j] + ' · ' + cells[j+i+1] + '</p>')
    return '<div class="box-key"><div class="box-key-lbl">' + title + '</div><div class="box-key-body">' + rows.join('') + '</div></div>'
  })
  const a = local.indexOf('<div style="overflow-x:auto')
  const b = local.indexOf('</div>',local.indexOf('</div>',local.lastIndexOf('<div class="cmp-cell'))+6)
  const c = local.indexOf('</div>',b+6)
  if (a<0 || c<=a) throw Error('Nema granica tablice')
  local = (local.slice(0,a) + cards.join('\n') + local.slice(c+6))
    .replace('02 · Kako', '01 · Kako').replace('03 · Maturski', '02 · Maturski')
  h = h.slice(0,start) + '<div class="layer" id="l1">\n' + local + h.slice(end)
  const gloss = h.indexOf('<!-- TAB 7 · POJMOVNIK')
  const close = h.indexOf('</div></main>',gloss)
  if (gloss<0 || close<0) throw Error('Nema granica pojmovnika')
  return (h.slice(0,gloss) + h.slice(close))
    .replace(/^.*id="tab-8".*$/m,'')
    .replace(/<button [^>]+onclick="sw\(8\)">Pojmovnik →<\/button>/, '<button class="nb primary" onclick="parent.postMessage({tip:\'soc-poglavlje\',id:\'poglavlje-01\',tab:8},\'*\')">Pojmovnik u S01 →</button>')
    .replace(/\/\* ══ POJMOVNIK TAB[\s\S]*?END POJMOVNIK ══ \*\//,'')
    .replace(/\/\/ ══ POJMOVNIK ══[\s\S]*?(?=\/\/ ══ END TRACKING)/,'')
    .replace(/if\(n===([1-6])(?=&&!(?:scnInit|fcInitDone|quizRendered)|\)(?:drillInit|matchInit|loadCheckpoints))/g, (_,i) => 'if(n===' + (Number(i)+1))
}

export function obradi(h,n) {
  h = h.replace(/<link [^>]*fonts\.g(?:oogleapis|static)\.com[^>]*>\s*/g,'')
    .replace('<style>', '<style>\n' + fontovi() + '\n')
    .replaceAll('Tri perspektive — dolazi gotovo SVAKI put na maturi','Tri sociološke perspektive')
    .replace(/Ovo je <strong>najvažnija tablica u cijeloj sociologiji<\/strong>.*?<\/div>/, 'Usporedi što svaka perspektiva pokušava objasniti i na koje pojave usmjerava pozornost.</div>')
    .replaceAll('Space Grotesk','Instrument Sans').replaceAll('Outfit','Instrument Sans')
    .replaceAll('Lora','DM Serif Display').replaceAll('JetBrains Mono','ui-monospace')
    .replace('</head>', '<style>@media(max-width:720px){.tabs-wrap{padding-left:58px!important}.sb-hamburger{top:5px;left:8px}.sec-hdr,.slbl,.bc{flex-wrap:wrap}.sec-badge{max-width:100%;overflow-wrap:anywhere}}</style></head>')
  h = h.replace(/(class="sb-footer">\d+ \/ )18/g, (_,prefix) => prefix + '12')
  if (n>1) h=samoPrimjena(h)
  return demografija(h,n)
}
