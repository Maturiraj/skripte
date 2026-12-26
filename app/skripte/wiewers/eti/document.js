export const ETIKA_EXAM_DATE = '2027-06-25T00:00:00+02:00'
export const ETIKA_CATALOG_URL = 'https://www.ncvvo.hr/wp-content/uploads/2026/09/ETI-2027.pdf'
export const ETIKA_MESSAGE = 'maturiraj:etika'
export const ETIKA_STORAGE_KEY = /^[A-Za-z0-9_.-]{1,60}$/
export const ETIKA_STORAGE_LIMIT = 48_000

function inlineJson(value) {
  return JSON.stringify(value).replace(/[<\u2028\u2029]/g, (char) => (
    '\\u' + char.charCodeAt(0).toString(16).padStart(4, '0')
  ))
}

export function prepareEtikaDocument(html, savedProgress) {
  const script = `<script>
    window.etikaExamDate = ${inlineJson(ETIKA_EXAM_DATE)};
    (() => {
      const storage = Object.assign(Object.create(null), ${inlineJson(savedProgress)});
      const notify = (data) => parent.postMessage({ type: ${inlineJson(ETIKA_MESSAGE)}, ...data }, '*');
      window.etikaReload = () => notify({ action: 'reload' });
      window.etikaStorage = {
        getItem(key) { return storage[key] ?? null; },
        setItem(key, value) {
          storage[key] = String(value);
          notify({ action: 'save', key, value: storage[key] });
        },
        removeItem(key) {
          delete storage[key];
          notify({ action: 'save', key, value: null });
        },
      };
      document.addEventListener('click', (event) => {
        const link = event.target.closest('[data-eti-target]');
        if (!link) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        notify({ action: 'chapter', id: link.dataset.etiTarget });
      }, true);
    })();
  </script>`
  return html.replace('<!-- ETIKA_FRAME_BOOTSTRAP -->', () => script)
}
