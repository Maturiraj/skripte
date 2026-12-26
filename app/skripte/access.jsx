import 'server-only'
import { createClient } from '@/lib/supabase/server'

export async function signedIn() {
  const db = await createClient()
  const { data, error } = await db.auth.getUser()
  return !error && Boolean(data?.user?.id)
}

export function Register({ path }) {
  return <aside style={{margin:'24px auto',padding:24,maxWidth:680,textAlign:'center',lineHeight:1.6}}>
    <strong>Sva poglavlja su besplatna uz račun.</strong>
    <p>Prijavi se ili odaberi Registracija i nastavi čitati.</p>
    <a href={'/prijava?redirect=' + encodeURIComponent(path)}
       style={{display:'inline-block',background:'#ffbd67',color:'#15111a',padding:'12px 20px',borderRadius:12,fontWeight:700}}>
      Besplatna registracija ili prijava
    </a>
  </aside>
}
