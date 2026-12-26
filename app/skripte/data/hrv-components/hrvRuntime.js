/**
 * Zajedničke funkcije koje inline skripte svih 28 poglavlja pozivaju preko window.
 * ChapterWrapper ih postavlja prije izvršavanja SCRIPTS_JS.
 */

// NCVVO, kalendar 2026./2027., ljetni rok. Jedino mjesto za promjenu datuma.
export const MATURA_HRV = {
  dan1: '2027-06-16T09:00:00+02:00', // test i sažetak
  dan2: '2027-06-17T09:00:00+02:00', // esej
};

export const FEEDBACK_EMAIL = 'maturirajgreske@gmail.com';

// Ograničenja rute /api/ai u načinu "profesor".
const MAX_PORUKA = 4000;
const MAX_PORUKA_BROJ = 20;

export function safeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
    .replace(/&lt;(\/?)(strong|em)&gt;/g, '<$1$2>')
    .replace(/&lt;br\s*\/?&gt;/g, '<br>')
    .replace(/\n/g, '<br>');
}

function porukaGreske(status) {
  if (status === 401) return 'Prijavi se da bi koristio AI tutora.';
  if (status === 403) return 'AI tutor dostupan je u paketu Pro.';
  if (status === 429) return 'Dosegnuto je ograničenje AI poruka. Pričekaj malo pa pokušaj ponovo.';
  return 'AI tutor trenutno nije dostupan. Pokušaj ponovo kasnije.';
}

export function procitajSse(raw) {
  let text = '';
  for (const line of raw.split('\n')) {
    if (!line.startsWith('data: ')) continue;
    try {
      const event = JSON.parse(line.slice(6));
      if (event.type === 'content_block_delta') text += event.delta?.text || '';
    } catch { /* nepotpun redak */ }
  }
  return text.trim();
}

/** Šalje pitanje kroz /api/ai (prijava, plan i potrošnja provjeravaju se na poslužitelju). */
export async function aiAsk({ system, content }) {
  const messages = [];
  for (let i = 0; i < content.length; i += MAX_PORUKA) {
    messages.push({ role: 'user', content: content.slice(i, i + MAX_PORUKA) });
  }
  if (messages.length > MAX_PORUKA_BROJ) throw new Error('Tekst je predug za AI tutora.');

  let response;
  try {
    response = await fetch('/api/ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode: 'profesor', system, messages }),
    });
  } catch {
    throw new Error('Nema veze s poslužiteljem. Provjeri internet i pokušaj ponovo.');
  }
  if (!response.ok) throw new Error(porukaGreske(response.status));

  const text = procitajSse(await response.text());
  if (!text) throw new Error(porukaGreske(503));
  return text;
}

/** Poziva se iz obrasca za prijavu greške; otvara program za e-poštu s popunjenom porukom. */
export function submitFeedback(ev, chapterId) {
  ev?.preventDefault?.();
  const el = (id) => document.getElementById(id);
  const status = el('fb-msg');
  const show = (kind, text) => {
    if (!status) return;
    status.className = 'modal-msg show ' + kind;
    status.textContent = text;
  };

  const message = (el('fb-message')?.value || '').trim();
  const email = (el('fb-email')?.value || '').trim();
  const type = document.querySelector('input[name="fb-type"]:checked')?.value || 'general';
  if (message.length < 3) { show('error', '✗ Poruka mora imati barem 3 znaka.'); return false; }
  // Dulje mailto poveznice neki programi za e-poštu odrežu.
  if (message.length > 1500) { show('error', '✗ Poruka ne smije biti dulja od 1500 znakova.'); return false; }

  const body = [message, '', 'Poglavlje: ' + chapterId, 'Stranica: ' + window.location.href]
    .concat(email ? ['E-mail za odgovor: ' + email] : []).join('\r\n');
  window.location.href = 'mailto:' + FEEDBACK_EMAIL +
    '?subject=' + encodeURIComponent('Skripta ' + chapterId + ' (' + type + ')') +
    '&body=' + encodeURIComponent(body);
  // Ne znamo je li poruka poslana, pa to i ne tvrdimo.
  show('success', 'Pošalji poruku iz programa za e-poštu. Ako se nije otvorio, piši na ' + FEEDBACK_EMAIL + '.');
  return false;
}

/** 'starter' iz računa u skriptama se zove 'standard'. */
export function skriptaTier(userTier) {
  return userTier === 'pro' ? 'pro' : userTier === 'starter' ? 'standard' : 'free';
}

/** Upisuje stvarni plan u ključeve koje čitaju inline skripte. */
export function syncTier(userTier) {
  const tier = skriptaTier(userTier);
  try {
    for (const key of ['mt.tier', 'mt.user.tier', 'mt.pro_mode']) localStorage.setItem(key, tier);
  } catch { /* pohrana nije dostupna */ }
  // Greška u skripti poglavlja ne smije srušiti stranicu.
  try { window.applyTier?.(); } catch (err) { console.error('[hrv] applyTier:', err); }
  return tier;
}

export function installHrvRuntime(chapterId) {
  window.__MT_MATURA = MATURA_HRV;
  // Poglavlja 11–28 zovu track(), a ne definiraju ga. Analitika nema odredište.
  if (typeof window.track !== 'function') window.track = () => {};
  window.__mtSafeHtml = safeHtml;
  window.__mtAiAsk = aiAsk;
  window.__mtSubmitFeedback = (ev) => submitFeedback(ev, chapterId);
}
