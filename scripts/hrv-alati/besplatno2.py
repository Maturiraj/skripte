import re,sys
sys.path.insert(0,'/tmp/claude-0/s/317485136726/scratchpad/alat')
from besplatno import *
def sub(r,a,s,k=0): return re.sub(r,lambda m:a,s,count=k,flags=re.S)
for n in range(1,29):
    f=f'poglavlje{n:02d}.jsx';s=rd(f)
    s=bezdiv(s,r'<div id="mt-tier-badge"')
    s=sub(r'initSidebar\(\);\s*applyTier\(\);','initSidebar();',s)
    s=sub(r'/\* ══ TIER DETECTION.*?\*/\s*','',s);s=sub(r'/\* ══ (?:FC \(Flashcards\)|Quiz) paywall[^*]*\*/\s*','',s)
    s=sub(r'/\* (?:H10 parity: explicit pro-gate|Override applyTier)(?:(?!`;).)*?\n\} else \{\s*applyGateState\(\);\s*\n\}\s*','',s)
    s=s.replace('visuals + paywall + logic','visuals + logic').replace("if(n!==5)markTab(n); // don't auto-mark PRO locked","markTab(n);")
    s=re.sub(r'(?m)^[ \t]*// Očekivani ROI iz playbooka[^\n]*\n','',s)
    s=sub(r'[ \t]*/\* ¦¦ Paywall komponente[^*]*\*/\s*','',s)
    if n==6: # stil u drugom <style> bloku
        for m in list(re.finditer(r'<style[^>]*>(.*?)</style>',s,re.S))[::-1]: s=s[:m.start(1)]+css(m[1])+s[m.end(1):]
        for _ in range(2):
            m=re.search(r'\.pro-gate\{',s)
            if m: a=s.rfind('`',0,m.start())+1;e=re.search(r'(?<!\\)`',s[a:]).start()+a;s=s[:a]+css(s[a:e])+s[e:]
    if n==8:
        s=bezif(s,r'!fcIsPaid\(\)');s=bezif(s,r'!qzIsPaid\(\)')
    if n==11: s=s.replace('applyDrillGate','h11OtvoriDrill')
    if n in (11,12): s=s.replace('class="reveal-lock-btn"','class="fcb primary"')
    if n==12:
        s=bezdiv(s,r'<div class="reveal-lock" id="h12-drill-lock"')
        s=bezif(s,r'!applyDrillGate\(\)\)');s=bezfn(s,'applyDrillGate')
        i=s.index('  (function applyTierGate(tries){');e=s.index('})(0);',i)+6;s=s[:i]+s[e:].lstrip()
        s=sub(r"[ \t]*var tier='free';\s*try\{.*?\}catch\(e\)\{\}\s*",'  ',s,1)
        i=s.index('/* H11 parity: explicit pro-gate overlay');e=s.index('`;',i);s=s[:i].rstrip()+'\n'+s[e:]
        s=re.sub(r"(?m)^.*Drill PRO:.*\n","  '⚡ <strong>Drill:</strong> okreni kartice pa spari pojmove s objašnjenjima.',\n",s)
    if n in (17,18): s=bezdiv(s,r'<div class="box-warn"[^>]*>\s*<div class="box-warn-lbl">🔒 PRO — Napredni Drill')
    if n in (19,20): s=bezdiv(s,r'<div class="box-warn">\s*<div class="bw-body">\s*<div class="bw-ttl" style="color:var\(--gold\)">🔒 Napredne funkcije')
    s=sub(r'\s*<span class="pill p-r">Puno PRO</span>','',s)
    k=0
    while (m:=re.search(r'[ \t]*<div class="discere-banner[^"]*"',s[k:])):
        a=k+m.start();e=krajdiv(s,s.index('<div',a));b=s[a:e]
        if re.search(r'\bPro\b|\bAI\b',b): s=s[:a]+s[e:].lstrip(' \r').removeprefix('\n');k=a
        else: nb=b.replace("'#discere'","'/discere/hrvatski'");s=s[:a]+nb+s[e:];k=a+len(nb)
    if n>26:
        s=bezfn(s,'wsTierIndicator');s=sub(r'\s*\\\$\{wsTierIndicator\(\)\}','',s)
        s=re.sub(r'(?m)^[ \t]*// MT\.Tier check[^\n]*\n(?:[ \t]*//[^\n]*\n)*','',s)
        s=bezfn(s,'aiToggleProMode');s=bezif(s,r"typeof window\.MT !== 'undefined' && window\.MT\.Tier")
        s=s.replace("  let upgradeHint = '';\n",'').replace(' + upgradeHint','')
        s=sub(r'[ \t]*<button type="button" class="ai-cta-test-btn".*?</button>\n','',s)
        s=sub(r'<button type="button" class="nb-btn primary ai-cta-btn".*?</button>','<a class="nb-btn primary ai-cta-btn" href="/pretplata">Pogledaj plan Pro</a>',s)
        s=sub(r'// Tier limits \(mock-up\)\s*','',s);s=sub(r'const TIER_LIMITS = \{.*?\};\s*','',s)
        for fn in ('aiIsProMode','aiGetTodayUsage','aiIncrementUsage'): s=bezfn(s,fn)
        s=re.sub(r"(?m)^const AI_DAILY_USAGE_KEY[^\n]*\n",'',s);s=re.sub(r"(?m)^[ \t]*aiIncrementUsage\(\);[^\n]*\n",'',s)
        s=re.sub(r"(?m)^[ \t]*const (?:usage = aiGetTodayUsage\(\)|limit = TIER_LIMITS\[tier\] \|\| 0|remaining = limit - usage\.count);\n",'',s)
        s=s.replace("if(tier === 'free'){\n    // FREE — show Pro CTA","if(tier !== 'pro'){").replace("  // PRO/STANDARD user\n",'').replace("tier === 'pro' ? '⭐ PRO' : '⭐ STANDARD'","'⭐ PRO'").replace("tier === 'pro' ? 'var(--gold)' : 'var(--blue)'","'var(--gold)'")
        s=sub(r'\s*<div class="ai-panel-usage">.*?</div>','',s)
        s=s.replace("\\${remaining <= 0 ? 'disabled' : ''}",'').replace("\\${remaining > 0 ? '🤖 Pokreni AI feedback' : '⛔ Iskorišten dnevni limit'}",'🤖 Pokreni AI feedback')
        s=sub(r'\s*<div class="ai-cta-feature">✓ Standard: 10[^<]*</div>','',s)
        i=s.find('/* TIER INDICATOR');
    if n==1: s=s.replace('Antigona i antika pojavile su se na 14 prošlih matura (2005–2024). Riješi ih','Riješi zadatke')
    if '/* TIER INDICATOR' in s:
        a=s.index('/* TIER INDICATOR');e=re.search(r'(?<!\\)`|</style>',s[a:]).start()+a;s=s[:a]+css(s[a:e]).replace('/* TIER INDICATOR — Workspace badge */','')+s[e:]
    wr(f,s)
