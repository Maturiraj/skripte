// Izvršava se u dokumentu poglavlja. Niz identifikatora ostaje valjan i nakon
// promjene redoslijeda pitanja. Stari postotak ovisio je o otvorenoj kartici.
export function napredakKviza(poglavlje) {
  return `
var svladanoUKvizu = (function () {
  var key = 'maturiraj_${poglavlje}_prog_ids_v1';
  var ids = new Set(typeof ALL_QUESTIONS !== 'undefined'
    ? ALL_QUESTIONS.map(function (q) { return q.id; })
    : Object.keys(E));
  var solved = new Set();
  function read() {
    try {
      var values = JSON.parse(localStorage.getItem(key));
      if (Array.isArray(values)) values.forEach(function (id) {
        if (ids.has(id)) solved.add(id);
      });
    } catch (e) { /* Kviz radi i bez pohrane. */ }
  }
  function display() {
    var pct = ids.size ? Math.round(100 * solved.size / ids.size) : 0;
    var bar = document.getElementById('prog-bar');
    var label = document.getElementById('prog-pct');
    if (bar) bar.style.width = pct + '%';
    if (label) label.textContent = solved.size + '/' + ids.size + ' · ' + pct + '%';
  }
  read();
  display();
  return function (id) {
    if (!ids.has(id)) return;
    read();
    solved.add(id);
    try { localStorage.setItem(key, JSON.stringify(Array.from(solved))); } catch (e) {}
    display();
  };
})();`
}
