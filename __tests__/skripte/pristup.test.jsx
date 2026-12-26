import { it, expect, vi } from 'vitest'
import Page from '@/app/skripte/page.js?lang.jsx'
import { Register } from '@/app/skripte/access'
import Reader from '@/app/skripte/Reader'

const session = vi.hoisted(() => ({ user: null }))
vi.mock('@/lib/supabase/server', () => ({createClient: async () => ({auth:{getUser:async () => ({data:session})}})}))
vi.mock('@/app/skripte/Reader', () => ({default: () => null}))
const page = chapter => Page({searchParams:{sub:'eng',level:'visa',chapter}})
it('gost dobiva samo prvo poglavlje i povratnu poveznicu', async () => {
  session.user = null
  const open = await page('poglavlje-01')
  expect(open.props.children.at(-2).props.sub).toBe('eng')
  const locked = await page('poglavlje-02')
  expect(locked.props.children.at(-2)).toBe(false)
  const link = locked.props.children.at(-1)
  expect(link.type).toBe(Register)
  expect(link.props.path).toContain('chapter=poglavlje-02')
})
it.each(['free','starter','pro'])('prijavljeni učenik %s nastavlja na traženom poglavlju', async tier => {
  session.user = {id:'test', tier}
  const view = await page('poglavlje-02')
  expect(view.type).toBe(Reader)
  expect(view.props.chapter).toBe('poglavlje-02')
})