import re as _r
for n in range(13,17):
    f=f'poglavlje{n:02d}.jsx';s=rd(f)
    s=_r.sub(r'href="Maturiraj_Hrvatski_H(\d\d)\.html\?from=H\d\d" class="reveal-lock-btn"',lambda m:f'href="/skripte/hrv/h{m[1]}" class="fcb primary"',s);wr(f,s)
# ---- ChapterWrapper
f='ChapterWrapper.jsx';s=rd(f)
def z(a,b,k=1):
    global s
    assert s.count(a)==k,(s.count(a),a[:80]);s=s.replace(a,b)
i=s.index('// ── Paywall CSS (injected once globally)');e=s.index('function buildHrvConsistencyPatch');s=s[:i]+s[e:]
for fn in ['_isPaidTier','_showQuizPaywall','_quizProgressIndex','_quizFreeLimit','_maybeShowQuizPaywall','_patchQuizFreeLimit','ensureLangLockStyle','normalizeLangProLocks','_drillProgressIndex','_drillFreeLimit','_maybeShowDrillPaywall','_patchDrillFreeLimit','getLocalTier','closeHrvPaywall','showHrvPaywall','bindGlobalPaywallOpener','patchProGateBtns','patchGatedLinks']:
    b=len(s);s=bezfn(s,fn);
    if len(s)==b: print('nema',fn)
