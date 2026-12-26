// ── HOW TO ADD A NEW CHAPTER (HTML string format) ────────────────────────────
// New chapters are full HTML documents exported as template literals:
//
// 1. Place poglavljeXX.js in this folder.
//    File exports an HTML string:
//      export const engVisaP{XX}Html = `<!DOCTYPE html>...`
//      export default engVisaP{XX}Html
//
// 2. Import it here:
//      import engVisaP{XX}Html from './poglavlje{XX}'
//
// 3. Set implemented: true in ENG_VISA_POGLAVLJA_META for that chapter.
//
// 4. Add to chapters map:
//      'poglavlje-{XX}': engVisaP{XX}Html,
//
// Note: poglavlje05 is a React component (legacy) — still works fine.
// ─────────────────────────────────────────────────────────────────────────────

import { ENG_VISA_CH05 } from './poglavlje05'
import { html as engVisaP01Html } from './poglavlje01'
import { html as engVisaP02Html } from './poglavlje02'
import { html as engVisaP03Html } from './poglavlje03'
import { html as engVisaP04Html } from './poglavlje04'
import { html as engVisaP06Html } from './poglavlje06'
import { html as engVisaP07Html } from './poglavlje07'
import { html as engVisaP08Html } from './poglavlje08'
import { html as engVisaP09Html } from './poglavlje09'
import { html as engVisaP10Html } from './poglavlje10'
import { html as engVisaP11Html } from './poglavlje11'
import { html as engVisaP12Html } from './poglavlje12'
import { html as engVisaP13Html } from './poglavlje13'
import { html as engVisaP14Html } from './poglavlje14'
import { html as engVisaP15Html } from './poglavlje15'
import { html as engVisaP16Html } from './poglavlje16'
import { html as engVisaP17Html } from './poglavlje17'
import { html as engVisaP18Html } from './poglavlje18'
import { html as engVisaP19Html } from './poglavlje19'
import { html as engVisaP20Html } from './poglavlje20'

// ── Blok struktura (prema README) ────────────────────────────────────────────
// Blok 1 (P01–P02): Uvod i orijentacija
// Blok 2 (P03–P08): Gramatika
// Blok 3 (P09–P12): Use of English
// Blok 4 (P13–P16): Writing
// Blok 5 (P17–P18): Reading i Listening
// Blok 6 (P19–P20): Finalni prep
// ─────────────────────────────────────────────────────────────────────────────

import { ENG_VISA_POGLAVLJA_META } from './meta'
export { ENG_VISA_POGLAVLJA_META }

export const ENG_VISA_RAZINA = {
  id: 'visa',
  label: 'Viša razina',
  poglavlja: ENG_VISA_POGLAVLJA_META,
  chapters: {
    'poglavlje-01': engVisaP01Html,
    'poglavlje-02': engVisaP02Html,
    'poglavlje-03': engVisaP03Html,
    'poglavlje-04': engVisaP04Html,
    'poglavlje-05': ENG_VISA_CH05,          // React component (legacy)
    'poglavlje-06': engVisaP06Html,
    'poglavlje-07': engVisaP07Html,
    'poglavlje-08': engVisaP08Html,
    'poglavlje-09': engVisaP09Html,
    'poglavlje-10': engVisaP10Html,
    'poglavlje-11': engVisaP11Html,
    'poglavlje-12': engVisaP12Html,
    'poglavlje-13': engVisaP13Html,
    'poglavlje-14': engVisaP14Html,
    'poglavlje-15': engVisaP15Html,
    'poglavlje-16': engVisaP16Html,
    'poglavlje-17': engVisaP17Html,
    'poglavlje-18': engVisaP18Html,
    'poglavlje-19': engVisaP19Html,
    'poglavlje-20': engVisaP20Html,
  },
}

export { ENG_VISA_CH05 }
