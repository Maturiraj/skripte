'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { dodajStilUskogZaslona } from '../../components/skripte/uskiZaslon'

export default function GuestChapter({ title, html }) {
  const frame = useRef(null)
  const router = useRouter()
  useEffect(() => {
    function onMessage(event) {
      if (event.source !== frame.current?.contentWindow) return
      if (event.data?.type === 'maturiraj:navigateUrl' && ['/pro', '/discere'].includes(event.data.url)) router.push(event.data.url)
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [router])
  return <iframe ref={frame} title={title} srcDoc={dodajStilUskogZaslona(html)} sandbox="allow-scripts allow-forms allow-modals"
    style={{width:'100%',height:'78dvh',border:0,borderRadius:14}} />
}
