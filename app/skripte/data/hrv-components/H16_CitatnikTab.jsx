'use client';

import { useEffect } from 'react';

const CITATNIK_HTML = [
  "",
  "    <div class=\"tags\">",
  "      <span class=\"pill p-pa\">Miroslav Krleža</span>",
  "      <span class=\"pill p-br\">Gospoda Glembajevi</span>",
  "      <span class=\"pill p-go\">★ Napamet</span>",
  "      <span class=\"pill p-t\">Filtriraj kategoriju</span>",
  "    </div>",
  "",
  "    <div class=\"box-int\">",
  "      <div class=\"box-int-lbl\">💬 Izvodi i prepričavanja iz Glembajevih</div>",
  "      <div class=\"box-int-txt\">Klikni ⎘ za kopiranje zapisa s izvorom. Navodnici označuju doslovan izvod. Zapisi označeni kao prepričani sažimaju prizor ili podatak. Filtriraj po činu, liku ili temi.</div>",
  "    </div>",
  "",
  "    <!-- Izdvojeni izvodi -->",
  "    ",
  "    <div class=\"cit-search-row\" style=\"margin:14px 0 16px;display:flex;gap:8px;align-items:center\">",
  "      <label for=\"cit-search\" class=\"sr-only\" style=\"position:absolute;left:-9999px\">Pretraži citatnik</label>",
  "      <span style=\"font-size:18px;color:var(--gold,#e9b446)\">🔍</span>",
  "      <input type=\"search\" id=\"cit-search\" class=\"cit-search\" placeholder=\"Pretraži citatnik (npr. Krleža, Glembay, Leone, Šarlota)…\" aria-label=\"Pretraži citatnik\" autocomplete=\"off\"",
  "        style=\"flex:1;padding:10px 14px;background:var(--inp,#0F0605);border:1px solid var(--bdl,#2c1f1f);border-radius:10px;color:var(--t1,#f4ede5);font-family:var(--mono,monospace);font-size:13px\"",
  "        oninput=\"citSearch(this.value)\">",
  "      <button type=\"button\" class=\"cit-clear\" onclick=\"document.getElementById('cit-search').value='';citSearch('')\" aria-label=\"Očisti pretragu\" title=\"Očisti\"",
  "        style=\"padding:8px 12px;background:var(--inp,#0F0605);border:1px solid var(--bdl,#2c1f1f);border-radius:8px;color:var(--t2,#c5b8aa);cursor:pointer;font-size:14px\">✕</button>",
  "    </div>",
  "<div class=\"sec-hdr\"><div class=\"sec-line\"></div><div class=\"sec-badge\">★ Osam kratkih izvoda</div><div class=\"sec-line\"></div></div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"leone\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #1</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">„borim protiv Glembaja u samome sebi!”</div>",
  "        <div class=\"fq-meta\">Leone Angeliki, III. čin · Sukob s obiteljskim obrascem</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„borim protiv Glembaja u samome sebi!” — Leone Angeliki, III. čin · Sukob s obiteljskim obrascem\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"krleza\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #2</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">„dijaloge po uzoru nordijske škole devedesetih godina”</div>",
  "        <div class=\"fq-meta\">Krležino osječko predavanje, 1928. · Ulomak prenosi Krležijana, natuknica Drame</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„dijaloge po uzoru nordijske škole devedesetih godina” — Krležino osječko predavanje, 1928. · Ulomak prenosi Krležijana, natuknica Drame\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"cin1\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #3</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">„i svi su Glembajevi prokleti!”</div>",
  "        <div class=\"fq-meta\">Fabriczy iznosi Barboczyjevu predaju pa je naziva pričom, I. čin</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„i svi su Glembajevi prokleti!” — Fabriczy iznosi Barboczyjevu predaju pa je naziva pričom, I. čin\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"cin1\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #4</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">„tvoja visoka i iskrena inteligencija!”</div>",
  "        <div class=\"fq-meta\">Leone Angeliki, I. čin · Povjerenje u sugovornicu</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„tvoja visoka i iskrena inteligencija!” — Leone Angeliki, I. čin · Povjerenje u sugovornicu\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"cin3\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #5</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">„Cvrkut ptica u vrtu.”</div>",
  "        <div class=\"fq-meta\">Završna didaskalija, III. čin · Jutarnji zvuk nakon objave ubojstva</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„Cvrkut ptica u vrtu.” — Završna didaskalija, III. čin · Jutarnji zvuk nakon objave ubojstva\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"cin2\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #6</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">„Ovo je posljednja stranica našega knjigovodstva.”</div>",
  "        <div class=\"fq-meta\">Leone Ignjatu, II. čin · Bankarski rječnik u obiteljskom obračunu</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„Ovo je posljednja stranica našega knjigovodstva.” — Leone Ignjatu, II. čin · Bankarski rječnik u obiteljskom obračunu\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"cin3\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #7</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">„Gospodin doktor zaklali su barunicu!”</div>",
  "        <div class=\"fq-meta\">Sluga, III. čin · Replika kojom se objavljuje ubojstvo izvan prizora</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„Gospodin doktor zaklali su barunicu!” — Sluga, III. čin · Replika kojom se objavljuje ubojstvo izvan prizora\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"krleza\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #8</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">„unutarnji raspon psihološke napetosti”</div>",
  "        <div class=\"fq-meta\">Krležino osječko predavanje, 1928. · Ulomak prenosi Krležijana, natuknica Drame</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„unutarnji raspon psihološke napetosti” — Krležino osječko predavanje, 1928. · Ulomak prenosi Krležijana, natuknica Drame\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <!-- DINAMIČKI CITATNIK -->",
  "    <div class=\"sec-hdr\"><div class=\"sec-line\"></div><div class=\"sec-badge\">Citatnik po kategorijama</div><div class=\"sec-line\"></div></div>",
  "",
  "    <div class=\"cit-filters\" id=\"cit-filter-row\" style=\"display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px\">",
  "      <button class=\"cit-fbt on\" data-cat=\"all\" onclick=\"citFilter2('all',this)\">Sve</button>",
  "      <button class=\"cit-fbt\" data-cat=\"cin1\" onclick=\"citFilter2('cin1',this)\">I. čin</button>",
  "      <button class=\"cit-fbt\" data-cat=\"cin2\" onclick=\"citFilter2('cin2',this)\">II. čin</button>",
  "      <button class=\"cit-fbt\" data-cat=\"cin3\" onclick=\"citFilter2('cin3',this)\">III. čin</button>",
  "      <button class=\"cit-fbt\" data-cat=\"leone\" onclick=\"citFilter2('leone',this)\">Leone</button>",
  "      <button class=\"cit-fbt\" data-cat=\"tema\" onclick=\"citFilter2('tema',this)\">Teme/ideje</button>",
  "      <button class=\"cit-fbt\" data-cat=\"krleza\" onclick=\"citFilter2('krleza',this)\">Krleža o djelu</button>",
  "      <button class=\"cit-fbt\" data-cat=\"kontekst\" onclick=\"citFilter2('kontekst',this)\">Kontekst</button>",
  "      <button class=\"cit-fbt\" data-cat=\"stars\" onclick=\"citFilter2('stars',this)\">⭐ Moji</button>",
  "    </div>",
  "",
  "    <div id=\"cit-grid2\"></div>",
  "",
  "    <div class=\"box-key\" style=\"margin-top:18px\">",
  "      <div class=\"box-key-lbl\">💡 Kako koristiti citatnik Glembajevih</div>",
  "      <div class=\"box-key-txt\">",
  "        <strong>1.</strong> Za esej odaberi prizore iz različitih činova kojima možeš obrazložiti svoju tezu.<br>",
  "        <strong>2.</strong> U analizi poveži ulomak s konkretnim prizorom i njegovim mjestom u radnji.<br>",
  "        <strong>3.</strong> Klikni ☆ na zapisu koji želiš spremiti. Pronaći ćeš ga pod ⭐ Moji.<br>",
  "        <strong>4.</strong> Ako navodiš izvod, prepiši ga točno i naznači čin ili drugi izvor. Prepričavanje napiši svojim riječima.",
  "      </div>",
  "    </div>",
  "",
  "    <p><a href=\"https://archive.org/details/krleza-miroslav-gospoda-glembajevi-1999/page/n6/mode/1up\" target=\"_blank\" rel=\"noreferrer\">Tekst drame, Bulaja naklada, 1999.</a> · <a href=\"https://krlezijana.lzmk.hr/clanak/drame\" target=\"_blank\" rel=\"noreferrer\">Krležijana, Drame</a> · <a href=\"https://krlezijana.lzmk.hr/clanak/gospoda-glembajevi-drama-u-tri-cina-iz-zivota-jedne-agramerske-patricijske-obitelji\" target=\"_blank\" rel=\"noreferrer\">Krležijana, Gospoda Glembajevi</a> · <a href=\"https://krlezijana.lzmk.hr/clanak/340\" target=\"_blank\" rel=\"noreferrer\">Krležijana, Glembajevi</a></p>",
  "",
  "    <!-- DISCERE TOUCHPOINT -->",
  "    <div class=\"discere-banner\" style=\"margin-top:20px\" onclick=\"window.location.href='#discere'\">",
  "      <div class=\"discere-ico\">💬</div>",
  "      <div class=\"discere-txt\">",
  "        <div class=\"discere-ttl\">Discere · Citatna banka Glembajevih s kontekstom</div>",
  "        <div class=\"discere-sub\">Izvodi s kontekstom prizora · <strong>Pro plan</strong></div>",
  "      </div>",
  "      <div class=\"discere-arrow\">→</div>",
  "    </div>",
  "",
  "    <div class=\"nav-row\">",
  "      <span class=\"nb-btn\" onclick=\"sw(2)\">← Esej alat</span>",
  "      <span class=\"nb-btn primary\" onclick=\"sw(4)\">📚 Pojmovnik →</span>",
  "    </div>",
  "",
  "  "
].join('\n');

function scheduleTabInit(functionName) {
  if (typeof window === 'undefined') return undefined;
  let attempts = 0;
  let timeoutId = 0;
  let frameId = 0;

  const run = () => {
    attempts += 1;
    const fn = window[functionName];
    if (typeof fn === 'function') {
      try { fn(); } catch {}
      return;
    }
    if (attempts < 12) timeoutId = window.setTimeout(run, 50);
  };

  frameId = window.requestAnimationFrame(run);
  return () => {
    window.cancelAnimationFrame(frameId);
    window.clearTimeout(timeoutId);
  };
}

export default function CitatnikH16() {
  useEffect(() => scheduleTabInit("renderCit2"), []);

  return (
    <div
      className="h16-react-citatnik-tab"
      style={{ display: 'contents' }}
      dangerouslySetInnerHTML={{ __html: CITATNIK_HTML }}
    />
  );
}
