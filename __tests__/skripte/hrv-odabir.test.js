import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { expect, it } from 'vitest'

const source = name => readFileSync('app/skripte/data/hrv-components/'+name+'.jsx','utf8')
const wrapper = source('ChapterWrapper')
const selection = wrapper.slice(wrapper.indexOf('function _normalizeQuizRow'),wrapper.indexOf('var qzState ='))
const zero = {floor:Math.floor,min:Math.min,random:()=>0}

it('H11 bira dvadeset pitanja iz svih trideset bez izmjene podataka za kartice', () => {
  const script=source('poglavlje11')
  const rows=script.match(/var QZ_DATA=\[[\s\S]*?\n\];/)[0]
  const bank=runInNewContext(rows+'\nQZ_DATA')
  expect(bank).toHaveLength(30)
  const snapshot=JSON.stringify(bank)
  for(const random of [()=>0,()=>0.99999]){
    const result=runInNewContext(selection+'\nquizRound()', {QZ_DATA:bank,QZ_TOTAL:20,chapterNum:11,Math:{...zero,random}})
    expect(result).toHaveLength(20)
    expect(new Set(result.map(row=>row.q)).size).toBe(20)
    expect(result.some(q=>q.q===bank[20].q)).toBe(random()===0)
    for(const q of result){
      const base=bank.find(row=>row.q===q.q)
      expect(q.opts[q.correct]).toBe(base.opts[base.ans])
      expect(q.exp).toBe(base.exp)
    }
  }
  expect(JSON.stringify(bank)).toBe(snapshot)
})

it('H11 u početnoj provjeri i zasebnom kvizu ispravno prenosi ključ',()=>{
  const text=source('poglavlje11')
  const src=text.slice(text.indexOf('function diagChoices('),text.indexOf('function diagRender()'))
  const item={opts:['prvi','drugi','treći','četvrti'],ans:0}
  const out=runInNewContext(src+'\ndiagChoices(item)',{item,Math:zero})
  expect(out.ans).toBe(3)
  expect(out.opts[out.ans]).toBe('prvi')
  expect(item.opts[0]).toBe('prvi')
})

it.each([27,28])('H%i zadržava točan odgovor nakon zamjene dviju opcija',n=>{
  const text=source('poglavlje'+n)
  const src=text.slice(text.indexOf('const item=DIAG0_Q[d0idx]'),text.indexOf("const fill=document.getElementById('d0fill')"))
  for(const t of [0,1]){
    const item={o:['a','b'],t}
    const q=runInNewContext(src+'\nq',{DIAG0_Q:[item],d0idx:0,Math:zero})
    expect(q.t).toBe(1-t)
    expect(q.o[q.t]).toBe(item.o[t])
  }
})
