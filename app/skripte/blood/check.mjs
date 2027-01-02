import { check, literal, print, loadModule } from './check-port.mjs';
import { readFileSync } from 'node:fs';

// Supply the actual subjectCategories.js used by the viewer.
async function loadReference(path) {
  if (!process.env.SUBJECT_CATEGORIES_JS) throw new Error('Set SUBJECT_CATEGORIES_JS to lib/data/subjectCategories.js.');
  const categories = await loadModule(process.env.SUBJECT_CATEGORIES_JS);
  let source = readFileSync(path, 'utf8')
    .replace(/^import .*$/gm, '');
  const prelude = `const getMissingSubjectIds = () => ${JSON.stringify(categories.getMissingSubjectIds())};
const dynamic = loader => loader.toString().match(/\\/([^/']+)'/)[1];
`;
  const mod = await import('data:text/javascript;base64,' + Buffer.from(prelude + source).toString('base64'));
  return { ...mod, ids: categories.getMissingSubjectIds() };
}

await check('viewer.blood', 'subject_viewer', ref => {
  const ids = [...new Set(['hrv','mat','kem','eng','soc','geo', ...ref.ids, '', 'unknown', 'HRV'])];
  return ids.map(id => ({
    code: print(`viewer(${literal(id)})`),
    expected: ref.getSubjectViewer(id),
  }));
}, loadReference);
