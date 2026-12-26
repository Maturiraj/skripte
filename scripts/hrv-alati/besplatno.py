import re,glob,sys
D='/tmp/claude-0/s/317485136726/scratchpad/c/app/skripte/data/hrv-components/'
rd=lambda f:open(D+f,encoding='utf8',newline='').read()
def wr(f,s): open(D+f,'w',encoding='utf8',newline='').write(s)
def kraj(s,i):
    """Indeks iza zagrade koja zatvara { na poziciji i; preskače nizove, predloške i komentare."""
    st=[];n=len(s);k=i
    while k<n:
        c=s[k]
        if st and st[-1]=='`':
            if s.startswith('\\`',k) or c=='`': st.pop();k+=2 if c=='\\' else 1;continue
            if s.startswith('\\${',k): st.append('{');k+=3;continue
            if s.startswith('${',k): st.append('{');k+=2;continue
            k+=2 if c=='\\' else 1;continue
        if s.startswith('//',k) and s[k-1]!=':': k=s.index('\n',k);continue
        if s.startswith('/*',k): k=s.index('*/',k)+2;continue
        if s.startswith('\\`',k): st.append('`');k+=2;continue
        if c in '\'"':
            k+=1
            while s[k]!=c and s[k]!='\n': k+=2 if s[k]=='\\' else 1
            k+=1;continue
        if c=='{': st.append('{')
        elif c=='}':
            st.pop()
            if not st: return k+1
        k+=1
    raise ValueError
def bezfn(s,ime):
    for m in list(re.finditer(r'(?m)^[ \t]*(?:async )?function '+ime+r'\([^)]*\)\s*\{',s))[::-1]:
        e=kraj(s,m.end()-1);s=s[:m.start()]+s[e:].lstrip(' ;')
    return s
def bezif(s,r):
    while (m:=re.search(r'(?m)^[ \t]*if\s*\('+r+r'[^\n]*\{[ \t\r]*$',s)):
        e=kraj(s,m.end()-1 if s[m.end()-1]=='{' else s.rindex('{',m.start(),m.end()));s=s[:m.start()]+s[e:].lstrip(' \r').removeprefix('\n')
    return s
def krajdiv(s,i):
    d=0
    for m in re.finditer(r'<div\b|</div>',s[i:]):
        d+=1 if m[0]=='<div' else -1
        if d==0: return i+m.end()
    raise ValueError
def bezdiv(s,r):
    while (m:=re.search(r'[ \t]*'+r,s)): e=krajdiv(s,s.index('<div',m.start()));s=s[:m.start()]+s[e:].lstrip(' \r').removeprefix('\n')
    return s
GR=r'pro-gate|paywall|mt-tier|tab-lock|data-tier|reveal-lock|rli-|ws-tier|gate-preview|upsell-badge\.(?:standard)'
def css(s):
    def f(m):
        sel=m[1];kom=re.match(r'(?s)((?:\s|/\*.*?\*/)*)(.*)',sel);p=[x for x in kom[2].split(',') ]
        if not re.search(GR,kom[2]): return m[0]
        ost=[x for x in p if not re.search(GR,x)]
        return (kom[1]+','.join(ost).strip()+'{'+m[2]+'}') if ost else re.sub(r'(?s)/\*.*?\*/\s*$','',kom[1]).rstrip(' \t')
    s=re.sub(r'(?s)([^{}`]*)\{([^{}`]*)\}',f,s)
    return re.sub(r'@media[^{}]*\{\s*\}','',s)
def cssdio(s):
    # samo unutar predložaka stilova
    for m in list(re.finditer(r'const \w*(?:CSS|STYLES)\w*\s*=\s*`',s))[::-1]:
        e=re.search(r'(?<!\\)`',s[m.end():]).start()+m.end();s=s[:m.end()]+css(s[m.end():e])+s[e:]
    return s
if __name__=='__main__':
  for n in range(1,29):
    f=f'poglavlje{n:02d}.jsx';s=rd(f)
    # modul planova
    i=s.index('/* TIER_SYSTEM_JS_INJECTED */');j=s.index('(function(window) {',i);e=kraj(s,s.index('{',j));e=s.index(';',e)+1;s=s[:i]+s[e:].lstrip()
    if '/* TIER_SYSTEM_CSS_INJECTED */' in s:
        i=s.index('/* TIER_SYSTEM_CSS_INJECTED */');e=re.search(r'(?<!\\\\)`|</style>',s[i:]).start()+i
        blok=css(s[i:e]);blok=re.sub(r'(?s)^/\* TIER_SYSTEM_CSS_INJECTED \*/\s*(?:/\*.*?\*/\s*)*?(?=/\* WC|[^/\s]|$)','',blok);s=s[:i]+blok+s[e:]
    # HTML
    s=re.sub(r'<span class="tab-lock">[^<]*</span>','',s)
    s=bezdiv(s,r'<div class="pro-gate-overlay"')
    s=s.replace('<div class="pro-gate" data-feature="checkpoint-tracking">','<div class="cp-okvir">').replace('<div class="pro-gate" data-feature="drill-matching">','<div class="mg-okvir">')
    s=re.sub(r' ?<span class="upsell-badge standard">[^<]*</span>','',s)
    s=re.sub(r' ?<span class="upsell-badge" style="color:var\(--t3\)[^>]*>[^<]*</span>','',s)
    # logika
    s=re.sub(r'(?s)/\* Override applyTier.*?applyGateState\(\);\s*\n\}\s*(?=\n\s*function sw|\n)','',s) if n<11 else s
    for fn in ['detectTier','applyTier','applyGateState',r'\w*[fF]cShowPaywall',r'\w*[fF]cIsPaid','qzShowPaywall','qzIsPaid']: s=bezfn(s,fn)
    s=re.sub(r'(?m)^[ \t]*applyTier\(\);[ \t]*\r?\n','',s)
    s=re.sub(r'(?m)^[ \t]*var \w*(?:FC|QZ)_FREE_LIMIT ?= ?5;[ \t]*\r?\n','',s)
    s=bezif(s,r'!\w*IsPaid\(\)')
    s=re.sub(r'(?s)/\* == TIER DETECTION.*?\*/\s*','',s);s=re.sub(r'/\* == (?:FC \(Flashcards\)|Quiz) paywall[^*]*\*/\s*','',s)
    # rezultat kviza: umjesto ponude prikaži objašnjenje
    m=re.search(r"(?m)^[ \t]*if\(wrong\.length > 0 \|\| pct < 90\)\{",s)
    if m and 'reveal-lock' in s[m.start():m.start()+400]: e=kraj(s,m.end()-1);s=s[:m.start()]+s[e:].lstrip(' \r').removeprefix('\n')
    s=s.replace(' — bez eksplikacija (te su zaključane)',' s objašnjenjem')
    a='Točan odgovor: <b>\\${a.opts[a.correct]}</b></div></div>\\`;'
    if a in s: s=s.replace(a,"Točan odgovor: <b>\\${a.opts[a.correct]}</b></div>\\${a.exp ? '<div class=\"qz-wrong-a\">'+a.exp+'</div>' : ''}</div>\\`;")
    wr(f,cssdio(s))
  for f in ('shared-lit-styles.js','shared-lang-styles.js'):
    s=rd(f);i=s.index('`');j=s.rindex('`');wr(f,s[:i+1]+css(s[i+1:j])+s[j:])
