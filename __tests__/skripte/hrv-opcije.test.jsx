import { runInNewContext } from 'node:vm'
import { expect, it, vi } from 'vitest'
import H25 from '@/app/skripte/data/hrv-components/poglavlje25'
import H26 from '@/app/skripte/data/hrv-components/poglavlje26'
import H27 from '@/app/skripte/data/hrv-components/poglavlje27'
import H28 from '@/app/skripte/data/hrv-components/poglavlje28'

vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({ default: () => null }))

it.each([[H25,200],[H26,95],[H27,40],[H28,40]])('%s čuva vezu između odgovora i objašnjenja', (chapter, count) => {
  const { scriptsJs } = chapter().props
  const prefix = chapter === H25 ? 'prav' : 'interp'
  const name = chapter === H25 ? 'PRAV_QS' : 'INTERP_QS'
  const src = scriptsJs.slice(scriptsJs.indexOf('function promijesajPoredak'), scriptsJs.indexOf('function '+prefix+'RenderInline'))
  const scope = {window:{}, Math:{...Math, random:()=>0, floor:Math.floor, ceil:Math.ceil}, [prefix+'RenderInline']:()=>{}}
  const quiz = runInNewContext(src+'\n;({data:'+name+',rasporediOpcije,start:'+prefix+'StartInline,mixed:'+prefix+'StartInlineMixed})',scope)
  expect(quiz.data).toHaveLength(count)
  const before = JSON.stringify(quiz.data)
  const shuffled = quiz.rasporediOpcije(quiz.data)
  for(const [i, q] of shuffled.entries()){
    const item = quiz.data[i]
    expect(new Set(item.opts).size, item.q).toBe(item.opts.length)
    expect(item.opts[item.correct],item.q).toBeTruthy()
    expect(q.correct).not.toBe(item.correct)
    expect(q.opts[q.correct]).toBe(item.opts[item.correct])
    expect(q.e).toBe(item.e)
  }
  for(const cat of new Set(quiz.data.map(q=>q.cat))){
    quiz.start(cat,'one')
    const state=scope.window['_'+prefix+'State_one']
    expect(state.items.length).toBeGreaterThan(0)
    expect(state.items.every(q=>q.cat===cat && !quiz.data.includes(q))).toBe(true)
  }
  quiz.mixed('all',10)
  const mixed=scope.window['_'+prefix+'State_all'].items
  expect(mixed).toHaveLength(10)
  expect(mixed.every(q=>!quiz.data.includes(q))).toBe(true)
  expect(JSON.stringify(quiz.data)).toBe(before)
})
