import {writeFileSync} from 'node:fs'
const nn=process.argv[2],p=(await import(`/home/user/skripte/app/skripte/data/bio/poglavlja/b${nn}.js`)).default
const q=[...p.dijagnostika,...p.lekcije.flatMap(l=>l.blokovi.map(b=>b.provjera).filter(Boolean)),...p.kviz]
let t=q.map((x,i)=>`${i+1}. ${x.q}\n`+x.o.map((o,j)=>`   ${'ABCD'[j]}) ${o}`).join('\n')).join('\n\n')
for(const v of p.vjezbe){ if(v.vrsta==='razvrstaj') t+=`\n\n[${v.id}] ${v.q} Skupine: ${v.skupine.join(' | ')}\n`+v.stavke.map((s,i)=>`   ${i+1}) ${s[0]}`).join('\n')
 if(v.vrsta==='poredaj') t+=`\n\n[${v.id}] ${v.q}\n   `+[...v.niz].sort().join(' | ')
 if(v.vrsta==='racun') t+=`\n\n[${v.id}] ${v.q}\n   traži se: `+v.polja.map(f=>`${f[0]} (${f[2]})`).join(', ') }
writeFileSync(process.argv[3],t); writeFileSync(process.argv[3].replace('.txt','.kljuc'),q.map((x,i)=>`${i+1}${'ABCD'[x.t]}`).join(' ')+'\n'+p.vjezbe.map(v=>v.vrsta==='razvrstaj'?`${v.id}: ${v.stavke.map(s=>v.skupine[s[1]]).join(' | ')}`:v.vrsta==='poredaj'?`${v.id}: ${v.niz.join(' > ')}`:v.vrsta==='racun'?`${v.id}: ${v.polja.map(f=>f[0]+'='+f[1]).join(', ')}`:'').filter(Boolean).join('\n'))
