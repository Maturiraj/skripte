// @vitest-environment happy-dom
import { it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'

it('H11 nakon svakog odgovora prikazuje pripadno obrazloženje i čeka nastavak',()=>{
  const text=readFileSync('app/skripte/data/hrv-components/poglavlje11.jsx','utf8')
  const src=text.slice(text.indexOf('var DIAG_Q = ['),text.indexOf('function diagShowResult'))
  const ids=['diag','diag-idx','diag-prog-bar','diag-correct','diag-topic','diag-q','diag-opts']
  document.body.innerHTML=ids.map(id=>'<div id="'+id+'"></div>').join('')
  let finished=false
  try {
    const questions=runInNewContext(src+'\ndiagStart();DIAG_Q',{document,diagShowResult(){finished=true}})
    const opts=document.getElementById('diag-opts')
    expect(questions).toHaveLength(10)
    for (const [i,q] of questions.entries()) {
      const buttons=[...opts.querySelectorAll('.diag-opt')]
      buttons.find(b=>b.textContent===q.opts[q.ans]).click()
      expect(opts.querySelector('[role=status]').textContent).toContain(q.exp)
      expect(document.getElementById('diag-correct').textContent).toBe(String(i+1))
      expect(finished).toBe(false)
      opts.querySelector('.diag-btn').click()
    }
    expect(finished).toBe(true)
  } finally {document.body.replaceChildren()}
})
