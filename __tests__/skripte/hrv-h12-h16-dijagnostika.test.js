import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { it, expect } from 'vitest'

for (const n of [12,13,14,15,16]) {
  it('H'+n+' povezuje svih pet pitanja s obrazloženjima i prikazom', () => {
    const src=readFileSync('app/skripte/data/hrv-components/poglavlje'+n+'.jsx','utf8')
    const questions=runInNewContext(src.match(/const DIAG0_Q=(\[[\s\S]*?\n\])/)[1])
    expect(questions).toHaveLength(5)
    for (const q of questions) {
      expect(q.e.length).toBeGreaterThan(45)
      expect(q.o[q.t]).toBeTruthy()
    }
    expect(src).toContain('scriptsJs={SCRIPTS_JS + DIJAGNOSTIKA}')
    for (const id of ['diag0-opts','diag0-q','diag0-correct','diag0-bar','diag0-idx']) {
      expect(src.split('id="'+id+'"')).toHaveLength(2)
    }
    expect(src).not.toContain('4 + 6 slogova, primjerice <em>Sluge zove')
  })
}
