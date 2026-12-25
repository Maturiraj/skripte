/**
 * Skripte — Psihologija
 * Moduli prate potpodručja ispitnoga kataloga 2026./2027. (vidi ./katalog.js).
 * Isti oblik kao ../kem/modules.js, koji prikazuje StructuredSkriptaViewer.
 */
import { module01ZnanstveniPristup } from './modules/01-znanstveni-pristup.js'
import { module02Percepcija } from './modules/02-percepcija.js'
import { module03PamcenjeIUcenje } from './modules/03-pamcenje-i-ucenje.js'
import { module04EmocijeMotivacijaStres } from './modules/04-emocije-motivacija-stres.js'
import { module05Inteligencija } from './modules/05-inteligencija.js'
import { module06Licnost } from './modules/06-licnost.js'
import { module07MentalnoZdravlje } from './modules/07-mentalno-zdravlje.js'
import { module08Razvoj } from './modules/08-razvoj.js'
import { module09SocijalnaPercepcija } from './modules/09-socijalna-percepcija-i-stavovi.js'
import { module10SocijalniUtjecaj } from './modules/10-socijalni-utjecaj.js'

export const psychologyModules = [
  module01ZnanstveniPristup,
  module02Percepcija,
  module03PamcenjeIUcenje,
  module04EmocijeMotivacijaStres,
  module05Inteligencija,
  module06Licnost,
  module07MentalnoZdravlje,
  module08Razvoj,
  module09SocijalnaPercepcija,
  module10SocijalniUtjecaj,
].map(({ chapters, ...meta }) => ({
  ...meta,
  chapterMetas: chapters.map(({ slug, title, subtitle, duration, difficulty, maturaRelevance, order }) => ({
    slug, title, subtitle, duration, difficulty, maturaRelevance, order,
  })),
  _chapters: chapters,
}))
