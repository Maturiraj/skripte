const {chromium}=require('playwright');const base=process.env.BASE;const b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const u={id:'00000000-0000-4000-8000-000000000001',aud:'authenticated',role:'authenticated',email:'proba@example.com',app_metadata:{},user_metadata:{}};
const exp=Math.floor(Date.now()/1000)+86400,tok=b64({alg:'HS256',typ:'JWT'})+'.'+b64({sub:u.id,exp,role:'authenticated',aud:'authenticated',session_id:'x'})+'.proba';
const kol='base64-'+b64({access_token:tok,refresh_token:'proba',token_type:'bearer',expires_in:86400,expires_at:exp,user:u});
const naplata=/\d+,99|pretplati se|otključaj (sv|kviz|puni)|free (limit|verzij|trial)|standard plan|7 dana|poruka\/dan/i;
(async()=>{const b=await chromium.launch();const L=process.argv.slice(2);let k=0;
async function rad(){while(k<L.length){const r=L[k++];const c=await b.newContext({viewport:{width:390,height:844}});await c.addCookies([{name:'sb-127-auth-token',value:kol,url:base}]);const p=await c.newPage(),err=[];await p.route(/^https?:\/\/(?!localhost|127)/,x=>x.abort());p.on('pageerror',e=>err.push(e.message.slice(0,140)));
try{await p.goto(base+'/skripte/hrv/'+r,{waitUntil:'load',timeout:90000});await p.waitForTimeout(2500);
const d=await p.evaluate(async()=>{const z=ms=>new Promise(f=>setTimeout(f,ms)),v=x=>x.offsetParent&&!x.disabled,o={};const tabs=[...document.querySelectorAll('.tabs .tab,.tabs .tab-btn')];
 const poj=tabs.find(x=>/pojmovnik/i.test(x.innerText));if(poj){poj.click();await z(800);const e=document.getElementById(poj.getAttribute('aria-controls'));o.pojmovnik=e?.innerText.length}
 const btn=rx=>[...document.querySelectorAll('button')].filter(x=>v(x)&&rx.test(x.innerText.trim()));
 const kv=tabs.find(x=>/kviz/i.test(x.innerText));o.kvizTab=!!kv;
 const vozi=async()=>{const vid=new Set();let ob=0;btn(/^(Započni|Pokreni|Kreni|Počni|▶|Start)/i)[0]?.click();await z(60);
  for(let i=0;i<80;i++){const op=[...document.querySelectorAll('button[class*=opt],[class*=opt][onclick]')].filter(v);if(!op.length)break;const w=op[0].parentElement;const key=w.innerText.slice(0,200);if(vid.has(key))break;vid.add(key);op[0].click();await z(20);const n=btn(/^(Sljedeć|Dalje|Rezultat|Završi|Vidi rez|Prikaži rez)/i);if(document.body.innerText.match(/Netočno|Točno|✗|✓/))ob++;if(!n.length)break;n[n.length-1].click();await z(30)}return vid.size+' (obj '+ob+')'};
 if(kv){kv.click();await z(150);o.kviz=await vozi()}
 const dr=tabs.find(x=>/drill|kartic/i.test(x.innerText));if(dr){dr.click();await z(150);const vk=new Set();const t=()=>[...document.querySelectorAll('.fc-term,[id*=fc-term],[id*=FcTerm],[id*=fc-front],[class*=fc-front]')].filter(x=>x.offsetParent).map(x=>x.innerText).join('|').slice(0,120);
  const f=typeof fcNav==='function'?()=>fcNav(1):typeof fcNext==='function'?()=>fcNext():()=>fcSkip();for(let i=0;i<70;i++){vk.add(t());try{f()}catch(e){o.fe=e.message;break}await z(10)}o.kartice=vk.size}
 return o});console.log(r,JSON.stringify(d),err.join('|'))}catch(e){console.log(r,'PAD',e.message.slice(0,200))}await c.close()}}
await Promise.all([1,2,3].map(rad));await b.close()})()
