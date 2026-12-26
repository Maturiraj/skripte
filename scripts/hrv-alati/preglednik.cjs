const {chromium}=require('playwright'),fs=require('fs');
const base=process.env.BASE||'http://localhost:3111',only=process.argv.slice(2);
const rute=only.length?only:['',...Array.from({length:32},(_,i)=>'/h'+String(i+1).padStart(2,'0')),...Array.from({length:28},(_,i)=>'/h'+String(i+1).padStart(2,'0')+'/vjezbe')];
(async()=>{const b=await chromium.launch();const out=[];let k=0;
const zadaci=rute.flatMap(r=>[390,1280].map(w=>[r,w]));
async function radnik(){while(k<zadaci.length){const [r,w]=zadaci[k++];const c=await b.newContext({viewport:{width:w,height:w<500?844:900}});const p=await c.newPage();const err=[];
 await p.route(/^https?:\/\/(?!localhost)/,x=>x.abort());
 p.on('pageerror',e=>err.push('JS '+e.message.slice(0,160)));p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource|ERR_FAILED|net::|supabase|Failed to fetch/i.test(m.text()))err.push('C '+m.text().slice(0,200))});
 let o={r,w};try{const q=await p.goto(base+'/skripte/hrv'+r,{waitUntil:'load',timeout:90000});o.s=q.status();await p.waitForTimeout(900);
  Object.assign(o,await p.evaluate(()=>({sir:document.documentElement.scrollWidth-innerWidth,h1:(document.querySelector('h1')?.innerText||'').slice(0,40),n:document.body.innerText.length,url:location.pathname})));
  if(/^\/h(0[1-9]|1\d|2[0-8])$/.test(r))o.dg=await dijag(p);
 }catch(e){o.pad=e.message.slice(0,200)}
 o.err=[...new Set(err)];out.push(o);await c.close();}}
async function dijag(p){const start=p.locator('button:visible,a:visible').filter({hasText:/^(Kreni|Počni|Započni|Pokreni|Da, |Start).*/i});
 const fn=await p.evaluate(()=>['diagStart','diag0Start','startDiag'].filter(f=>typeof window[f]==='function'));
 if(!fn.length)return 'nema dijag';
 await p.evaluate(f=>window[f](),fn[0]);let n=0,obj=0;
 for(;n<40;n++){const o=p.locator('#diag-opts .diag-opt:visible,#diag0-opts .diag-opt:visible,#d0opts .diag-opt:visible,#d0opts button:visible');
  try{await o.first().waitFor({timeout:2500})}catch{break}
  await o.first().click({timeout:3000});const nx=p.locator('button:visible').filter({hasText:/^(Sljedeće pitanje|Prikaži rezultat)/});
  try{await nx.first().waitFor({timeout:2500});const t=await p.locator('[role=status]:visible').first().innerText().catch(()=>'' );if(t.length>35)obj++;await nx.first().click()}catch{await p.waitForTimeout(300)}}
 const rez=await p.evaluate(()=>{const e=[...document.querySelectorAll('[id*=diag-res],#d0rtitle,.diag-result,[id*=diag-score]')].find(x=>x.offsetParent);return e?e.innerText.slice(0,60).replace(/\n/g,' '):null});
 return `${fn[0]} pitanja ${n} obrazl ${obj} rez ${rez}`}
await Promise.all(Array.from({length:+(process.env.W||3)},radnik));
out.sort((a,b)=>a.r<b.r?-1:a.r>b.r?1:a.w-b.w);fs.writeFileSync(process.env.OUT||'/tmp/pregled.json',JSON.stringify(out));
let ok=0;for(const o of out){const los=o.pad||o.s!==200||o.sir>0||o.err?.length||!o.n;if(!los)ok++;if(los||o.dg)console.log(los?'LOŠE':'ok  ',o.r,o.w,o.s,'sir',o.sir,o.dg||'',o.pad||'',(o.err||[]).slice(0,2).join(' | '))}
console.log(`${ok}/${out.length} bez nalaza`);await b.close()})();
