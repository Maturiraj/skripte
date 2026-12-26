'use client';

import { useEffect } from 'react';

const CITATNIK_HTML = [
  "",
  "    <div class=\"tags\">",
  "      <span class=\"pill p-pa\">Marulić</span>",
  "      <span class=\"pill p-br\">Judita</span>",
  "      <span class=\"pill p-go\">★ Napamet</span>",
  "      <span class=\"pill p-t\">Filtriraj</span>",
  "    </div>",
  "",
  "    <div class=\"box-int\">",
  "      <div class=\"box-int-lbl\">💬 Citati — arsenal za esej i kratke odgovore</div>",
  "      <div class=\"box-int-txt\">Izvor: Marko Marulić, <a href=\"https://lektire.skole.hr/wp-content/uploads/2020/01/marulic_judita.pdf\">Judita, e-Lektire</a>. Brojevi stranica odnose se na PDF. Zagrade u riječima su razriješene, apostrofi ujednačeni, kosa crta odvaja stihove. Zvjezdica označuje prijedlog za ponavljanje.</div>",
  "    </div>",
  "",
  "    ",
  "    <div class=\"cit-search-row\" style=\"margin:14px 0 16px;display:flex;gap:8px;align-items:center\">",
  "      <label for=\"cit-search\" class=\"sr-only\" style=\"position:absolute;left:-9999px\">Pretraži citate</label>",
  "      <span style=\"font-size:18px;color:var(--gold,#e9b446)\">🔍</span>",
  "      <input type=\"search\" id=\"cit-search\" class=\"cit-search\" placeholder=\"Pretraži citate (npr. Marulić, Holofern, alegorija, vjera)…\" aria-label=\"Pretraži citate\" autocomplete=\"off\"",
  "        style=\"flex:1;padding:10px 14px;background:var(--inp,#0F0605);border:1px solid var(--bdl,#2c1f1f);border-radius:10px;color:var(--t1,#f4ede5);font-family:var(--mono,monospace);font-size:13px\"",
  "        oninput=\"citSearch(this.value)\">",
  "      <button type=\"button\" class=\"cit-clear\" onclick=\"document.getElementById('cit-search').value='';citSearch('')\" aria-label=\"Očisti pretragu\" title=\"Očisti\"",
  "        style=\"padding:8px 12px;background:var(--inp,#0F0605);border:1px solid var(--bdl,#2c1f1f);border-radius:8px;color:var(--t2,#c5b8aa);cursor:pointer;font-size:14px\">✕</button>",
  "    </div>",
  "<div class=\"pojm-filters\" id=\"cit-filters\">",
  "      <button class=\"pojm-filter on\" onclick=\"citFilter2('all',this)\">Sve</button>",
  "      <button class=\"pojm-filter\" onclick=\"citFilter2('marulić',this)\">Marulić</button>",
  "      <button class=\"pojm-filter\" onclick=\"citFilter2('judita',this)\">Judita</button>",
  "      <button class=\"pojm-filter\" onclick=\"citFilter2('alegorija',this)\">Alegorija</button>",
  "      <button class=\"pojm-filter\" onclick=\"citFilter2('holofern',this)\">Holofern</button>",
  "      <button class=\"pojm-filter\" onclick=\"citFilter2('vjera',this)\">Vjera</button>",
  "      <button class=\"pojm-filter\" onclick=\"citFilter2('domoljublje',this)\">Domoljublje</button>",
  "      <button class=\"pojm-filter\" onclick=\"citFilter2('kontekst',this)\">Kontekst</button>",
  "    </div>",
  "",
  "    <div class=\"box-key\">",
  "      <div class=\"box-key-lbl\">🎯 Citati → Teze — Brza veza</div>",
  "      <div class=\"box-key-txt\">",
  "        <b>Vježba:</b> Usporedi stihove o oholima i poniznima u V. pjevanju. Koje se riječi suprotstavljaju? <br> <b>Rješenje:</b> Uzvišuju i ponižuju tvore antitezu. Judita za prve traži propast, a za druge mir. Povezivanje s osmanskom opasnošću moguće je povijesno čitanje.",
  "      </div>",
  "    </div>",
  "",
  "    <div id=\"cit-grid2\" style=\"display:flex;flex-direction:column;gap:14px;margin:16px 0\"></div>",

  "    <div class=\"nav-row\">",
  "      <span class=\"nb-btn\" onclick=\"sw(2)\">← Esej alat</span>",
  "      <span class=\"nb-btn primary\" onclick=\"sw(4)\">📚 Pojmovnik →</span>",
  "    </div>",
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

export default function CitatnikH12() {
  useEffect(() => scheduleTabInit("renderCit2"), []);

  return (
    <div
      className="h12-react-citatnik-tab"
      style={{ display: 'contents' }}
      dangerouslySetInnerHTML={{ __html: CITATNIK_HTML }}
    />
  );
}
