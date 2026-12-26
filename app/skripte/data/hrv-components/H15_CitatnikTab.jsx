'use client';

import { useEffect } from 'react';

const CITATNIK_HTML = [
  "",
  "    <div class=\"tags\">",
  "      <span class=\"pill p-pa\">August Šenoa</span>",
  "      <span class=\"pill p-br\">Prijan Lovro</span>",
  "      <span class=\"pill p-go\">★ Napamet</span>",
  "      <span class=\"pill p-t\">Filtriraj kategoriju</span>",
  "    </div>",
  "",
  "    <div class=\"box-int\">",
  "      <div class=\"box-int-lbl\">💬 Citati iz Prijana Lovre — arsenal za odgovore i interpretaciju</div>",
  "      <div class=\"box-int-txt\">Klikni ⎘ za kopiranje citata s atribucijom. Citati označeni <strong>★ Napamet</strong> prioritetno nauči — oni su najtraženiji u analizi ulomaka i kvizovima. Filtriraj po dijelu pripovijetke ili kategoriji.</div>",
  "    </div>",
  "",
  "    <!-- ★ ODABRANI PRIMJERI -->",
  "    ",
  "    <div class=\"cit-search-row\" style=\"margin:14px 0 16px;display:flex;gap:8px;align-items:center\">",
  "      <label for=\"cit-search\" class=\"sr-only\" style=\"position:absolute;left:-9999px\">Pretraži citate</label>",
  "      <span style=\"font-size:18px;color:var(--gold,#e9b446)\">🔍</span>",
  "      <input type=\"search\" id=\"cit-search\" class=\"cit-search\" placeholder=\"Pretraži citate (npr. Šenoa, Lovro, okvir, realizam)…\" aria-label=\"Pretraži citate\" autocomplete=\"off\"",
  "        style=\"flex:1;padding:10px 14px;background:var(--inp,#0F0605);border:1px solid var(--bdl,#2c1f1f);border-radius:10px;color:var(--t1,#f4ede5);font-family:var(--mono,monospace);font-size:13px\"",
  "        oninput=\"citSearch(this.value)\">",
  "      <button type=\"button\" class=\"cit-clear\" onclick=\"document.getElementById('cit-search').value='';citSearch('')\" aria-label=\"Očisti pretragu\" title=\"Očisti\"",
  "        style=\"padding:8px 12px;background:var(--inp,#0F0605);border:1px solid var(--bdl,#2c1f1f);border-radius:8px;color:var(--t2,#c5b8aa);cursor:pointer;font-size:14px\">✕</button>",
  "    </div>",
  "<div class=\"sec-hdr\"><div class=\"sec-line\"></div><div class=\"sec-badge\">★ Odabrani citati i bilješke o Prijanu Lovri</div><div class=\"sec-line\"></div></div>",
  "",
  "    <!-- 1. Otvaranje okvira -->",
  "    <div class=\"featured-quote\" data-cit-cat=\"okvir\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #1</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">„Jednoga mutnoga popodneva bilo se skupilo baš vrlo društvance.”</div>",
  "        <div class=\"fq-meta\">Izvornik, PDF str. 2. Uvodni okvir. <a href=\"https://archive.org/details/august-senoa-prijan-lovro\" target=\"_blank\" rel=\"noreferrer\">Izvor</a></div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" onclick=\"fqCopy(this,'„Jednoga mutnoga popodneva bilo se skupilo baš vrlo društvance.” — Izvornik, PDF str. 2. Uvodni okvir.')\">⎘ Kopiraj</button>",
  "    </div>",
  "",
  "    <!-- 2. Lovrova karakterizacija — idealist -->",
  "    <div class=\"featured-quote\" data-cit-cat=\"lovro\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #2</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">„Bolje da budeš valjan svjetovnjak negoli nevrijedan svećenik.”</div>",
  "        <div class=\"fq-meta\">Izvornik, PDF str. 9. Kanonik podupire Lovrinu odluku. <a href=\"https://archive.org/details/august-senoa-prijan-lovro\" target=\"_blank\" rel=\"noreferrer\">Izvor</a></div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" onclick=\"fqCopy(this,'„Bolje da budeš valjan svjetovnjak negoli nevrijedan svećenik.” — Izvornik, PDF str. 9. Kanonik podupire Lovrinu odluku.')\">⎘ Kopiraj</button>",
  "    </div>",
  "",
  "    <!-- 3. Tema djela — sinteza -->",
  "    <div class=\"featured-quote\" data-cit-cat=\"tema\">",
  "      <span class=\"fq-napamet\">Tumačenje</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">Lovro nastoji obrazovanjem i radom poboljšati svoj položaj i pomoći obitelji.</div>",
  "        <div class=\"fq-meta\">Tematska sinteza.</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" onclick=\"fqCopy(this,'Lovro nastoji obrazovanjem i radom poboljšati svoj položaj i pomoći obitelji. — Tematska sinteza.')\">⎘ Kopiraj</button>",
  "    </div>",
  "",
  "    <!-- 4. Šenoa o gradnji fabule -->",
  "    <div class=\"featured-quote\" data-cit-cat=\"tema\">",
  "      <span class=\"fq-napamet\">Tumačenje</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">Usporedi Lovrine ambicije s mogućnostima koje mu otvaraju ili zatvaraju obrazovanje, novac i društvene veze.</div>",
  "        <div class=\"fq-meta\">Smjernica za interpretaciju.</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" onclick=\"fqCopy(this,'Usporedi Lovrine ambicije s mogućnostima koje mu otvaraju ili zatvaraju obrazovanje, novac i društvene veze. — Smjernica za interpretaciju.')\">⎘ Kopiraj</button>",
  "    </div>",
  "",
  "    <!-- 5. Lovro u Pragu / brak iz računa -->",
  "    <div class=\"featured-quote\" data-cit-cat=\"prag\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #5</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">„U njegovim rukama. Minkin otac ima više djece, ima šestero djece”</div>",
  "        <div class=\"fq-meta\">Izvornik, PDF str. 27. Razgovor o mirazu. <a href=\"https://archive.org/details/august-senoa-prijan-lovro\" target=\"_blank\" rel=\"noreferrer\">Izvor</a></div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" onclick=\"fqCopy(this,'„U njegovim rukama. Minkin otac ima više djece, ima šestero djece” — Izvornik, PDF str. 27. Razgovor o mirazu.')\">⎘ Kopiraj</button>",
  "    </div>",
  "",
  "    <!-- 6. Tragedija — samoubojstvo -->",
  "    <div class=\"featured-quote\" data-cit-cat=\"tragedija\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #6</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">„Stric me ne da. Zaklinjala sam ga. Badava.”</div>",
  "        <div class=\"fq-meta\">Izvornik, PDF str. 31. Anđelija prenosi stričevu odluku. <a href=\"https://archive.org/details/august-senoa-prijan-lovro\" target=\"_blank\" rel=\"noreferrer\">Izvor</a></div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" onclick=\"fqCopy(this,'„Stric me ne da. Zaklinjala sam ga. Badava.” — Izvornik, PDF str. 31. Anđelija prenosi stričevu odluku.')\">⎘ Kopiraj</button>",
  "    </div>",
  "",
  "    <!-- 7. Sinteza interpretacije — rat s malograđanstvom -->",
  "    <div class=\"featured-quote\" data-cit-cat=\"tema\">",
  "      <span class=\"fq-napamet\">Tumačenje</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">Lovrova tragedija otkriva granice obrazovanja kao puta prema društvenom usponu.</div>",
  "        <div class=\"fq-meta\">Tematska sinteza.</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" onclick=\"fqCopy(this,'Lovrova tragedija otkriva granice obrazovanja kao puta prema društvenom usponu. — Tematska sinteza.')\">⎘ Kopiraj</button>",
  "    </div>",
  "",
  "    <!-- 8. Šenoa kao otac realizma -->",
  "    <div class=\"featured-quote\" data-cit-cat=\"kontekst\">",
  "      <span class=\"fq-napamet\">Kontekst</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">Šenoa je središnji pisac hrvatske književnosti u razdoblju koje se često naziva Šenoinim dobom.</div>",
  "        <div class=\"fq-meta\">Književnopovijesni kontekst.</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" onclick=\"fqCopy(this,'Šenoa je središnji pisac hrvatske književnosti u razdoblju koje se često naziva Šenoinim dobom. — Književnopovijesni kontekst.')\">⎘ Kopiraj</button>",
  "    </div>",
  "",
  "    <!-- DINAMIČKI CITATNIK -->",
  "    <div class=\"sec-hdr\"><div class=\"sec-line\"></div><div class=\"sec-badge\">Citatnik — pregled citata i parafraza po dijelovima</div><div class=\"sec-line\"></div></div>",
  "",
  "    <div class=\"cit-filters\" id=\"cit-filter-row\" style=\"display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px\">",
  "      <button class=\"cit-fbt on\" data-cat=\"all\" onclick=\"citFilter2('all',this)\">Sve</button>",
  "      <button class=\"cit-fbt\" data-cat=\"okvir\" onclick=\"citFilter2('okvir',this)\">I. Okvir</button>",
  "      <button class=\"cit-fbt\" data-cat=\"djetinjstvo\" onclick=\"citFilter2('djetinjstvo',this)\">II. Djetinjstvo</button>",
  "      <button class=\"cit-fbt\" data-cat=\"skola\" onclick=\"citFilter2('skola',this)\">III. Škola</button>",
  "      <button class=\"cit-fbt\" data-cat=\"prag\" onclick=\"citFilter2('prag',this)\">IV. Prag</button>",
  "      <button class=\"cit-fbt\" data-cat=\"tragedija\" onclick=\"citFilter2('tragedija',this)\">V. Tragedija</button>",
  "      <button class=\"cit-fbt\" data-cat=\"lovro\" onclick=\"citFilter2('lovro',this)\">Lovro</button>",
  "      <button class=\"cit-fbt\" data-cat=\"tema\" onclick=\"citFilter2('tema',this)\">Teme/ideje</button>",
  "      <button class=\"cit-fbt\" data-cat=\"kontekst\" onclick=\"citFilter2('kontekst',this)\">Kontekst</button>",
  "      <button class=\"cit-fbt\" data-cat=\"stars\" onclick=\"citFilter2('stars',this)\">⭐ Moji</button>",
  "    </div>",
  "",
  "    <div id=\"cit-grid2\"></div>",
  "",
  "    <div class=\"box-key\" style=\"margin-top:18px\">",
  "      <div class=\"box-key-lbl\">💡 Kako koristiti citatnik Prijana Lovre</div>",
  "      <div class=\"box-key-txt\">",
  "        <strong>1.</strong> Smjesti ulomak u radnju pa odaberi citat koji možeš povezati s vlastitim tumačenjem.<br>",
  "        <strong>2.</strong> U kratkom odgovoru navedi ono što se traži i potkrijepi ga pojedinošću iz teksta.<br>",
  "        <strong>3.</strong> ⭐ Označi citate za sebe — spremaju se u lokalni profil (<code>mt.hrv.h15.cit_stars</code>).<br>",
  "        <strong>4.</strong> U eseju jasno odvoji riječi iz izvornika od vlastite parafraze. Bilješke označene kao tumačenje poslužit će za razvijanje argumenta.",
  "      </div>",
  "    </div>",
  "",
  "    <!-- DISCERE TOUCHPOINT -->",
  "    <div class=\"discere-banner\" style=\"margin-top:20px\" onclick=\"window.location.href='#discere'\">",
  "      <div class=\"discere-ico\">💬</div>",
  "      <div class=\"discere-txt\">",
  "        <div class=\"discere-ttl\">Discere · Citatna banka Prijana Lovre s kontekstom</div>",
  "        <div class=\"discere-sub\">Svi citati iz djela + kontekst dijela + audio interpretacije · <strong>Pro plan</strong></div>",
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

export default function CitatnikH15() {
  useEffect(() => scheduleTabInit("renderCit2"), []);

  return (
    <div
      className="h15-react-citatnik-tab"
      style={{ display: 'contents' }}
      dangerouslySetInnerHTML={{ __html: CITATNIK_HTML }}
    />
  );
}
