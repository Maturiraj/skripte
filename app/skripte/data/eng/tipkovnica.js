// Poglavlja koriste <div onclick>. Ovdje takvi elementi postaju dostupni tipkovnicom
// i čitačima zaslona, bez izmjene svakog elementa u sadržaju.
export function omoguciTipkovnicu(doc) {
  doc.querySelectorAll('[onclick]:not(button, a, input, select, [tabindex])').forEach((el) => {
    // Pozadine izbornika i prozora zatvaraju se klikom pokraj sadržaja, nisu gumbi.
    if (/target/.test(el.getAttribute('onclick'))) return
    el.tabIndex = 0
    if (!el.hasAttribute('role')) el.setAttribute('role', 'button')
    el.addEventListener('keydown', (e) => {
      if (e.defaultPrevented || e.target !== el || (e.key !== 'Enter' && e.key !== ' ')) return
      e.preventDefault()
      el.click()
    })
  })
}
