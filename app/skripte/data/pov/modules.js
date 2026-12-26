/**
 * Skripte — Povijest: popis modula (četiri područja ispita i ispitne vještine).
 */
import { SHEME } from './sheme.js'
import { module01 } from './modules/01-prapovijest-i-stari-vijek.js'
import { module02 } from './modules/02-srednji-i-rani-novi-vijek.js'
import { module03 } from './modules/03-od-18-stoljeca-do-1918.js'
import { module04 } from './modules/04-razdoblje-nakon-1918.js'
import { module05 } from './modules/05-ispitne-vjestine.js'

export const historyModules = [module01, module02, module03, module04, module05].map((m) => ({
  ...m,
  chapterMetas: m.chapters.map(({ slug, title, subtitle, duration, difficulty, maturaRelevance, order }) => ({
    slug, title, subtitle, duration, difficulty, maturaRelevance, order,
  })),
  _chapters: m.chapters.map((c) => ({ ...c, diagrams: SHEME[c.slug] })),
}))
