'use client'

import { useEffect, useRef, useState } from 'react'

const fields = ['tabs', 'cp', 'history', 'drill_best']
const limit = 64000

function prepare(html, prefix) {
  const values = {}
  for (const field of fields) {
    const key = prefix + field
    try {
      const raw = localStorage.getItem(key)
      if (raw && raw.length <= limit) values[key] = JSON.parse(raw)
    } catch { /* Bez pohrane lekcija i dalje radi. */ }
  }
  return html.replace('__SOC_STATE__', () => JSON.stringify(values).replaceAll('<', '\\u003c'))
}

export default function SocLesson({ chapter, html, chapters, onSelect }) {
  const frame = useRef(null)
  const prefix = 'soc_s' + String(chapter.broj).padStart(2, '0') + '_'
  const [doc] = useState(() => prepare(html, prefix))
  useEffect(() => {
    function receive(event) {
      if (!frame.current || event.source !== frame.current.contentWindow || event.origin !== 'null') return
      const data = event.data
      if (data?.type === 'soc:open') {
        const next = chapters.find(item => item.broj === data.number)
        if (next) onSelect(next.id)
      }
      if (data?.type !== 'soc:save' || !fields.some(name => data.key === prefix + name)) return
      try {
        const raw = JSON.stringify(data.value)
        if (raw && raw.length <= limit) localStorage.setItem(data.key, raw)
      } catch { /* Privatni način ili popunjena memorija. */ }
    }
    window.addEventListener('message', receive)
    return () => window.removeEventListener('message', receive)
  }, [chapters, onSelect, prefix])
  return (
    <iframe ref={frame} srcDoc={doc} sandbox="allow-scripts" title={'Sociologija · ' + chapter.naslov}
      style={{ flex: 1, width: '100%', border: 'none', display: 'block' }} />
  )
}
