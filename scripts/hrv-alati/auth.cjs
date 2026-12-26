const h=require('http');const u={id:'00000000-0000-4000-8000-000000000001',aud:'authenticated',role:'authenticated',email:'proba@example.com',app_metadata:{},user_metadata:{},created_at:'2026-01-01T00:00:00Z'};
h.createServer((q,r)=>{const H={'content-type':'application/json','access-control-allow-origin':q.headers.origin||'*','access-control-allow-headers':'*, authorization, apikey, x-client-info, content-type, accept-profile, content-profile, prefer, range, x-supabase-api-version','access-control-allow-methods':'*','access-control-allow-credentials':'true'};
if(q.method==='OPTIONS'){r.writeHead(204,H);return r.end()}
if(q.url.startsWith('/auth/v1/user')){const ok=/proba/.test(q.headers.authorization||'');r.writeHead(ok?200:401,H);return r.end(JSON.stringify(ok?u:{message:'x'}))}
const one=/vnd.pgrst.object/.test(q.headers.accept||'');r.writeHead(one?406:200,H);r.end(one?'{"code":"PGRST116","message":"0 rows"}':'[]')}).listen(54321,'127.0.0.1');
