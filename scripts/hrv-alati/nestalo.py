import re,subprocess,glob,os,collections
D='app/skripte/data/hrv-components/'
def t(s):
    s=re.sub(r'<style.*?</style>|/\*.*?\*/','\n',s,flags=re.S)
    s=re.sub(r'(?m)^\s*//.*$','',s)
    c=collections.Counter()
    for x in re.split(r'<[^<>]{0,400}>|[`\n]|(?<!\\)["\']',s):
        x=re.sub(r'\s+',' ',x).strip()
        if len(re.findall(r'[A-Za-zčćžšđČĆŽŠĐ]{2,}',x))>=3 and not re.search(r'[{};]|=>|\w\(|===|&&|\|\|',x): c[x]+=1
    return c
u=0;naj=collections.defaultdict(set)
for f in sorted(glob.glob(D+'poglavlje??.jsx')):
    st=subprocess.run(['git','show','HEAD:'+f],capture_output=True,text=True).stdout
    a,b=t(st),t(open(f,encoding='utf8').read())
    d=[x for x in a if x not in b]; u+=sum(a.values())
    for x in d: naj[x].add(f[-7:-4])
    n=[x for x in b if x not in a]
    print(f[-8:-4],'ukupno',sum(a.values()),'nestalo',len(d),'novo',len(n))
print(u)
for x,fs in sorted(naj.items(),key=lambda z:(-len(z[1]),min(z[1]))): print(','.join(sorted(y[:2] for y in fs)),'|',x[:150])
