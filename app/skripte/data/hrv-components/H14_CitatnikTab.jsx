'use client';

import { useEffect } from 'react';

const CITATNIK_HTML = [
  "",
  "    <div class=\"tags\">",
  "      <span class=\"pill p-pa\">Mažuranić</span>",
  "      <span class=\"pill p-br\">Smrt Smail-age Čengića</span>",
  "      <span class=\"pill p-go\">★ Napamet</span>",
  "      <span class=\"pill p-t\">Filtriraj kategoriju</span>",
  "    </div>",
  "",
  "    <div class=\"box-int\">",
  "      <div class=\"box-int-lbl\">💬 Citati iz Smrti Smail-age — arsenal za odgovore i interpretaciju</div>",
  "      <div class=\"box-int-txt\">Klikni ⎘ za kopiranje citata s atribucijom. Citati označeni <strong>★ Napamet</strong> prioritetno nauči napamet — oni su najtraženiji u analizi ulomaka i kvizovima. Filtriraj po pjevanju ili kategoriji.</div>",
  "    </div>",
  "",
  "    <!-- ★ NAPAMET — 8 glavnih citata -->",
  "    ",
  "    <div class=\"cit-search-row\" style=\"margin:14px 0 16px;display:flex;gap:8px;align-items:center\">",
  "      <label for=\"cit-search\" class=\"sr-only\" style=\"position:absolute;left:-9999px\">Pretraži citate</label>",
  "      <span style=\"font-size:18px;color:var(--gold,#e9b446)\">🔍</span>",
  "      <input type=\"search\" id=\"cit-search\" class=\"cit-search\" placeholder=\"Pretraži citate (npr. Mažuranić, Smail-aga, deseterac, agovanje)…\" aria-label=\"Pretraži citate\" autocomplete=\"off\"",
  "        style=\"flex:1;padding:10px 14px;background:var(--inp,#0F0605);border:1px solid var(--bdl,#2c1f1f);border-radius:10px;color:var(--t1,#f4ede5);font-family:var(--mono,monospace);font-size:13px\"",
  "        oninput=\"citSearch(this.value)\">",
  "      <button type=\"button\" class=\"cit-clear\" onclick=\"document.getElementById('cit-search').value='';citSearch('')\" aria-label=\"Očisti pretragu\" title=\"Očisti\"",
  "        style=\"padding:8px 12px;background:var(--inp,#0F0605);border:1px solid var(--bdl,#2c1f1f);border-radius:8px;color:var(--t2,#c5b8aa);cursor:pointer;font-size:14px\">✕</button>",
  "    </div>",
  "<div class=\"sec-hdr\"><div class=\"sec-line\"></div><div class=\"sec-badge\">★ Napamet — 8 glavnih citata iz Smrti Smail-age</div><div class=\"sec-line\"></div></div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"agovanje\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #1</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">Boj se onoga tko je viko<br>Bez golema mrijet jada.</div>",
  "        <div class=\"fq-meta\">Ivan Mažuranić, Smrt Smail-age Čengića · I. Agovanje · Pripovjedač o postojanosti zatočenika</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„Boj se onoga tko je viko / Bez golema mrijet jada.“ — Ivan Mažuranić, Smrt Smail-age Čengića · I. Agovanje · Pripovjedač o postojanosti zatočenika\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"nocnik\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #2</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">Je li hajduk, il uhoda turska,</div>",
  "        <div class=\"fq-meta\">Ivan Mažuranić, Smrt Smail-age Čengića · II. Noćnik · Pitanje u slavenskoj antitezi; slijede negacija i otkrivanje Novice</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„Je li hajduk, il uhoda turska,“ — Ivan Mažuranić, Smrt Smail-age Čengića · II. Noćnik · Pitanje u slavenskoj antitezi; slijede negacija i otkrivanje Novice\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"agovanje\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #3</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">Tko je mlađi, rado gleda<br>Na lipovu krstu muke;</div>",
  "        <div class=\"fq-meta\">Ivan Mažuranić, Smrt Smail-age Čengića · I. Agovanje · Pripovjedač suprotstavlja mlađe i starije promatrače</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„Tko je mlađi, rado gleda / Na lipovu krstu muke;“ — Ivan Mažuranić, Smrt Smail-age Čengića · I. Agovanje · Pripovjedač suprotstavlja mlađe i starije promatrače\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"ceta\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #4</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">Vjeru vjeruj, spasit će te vjera!</div>",
  "        <div class=\"fq-meta\">Ivan Mažuranić, Smrt Smail-age Čengića · III. Četa · Svećenik pri Novičinu krštenju na Morači</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„Vjeru vjeruj, spasit će te vjera!“ — Ivan Mažuranić, Smrt Smail-age Čengića · III. Četa · Svećenik pri Novičinu krštenju na Morači\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"nocnik\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #5</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">A Novica pade na Cetinje.</div>",
  "        <div class=\"fq-meta\">Ivan Mažuranić, Smrt Smail-age Čengića · II. Noćnik · Dolazak na Cetinje i susret sa stražom</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„A Novica pade na Cetinje.“ — Ivan Mažuranić, Smrt Smail-age Čengića · II. Noćnik · Dolazak na Cetinje i susret sa stražom\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"harac\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #6</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">Noć je mračna; ne znaš tko ga svali,</div>",
  "        <div class=\"fq-meta\">Ivan Mažuranić, Smrt Smail-age Čengića · IV. Harač · Pripovjedač ne određuje tko je oborio agu</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„Noć je mračna; ne znaš tko ga svali,“ — Ivan Mažuranić, Smrt Smail-age Čengića · IV. Harač · Pripovjedač ne određuje tko je oborio agu\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"agovanje\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #7</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">Kome britku palu namjenjuje.</div>",
  "        <div class=\"fq-meta\">Ivan Mažuranić, Smrt Smail-age Čengića · I. Agovanje · Pripovjedačev opis kazni koje aga dijeli kao darove</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„Kome britku palu namjenjuje.“ — Ivan Mažuranić, Smrt Smail-age Čengića · I. Agovanje · Pripovjedačev opis kazni koje aga dijeli kao darove\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <div class=\"featured-quote\" data-cit-cat=\"nocnik\">",
  "      <span class=\"fq-napamet\">★ NAPAMET #8</span>",
  "      <div class=\"fq-mark\">«</div>",
  "      <div class=\"fq-body\">",
  "        <div class=\"fq-text\">Ter se maša kršnijeh Ćeklića.</div>",
  "        <div class=\"fq-meta\">Ivan Mažuranić, Smrt Smail-age Čengića · II. Noćnik · Etapa noćnoga puta prema Cetinju</div>",
  "      </div>",
  "      <button type=\"button\" class=\"fq-copy\" data-copy=\"„Ter se maša kršnijeh Ćeklića.“ — Ivan Mažuranić, Smrt Smail-age Čengića · II. Noćnik · Etapa noćnoga puta prema Cetinju\" onclick=\"fqCopy(this,this.dataset.copy)\" aria-label=\"Kopiraj izvod s izvorom\">⎘</button>",
  "    </div>",
  "",
  "    <!-- DINAMIČKI CITATNIK -->",
  "    <div class=\"sec-hdr\"><div class=\"sec-line\"></div><div class=\"sec-badge\">Citatnik — dinamički pregled 40 citata po pjevanjima</div><div class=\"sec-line\"></div></div>",
  "",
  "    <div class=\"cit-filters\" id=\"cit-filter-row\" style=\"display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px\">",
  "      <button class=\"cit-fbt on\" data-cat=\"all\" onclick=\"citFilter2('all',this)\">Sve</button>",
  "      <button class=\"cit-fbt\" data-cat=\"agovanje\" onclick=\"citFilter2('agovanje',this)\">I. Agovanje</button>",
  "      <button class=\"cit-fbt\" data-cat=\"nocnik\" onclick=\"citFilter2('nocnik',this)\">II. Noćnik</button>",
  "      <button class=\"cit-fbt\" data-cat=\"ceta\" onclick=\"citFilter2('ceta',this)\">III. Četa</button>",
  "      <button class=\"cit-fbt\" data-cat=\"harac\" onclick=\"citFilter2('harac',this)\">IV. Harač</button>",
  "      <button class=\"cit-fbt\" data-cat=\"kob\" onclick=\"citFilter2('kob',this)\">V. Kob</button>",
  "      <button class=\"cit-fbt\" data-cat=\"likovi\" onclick=\"citFilter2('likovi',this)\">Likovi</button>",
  "      <button class=\"cit-fbt\" data-cat=\"jezik\" onclick=\"citFilter2('jezik',this)\">Jezik/stih</button>",
  "      <button class=\"cit-fbt\" data-cat=\"stars\" onclick=\"citFilter2('stars',this)\">⭐ Moji</button>",
  "    </div>",
  "",
  "    <div id=\"cit-grid2\"></div>",
  "",
  "    <div class=\"box-key\" style=\"margin-top:18px\">",
  "      <div class=\"box-key-lbl\">💡 Kako koristiti citatnik Smrti Smail-age</div>",
  "      <div class=\"box-key-txt\">",
  "        <strong>1.</strong> Za analizu ulomka: prepoznaj pjevanje → zovi citate iz te kategorije za kontekstualizaciju.<br>",
  "        <strong>2.</strong> Za kratke odgovore: 2-3 ključne riječi iz citata su dovoljne.<br>",
  "        <strong>3.</strong> ☆ Spremi zapis za sebe. Spremljeni zapisi dostupni su pod ⭐ Moji u lokalnom profilu (<code>mt.hrv.h14.cit_stars</code>).<br>",
  "        <strong>4.</strong> <strong>★ Napamet</strong> citati služe kao oslonac pri tumačenju — posebno pripovjedačeva opomena i slavenska antiteza.",
  "      </div>",
  "    </div>",
  "",
  "    <p><a href=\"https://archive.org/details/iskra_zabavni_sastavci_1846/page/n200/mode/1up\" target=\"_blank\" rel=\"noreferrer\">Prvotisak u Iskri, 1846.</a> · <a href=\"https://hr.wikisource.org/wiki/Smrt_Smail-age_Čengića\" target=\"_blank\" rel=\"noreferrer\">Tekst u moderniziranoj grafiji</a></p>",
  "",
  "    <!-- DISCERE TOUCHPOINT -->",
  "    <div class=\"discere-banner\" style=\"margin-top:20px\" onclick=\"window.location.href='#discere'\">",
  "      <div class=\"discere-ico\">💬</div>",
  "      <div class=\"discere-txt\">",
  "        <div class=\"discere-ttl\">Discere · Citatna banka Smail-age s kontekstom</div>",
  "        <div class=\"discere-sub\">Svi citati iz djela + kontekst pjevanja + audio interpretacije · <strong>Pro plan</strong></div>",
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

export default function CitatnikH14() {
  useEffect(() => scheduleTabInit("renderCit2"), []);

  return (
    <div
      className="h14-react-citatnik-tab"
      style={{ display: 'contents' }}
      dangerouslySetInnerHTML={{ __html: CITATNIK_HTML }}
    />
  );
}
