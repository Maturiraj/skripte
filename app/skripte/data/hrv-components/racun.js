/**
 * Plan iz računa i prijava greške za skripte iz hrvatskoga.
 * Inline skripte poglavlja čitaju plan iz window.__mtPlan, nikad iz localStoragea.
 */
export const FEEDBACK_EMAIL = 'maturirajgreske@gmail.com';

/** Plan 'starter' iz računa u skriptama se zove 'standard'. */
export function skriptaPlan(userTier) {
  return userTier === 'pro' ? 'pro' : userTier === 'starter' ? 'standard' : 'free';
}

/** Postavlja plan i osvježava dijelove poglavlja koji o njemu ovise. */
export function postaviPlan(userTier) {
  const plan = skriptaPlan(userTier);
  window.__mtPlan = plan;
  try {
    // Ostaci starog načina: plan se više ne čuva u pregledniku.
    for (const key of ['mt.tier', 'mt.user.tier', 'mt.pro_mode', 'mt.hrv.pro_mode']) localStorage.removeItem(key);
  } catch { /* pohrana nije dostupna */ }
  document.getElementById('mt-tier-badge')?.remove();
  // Oznaka PRO na karticama ima smisla samo na besplatnom planu.
  for (const el of document.querySelectorAll('.tab-lock')) el.style.display = plan === 'free' ? '' : 'none';
  // AI profesor dostupan je samo u planu Pro. Isto provjerava i poslužitelj.
  for (const el of document.querySelectorAll('[data-samo-pro]')) el.hidden = plan !== 'pro';
  for (const run of [window.applyTier, window.h12GateParityBootstrap, window.aiRenderPanel, window.MT?.Tier?.injectSidebarBadge]) {
    try { run?.(); } catch (err) { console.error('[hrv] plan:', err); }
  }
  return plan;
}

/** Otvara program za e-poštu s popunjenom porukom. Slanje ne možemo potvrditi, pa ga ne tvrdimo. */
export function posaljiPrijavu(ev, chapterId) {
  ev?.preventDefault?.();
  const el = (id) => document.getElementById(id);
  const show = (kind, text) => {
    const box = el('fb-msg');
    if (!box) return;
    box.className = 'modal-msg show ' + kind;
    box.textContent = text;
  };
  const message = (el('fb-message')?.value || '').trim();
  const email = (el('fb-email')?.value || '').trim();
  const type = document.querySelector('input[name="fb-type"]:checked')?.value || 'general';
  if (message.length < 3) { show('error', '✗ Poruka mora imati barem 3 znaka.'); return false; }
  // Dulje mailto poveznice neki programi za e-poštu odrežu.
  if (message.length > 1500) { show('error', '✗ Poruka ne smije biti dulja od 1500 znakova.'); return false; }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { show('error', '✗ E-mail adresa nije valjana (ostavi prazno ako ne želiš odgovor).'); return false; }

  const body = [message, '', 'Poglavlje: ' + chapterId, 'Stranica: ' + window.location.href]
    .concat(email ? ['E-mail za odgovor: ' + email] : []).join('\r\n');
  window.location.href = 'mailto:' + FEEDBACK_EMAIL
    + '?subject=' + encodeURIComponent('Skripta ' + chapterId + ' (' + type + ')')
    + '&body=' + encodeURIComponent(body);
  show('success', 'Pošalji poruku iz programa za e-poštu. Ako se nije otvorio, piši na ' + FEEDBACK_EMAIL + '.');
  return false;
}