s=re.sub(r'(?s)[ \t]*// ── Jezična obitelj \(h17–28\).*?12 poglavlja\.\n','',s)
s=re.sub(r"(?s)[ \t]*var hasLock = .*?: '';\n",'',s);z('label + lockHtml + doneHtml','label + doneHtml')
s=re.sub(r'(?m)^[ \t]*var paid = _isPaidTier\(\);\n','',s)
i=s.index("    var freeLimit = (typeof QZ_FREE_LIMIT");e=kraj(s,s.index('{',s.index('if(!_isPaidTier()',i)));s=s[:i]+s[e:].lstrip(' ').removeprefix('\n')
i=s.index("    if(chapterNum >= 11){\n      var ov = pgHost");e=kraj(s,s.index('{',i));s=s[:i]+s[e:].lstrip(' ').removeprefix('\n')
s=re.sub(r"(?s)[ \t]*window\.__mtH11DrillIsPaid = function\(\)\{.*?\n          \};\n\n?",'',s);s=re.sub(r"(?s)[ \t]*window\.__mtH11ShowDrillPaywall = function\(\)\{.*?\n          \};\n\n?",'',s)
i=s.index("            var freeLimit = _drillFreeLimit();");e=kraj(s,s.index('{',i));s=s[:i]+s[e:].lstrip(' ').removeprefix('\n')
s=re.sub(r'(?s)[ \t]*// Some legacy tips can remain outside host.*?\n          if\(!paid\)\{.*?\n          \}\n','',s)
i=s.index("      var preview = '';\n");e=s.index("      var ov = host.querySelector('.pro-gate-overlay');",i);e=kraj(s,s.index('{',s.index('if(ov){',e)));s=s[:i]+s[e:].lstrip(' ').removeprefix('\n')
z("      host.style.overflow = 'hidden';\n",'')
for a in ["  _patchQuizFreeLimit();\n","  normalizeLangProLocks();\n  setTimeout(normalizeLangProLocks, 60);\n","    _patchDrillFreeLimit();\n","        if(enableMatchingCompat && i===5) _maybeShowDrillPaywall();\n"]: z(a,'')
i=s.index("    if(!window.__mtDrillFreeLimitPatch){");e=kraj(s,s.index('{',i));s=s[:i]+s[e:].lstrip(' ').removeprefix('\n')
s=s.replace('applyDrillGateCompat','pokreniDrillCompat').replace("layer.querySelector('.pro-gate[data-mt-cp-scaffold=\"1\"]') ||\n      layer.querySelector('.pro-gate')","layer.querySelector('.cp-okvir')")
s=s.replace('.pro-gate:not(','.mg-okvir:not(').replace("_ensureNode('pg-host', 'pro-gate')","_ensureNode('pg-host', 'mg-okvir')").replace("cls.indexOf('pro-gate')","cls.indexOf('mg-okvir')").replace("'#l5 .pro-gate'","'#l5 .mg-okvir'").replace('.pro-gate wrapper','.mg-okvir wrapper')
s=re.sub(r"(?m)^[ \t]*// (?:H01-H10 behavior: free users|Ensure matching gate clipping|that don't set body\[data-tier\])[^\n]*\n",'',s)
s=s.replace('<strong>15 više kartica + Matching + Spaced repetition</strong><br>Drill je aktivno učenje — 4× efikasnije od pasivnog čitanja. Svih 20 kartica + 9 pair matchingov.','Prisjeti se odgovora prije nego što okreneš karticu. Zatim spari pojmove i djela.')
wr(f,s)
f='racun.js';s=rd(f)
z("  document.getElementById('mt-tier-badge')?.remove();\n  // Oznaka PRO na karticama ima smisla samo na besplatnom planu.\n  for (const el of document.querySelectorAll('.tab-lock')) el.style.display = plan === 'free' ? '' : 'none';\n",'')
i=s.index('  for (const run of [window.applyTier');e=s.index('\n  }\n',i)+5
s=s[:i]+"  try { window.aiRenderPanel?.(); } catch (err) { console.error('[hrv] plan:', err); }\n"+s[e:]
wr(f,s)
