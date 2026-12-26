'use client'

import { useRouter } from 'next/navigation'
import { usePageTracking } from '@/lib/hooks/usePageTracking'
import { SKRIPTE } from './data'
import { getSubjectViewer } from './wiewers'

export default function Reader({ initialSubject, level, chapter }) {
  usePageTracking('skripte')
  const router = useRouter()
  const selectedSubject = SKRIPTE.find(s => s.id === initialSubject)
  const Viewer = getSubjectViewer(initialSubject)
  return (<>
    <main className="skripte-shell">
      <Viewer subject={{ ...selectedSubject, otvori: chapter }} level={level} chapter={chapter}
        onBack={() => router.push('/skripte')} />
    </main>
      <style jsx global>{`
        /* Skripte-local vars — only those not in globals.css */
        .skripte-shell, .skripte-shell * {
          --surface: var(--s1);
          --surface-2: var(--s2);
          --border: rgba(255,255,255,0.07);
          --border-strong: rgba(255,255,255,0.16);
          --muted-2: rgba(106,130,168,0.65);
          --accent: #d4890a;
          --accent-soft: rgba(212, 137, 10, 0.12);
          --radius-lg: 18px;
          --radius-md: 12px;
          --shadow: 0 20px 60px rgba(0,0,0,0.28);
        }

        .skripte-shell {
          min-height: 100vh;
          width: 100%;
          background: var(--bg);
        }

      `}</style>
    </>
  )
}