// Zajednička pravila za poglavlja koja se prikazuju u okviru (iframe srcdoc):
// stil stranice do njih ne dolazi, pa se umeće u sam dokument.
export const STIL_USKOG_ZASLONA = `<style data-uski-zaslon>
@media (max-width:520px){
.sec-hdr{flex-wrap:wrap;justify-content:center;min-width:0}
.sec-badge,.sec-time{white-space:normal!important;max-width:100%;min-width:0;text-align:center;overflow-wrap:anywhere}
.bc-cur{min-width:0;white-space:normal!important;overflow-wrap:anywhere}
.feat-card,.how-body,.bt-body,.bw-body{min-width:0;max-width:100%;overflow-wrap:anywhere}
}
@media (max-width:820px){.icp-opt{min-height:44px!important}}
</style>`

export function dodajStilUskogZaslona(html) {
  const kraj = html.lastIndexOf('</head>')
  if (kraj === -1) return html + STIL_USKOG_ZASLONA
  return html.slice(0, kraj) + STIL_USKOG_ZASLONA + html.slice(kraj)
}
