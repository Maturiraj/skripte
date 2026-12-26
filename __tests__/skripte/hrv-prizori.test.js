import { expect, it } from 'vitest'
import chapters from '@/app/skripte/data/hrv-components/vjezbe2027.json'

it('povezuje 42 vježbe s uputama za stvarni prizor ili stih', () => {
  const sources = new Map()
  const ids = new Set()
  for (const {texts, tasks} of Object.values(chapters)) {
    for (const task of tasks) {
      const passage = texts[task.text]
      if (!passage?.includes('Uputa za čitanje u vlastitom izdanju')) continue
      const [work,,,guide] = passage.split('\n')
      expect(guide.length).toBeGreaterThan(100)
      if (sources.has(work)) expect(sources.get(work)).toBe(guide)
      sources.set(work,guide)
      ids.add(task.id)
    }
  }
  expect(sources.size).toBe(19)
  expect(ids.size).toBe(42)
  for (const code of ['001','002','003','005']) expect(ids.has('HRV-D22-'+code)).toBe(true)
  for (const id of ['HRV-D15-004','HRV-D21-004']) {
    const answer=chapters.h16.tasks.find(t=>t.id===id).a
    expect(answer).toContain('indicij')
    expect(answer).toContain('vlastit')
  }
})
