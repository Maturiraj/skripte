import { runInNewContext, Script } from 'node:vm'
import { expect, it, vi } from 'vitest'
import H25 from '@/app/skripte/data/hrv-components/poglavlje25'

vi.mock('@/app/skripte/data/hrv-components/ChapterWrapper', () => ({ default: () => null }))
const { bodyHtml, scriptsJs } = H25().props
function read(name) {
  const declaration = scriptsJs.match(new RegExp('const '+name+'\\s*=\\s*\\[[\\s\\S]*?\\n\\];'))
  return runInNewContext(declaration[0]+'\n'+name)
}

it('razlikuje preporučeni i dopušteni oblik te prezent i perfekt', () => {
  expect(() => new Script(scriptsJs)).not.toThrow()
  expect(bodyHtml).toContain('dopušta i ne ću')
  expect(bodyHtml).toContain('Nisam</strong> je niječni prezent')
  const diag=read('DIAG0_Q').find(q=>q.o.includes('ne ću'))
  expect(diag.q).toContain('preporučuje')
  expect(diag.o[diag.t]).toBe('neću')
  expect(diag.e).toContain('Dopušteno je i ne ću')
  expect(scriptsJs).not.toContain('više nije ispravna')
})

it('čuva 200 pitanja i razlikuje imenicu pisači i pridjev pisaći', () => {
  const quiz=read('PRAV_QS')
  expect(quiz).toHaveLength(200)
  for(const cat of ['vm','so','cc','ip','sr']){
    const items=quiz.filter(item=>item.cat===cat)
    expect(items).toHaveLength(40)
    for(const item of items) {
      expect(item.opts[item.correct],item.q).toBeTruthy()
      expect(item.e.trim(),item.q).toBeTruthy()
    }
  }
  const desk=quiz.find(q=>q.q.includes('___ stol.'))
  expect(desk.opts[desk.correct]).toBe('pisaći')
  expect(desk.e).toContain('množina')
  expect(bodyHtml+scriptsJs).not.toMatch(/postać|sumnjičav, opačin|dovršać/)
})
