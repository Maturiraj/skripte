// Izrađeno iz Maturiraj_Sociologija_S01_v18.html (scripts/skripta-prompts/sociologija-emit.mjs). Ne uređuj ručno.

export default `<!DOCTYPE html>
<html lang="hr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Maturiraj.hr — Sociologija · S01 · Sociološka imaginacija</title>
<style>
@font-face{font-family:"Instrument Sans";src:url("/fonts/instrument-sans-normal-latin.woff2") format("woff2");font-style:normal;font-weight:400 700;font-display:swap;}
@font-face{font-family:"Instrument Sans";src:url("/fonts/instrument-sans-normal-latin-ext.woff2") format("woff2");font-style:normal;font-weight:400 700;font-display:swap;unicode-range:U+0100-024F,U+1E00-1EFF;}
@font-face{font-family:"Instrument Sans";src:url("/fonts/instrument-sans-italic-latin.woff2") format("woff2");font-style:italic;font-weight:400 700;font-display:swap;}
@font-face{font-family:"Instrument Sans";src:url("/fonts/instrument-sans-italic-latin-ext.woff2") format("woff2");font-style:italic;font-weight:400 700;font-display:swap;unicode-range:U+0100-024F,U+1E00-1EFF;}
@font-face{font-family:"DM Serif Display";src:url("/fonts/dm-serif-display-normal-latin.woff2") format("woff2");font-style:normal;font-weight:400;font-display:swap;}
@font-face{font-family:"DM Serif Display";src:url("/fonts/dm-serif-display-normal-latin-ext.woff2") format("woff2");font-style:normal;font-weight:400;font-display:swap;unicode-range:U+0100-024F,U+1E00-1EFF;}
@font-face{font-family:"DM Serif Display";src:url("/fonts/dm-serif-display-italic-latin.woff2") format("woff2");font-style:italic;font-weight:400;font-display:swap;}
@font-face{font-family:"DM Serif Display";src:url("/fonts/dm-serif-display-italic-latin-ext.woff2") format("woff2");font-style:italic;font-weight:400;font-display:swap;unicode-range:U+0100-024F,U+1E00-1EFF;}


/* ══ PRINT MODE ══ */
@media print{
  body{background:#fff!important;color:#111!important}
  body::before,body::after,.sidebar,.sb-hamburger,.sb-overlay,.tabs-wrap,.tabs,.nav-row,.hero,.scroll-top,.confetti-piece{display:none!important}
  .shell{display:block!important}.main{width:100%!important}
  .content-wrap{padding:0!important;max-width:100%!important;animation:none!important}
  .layer{display:none!important}
  .layer.print-target{display:block!important;animation:none!important}
  .box-20{background:#f8f6f0!important;border:2px solid #DAA520!important;padding:20px!important;page-break-inside:avoid}
  .box-20 *{color:#111!important}
  .b20-lbl{color:#8B6914!important;font-size:14px!important}
  .b20-item{font-size:14px!important;color:#111!important}
  .b20-dot{background:#DAA520!important}
  .print-header{display:block!important;text-align:center;margin-bottom:20px;padding-bottom:14px;border-bottom:2px solid #DAA520}
  .print-header h1{font-family:'Instrument Sans',sans-serif;font-size:22px;color:#8B6914;margin-bottom:4px}
  .print-header p{font-family:'DM Serif Display',serif;font-size:12px;color:#666}
  .no-print{display:none!important}
}
:root{
  --bg:#0C0A04;--sur:#141008;--ele:#1C160A;--card:#221A0B;--hov:#2E2210;--inp:#141008;
  --bd:rgba(218,165,32,.10);--bdm:rgba(218,165,32,.18);--bdl:rgba(218,165,32,.32);
  --amber:#DAA520;--amber-l:#F0C040;--amber-d:#8B6914;
  --bd-am:rgba(218,165,32,.26);--dim-am:rgba(218,165,32,.09);--glow-am:rgba(218,165,32,.045);
  --honey:#E8B830;--bd-ho:rgba(232,184,48,.24);--dim-ho:rgba(232,184,48,.09);
  --cream:#D4C088;--bd-cr:rgba(212,192,136,.22);--dim-cr:rgba(212,192,136,.07);
  --violet:#7C5CBF;--bd-v:rgba(124,92,191,.22);--dim-v:rgba(124,92,191,.09);
  --red:#C0392B;--bd-r:rgba(192,57,43,.22);--dim-r:rgba(192,57,43,.10);
  --green:#27AE60;--bd-g:rgba(39,174,96,.22);--dim-g:rgba(39,174,96,.09);
  --blue:#2980B9;--bd-b:rgba(41,128,185,.22);--dim-b:rgba(41,128,185,.10);
  --t1:#F0E0B0;--t2:#A89860;--t3:#5A4828;--t4:#3A2810;
  --font:'Instrument Sans',system-ui,sans-serif;
  --serif:'DM Serif Display',Georgia,serif;
  --display:'Instrument Sans',sans-serif;
  --mono:'ui-monospace',monospace;
  --r1:4px;--r2:8px;--r3:12px;--r4:16px;--r5:24px;--sb:258px;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{font-size:16px;scroll-behavior:smooth}
body{font-family:var(--font);background:var(--bg);color:var(--t1);min-height:100vh;-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:inherit;text-decoration:none}
body::before{content:'';position:fixed;inset:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Ccircle cx='40' cy='40' r='30' fill='none' stroke='%23DAA520' stroke-width='.25' opacity='.04'/%3E%3Ccircle cx='40' cy='40' r='15' fill='none' stroke='%23DAA520' stroke-width='.2' opacity='.03'/%3E%3Cline x1='10' y1='40' x2='70' y2='40' stroke='%23DAA520' stroke-width='.15' opacity='.02'/%3E%3Cline x1='40' y1='10' x2='40' y2='70' stroke='%23DAA520' stroke-width='.15' opacity='.02'/%3E%3C/svg%3E");background-size:80px 80px;pointer-events:none;z-index:0}
body::after{content:'';position:fixed;inset:0;background:radial-gradient(ellipse 60% 50% at 50% 0%,rgba(218,165,32,.06) 0%,transparent 70%);pointer-events:none;z-index:0}
.shell,.sidebar,.main{position:relative;z-index:1}.shell{display:flex;min-height:100vh}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(218,165,32,.3)}50%{box-shadow:0 0 0 8px rgba(218,165,32,.0)}}
@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
@keyframes orbA{0%,100%{transform:scale(1) translate(0,0)}50%{transform:scale(1.15) translate(20px,-10px)}}
@keyframes orbB{0%,100%{transform:scale(1) translate(0,0)}50%{transform:scale(0.9) translate(-15px,12px)}}
@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
@keyframes confettiFall{0%{transform:translateY(-10px) rotate(0deg);opacity:1}100%{transform:translateY(100vh) rotate(720deg);opacity:0}}
@keyframes flipIn{0%{transform:rotateY(90deg);opacity:0}100%{transform:rotateY(0deg);opacity:1}}
@keyframes glowPulse{0%,100%{box-shadow:0 0 8px rgba(218,165,32,.2)}50%{box-shadow:0 0 20px rgba(218,165,32,.4)}}

/* ══ SIDEBAR ══ */
.sidebar{width:var(--sb);flex-shrink:0;background:var(--sur);border-right:1px solid var(--bdm);position:sticky;top:0;height:100vh;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:thin;scrollbar-color:var(--bdm) transparent}
.sidebar::-webkit-scrollbar{width:3px}.sidebar::-webkit-scrollbar-thumb{background:var(--bdm);border-radius:2px}
.sb-brand{padding:16px 14px 14px;border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:10px}
.sb-logo{width:34px;height:34px;background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));border-radius:var(--r2);display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 0 20px rgba(218,165,32,.35);animation:pulse 3s ease-in-out infinite;font-size:18px}
.sb-name{font-family:var(--display);font-size:12px;font-weight:700;color:var(--t1);letter-spacing:.5px}
.sb-sub{font-size:9px;color:var(--t3);margin-top:2px;font-family:var(--mono);letter-spacing:1.5px;text-transform:uppercase}
.sb-hamburger{display:none;position:fixed;top:12px;left:12px;z-index:200;width:38px;height:38px;background:var(--sur);border:1px solid var(--bdm);border-radius:var(--r2);align-items:center;justify-content:center;cursor:pointer;flex-direction:column;gap:4px}
.sb-hamburger span{display:block;width:16px;height:1.5px;background:var(--t2);border-radius:1px}
.sb-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:150;backdrop-filter:blur(3px)}
.sb-overlay.show{display:block}.sidebar.mobile-open{transform:translateX(0)!important}
.sb-prog-wrap{padding:10px 14px;border-bottom:1px solid var(--bd)}
.sb-prog-label{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-bottom:6px;display:flex;justify-content:space-between}
.sb-prog-track{height:4px;background:var(--bd);border-radius:2px;overflow:hidden}
.sb-prog-bar{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .6s;animation:shimmer 2.5s linear infinite}
.sb-era{font-family:var(--display);font-size:8px;font-weight:600;letter-spacing:2.5px;color:var(--amber-d);text-transform:uppercase;padding:14px 14px 4px;border-top:1px solid var(--bd);margin-top:4px}
.sb-era:first-of-type{border-top:none;margin-top:0}
.sb-item{display:flex;align-items:center;gap:9px;padding:6px 14px;font-size:11.5px;color:var(--t2);cursor:pointer;border-left:2px solid transparent;transition:all .12s;line-height:1.35;font-family:var(--serif)}
.sb-item:hover{color:var(--t1);background:var(--hov)}
.sb-item.active{color:var(--amber-l);background:var(--glow-am);border-left-color:var(--amber);font-weight:600}
.sb-dot{width:4px;height:4px;border-radius:50%;background:currentColor;flex-shrink:0;opacity:.35}
.sb-item.active .sb-dot{opacity:1;box-shadow:0 0 4px currentColor}
.sb-item.done-chapter{color:var(--green)!important;border-left-color:var(--green)!important}
.sb-item.done-chapter .sb-dot{background:var(--green);opacity:1}
.sb-item.done-chapter::after{content:'✓';font-size:10px;margin-left:auto;color:var(--green);font-weight:700}
.sb-footer{margin-top:auto;padding:10px 14px;border-top:1px solid var(--bd);font-size:9px;color:var(--t3);line-height:1.75;font-family:var(--mono)}

/* ══ MAIN ══ */
.main{flex:1;min-width:0}
.content-wrap{max-width:860px;width:100%;margin:0 auto;padding:32px 44px 120px;animation:fadeUp .4s ease both}
.bc{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--t3);margin-bottom:24px;font-family:var(--mono)}
.bc-sep{opacity:.3}.bc-cur{color:var(--amber)}

/* ══ TABS ══ */
.tabs-wrap{position:sticky;top:0;z-index:50;background:var(--bg);padding:8px 0 0;margin:0 -44px;padding-left:44px;padding-right:44px;border-bottom:1px solid var(--bd)}
.tabs{display:flex;gap:0;margin-bottom:0;background:var(--sur);border:1px solid var(--bdm);border-radius:var(--r2);padding:3px;position:relative;width:100%;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.tabs::-webkit-scrollbar{display:none}
.tabs-wrap::after{content:'';position:absolute;right:44px;top:8px;bottom:1px;width:40px;background:linear-gradient(90deg,transparent,var(--bg));pointer-events:none;z-index:2;border-radius:0 var(--r2) var(--r2) 0;opacity:0;transition:opacity .2s}
.tabs-wrap.can-scroll-right::after{opacity:1}
.tabs-wrap::before{content:'';position:absolute;left:44px;top:8px;bottom:1px;width:40px;background:linear-gradient(270deg,transparent,var(--bg));pointer-events:none;z-index:2;border-radius:var(--r2) 0 0 var(--r2);opacity:0;transition:opacity .2s}
.tabs-wrap.can-scroll-left::before{opacity:1}
.tab{padding:7px 14px;font-size:10.5px;font-weight:600;color:var(--t2);cursor:pointer;border-radius:5px;transition:all .18s;white-space:nowrap;font-family:var(--mono);position:relative;z-index:1;flex-shrink:0}
.tab:hover{color:var(--t1)}
.tab.on{background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;font-weight:700;box-shadow:0 2px 18px rgba(218,165,32,.32)}
.layer{display:none;animation:fadeUp .25s ease both}.layer.on{display:block}
.tabs-spacer{height:12px}

/* ══ HERO ══ */
.hero{margin-bottom:28px;padding:36px 40px;background:var(--card);border:1px solid var(--bdm);border-radius:22px;position:relative;overflow:hidden}
.hero::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,var(--amber-d),var(--amber),var(--honey),var(--cream),transparent)}
.hero-orb-a{position:absolute;top:-80px;right:-60px;width:360px;height:360px;background:radial-gradient(circle,rgba(218,165,32,.07) 0%,transparent 65%);border-radius:50%;pointer-events:none;animation:orbA 8s ease-in-out infinite}
.hero-orb-b{position:absolute;bottom:-60px;left:10%;width:260px;height:260px;background:radial-gradient(circle,rgba(232,184,48,.04) 0%,transparent 65%);border-radius:50%;pointer-events:none;animation:orbB 10s ease-in-out infinite}
.hero-chapter{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:9px;color:var(--amber);letter-spacing:3px;margin-bottom:14px;text-transform:uppercase}
.hero-chapter::before,.hero-chapter::after{content:'';display:inline-block;width:24px;height:1px;background:var(--amber);opacity:.5}
.hero-title{font-family:var(--display);font-size:30px;font-weight:700;color:var(--t1);letter-spacing:.5px;line-height:1.12;margin-bottom:10px}
.hero-title span{background:linear-gradient(135deg,var(--amber-l),var(--honey),var(--cream));background-size:200% 100%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 4s linear infinite}
.hero-sub{font-family:var(--serif);font-size:15.5px;color:var(--t2);margin-bottom:20px;line-height:1.8;font-style:italic;max-width:580px}
.hero-meta{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}
.hchip{font-family:var(--mono);font-size:9.5px;padding:4px 11px;border-radius:var(--r1);border:1px solid;letter-spacing:.5px;font-weight:600}
.hchip.am{background:var(--dim-am);color:var(--amber-l);border-color:var(--bd-am)}
.hchip.ho{background:var(--dim-ho);color:var(--honey);border-color:var(--bd-ho)}
.hchip.vi{background:var(--dim-v);color:var(--violet);border-color:var(--bd-v)}
.hero-progress-row{display:flex;align-items:center;gap:12px}
.pt{height:3px;background:var(--bd);border-radius:2px;overflow:visible;flex:1;max-width:400px;position:relative}
.pb{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .8s;animation:shimmer 2.5s linear infinite;position:relative}
.pb::after{content:'';position:absolute;right:-4px;top:-4px;width:10px;height:10px;background:var(--honey);border-radius:50%;box-shadow:0 0 12px var(--honey),0 0 4px #fff}
.prog-label{font-family:var(--mono);font-size:10px;color:var(--t3)}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:22px}
.pill{display:inline-flex;align-items:center;padding:3px 10px;border-radius:var(--r1);font-size:10px;font-weight:700;font-family:var(--mono);border:1px solid;letter-spacing:.5px}
.p-am{background:var(--dim-am);color:var(--amber-l);border-color:var(--bd-am)}
.p-ho{background:var(--dim-ho);color:var(--honey);border-color:var(--bd-ho)}
.p-v{background:var(--dim-v);color:var(--violet);border-color:var(--bd-v)}
.p-r{background:var(--dim-r);color:var(--red);border-color:var(--bd-r)}
.p-g{background:var(--dim-g);color:var(--green);border-color:var(--bd-g)}
.p-b{background:var(--dim-b);color:var(--blue);border-color:var(--bd-b)}
.p-cr{background:var(--dim-cr);color:var(--cream);border-color:var(--bd-cr)}
.slbl{font-family:var(--mono);font-size:9px;font-weight:700;letter-spacing:3px;color:var(--t3);text-transform:uppercase;margin-bottom:13px;padding-bottom:8px;border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:8px}
.slbl::before{content:'◉';color:var(--amber-d);font-size:7px}
.divider{border:none;border-top:1px solid var(--bd);margin:28px 0}
.prose{font-family:var(--serif);font-size:15.5px;line-height:1.95;color:rgba(240,224,176,.82);margin-bottom:14px}
.prose b,.prose strong{color:var(--t1);font-weight:600}.prose em{color:var(--amber-l);font-style:italic}
.sec-hdr{display:flex;align-items:center;gap:14px;margin:32px 0 18px}
.sec-line{flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--bdm),transparent)}
.sec-badge{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;padding:5px 16px;border:1px solid var(--bd-am);border-radius:20px;background:var(--dim-am);white-space:nowrap}
.sg{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:10px;margin-bottom:24px}
.sc{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:15px 16px;transition:border-color .15s,transform .2s,box-shadow .2s;cursor:default}
.sc:hover{border-color:var(--bd-am);transform:translateY(-3px);box-shadow:0 8px 24px rgba(218,165,32,.08)}
.sc-ico{font-family:var(--mono);font-size:9.5px;font-weight:700;padding:3px 9px;border-radius:var(--r1);display:inline-flex;margin-bottom:11px}
.si-am{background:var(--dim-am);color:var(--amber)}.si-ho{background:var(--dim-ho);color:var(--honey)}
.si-v{background:var(--dim-v);color:var(--violet)}.si-g{background:var(--dim-g);color:var(--green)}
.si-r{background:var(--dim-r);color:var(--red)}.si-b{background:var(--dim-b);color:var(--blue)}
.sc-name{font-size:13px;font-weight:700;color:var(--t1);margin-bottom:5px;line-height:1.3;font-family:var(--serif)}
.sc-desc{font-size:11px;color:var(--t2);line-height:1.55;font-family:var(--mono)}

/* ══ BOX TYPES ══ */
.box-int{background:linear-gradient(135deg,rgba(218,165,32,.08),rgba(232,184,48,.03));border:1px solid var(--bd-am);border-radius:var(--r4);padding:18px 22px;margin:14px 0;position:relative;overflow:hidden}
.box-int::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,var(--amber),var(--honey))}
.box-int-lbl{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2.5px;color:var(--amber);text-transform:uppercase;margin-bottom:9px}
.box-int-txt{font-family:var(--serif);font-size:14.5px;color:var(--t1);line-height:1.9}
.box-int-txt em{color:var(--amber-l);font-style:italic}.box-int-txt strong{color:var(--honey);font-weight:600}
.box-key{background:linear-gradient(135deg,rgba(212,192,136,.08),rgba(218,165,32,.02));border:1px solid var(--bd-cr);border-radius:var(--r4);padding:17px 22px;margin:14px 0;position:relative;overflow:hidden}
.box-key::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--cream)}
.box-key-lbl{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2.5px;color:var(--cream);text-transform:uppercase;margin-bottom:9px}
.box-key-txt{font-family:var(--serif);font-size:14px;color:var(--t2);line-height:1.85}.box-key-txt strong{color:var(--cream)}
.box-warn{background:rgba(192,57,43,.07);border:1px solid var(--bd-r);border-radius:var(--r3);padding:14px 18px;margin:13px 0;display:flex;gap:13px;position:relative;overflow:hidden}
.box-warn::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--red)}
.bw-ico{font-size:17px;flex-shrink:0;margin-top:1px}.bw-body{flex:1}
.bw-title{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--red);margin-bottom:5px}
.bw-txt{font-family:var(--serif);font-size:13.5px;line-height:1.78;color:var(--t2)}.bw-txt strong{color:var(--red)}
.box-tip{background:rgba(124,92,191,.07);border:1px solid var(--bd-v);border-radius:var(--r3);padding:14px 18px;margin:13px 0;display:flex;gap:13px;position:relative;overflow:hidden}
.box-tip::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--violet)}
.bt-ico{font-size:16px;flex-shrink:0;margin-top:1px}.bt-body{flex:1}
.bt-title{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--violet);margin-bottom:5px}
.bt-txt{font-family:var(--serif);font-size:13.5px;line-height:1.78;color:var(--t2)}.bt-txt strong{color:var(--violet)}
.box-20{background:linear-gradient(135deg,rgba(39,174,96,.08),rgba(41,128,185,.03));border:1px solid var(--bd-g);border-radius:var(--r4);padding:17px 22px;margin:16px 0;position:relative;overflow:hidden}
.box-20::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--green)}
.b20-lbl{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2.5px;color:var(--green);text-transform:uppercase;margin-bottom:11px}
.b20-list{list-style:none;display:flex;flex-direction:column;gap:7px}
.b20-item{display:flex;align-items:flex-start;gap:11px;font-family:var(--serif);font-size:14px;color:var(--t1);line-height:1.7}
.b20-dot{width:6px;height:6px;background:var(--green);border-radius:1px;flex-shrink:0;margin-top:6px;transform:rotate(45deg)}

/* ══ CONCEPTS TABLE ══ */
.con{border:1px solid var(--bdm);border-radius:var(--r3);overflow:hidden;margin:13px 0 22px}
.cr{display:grid;grid-template-columns:minmax(160px,36%) 1fr;border-bottom:1px solid var(--bd);transition:background .1s}
.cr:last-child{border-bottom:none}.cr:nth-child(even){background:rgba(218,165,32,.02)}.cr:hover{background:rgba(218,165,32,.05)}
.ck{padding:10px 14px;font-family:var(--display);font-size:12.5px;font-weight:600;color:var(--amber-l);border-right:1px solid var(--bd);display:flex;align-items:center;gap:8px}
.cv{padding:10px 14px;font-family:var(--serif);font-size:13.5px;color:var(--t2);line-height:1.65}.cv strong{color:var(--t1)}

/* ══ SVG CANVAS + TOOLTIP ══ */
.av-canvas{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);padding:18px;margin:16px 0;overflow:hidden}
.av-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;margin-bottom:14px;text-align:center}
.svg-hotspot{cursor:pointer}
.svg-tooltip{position:fixed;z-index:9999;background:var(--card);border:1px solid var(--bd-am);border-radius:var(--r3);padding:10px 14px;max-width:280px;pointer-events:none;box-shadow:0 8px 32px rgba(0,0,0,.5);transition:opacity .15s;opacity:0}
.svg-tooltip.show{opacity:1}
.svg-tt-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;margin-bottom:5px}
.svg-tt-body{font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.65}.svg-tt-body strong{color:var(--t1)}

/* ══ COMPARE TABLE ══ */
.cmp{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0;border:1px solid var(--bdm);border-radius:var(--r3);overflow:hidden;margin:14px 0}
.cmp-cell{padding:12px 14px;border-right:1px solid var(--bd);border-bottom:1px solid var(--bd);font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.6}
.cmp-cell:nth-child(3n){border-right:none}.cmp-cell:nth-last-child(-n+3){border-bottom:none}
.cmp-hd{background:var(--dim-am);font-family:var(--display);font-size:10px;font-weight:700;color:var(--amber-l);letter-spacing:1px;text-transform:uppercase;text-align:center}
.cmp-cell strong{color:var(--t1)}.cmp-cell em{color:var(--amber-l);font-style:normal;font-weight:600}

/* ══ FLASHCARDS ══ */
.fc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin:16px 0}
.fc{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);min-height:180px;cursor:pointer;perspective:800px;transition:transform .2s}
.fc:hover{transform:translateY(-4px);box-shadow:0 8px 24px rgba(218,165,32,.1)}
.fc-inner{position:relative;width:100%;height:100%;min-height:180px;transition:transform .5s;transform-style:preserve-3d}
.fc.flipped .fc-inner{transform:rotateY(180deg)}
.fc-front,.fc-back{position:absolute;inset:0;backface-visibility:hidden;border-radius:var(--r3);padding:20px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.fc-front{background:linear-gradient(135deg,rgba(218,165,32,.1),rgba(218,165,32,.03))}
.fc-back{background:linear-gradient(135deg,rgba(39,174,96,.1),rgba(39,174,96,.03));transform:rotateY(180deg)}
.fc-emoji{font-size:28px;margin-bottom:10px}
.fc-term{font-family:var(--display);font-size:15px;font-weight:700;color:var(--amber-l);margin-bottom:6px}
.fc-hint{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase}
.fc-def{font-family:var(--serif);font-size:13.5px;color:var(--t1);line-height:1.7}
.fc-author{font-family:var(--mono);font-size:10px;color:var(--green);margin-top:8px;font-weight:600}

/* ══ TIMELINE ══ */
.tl{position:relative;padding:20px 0 20px 40px;margin:16px 0}
.tl::before{content:'';position:absolute;left:16px;top:0;bottom:0;width:2px;background:linear-gradient(180deg,var(--amber-d),var(--amber),var(--honey),var(--amber-d));border-radius:1px}
.tl-item{position:relative;margin-bottom:20px;animation:fadeUp .3s ease both}
.tl-dot{position:absolute;left:-32px;top:6px;width:14px;height:14px;border-radius:50%;border:2px solid var(--amber);background:var(--bg);transition:all .2s;z-index:1}
.tl-item:hover .tl-dot{background:var(--amber);box-shadow:0 0 12px rgba(218,165,32,.5)}
.tl-year{font-family:var(--mono);font-size:10px;color:var(--amber);font-weight:700;margin-bottom:4px;letter-spacing:1px}
.tl-name{font-family:var(--display);font-size:14px;font-weight:700;color:var(--t1);margin-bottom:4px}
.tl-desc{font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.65}
.tl-tag{font-family:var(--mono);font-size:9px;padding:2px 8px;border-radius:3px;display:inline-block;margin-top:6px;border:1px solid}

/* ══ SCENARIO BUILDER ══ */
.scenario-box{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:16px 0}
.sc-hd{padding:14px 18px;border-bottom:1px solid var(--bd);background:var(--dim-am)}
.sc-hd-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase}
.sc-hd-sub{font-family:var(--mono);font-size:10px;color:var(--t3)}
.sc-body{padding:18px}
.sc-text{font-family:var(--serif);font-size:15px;color:var(--t1);line-height:1.8;margin-bottom:16px;padding:14px;background:rgba(218,165,32,.04);border-radius:var(--r2);border-left:3px solid var(--amber)}
.sc-q{font-family:var(--serif);font-size:14px;font-weight:600;color:var(--cream);margin-bottom:12px}
.sc-opts{display:flex;flex-direction:column;gap:6px}
.sc-opt{padding:10px 16px;border:1.5px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--serif);font-size:13.5px;cursor:pointer;transition:all .15s;text-align:left}
.sc-opt:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}
.sc-opt.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}
.sc-opt.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}
.sc-opt.dis{cursor:default;pointer-events:none}
.sc-fb{font-family:var(--serif);font-size:13px;line-height:1.7;margin-top:12px;padding:12px;border-radius:var(--r2);display:none}
.sc-fb.show{display:block;animation:fadeIn .2s ease}
.sc-fb.ok{background:var(--dim-g);color:var(--green);border:1px solid var(--bd-g)}
.sc-fb.ng{background:var(--dim-r);color:var(--red);border:1px solid var(--bd-r)}
.sc-nav{display:flex;justify-content:center;margin-top:14px}
.sc-next{padding:8px 20px;border:1px solid var(--bd-am);background:var(--dim-am);color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:11px;font-weight:700;cursor:pointer;display:none}
.sc-next:hover{background:var(--amber);color:#0C0A04}
.sc-counter{font-family:var(--mono);font-size:10px;color:var(--t3);text-align:center;margin-top:8px}

/* ══ CHECKPOINT ══ */
.cp-wrap{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:20px 0}
.cp-hd{padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;justify-content:space-between;align-items:center}
.cp-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase}
.cp-pct{font-family:var(--mono);font-size:11px;color:var(--amber-l);font-weight:700}
.cp-body{padding:14px 18px}
.cp-item{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:var(--r2);cursor:pointer;transition:all .15s;margin-bottom:4px}
.cp-item:hover{background:var(--hov)}
.cp-check{width:20px;height:20px;border:2px solid var(--bdm);border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;transition:all .2s;font-size:11px;color:transparent}
.cp-item.done .cp-check{background:var(--green);border-color:var(--green);color:#fff}
.cp-label{font-family:var(--serif);font-size:13px;color:var(--t2);transition:color .15s}
.cp-item.done .cp-label{color:var(--green);text-decoration:line-through;text-decoration-color:rgba(39,174,96,.3)}
.cp-footer{padding:10px 18px;border-top:1px solid var(--bd);display:flex;justify-content:space-between;align-items:center}
.cp-footer-txt{font-family:var(--mono);font-size:10px;color:var(--t3)}
.cp-bar{height:4px;background:var(--bd);border-radius:2px;flex:1;margin-left:14px;overflow:hidden}
.cp-bar-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--green));border-radius:2px;transition:width .4s}

/* ══ SCORE HISTORY ══ */
.qh-wrap{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:14px 18px;margin:16px 0}
.qh-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center}
.qh-clear{font-family:var(--mono);font-size:9px;color:var(--t3);cursor:pointer;padding:2px 8px;border:1px solid var(--bd);border-radius:3px}
.qh-clear:hover{color:var(--red);border-color:var(--bd-r)}
.qh-row{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.qh-date{font-family:var(--mono);font-size:10px;color:var(--t3);min-width:80px}
.qh-bar-wrap{flex:1;height:6px;background:var(--bd);border-radius:3px;overflow:hidden}
.qh-bar{height:100%;border-radius:3px;transition:width .3s}
.qh-bar.great{background:var(--green)}.qh-bar.good{background:var(--amber)}.qh-bar.poor{background:var(--red)}
.qh-pct{font-family:var(--mono);font-size:10px;font-weight:700;min-width:40px;text-align:right}
.qh-pct.great{color:var(--green)}.qh-pct.good{color:var(--amber)}.qh-pct.poor{color:var(--red)}
.qh-empty{font-family:var(--serif);font-size:12px;color:var(--t3);font-style:italic}

/* ══ QUIZ / DRILL / MATCH (same as v1) ══ */
.qb{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:18px;margin-bottom:12px;animation:fadeUp .3s ease both;transition:border-color .15s}.qb:hover{border-color:var(--bd-am)}
.qm{font-family:var(--mono);font-size:9px;color:var(--t3);margin-bottom:8px;text-transform:uppercase;letter-spacing:.5px}
.qq{font-family:var(--serif);font-size:15.5px;font-weight:600;color:var(--t1);margin-bottom:13px;line-height:1.55}
.qb-opts{display:flex;flex-direction:column;gap:6px;margin-bottom:6px}
.qo{padding:9px 14px;border:1px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--serif);font-size:13.5px;cursor:pointer;transition:all .13s;display:flex;align-items:center;gap:12px;text-align:left;width:100%}
.qo-num{font-family:var(--mono);font-size:10px;font-weight:700;color:var(--t3);background:var(--sur);border:1px solid var(--bdm);border-radius:var(--r1);width:22px;height:22px;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .13s}
.qo:hover:not(.dis) .qo-num{border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}
.qo.ok .qo-num{background:var(--green);border-color:var(--green);color:#0C0A04}
.qo.ng .qo-num{background:var(--red);border-color:var(--red);color:#fff}
.qo:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}
.qo.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}
.qo.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}
.qo.dis{cursor:default;pointer-events:none}
.qe{display:none;margin-top:9px;font-family:var(--serif);font-size:13px;line-height:1.75}
.qe.show{display:block;animation:fadeIn .2s ease}.qe-ok{color:var(--green)}.qe-no{color:var(--red)}
.score-box{display:none;text-align:center;padding:40px 24px;background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);margin-top:16px}
.score-box.show{display:block;animation:fadeUp .4s ease}
.score-num{font-family:var(--display);font-size:60px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey),var(--cream));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.score-lbl{font-family:var(--serif);font-size:15px;color:var(--t2);margin-top:10px}
.score-btns{display:flex;gap:8px;justify-content:center;margin-top:16px;flex-wrap:wrap}
.quiz-prog-bar{height:3px;background:var(--bd);border-radius:2px;overflow:hidden;margin-bottom:16px}
.quiz-prog-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .4s;animation:shimmer 2s linear infinite}
.quiz-prog-label{font-family:var(--mono);font-size:10px;color:var(--t3);margin-bottom:6px;display:flex;justify-content:space-between}
.quiz-prog-label span{color:var(--amber-l);font-weight:700}
.retry-banner{display:none;background:var(--dim-am);border:1px solid var(--bd-am);border-radius:var(--r3);padding:12px 18px;margin-top:12px;text-align:center}
.retry-banner.show{display:block;animation:fadeIn .2s ease}
.retry-banner-txt{font-family:var(--serif);font-size:13px;color:var(--amber-l);margin-bottom:8px}
.drill-wrap{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden}
.drill-hd{padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between}
.drill-lvl{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;text-transform:uppercase}
.drill-lvl.easy{color:var(--green)}.drill-lvl.med{color:var(--amber)}.drill-lvl.hard{color:var(--red)}
.scn-prog{height:3px;background:var(--bd);border-radius:2px;overflow:hidden;margin-bottom:10px}.scn-prog-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--honey));transition:width .4s;border-radius:2px}.drill-prog{font-family:var(--mono);font-size:10px;color:var(--t3)}
.drill-body{padding:20px 18px}
.drill-q{font-family:var(--serif);font-size:16px;font-weight:600;color:var(--t1);margin-bottom:18px;line-height:1.55;text-align:center}
.drill-opts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:14px}
.drill-opt{padding:10px 22px;border:1.5px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--serif);font-size:14px;cursor:pointer;transition:all .14s}
.drill-opt:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}
.drill-opt.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}
.drill-opt.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}
.drill-opt.dis{cursor:default;pointer-events:none}
.drill-fb{text-align:center;font-family:var(--serif);font-size:13.5px;color:var(--t2);min-height:22px;margin-bottom:6px;line-height:1.6}
.drill-fb.ok{color:var(--green)}.drill-fb.ng{color:var(--red)}
.drill-next{padding:8px 20px;border:1px solid var(--bd-am);background:var(--dim-am);color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:11px;font-weight:700;cursor:pointer;display:none;margin:10px auto 0}
.drill-next:hover{background:var(--amber);color:#0C0A04}
.drill-bar{height:4px;background:var(--bd);border-radius:2px;margin:14px 0 0;overflow:hidden}
.drill-bar-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .4s;animation:shimmer 2s linear infinite}
.drill-timer{font-family:var(--mono);font-size:12px;color:var(--amber-l);font-weight:700}
.match-game{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:16px 0}
.mg-head{padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between}
.mg-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase}
.match-timer{font-family:var(--mono);font-size:11px;color:var(--amber-l);font-weight:700;padding:2px 8px;background:var(--dim-am);border:1px solid var(--bd-am);border-radius:3px}.mg-score{font-family:var(--mono);font-size:10.5px;color:var(--t3)}
.mg-body{padding:18px}
.mg-cols{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.mg-col-lbl{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid var(--bd)}
.mg-items{display:flex;flex-direction:column;gap:6px}
.match-btn{padding:9px 14px;background:var(--inp);border:1.5px solid var(--bdm);border-radius:var(--r2);font-family:var(--serif);font-size:13px;color:var(--t2);cursor:pointer;transition:all .15s;text-align:left;width:100%}
.match-btn:hover:not(.matched):not(.sel){border-color:var(--bd-am);color:var(--amber-l)}
.match-btn.sel{border-color:var(--amber);background:var(--dim-am);color:var(--amber-l);box-shadow:0 0 12px rgba(218,165,32,.15)}
.match-btn.matched{border-color:var(--bd-g);background:var(--dim-g);color:var(--green);cursor:default;pointer-events:none}
.match-btn.wrong{border-color:var(--bd-r);background:var(--dim-r);color:var(--red);animation:shake .3s ease}
.mg-fb{text-align:center;font-family:var(--serif);font-size:13px;color:var(--t2);margin-top:12px;min-height:22px}
.mg-reset{display:none;margin:10px auto 0;padding:7px 18px;border:1px solid var(--bd-am);background:var(--dim-am);color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:10.5px;cursor:pointer}
.mg-reset:hover{background:var(--amber);color:#0C0A04}

/* ══ NAV / CTA ══ */
.nav-row{display:flex;justify-content:space-between;align-items:center;margin-top:32px;padding-top:20px;border-top:1px solid var(--bd)}
.nb{display:inline-flex;align-items:center;gap:6px;font-family:var(--mono);font-size:11px;color:var(--t2);cursor:pointer;padding:9px 14px;border:1px solid var(--bdm);border-radius:var(--r2);background:transparent;transition:all .15s}
.nb:hover{color:var(--t1);background:var(--card);border-color:var(--bdl)}
.nb.primary{background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;border-color:transparent;font-weight:700;box-shadow:0 3px 16px rgba(218,165,32,.24)}
.nb.primary:hover{opacity:.88;transform:translateY(-1px)}
.nb.off{opacity:.2;pointer-events:none}

/* ══ CONFETTI ══ */
.confetti-piece{position:fixed;top:-10px;z-index:9999;pointer-events:none;animation:confettiFall linear forwards}

/* ══ FLASHCARD TRACKER ══ */
.fc-controls{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:14px}
.fc-btn{padding:6px 14px;border:1px solid var(--bdm);background:transparent;color:var(--t2);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:600;cursor:pointer;transition:all .15s}
.fc-btn:hover{border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}
.fc-btn.active{background:var(--dim-am);border-color:var(--bd-am);color:var(--amber-l)}
.fc-stats{margin-left:auto;font-family:var(--mono);font-size:10px;color:var(--t3);display:flex;gap:12px}
.fc-stats span{font-weight:700}
.fc-stats .fc-knew{color:var(--green)}.fc-stats .fc-didnt{color:var(--red)}
.fc-rate-row{display:flex;gap:8px;justify-content:center;margin-top:10px}
.fc-rate{padding:6px 16px;border:1.5px solid var(--bdm);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s}
.fc-rate.knew{color:var(--green);border-color:var(--bd-g)}.fc-rate.knew:hover{background:var(--dim-g)}
.fc-rate.didnt{color:var(--red);border-color:var(--bd-r)}.fc-rate.didnt:hover{background:var(--dim-r)}
.fc-rate.rated{opacity:.4;pointer-events:none}
.fc-done{text-align:center;padding:28px;background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);margin-top:16px;display:none}
.fc-done.show{display:block;animation:fadeUp .3s ease}
.fc-done-num{font-family:var(--display);font-size:48px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.fc-done-txt{font-family:var(--serif);font-size:14px;color:var(--t2);margin-top:8px}

/* ══ PERSPEKTIVE MINI-GAME ══ */
.pg-wrap{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:16px 0}
.pg-hd{padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between}
.pg-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase}
.pg-score{font-family:var(--mono);font-size:10.5px;color:var(--t3)}
.pg-body{padding:18px}
.pg-example{font-family:var(--serif);font-size:15px;font-weight:600;color:var(--t1);text-align:center;margin-bottom:16px;line-height:1.6;padding:14px;background:rgba(218,165,32,.04);border-radius:var(--r2);border-left:3px solid var(--amber);text-align:left}
.pg-opts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:12px}
.pg-opt{padding:10px 24px;border:1.5px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--display);font-size:12px;font-weight:600;cursor:pointer;transition:all .15s;display:flex;align-items:center;gap:8px}
.pg-opt:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}
.pg-opt.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}
.pg-opt.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}
.pg-opt.dis{cursor:default;pointer-events:none}
.pg-fb{text-align:center;font-family:var(--serif);font-size:13px;color:var(--t2);min-height:20px;line-height:1.6;margin-bottom:8px}
.pg-fb.ok{color:var(--green)}.pg-fb.ng{color:var(--red)}
.pg-next{padding:8px 20px;border:1px solid var(--bd-am);background:var(--dim-am);color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:11px;font-weight:700;cursor:pointer;display:none;margin:8px auto 0}
.pg-next:hover{background:var(--amber);color:#0C0A04}
.pg-bar{height:4px;background:var(--bd);border-radius:2px;margin:14px 0 0;overflow:hidden}
.pg-bar-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .4s;animation:shimmer 2s linear infinite}

/* ══ MATURSKI PRIMJERI ══ */
.mat-ex{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:16px 0}
.mat-ex-hd{padding:13px 18px;border-bottom:1px solid var(--bd);background:var(--dim-am)}
.mat-ex-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase}
.mat-ex-type{font-family:var(--mono);font-size:10px;color:var(--t3)}
.mat-ex-body{padding:18px}
.mat-ex-q{font-family:var(--serif);font-size:14.5px;font-weight:600;color:var(--t1);line-height:1.7;margin-bottom:14px}
.mat-ex-opts{display:flex;flex-direction:column;gap:5px;margin-bottom:12px}
.mat-ex-opt{padding:8px 14px;border-radius:var(--r2);font-family:var(--serif);font-size:13px;color:var(--t2);display:flex;align-items:center;gap:10px;background:var(--inp);border:1px solid var(--bd)}
.mat-ex-opt.correct{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}
.mat-ex-opt .opt-letter{font-family:var(--mono);font-size:10px;font-weight:700;min-width:18px}
.mat-ex-reveal{padding:6px 16px;border:1px solid var(--bd-am);background:transparent;color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s}
.mat-ex-reveal:hover{background:var(--dim-am)}
.mat-ex-analysis{display:none;margin-top:12px;padding:14px;background:rgba(39,174,96,.06);border:1px solid var(--bd-g);border-radius:var(--r2)}
.mat-ex-analysis.show{display:block;animation:fadeIn .2s ease}
.mat-ex-analysis-title{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2px;color:var(--green);text-transform:uppercase;margin-bottom:6px}
.mat-ex-analysis-txt{font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.75}
.mat-ex-analysis-txt strong{color:var(--green)}

/* ══ RESPONSIVE ══ */
@media(max-width:900px){.content-wrap{padding:26px 22px 80px}}
@media(max-width:720px){
  .sidebar{display:none;position:fixed;z-index:160;height:100vh;transform:translateX(-100%);transition:transform .25s}
  .sidebar.mobile-open{display:flex;transform:translateX(0)}.sb-hamburger{display:flex}
  .content-wrap{padding:20px 16px 80px}.hero{padding:24px 20px}.hero-title{font-size:22px}
  .tabs-wrap{margin:0 -16px;padding-left:16px;padding-right:16px}
  .tabs-wrap::after{right:16px}.tabs-wrap::before{left:16px}
  .cmp{grid-template-columns:1fr}.sg{grid-template-columns:1fr 1fr}
  .cr{grid-template-columns:1fr}.ck{border-right:none;border-bottom:1px solid var(--bd)}
  .tabs{width:100%;max-width:100%}.tab{flex:0 0 auto;font-size:10px;padding:7px 11px}
  .mg-cols{grid-template-columns:1fr;gap:12px}.fc-grid{grid-template-columns:1fr}
  .scroll-top{bottom:16px;right:16px;width:36px;height:36px;font-size:14px}
}
@media(max-width:480px){.sg{grid-template-columns:1fr}}

/* ══ SCROLL TO TOP ══ */
.scroll-top{position:fixed;bottom:24px;right:24px;width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,var(--amber-d),var(--amber));color:#0C0A04;border:none;font-size:16px;cursor:pointer;z-index:100;display:none;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(218,165,32,.35);transition:all .2s}
.scroll-top:hover{transform:translateY(-3px);box-shadow:0 8px 28px rgba(218,165,32,.45)}
.scroll-top.show{display:flex}

/* ══ TAB BADGES ══ */
.tab-badge{position:absolute;top:-3px;right:-3px;width:14px;height:14px;border-radius:50%;background:var(--green);border:2px solid var(--sur);display:none;align-items:center;justify-content:center;font-size:7px;color:#fff;font-weight:700}
.tab.completed .tab-badge{display:flex}
.tab{position:relative}

/* ══ MATCH DIFFICULTY ══ */
.mg-diff{display:flex;gap:6px;margin-bottom:14px;align-items:center;flex-wrap:wrap}
.mg-diff-lbl{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-right:4px}
.mg-diff-btn{padding:4px 14px;border:1px solid var(--bdm);background:transparent;color:var(--t2);border-radius:var(--r1);font-family:var(--mono);font-size:10px;font-weight:600;cursor:pointer;transition:all .15s}
.mg-diff-btn:hover{border-color:var(--bd-am);color:var(--amber-l)}
.mg-diff-btn.active{background:var(--dim-am);border-color:var(--bd-am);color:var(--amber-l)}

/* ══ DRILL BEST TIME ══ */
.drill-best{font-family:var(--mono);font-size:10px;color:var(--t3);text-align:center;margin-top:8px}
.drill-best span{color:var(--amber-l);font-weight:700}
.drill-wrong-badge{display:inline-flex;align-items:center;padding:2px 8px;background:var(--dim-r);border:1px solid var(--bd-r);color:var(--red);border-radius:3px;font-family:var(--mono);font-size:9px;font-weight:700}.drill-retry-wrong{padding:6px 16px;border:1px solid var(--bd-r);background:transparent;color:var(--red);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s;display:none;margin:8px auto 0}
.drill-retry-wrong:hover{background:var(--dim-r)}

/* ══ CP RESET ══ */
.cp-reset{font-family:var(--mono);font-size:9px;color:var(--t3);cursor:pointer;padding:2px 8px;border:1px solid var(--bd);border-radius:3px;background:transparent;transition:all .15s}
.cp-reset:hover{color:var(--red);border-color:var(--bd-r)}

/* ══ MOBILE SCROLL HINT ══ */
.scroll-hint{position:relative}
.scroll-hint::after{content:'← scrollaj →';position:absolute;bottom:-18px;left:50%;transform:translateX(-50%);font-family:var(--mono);font-size:8px;color:var(--t3);letter-spacing:1px;display:none;white-space:nowrap}
@media(max-width:720px){.scroll-hint::after{display:block}}

/* ══ READING TIME BADGE ══ */
.read-time{display:inline-flex;align-items:center;gap:5px;font-family:var(--mono);font-size:9px;color:var(--t3);padding:3px 8px;border:1px solid var(--bd);border-radius:10px;margin-left:8px;letter-spacing:.5px}

/* ══ PRINT BUTTON ══ */
.print-btn{padding:5px 14px;border:1px solid var(--bd-am);background:transparent;color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:9px;font-weight:600;cursor:pointer;transition:all .15s;letter-spacing:.5px;display:inline-flex;align-items:center;gap:5px}
.print-btn:hover{background:var(--dim-am)}

/* ══ COMBINED PROGRESS RING ══ */
.hero-ring{position:relative;width:52px;height:52px;flex-shrink:0}
.hero-ring svg{transform:rotate(-90deg)}
.hero-ring-text{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:11px;font-weight:700;color:var(--amber-l)}

/* ══ PRINT HIDDEN HEADER ══ */
.print-header{display:none}

/* ══ DISCERE BANNER ══ */
.discere-banner{background:linear-gradient(135deg,rgba(233,180,70,.08),rgba(233,180,70,.02));border:1.5px solid rgba(233,180,70,.22);border-radius:var(--r4);padding:18px 22px;margin:20px 0;display:flex;align-items:center;gap:16px;position:relative;overflow:hidden;transition:border-color .2s}
.discere-banner:hover{border-color:rgba(233,180,70,.4)}
.discere-banner::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,#DAA520,#f5d170)}
.discere-logo{width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:20px;font-weight:900;color:#120900;flex-shrink:0;box-shadow:0 4px 16px rgba(233,180,70,.25)}
.discere-body{flex:1;min-width:0}
.discere-tag{display:inline-flex;align-items:center;gap:4px;font-family:var(--mono);font-size:8px;font-weight:700;letter-spacing:2px;color:#DAA520;text-transform:uppercase;margin-bottom:5px}
.discere-title{font-family:var(--serif);font-size:14px;color:var(--t1);font-weight:600;line-height:1.5;margin-bottom:3px}
.discere-sub{font-family:var(--mono);font-size:10px;color:var(--t3);line-height:1.5}
.discere-cta{padding:9px 20px;background:linear-gradient(135deg,#DAA520,#f5d170);color:#120900;border:none;border-radius:var(--r2);font-family:var(--display);font-size:10px;font-weight:700;letter-spacing:1px;cursor:pointer;text-decoration:none;white-space:nowrap;box-shadow:0 3px 14px rgba(233,180,70,.25);transition:all .15s;text-transform:uppercase;flex-shrink:0;display:inline-flex;align-items:center;gap:5px}
.discere-cta:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(233,180,70,.35)}
.discere-mini{background:rgba(233,180,70,.06);border:1px solid rgba(233,180,70,.18);border-radius:var(--r3);padding:11px 14px;margin:12px 0;display:flex;align-items:center;gap:10px;font-family:var(--serif);font-size:12px;color:var(--t2)}
.discere-mini strong{color:#DAA520}
.discere-mini a{color:#f5d170;text-decoration:none;font-weight:700;margin-left:auto;font-family:var(--mono);font-size:10px;white-space:nowrap}
.discere-mini a:hover{text-decoration:underline}
@media(max-width:720px){.discere-banner{flex-direction:column;text-align:center;gap:12px}.discere-cta{width:100%;justify-content:center}}

/* ══ MODAL (feedback) v1 ══ */
.modal-backdrop{position:fixed;inset:0;background:rgba(15,10,4,.82);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);z-index:300;display:none;align-items:center;justify-content:center;padding:20px}
.modal-backdrop.show{display:flex;animation:fadeIn .2s ease}
.modal{max-width:460px;width:100%;background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);padding:32px 30px;position:relative;box-shadow:0 30px 80px rgba(0,0,0,.5);animation:fadeUp .3s ease;max-height:92vh;overflow-y:auto}
.modal::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,var(--amber-d),var(--amber),var(--honey),transparent);border-radius:var(--r4) var(--r4) 0 0}
.modal-close{position:absolute;top:14px;right:14px;width:30px;height:30px;border:none;background:transparent;color:var(--t3);cursor:pointer;font-size:18px;display:flex;align-items:center;justify-content:center;border-radius:50%;transition:all .15s}
.modal-close:hover{background:var(--hov);color:var(--t1)}
.modal-ico{width:52px;height:52px;border-radius:var(--r3);background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));display:flex;align-items:center;justify-content:center;font-size:26px;margin-bottom:16px;box-shadow:0 4px 18px rgba(218,165,32,.22)}
.modal-eye{font-family:var(--display);font-size:9.5px;letter-spacing:2.5px;text-transform:uppercase;color:var(--amber);margin-bottom:6px;font-weight:700}
.modal-title{font-family:var(--display);font-size:22px;font-weight:700;color:var(--t1);letter-spacing:.3px;line-height:1.2;margin-bottom:10px}
.modal-desc{font-family:var(--serif);font-size:14.5px;color:var(--t2);line-height:1.6;margin-bottom:20px}
.modal-msg{padding:10px 14px;border-radius:var(--r2);font-family:var(--serif);font-size:13.5px;text-align:center;margin-bottom:12px;display:none}
.modal-msg.show{display:block}
.modal-msg.success{background:var(--dim-g);color:var(--green);border:1px solid var(--bd-g)}
.modal-msg.error{background:var(--dim-r);color:var(--red);border:1px solid var(--bd-r)}
.modal-submit{padding:12px 20px;background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;border:none;border-radius:var(--r2);font-family:var(--display);font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;cursor:pointer;transition:all .15s}
.modal-submit:hover:not(:disabled){filter:brightness(1.08);transform:translateY(-1px)}
.modal-submit:disabled{opacity:.6;cursor:not-allowed;transform:none}
.modal-small{font-family:var(--mono);font-size:10px;color:var(--t3);letter-spacing:.3px;text-align:center}
.modal-input{width:100%;padding:12px 14px;background:var(--inp);border:1px solid var(--bdm);border-radius:var(--r2);color:var(--t1);font-family:var(--serif);font-size:14px;outline:none;transition:border-color .2s;box-sizing:border-box}
.modal-input:focus{border-color:var(--bd-am)}
.fb-form{display:flex;flex-direction:column;gap:0}
.fb-label{font-family:var(--mono);font-size:10px;letter-spacing:1.2px;color:var(--t3);text-transform:uppercase;margin-top:14px;margin-bottom:6px;font-weight:700}
.fb-req{color:var(--red)}
.fb-hint{font-family:var(--serif);font-size:11.5px;text-transform:none;letter-spacing:.3px;color:var(--t3);font-weight:400;font-style:italic;margin-left:4px}
.fb-types{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:2px}
.fb-type-opt{display:flex;align-items:center;gap:7px;padding:9px 11px;background:var(--inp);border:1px solid var(--bdm);border-radius:var(--r2);cursor:pointer;font-family:var(--serif);font-size:13px;color:var(--t2);transition:all .15s}
.fb-type-opt:hover{border-color:var(--bd-am);color:var(--t1)}
.fb-type-opt input{accent-color:var(--amber)}
.fb-type-opt:has(input:checked){background:var(--dim-am);border-color:var(--bd-am);color:var(--amber-l)}
.fb-textarea{width:100%;padding:11px 14px;background:var(--inp);border:1px solid var(--bdm);border-radius:var(--r2);color:var(--t1);font-family:var(--serif);font-size:14px;outline:none;transition:border-color .2s;resize:vertical;min-height:100px;line-height:1.5;box-sizing:border-box}
.fb-textarea:focus{border-color:var(--bd-am)}
.fb-counter{text-align:right;font-family:var(--mono);font-size:10px;color:var(--t3);margin-top:4px;letter-spacing:.3px}
@media(max-width:560px){.fb-types{grid-template-columns:1fr}.modal{padding:24px 20px}}
/* Floating feedback button (always-visible trigger) */
.fb-float{position:fixed;right:16px;bottom:76px;z-index:140;width:42px;height:42px;border-radius:50%;background:var(--card);border:1px solid var(--bd-am);color:var(--amber-l);font-size:18px;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 18px rgba(0,0,0,.3);transition:all .15s}
.fb-float:hover{background:var(--dim-am);transform:translateY(-2px);box-shadow:0 8px 24px rgba(218,165,32,.25)}
@media print{.fb-float,.modal-backdrop{display:none!important}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}

/* ══ COUNTDOWN BANNER (playbook P5.2) ══ */
.countdown{display:flex;align-items:center;gap:14px;padding:14px 18px;background:linear-gradient(135deg,rgba(192,57,43,.08),rgba(192,57,43,.02));border:1px solid var(--bd-r);border-radius:var(--r3);margin:18px 0;position:relative;overflow:hidden}
.countdown::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--red)}
.cd-ico{font-size:24px;flex-shrink:0}
.cd-body{flex:1;min-width:0}
.cd-label{font-family:var(--mono);font-size:9.5px;letter-spacing:2px;color:var(--red);text-transform:uppercase;margin-bottom:2px;font-weight:700}
.cd-main{font-family:var(--display);font-size:18px;font-weight:700;color:var(--t1);letter-spacing:.3px}
.cd-main b{color:var(--red);font-size:24px;margin-right:4px}
.cd-sub{font-family:var(--serif);font-size:12.5px;color:var(--t2);margin-top:2px;line-height:1.4}
@media(max-width:560px){.countdown{padding:12px 14px}.cd-main{font-size:15px}.cd-main b{font-size:20px}.cd-sub{font-size:12px}}
/* ══ SOFT HINT — informativno ══ */
.soft-hint{display:flex;align-items:center;gap:10px;padding:10px 14px;background:rgba(218,165,32,.06);border:1px solid var(--bd-am);border-left:3px solid var(--amber);border-radius:var(--r2);margin:14px 0;font-family:var(--serif);font-size:13.5px;color:var(--t2);line-height:1.5}
.soft-hint-ico{font-size:16px;flex-shrink:0}
.soft-hint-body{flex:1}
.soft-hint b{color:var(--amber-l)}
/* ══ AUTHORITY BOX — NCVVO legitimizacija ══ */
.auth-box{display:flex;gap:14px;padding:16px 18px;background:linear-gradient(135deg,rgba(39,174,96,.04),rgba(41,128,185,.04));border:1px solid var(--bd-g);border-left:3px solid var(--green);border-radius:var(--r3);margin:22px 0}
.auth-ico{font-size:26px;flex-shrink:0}
.auth-body{flex:1;min-width:0}
.auth-ttl{font-family:var(--display);font-size:12px;font-weight:700;color:var(--green);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:6px}
.auth-txt{font-family:var(--serif);font-size:13.5px;color:var(--t2);line-height:1.55;margin-bottom:10px}
.auth-txt strong{color:var(--t1)}
.auth-link{display:inline-block;font-family:var(--mono);font-size:10.5px;color:var(--green);text-decoration:none;padding:5px 11px;border:1px solid var(--bd-g);border-radius:var(--r1);letter-spacing:.5px;font-weight:600;transition:all .15s}
.auth-link:hover{background:var(--dim-g);transform:translateX(2px)}
.auth-links{display:flex;gap:8px;flex-wrap:wrap}
@media(max-width:560px){.auth-box{flex-direction:column;gap:8px}.auth-txt{font-size:13px}.auth-links{flex-direction:column}.auth-link{text-align:center}}

/* ══════════════════════════════════════════════════════════ */
/* ══ MONETIZATION LAYER — .pro-* scope                      ══ */
/* ══ Samostalan modul: ako promijenimo pitch, mijenjamo OVDJE ══ */
/* ══════════════════════════════════════════════════════════ */

/* Premium Card — glavni upsell touchpoint (1 po skripti) */
.pro-card{position:relative;background:linear-gradient(180deg,#1a1408 0%,#0F0C04 100%);border:1px solid rgba(218,165,32,.35);border-radius:14px;padding:20px 22px 22px;margin:22px 0;overflow:hidden;transition:transform .2s ease,box-shadow .2s ease}
.pro-card:hover{transform:translateY(-1px);box-shadow:0 12px 32px rgba(218,165,32,.12)}
.pro-card::before{content:'';position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent 15%,#DAA520 50%,transparent 85%)}
.pro-card::after{content:'';position:absolute;top:-40px;right:-40px;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle,rgba(218,165,32,.08) 0%,transparent 70%);pointer-events:none}
.pro-header{display:flex;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap}
.pro-badge{display:inline-flex;align-items:center;gap:5px;padding:3px 9px;background:linear-gradient(135deg,#DAA520,#F0C040);color:#1a1408;font-family:var(--display);font-size:9.5px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;border-radius:4px;flex-shrink:0}
.pro-badge-dot{width:5px;height:5px;border-radius:50%;background:#1a1408}
.pro-eyebrow{font-family:var(--mono);font-size:10px;letter-spacing:1.5px;color:#DAA520;font-weight:700;text-transform:uppercase}
.pro-title{font-family:var(--serif);font-size:16px;color:#F5E6C8;font-weight:600;line-height:1.4;margin-bottom:5px;position:relative;z-index:1}
.pro-title b{color:#F0C040}
.pro-sub{font-family:var(--serif);font-size:13px;color:#A89860;line-height:1.6;margin-bottom:16px;position:relative;z-index:1}
.pro-cta-row{display:flex;align-items:center;gap:14px;flex-wrap:wrap;position:relative;z-index:1}
.pro-cta{display:inline-flex;align-items:center;gap:6px;padding:9px 18px;background:linear-gradient(135deg,#DAA520,#F0C040);color:#1a1408;border-radius:8px;font-family:var(--display);font-size:11.5px;font-weight:700;letter-spacing:.4px;text-decoration:none;border:none;cursor:pointer;transition:all .15s;text-transform:uppercase}
.pro-cta:hover{filter:brightness(1.08);box-shadow:0 6px 16px rgba(218,165,32,.35);transform:translateY(-1px)}
.pro-cta-sec{font-family:var(--mono);font-size:10.5px;letter-spacing:.3px;color:#A89860;line-height:1.4}
.pro-cta-sec b{color:#F0C040;font-weight:700}
@media(max-width:560px){.pro-card{padding:16px 16px 18px;margin:18px 0}.pro-title{font-size:15px}.pro-sub{font-size:12.5px}}

/* Subtle Chip — sekundarni upsell (2 po skripti, inline) */
.pro-chip-wrap{display:flex;flex-direction:column;align-items:flex-start;gap:8px;margin:14px 0 18px;padding:4px 0}
.pro-chip-pre{font-family:var(--serif);font-size:13px;color:var(--t2);font-style:italic;line-height:1.5}
.pro-chip{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;background:linear-gradient(135deg,rgba(218,165,32,.1),rgba(240,192,64,.04));border:1px solid rgba(218,165,32,.35);color:var(--amber-l);font-family:var(--display);font-size:10.5px;font-weight:600;letter-spacing:.3px;border-radius:20px;text-decoration:none;transition:all .15s;cursor:pointer;white-space:nowrap}
.pro-chip:hover{background:linear-gradient(135deg,rgba(218,165,32,.18),rgba(240,192,64,.08));border-color:rgba(240,192,64,.55);transform:translateY(-1px);box-shadow:0 4px 10px rgba(218,165,32,.15)}
.pro-chip-ico{width:14px;height:14px;border-radius:50%;background:linear-gradient(135deg,#DAA520,#F0C040);color:#1a1408;display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:900;flex-shrink:0}
@media print{.pro-card,.pro-chip-wrap{display:none!important}}
/* ══════════════════════════════════════════════════════════ */
/* ══ END MONETIZATION LAYER                                 ══ */
/* ══════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════════ */
/* ══ POJMOVNIK TAB 7 — sociologijski rječnik                ══ */
/* ══════════════════════════════════════════════════════════ */
.pojm-tools{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:14px 16px;margin:16px 0 18px}
.pojm-search-row{display:flex;gap:8px;align-items:center;margin-bottom:12px}
.pojm-search{flex:1;padding:11px 14px;background:var(--inp);border:1px solid var(--bdm);border-radius:var(--r2);color:var(--t1);font-family:var(--serif);font-size:14px;outline:none;transition:border-color .18s;box-sizing:border-box}
.pojm-search:focus{border-color:var(--bd-am)}
.pojm-search::placeholder{color:var(--t3);font-style:italic}
.pojm-clear{padding:10px 14px;background:transparent;border:1px solid var(--bdm);color:var(--t3);border-radius:var(--r2);font-family:var(--mono);font-size:11px;font-weight:700;cursor:pointer;transition:all .15s}
.pojm-clear:hover{background:var(--dim-am);color:var(--amber-l);border-color:var(--bd-am)}
.pojm-filters{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}
.pojm-filter{padding:6px 12px;background:transparent;border:1px solid var(--bdm);color:var(--t2);border-radius:20px;font-family:var(--mono);font-size:10.5px;font-weight:600;letter-spacing:.4px;cursor:pointer;transition:all .15s;white-space:nowrap}
.pojm-filter:hover{border-color:var(--bd-am);color:var(--amber-l)}
.pojm-filter.on{background:linear-gradient(135deg,var(--amber-d),var(--amber));color:#0C0A04;border-color:var(--amber);font-weight:700}
.pojm-filter .n{margin-left:4px;opacity:.7;font-weight:500}
.pojm-filter.on .n{opacity:.85}
.pojm-stats{font-family:var(--mono);font-size:10.5px;color:var(--t3);letter-spacing:.3px}
.pojm-stats b{color:var(--amber-l);font-weight:700}
.pojm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;margin-top:12px}
.pojm{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:14px 16px;transition:all .2s ease;position:relative;min-height:98px;display:flex;flex-direction:column}
.pojm:hover{border-color:var(--bd-am);transform:translateY(-2px);box-shadow:0 6px 18px rgba(218,165,32,.12)}
.pojm.hidden{display:none}
.pojm-head{display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px}
.pojm-word{font-family:var(--display);font-size:14.5px;font-weight:700;color:var(--amber-l);letter-spacing:.2px;line-height:1.25;flex:1;min-width:0}
.pojm-chip{flex-shrink:0;font-family:var(--mono);font-size:8.5px;color:var(--t3);padding:3px 8px;background:var(--ele);border:1px solid var(--bd);border-radius:var(--r1);text-decoration:none;letter-spacing:.5px;font-weight:700;transition:all .15s}
.pojm-chip:hover{background:var(--dim-am);color:var(--amber-l);border-color:var(--bd-am)}
.pojm-def{font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.55;flex:1}
.pojm-def b,.pojm-def strong{color:var(--t1);font-weight:600}
.pojm-empty{text-align:center;padding:36px 18px;font-family:var(--serif);color:var(--t3);font-style:italic;font-size:14px;background:var(--sur);border:1px dashed var(--bd);border-radius:var(--r3);margin-top:16px}
.pojm-highlight{background:rgba(218,165,32,.28);color:#F0E0B0;padding:0 2px;border-radius:2px}
@media(max-width:560px){.pojm-grid{grid-template-columns:1fr;gap:10px}.pojm-search-row{flex-direction:column;align-items:stretch}.pojm-clear{width:100%}}
/* ══ END POJMOVNIK ══ */

/* ══ RESTORED CSS — missing class definitions ══ */
.session-summary{display:none;background:linear-gradient(135deg,rgba(218,165,32,.1),rgba(232,184,48,.03));border:1.5px solid var(--bd-am);border-radius:var(--r5);padding:28px 32px;margin:24px 0;text-align:center;position:relative;overflow:hidden}
.ss-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px}
.ss-title{font-family:var(--display);font-size:11px;font-weight:600;letter-spacing:3px;color:var(--amber);text-transform:uppercase;margin-bottom:18px}
.ss-num{font-family:var(--display);font-size:28px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.ss-lbl{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-top:4px}
.ss-stat{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:14px 10px}
.session-summary.show{display:block;animation:fadeUp .4s ease}
/* ══ END RESTORED ══ */
</style>
<style>@media(max-width:560px){.sec-badge,.read-time{white-space:normal;min-width:0;flex-shrink:1}}</style>
<style>@media(max-width:720px){.tabs-wrap{padding-left:58px!important}.sb-hamburger{top:5px;left:8px}.sec-hdr,.slbl,.bc{flex-wrap:wrap}.sec-badge{max-width:100%;overflow-wrap:anywhere}}</style></head>
<body>
<div class="shell">
<div class="sb-hamburger" onclick="toggleSidebar()"><span></span><span></span><span></span></div>
<div class="sb-overlay" id="overlay" onclick="closeSidebar()"></div>
<nav class="sidebar" id="sidebar">
  <div class="sb-brand"><div class="sb-logo">🏛</div><div><div class="sb-name">Maturiraj.hr</div><div class="sb-sub">sociologija</div></div></div>
  <div class="sb-prog-wrap">
    <div class="sb-prog-label"><span>napredak</span><span id="prog-pct">0%</span></div>
    <div class="sb-prog-track"><div class="sb-prog-bar" id="prog-bar" style="width:0%"></div></div>
  </div>
  <div class="sb-era">// 1. Sociološka imaginacija</div>
  <a class="sb-item active" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-01'},'*');return false"><span class="sb-dot"></span>S01 · Sociološki pogled</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-02'},'*');return false"><span class="sb-dot"></span>S02 · Metode istraživanja</a>
  <div class="sb-era">// 2. Pojedinac i društvo</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-03'},'*');return false"><span class="sb-dot"></span>S03 · Razvoj društava</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-04'},'*');return false"><span class="sb-dot"></span>S04 · Kultura i devijantnost</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-05'},'*');return false"><span class="sb-dot"></span>S05 · Socijalizacija i identitet</a>
  <div class="sb-era">// 3. Stratifikacija</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-06'},'*');return false"><span class="sb-dot"></span>S06 · Stratifikacija i pokretljivost</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-07'},'*');return false"><span class="sb-dot"></span>S07 · Siromaštvo i isključenost</a>
  <div class="sb-era">// 4. Institucije</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-08'},'*');return false"><span class="sb-dot"></span>S08 · Obitelj i brak</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-09'},'*');return false"><span class="sb-dot"></span>S09 · Obrazovanje i školstvo</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-10'},'*');return false"><span class="sb-dot"></span>S10 · Religija i ideologija</a>
  <div class="sb-era">// 5. Analiza društva</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-11'},'*');return false"><span class="sb-dot"></span>S11 · Rad i ekonomija</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-12'},'*');return false"><span class="sb-dot"></span>S12 · Društvene promjene</a>
  <div style="padding:10px 14px;margin-top:auto">
    <a href="/discere/sociologija" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:8px;padding:10px 12px;background:rgba(233,180,70,.06);border:1px solid rgba(233,180,70,.18);border-radius:8px;text-decoration:none;transition:border-color .15s" onmouseover="this.style.borderColor='rgba(233,180,70,.4)'" onmouseout="this.style.borderColor='rgba(233,180,70,.18)'">
      <div style="width:22px;height:22px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:11px;font-weight:900;color:#120900;flex-shrink:0">D</div>
      <div style="min-width:0">
        <div style="font-family:var(--display);font-size:9px;font-weight:700;color:#DAA520;letter-spacing:1px">DISCERE</div>
        <div style="font-family:var(--mono);font-size:8px;color:var(--t3);line-height:1.4">Zadaci s matura 2010.–2025.</div>
      </div>
    </a>
  </div>
  <div class="sb-footer">01 / 12 · sociološka imaginacija<br>maturiraj.hr · sociologija · final</div>
</nav>

<main class="main">
<div class="content-wrap">
  <div class="bc"><span>maturiraj.hr</span><span class="bc-sep">/</span><span>sociologija</span><span class="bc-sep">/</span><span class="bc-cur">S01 · Sociološka imaginacija</span></div>

  <div class="hero">
    <div class="hero-orb-a"></div><div class="hero-orb-b"></div>
    <div class="hero-chapter">S01 &nbsp;·&nbsp; Područje 1 &nbsp;·&nbsp; Temelj</div>
    <div class="hero-title">Sociološka<br><span>imaginacija</span></div>
    <div class="hero-sub">Sposobnost da vidiš vezu između osobnog života i društvenih sila koje te oblikuju. Mills, Berger, Durkheim, Weber — sve počinje ovdje.</div>
    <div class="hero-meta">
      <span class="hchip am">⏱ 30 min</span>
      <span class="hchip ho">★ Temelj mature</span>
      <span class="hchip vi">📊 ~8 bodova</span>
    </div>
    <div class="hero-progress-row">
      <div class="hero-ring" id="hero-ring">
        <svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" fill="none" stroke="rgba(218,165,32,.12)" stroke-width="4"/><circle cx="26" cy="26" r="22" fill="none" stroke="url(#ring-grad)" stroke-width="4" stroke-linecap="round" stroke-dasharray="138.23" stroke-dashoffset="138.23" id="hero-ring-circle"/><defs><linearGradient id="ring-grad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#8B6914"/><stop offset="100%" style="stop-color:#F0C040"/></linearGradient></defs></svg>
        <div class="hero-ring-text" id="hero-ring-text">0%</div>
      </div>
      <div>
        <div style="font-family:var(--mono);font-size:10px;color:var(--t3)" id="hero-prog-lbl">0 / 8 tabova završeno</div>
        <div class="pt" style="margin-top:4px"><div class="pb" id="hero-pb" style="width:0%"></div></div>
      </div>
    </div>
  </div>

  <!-- TABS — sticky bar with scroll indicators -->
  <div class="countdown" id="countdown" aria-label="Do mature" style="display:none"></div>

  <div class="tabs-wrap" id="tabs-wrap">
  <div class="tabs" id="tabbar">
    <div class="tab on" onclick="sw(0)" id="tab-0">📖 Gradivo<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(1)" id="tab-1">🔬 Perspektive<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(2)" id="tab-2">🃏 Kartice<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(3)" id="tab-3">📍 Scenariji<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(4)" id="tab-4">⚡ Drill<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(5)" id="tab-5">🎯 Poveži<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(6)" id="tab-6">🧠 Kviz<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(7)" id="tab-7">✅ Checkpoint<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(8)" id="tab-8">📚 Pojmovnik<span class="tab-badge">✓</span></div>
  </div>
  </div>
  <div class="tabs-spacer"></div>

  <!-- ═══════ TAB 0 · GRADIVO ═══════ -->
  <div class="layer on" id="l0">
    <div class="tags"><span class="pill p-am">Mills</span><span class="pill p-ho">Durkheim</span><span class="pill p-v">Weber</span><span class="pill p-g">metode</span><span class="pill p-cr">mikro/makro</span></div>
    <div class="box-warn">
      <div class="bw-ico">🇭🇷</div>
      <div class="bw-body">
        <div class="bw-title">Sociološka imaginacija — primjer iz HR</div>
        <div class="bw-txt">Mladić iz Slavonije napušta studij. Zdravorazumski: "nije dovoljno marljiv." Sociološki: <strong>regionalna nejednakost</strong> (manja plaća, manje fakulteta), <strong>depopulacija</strong> (nema radnih mjesta), <strong>socijalna klasa</strong> (roditelji bez visokog obrazovanja). Isti fenomen — potpuno drugačije objašnjenje kroz sociološku imaginaciju.</div>
      </div>
    </div>

    <div class="slbl">01 · Sociološka imaginacija — temelj <span class="read-time">⏱ 2 min</span></div>
    <div class="box-int">
      <div class="box-int-lbl">🎯 Sociološki pogled na svijet</div>
      <div class="box-int-txt">Tvoj prijatelj padne maturu. <strong>Zdravorazumski:</strong> „Nije dovoljno učio." <strong>Sociološki:</strong> Možda dolazi iz radničke obitelji, nema pristup instrukcijama, škola u manjem mjestu ima lošije resurse. <em>Sociološka imaginacija</em> = sposobnost da osobni problem vidiš kao dio društvenog obrasca.<br><br><strong>C. Wright Mills</strong> → sociološka imaginacija = veza biografije i povijesti društva<br><strong>Peter Berger</strong> → sociološko gledište = <em>prepoznavanje općeg u pojedinačnome</em></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">02 · Durkheimove društvene činjenice</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="prose"><strong>Émile Durkheim</strong> definira <em>društvene činjenice</em> = načini razmišljanja, djelovanja i osjećanja koji su <strong>izvanjski pojedincu</strong> i nameću mu se <strong>prinudnom snagom</strong>. Na primjeru samoubojstava pokazao da i najosobnije odluke imaju društvene uzroke.</div>

    <div class="box-key">
      <div class="box-key-lbl">📌 Dva ključna Durkheimova pojma</div>
      <div class="box-key-txt"><strong>Integracija</strong> = snaga povezanosti pojedinca s grupom (jaka → altruistično, slaba → egoistično samoubojstvo). <strong>Regulacija</strong> = kontrola želja normama (jaka → fatalističko, slaba → anomično). Ova dva pojma su motor cijele teorije.</div>
    </div>

    <!-- SVG: 4 tipa samoubojstava -->
    <div class="av-canvas">
      <div class="av-title">⚖ Durkheimova 4 tipa samoubojstava — klikni za detalje</div>
      <svg viewBox="0 0 680 340" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <defs>
          <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#8B6914"/><stop offset="100%" style="stop-color:#DAA520"/></linearGradient>
          <linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#C0392B"/><stop offset="100%" style="stop-color:#E74C3C"/></linearGradient>
          <linearGradient id="g3" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#7C5CBF"/><stop offset="100%" style="stop-color:#9B59B6"/></linearGradient>
          <linearGradient id="g4" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" style="stop-color:#27AE60"/><stop offset="100%" style="stop-color:#2ECC71"/></linearGradient>
        </defs>

        <!-- Axis lines -->
        <line x1="340" y1="48" x2="340" y2="310" stroke="rgba(218,165,32,.15)" stroke-width="1" stroke-dasharray="4,4"/>
        <line x1="40" y1="178" x2="640" y2="178" stroke="rgba(218,165,32,.15)" stroke-width="1" stroke-dasharray="4,4"/>

        <!-- Top axis: INTEGRACIJA -->
        <text x="170" y="28" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#5A4828" letter-spacing="1">← preslaba INTEGRACIJA</text>
        <text x="510" y="28" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#5A4828" letter-spacing="1">presnažna INTEGRACIJA →</text>

        <!-- Left axis: REGULACIJA (vertical, outside cards) -->
        <text x="28" y="110" text-anchor="middle" font-family="Instrument Sans" font-size="8" fill="#5A4828" letter-spacing="1">preslaba</text>
        <text x="28" y="122" text-anchor="middle" font-family="Instrument Sans" font-size="8" fill="#5A4828" letter-spacing="1">REGULAC.</text>
        <text x="28" y="134" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#5A4828">↑</text>
        <text x="28" y="240" text-anchor="middle" font-family="Instrument Sans" font-size="8" fill="#5A4828" letter-spacing="1">presnažna</text>
        <text x="28" y="252" text-anchor="middle" font-family="Instrument Sans" font-size="8" fill="#5A4828" letter-spacing="1">REGULAC.</text>
        <text x="28" y="264" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#5A4828">↓</text>

        <!-- Egoistično (preslaba integracija, preslaba regulacija) -->
        <g class="svg-hotspot" onclick="showSvgTt(event,'Egoistično samoubojstvo','&lt;strong&gt;Preslaba integracija.&lt;/strong&gt; Pojedinac slabo povezan s grupom. Tipično za moderna društva — usamljenost, individualizam. Primjer: samac bez obitelji i zajednice.')">
          <rect x="55" y="55" width="260" height="100" rx="12" fill="rgba(218,165,32,.06)" stroke="rgba(218,165,32,.2)" stroke-width="1"/>
          <circle cx="185" cy="78" r="8" fill="url(#g1)" opacity=".8"/>
          <text x="185" y="100" text-anchor="middle" font-family="Instrument Sans" font-size="14" fill="#F0C040" font-weight="700">EGOISTIČNO</text>
          <text x="185" y="120" text-anchor="middle" font-family="DM Serif Display" font-size="11" fill="#A89860">preslaba integracija</text>
          <text x="185" y="142" text-anchor="middle" font-family="ui-monospace" font-size="8" fill="#5A4828">↗ klikni</text>
        </g>

        <!-- Altruistično (presnažna integracija, preslaba regulacija) -->
        <g class="svg-hotspot" onclick="showSvgTt(event,'Altruistično samoubojstvo','&lt;strong&gt;Presnažna integracija.&lt;/strong&gt; Žrtvovanje za grupu. Primjer: kamikaza piloti, sati u Indiji. Grupa je sve, pojedinac je ništa.')">
          <rect x="365" y="55" width="260" height="100" rx="12" fill="rgba(124,92,191,.06)" stroke="rgba(124,92,191,.2)" stroke-width="1"/>
          <circle cx="495" cy="78" r="8" fill="url(#g3)" opacity=".8"/>
          <text x="495" y="100" text-anchor="middle" font-family="Instrument Sans" font-size="14" fill="#9B59B6" font-weight="700">ALTRUISTIČNO</text>
          <text x="495" y="120" text-anchor="middle" font-family="DM Serif Display" font-size="11" fill="#A89860">presnažna integracija</text>
          <text x="495" y="142" text-anchor="middle" font-family="ui-monospace" font-size="8" fill="#5A4828">↗ klikni</text>
        </g>

        <!-- Anomično (preslaba integracija, presnažna regulacija) -->
        <g class="svg-hotspot" onclick="showSvgTt(event,'Anomično samoubojstvo','&lt;strong&gt;Preslaba regulacija.&lt;/strong&gt; Norme se raspadaju, želje su nekontrolirane. U ekonomskim krizama — i pozitivnim i negativnim! Brza promjena → anomija.')">
          <rect x="55" y="200" width="260" height="100" rx="12" fill="rgba(192,57,43,.06)" stroke="rgba(192,57,43,.2)" stroke-width="1"/>
          <circle cx="185" cy="223" r="8" fill="url(#g2)" opacity=".8"/>
          <text x="185" y="245" text-anchor="middle" font-family="Instrument Sans" font-size="14" fill="#E74C3C" font-weight="700">ANOMIČNO</text>
          <text x="185" y="265" text-anchor="middle" font-family="DM Serif Display" font-size="11" fill="#A89860">preslaba regulacija</text>
          <text x="185" y="285" text-anchor="middle" font-family="ui-monospace" font-size="8" fill="#5A4828">↗ klikni</text>
        </g>

        <!-- Fatalističko (presnažna integracija, presnažna regulacija) -->
        <g class="svg-hotspot" onclick="showSvgTt(event,'Fatalističko samoubojstvo','&lt;strong&gt;Presnažna regulacija.&lt;/strong&gt; Pretjerana kontrola guši svaki izbor. Primjer: rob, zatvorenik bez nade. Norme su toliko jake da nema izlaza.')">
          <rect x="365" y="200" width="260" height="100" rx="12" fill="rgba(39,174,96,.06)" stroke="rgba(39,174,96,.2)" stroke-width="1"/>
          <circle cx="495" cy="223" r="8" fill="url(#g4)" opacity=".8"/>
          <text x="495" y="245" text-anchor="middle" font-family="Instrument Sans" font-size="14" fill="#2ECC71" font-weight="700">FATALISTIČKO</text>
          <text x="495" y="265" text-anchor="middle" font-family="DM Serif Display" font-size="11" fill="#A89860">presnažna regulacija</text>
          <text x="495" y="285" text-anchor="middle" font-family="ui-monospace" font-size="8" fill="#5A4828">↗ klikni</text>
        </g>
      </svg>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">03 · Weber — djelovanje i struktura</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="prose"><strong>Max Weber</strong> razlikuje <em>socijalnu akciju</em> (djelovanje koje uzima u obzir druge) i <em>socijalnu strukturu</em> (trajan skup odnosa). Uvodi <strong>Verstehen</strong> — razumijevanje značenja koje ljudi pridaju djelovanju.</div>

    <div class="con">
      <div class="cr"><div class="ck">🔄 Tradicionalno</div><div class="cv">Iz navike. <strong>Slaviš Božić jer obitelj uvijek slavi</strong> — bez razmišljanja.</div></div>
      <div class="cr"><div class="ck">💥 Afektivno</div><div class="cv">Vođeno emocijama. <strong>Udariš stol od ljutnje</strong> — nema kalkulacije.</div></div>
      <div class="cr"><div class="ck">⚖ Vrijed.-racionalno</div><div class="cv">Vođeno vrijednostima. <strong>Ideš na prosvjed</strong> jer vjeruješ u pravednost, bez obzira na cijenu.</div></div>
      <div class="cr"><div class="ck">🎯 Svrhovito-racion.</div><div class="cv">Biraš najbolje sredstvo za cilj. <strong>Učiš sociologiju za upis</strong> — čista kalkulacija.</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">04 · Mikro vs Makro + Merton</div>

<span class="read-time">⏱ 1 min</span><div class="sec-line"></div></div>
    <div class="pro-card">
      <div class="pro-header">
        <span class="pro-badge"><span class="pro-badge-dot"></span>Pro</span>
        <span class="pro-eyebrow">AI profesor</span>
      </div>
      <div class="pro-title">Zbunjuju te <b>3 paradigme</b> (funkcionalizam, konfliktna, simbolički interakcionizam)?</div>
      <div class="pro-sub">AI profesor ih objasni kroz konkretne primjere iz tvog života — i napiše ti primjere za esej.</div>
      <div class="pro-cta-row">
        <a href="/ai-profesor?ctx=s01_paradigme" target="_blank" rel="noopener" class="pro-cta" onclick="track('upsell_click',{ctx:'pro_card_s01_paradigme',variant:'card',target:'ai_profesor'},'conversion')">Pokreni razgovor →</a>
        <span class="pro-cta-sec">3 min odgovor · <b>u Pro planu</b></span>
      </div>
    </div>
    <div class="sg">
      <div class="sc"><div class="sc-ico si-am">MIKRO</div><div class="sc-name">Mikrosociologija</div><div class="sc-desc">Interakcija licem-u-lice · svakodnevica · simboli i značenja</div></div>
      <div class="sc"><div class="sc-ico si-v">MAKRO</div><div class="sc-name">Makrosociologija</div><div class="sc-desc">Velike institucije · sustavi · klase · struktura društva</div></div>
      <div class="sc"><div class="sc-ico si-g">MERTON</div><div class="sc-name">Manifestne funkcije</div><div class="sc-desc">Namjeravane, svjesne posljedice djelovanja</div></div>
      <div class="sc"><div class="sc-ico si-r">MERTON</div><div class="sc-name">Latentne funkcije</div><div class="sc-desc">Nenamjeravane, nespoznate posljedice · Efekt agregacije!</div></div>
    </div>

    <div class="box-warn">
      <div class="bw-ico">⚠️</div>
      <div class="bw-body">
        <div class="bw-title">Top 3 greške na maturi — Područje 1</div>
        <div class="bw-txt">1. Miješanje <strong>sociološke imaginacije</strong> (Mills = sposobnost) i <strong>društvenih činjenica</strong> (Durkheim = pojave). 2. Zaboravljanje da <strong>anomija</strong> nastaje i kod pozitivnih ekonomskih promjena, ne samo negativnih. 3. Weber razlikuje <strong>4 tipa djelovanja</strong> — "afektivno" i "tradicionalno" su jednako važni kao i ostala dva — <strong>sva 4 tipa obavezno je znati</strong>. Napomena: "instrumentalno" u hrvatskoj literaturi ponekad označava <em>svrhovito-racionalno</em> djelovanje — legitimna terminološka varijanta.</div>
      </div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">05 · Marxova baza i nadgradnja</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="prose"><strong>Karl Marx</strong>: ekonomski odnosi (baza) određuju sve ostale institucije (nadgradnju). Ovo je temelj konfliktne perspektive.</div>

    <!-- SVG: Marx baza/nadgradnja -->
    <div class="av-canvas">
      <div class="av-title">🏗️ Marxova baza i nadgradnja — klikni za detalje</div>
      <svg viewBox="0 0 680 300" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <!-- Nadgradnja (top) -->
        <g class="svg-hotspot" onclick="showSvgTt(event,'Nadgradnja (superstruktura)','&lt;strong&gt;Sve institucije koje proizlaze iz ekonomske baze:&lt;/strong&gt; pravo, religija, obrazovanje, obitelj, država, politika, kultura, moral. Marx to naziva IDEOLOGIJOM — služi za opravdavanje postojećeg poretka i održavanje vlasti vladajuće klase.')">
          <rect x="90" y="15" width="500" height="130" rx="16" fill="rgba(192,57,43,.06)" stroke="rgba(192,57,43,.22)" stroke-width="1.5"/>
          <text x="340" y="42" text-anchor="middle" font-family="Instrument Sans" font-size="12" fill="#E74C3C" font-weight="700" letter-spacing="2">NADGRADNJA (SUPERSTRUKTURA)</text>
          <text x="340" y="65" text-anchor="middle" font-family="DM Serif Display" font-size="12" fill="#F0E0B0">= ideologija</text>
          <rect x="115" y="80" width="80" height="46" rx="8" fill="rgba(192,57,43,.1)"/><text x="155" y="100" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#E74C3C" font-weight="600">Pravo</text><text x="155" y="118" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#A89860">zakoni</text>
          <rect x="210" y="80" width="80" height="46" rx="8" fill="rgba(192,57,43,.1)"/><text x="250" y="100" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#E74C3C" font-weight="600">Religija</text><text x="250" y="118" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#A89860">moral</text>
          <rect x="305" y="80" width="80" height="46" rx="8" fill="rgba(192,57,43,.1)"/><text x="345" y="100" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#E74C3C" font-weight="600">Škola</text><text x="345" y="118" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#A89860">obrazov.</text>
          <rect x="400" y="80" width="80" height="46" rx="8" fill="rgba(192,57,43,.1)"/><text x="440" y="100" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#E74C3C" font-weight="600">Obitelj</text><text x="440" y="118" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#A89860">srodstvo</text>
          <rect x="495" y="80" width="80" height="46" rx="8" fill="rgba(192,57,43,.1)"/><text x="535" y="100" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#E74C3C" font-weight="600">Država</text><text x="535" y="118" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#A89860">politika</text>
        </g>
        <!-- Arrow -->
        <text x="340" y="170" text-anchor="middle" font-family="Instrument Sans" font-size="16" fill="#DAA520">▲ ODREĐUJE ▲</text>
        <!-- Baza (bottom) -->
        <g class="svg-hotspot" onclick="showSvgTt(event,'Baza (osnovica)','&lt;strong&gt;Ukupnost proizvodnih odnosa&lt;/strong&gt; — tko posjeduje sredstva za proizvodnju (tvornice, zemlju, kapital)? Vlasnici (buržoazija) vs radnici (proletarijat). Ekonomski odnosi su TEMELJ svega — sve ostalo je nadgradnja.')">
          <rect x="140" y="190" width="400" height="90" rx="16" fill="rgba(218,165,32,.08)" stroke="rgba(218,165,32,.3)" stroke-width="2"/>
          <text x="340" y="218" text-anchor="middle" font-family="Instrument Sans" font-size="14" fill="#F0C040" font-weight="800" letter-spacing="2">BAZA (OSNOVICA)</text>
          <text x="340" y="242" text-anchor="middle" font-family="DM Serif Display" font-size="13" fill="#F0E0B0">= proizvodni odnosi (ekonomija)</text>
          <text x="340" y="265" text-anchor="middle" font-family="DM Serif Display" font-size="11" fill="#A89860">Buržoazija (vlasnici) ⚔ Proletarijat (radnici)</text>
        </g>
      </svg>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">06 · Durkheimova solidarnost</div>
<span class="read-time">⏱ 1 min</span><div class="sec-line"></div></div>
    <div class="pro-chip-wrap">
      <span class="pro-chip-pre">Treba ti <b>mehanička vs organska</b> kroz primjer?</span>
      <a href="/ai-profesor?ctx=s01_durkheim" target="_blank" rel="noopener" class="pro-chip" onclick="track('upsell_click',{ctx:'pro_chip_s01_durkheim',variant:'chip',target:'ai_profesor'},'conversion')"><span class="pro-chip-ico">✦</span>Pitaj AI profesora</a>
    </div>

    <!-- SVG: Mehanička vs Organska -->
    <div class="av-canvas">
      <div class="av-title">🤝 Mehanička vs Organska solidarnost</div>
      <svg viewBox="0 0 680 200" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <g class="svg-hotspot" onclick="showSvgTt(event,'Mehanička solidarnost','&lt;strong&gt;Tradicionalna društva s manje razvijenom podjelom rada.&lt;/strong&gt; Ljudi obavljaju slične poslove → slična iskustva → snažan osjećaj pripadnosti zajednici. Kolektivna svijest je jaka. Primjer: selo gdje svi rade na polju.')">
          <rect x="20" y="15" width="300" height="170" rx="14" fill="rgba(218,165,32,.06)" stroke="rgba(218,165,32,.22)" stroke-width="1.5"/>
          <text x="170" y="42" text-anchor="middle" font-family="Instrument Sans" font-size="13" fill="#F0C040" font-weight="700">MEHANIČKA SOLIDARNOST</text>
          <text x="170" y="66" text-anchor="middle" font-family="DM Serif Display" font-size="11" fill="#A89860">Tradicionalna društva</text>
          <circle cx="130" cy="100" r="12" fill="rgba(218,165,32,.2)"/><circle cx="160" cy="100" r="12" fill="rgba(218,165,32,.2)"/><circle cx="190" cy="100" r="12" fill="rgba(218,165,32,.2)"/>
          <text x="170" y="130" text-anchor="middle" font-family="DM Serif Display" font-size="10" fill="#F0E0B0">Slični poslovi → slična iskustva</text>
          <text x="170" y="148" text-anchor="middle" font-family="DM Serif Display" font-size="10" fill="#A89860">Jaka kolektivna svijest</text>
          <text x="170" y="172" text-anchor="middle" font-family="ui-monospace" font-size="8" fill="#5A4828">↗ klikni za detalje</text>
        </g>
        <text x="340" y="105" text-anchor="middle" font-family="Instrument Sans" font-size="20" fill="#5A4828">→</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Organska solidarnost','&lt;strong&gt;Moderna društva s razvijenom podjelom rada i specijalizacijom.&lt;/strong&gt; Ljudi rade RAZLIČITE poslove → trebaju jedni druge za usluge → međuovisnost je temelj solidarnosti. Primjer: liječnik treba pekara, pekar treba mehaničara...')">
          <rect x="360" y="15" width="300" height="170" rx="14" fill="rgba(124,92,191,.06)" stroke="rgba(124,92,191,.22)" stroke-width="1.5"/>
          <text x="510" y="42" text-anchor="middle" font-family="Instrument Sans" font-size="13" fill="#9B59B6" font-weight="700">ORGANSKA SOLIDARNOST</text>
          <text x="510" y="66" text-anchor="middle" font-family="DM Serif Display" font-size="11" fill="#A89860">Moderna društva</text>
          <circle cx="470" cy="100" r="12" fill="rgba(192,57,43,.2)"/><circle cx="500" cy="100" r="12" fill="rgba(39,174,96,.2)"/><circle cx="530" cy="100" r="12" fill="rgba(41,128,185,.2)"/>
          <text x="510" y="130" text-anchor="middle" font-family="DM Serif Display" font-size="10" fill="#F0E0B0">Različiti poslovi → međuovisnost</text>
          <text x="510" y="148" text-anchor="middle" font-family="DM Serif Display" font-size="10" fill="#A89860">Specijalizacija i suradnja</text>
          <text x="510" y="172" text-anchor="middle" font-family="ui-monospace" font-size="8" fill="#5A4828">↗ klikni za detalje</text>
        </g>
      </svg>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">07 · Metode istraživanja — kratak pregled</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="prose">Na maturi dolaze pitanja o metodama, posebno <strong>promatranje sa sudjelovanjem</strong> i <strong>anketa</strong>. Moraš znati prepoznati metodu po opisu.</div>
    <div class="con">
      <div class="cr"><div class="ck">📋 Anketa</div><div class="cv">Ispitivanje velikog broja ljudi upitnikom. Primjer: <strong>istraživanje glasačkih preferencija</strong> pred izbore. Brza, kvantitativna.</div></div>
      <div class="cr"><div class="ck">👁 Promatranje sa sudjelovan.</div><div class="cv">Istraživač živi s grupom i participira u njihovim aktivnostima. Primjer: <strong>sociolog živi s beskućnicima</strong>. Goffman je tako istraživao mentalne bolnice.</div></div>
      <div class="cr"><div class="ck">🔬 Eksperiment</div><div class="cv">Kontrolirani uvjeti, testiranje hipoteza. Primjer: <strong>Hawthorne efekt</strong> — sama činjenica da su promatrani mijenja ponašanje radnika.</div></div>
      <div class="cr"><div class="ck">📊 Sekundarna analiza</div><div class="cv">Korištenje već prikupljenih podataka (statistika, dokumenata). Primjer: <strong>Durkheim koristi statistike samoubojstava</strong> različitih zemalja.</div></div>
      <div class="cr"><div class="ck">📄 Analiza sadržaja</div><div class="cv">Sustavno proučavanje tekstova, medija, dokumenata. Primjer: analiza prikaza žena u <strong>reklamama na TV-u</strong>.</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">08 · Socijalna struktura — komponente</div><span class="read-time">⏱ 1 min</span><div class="sec-line"></div></div>
    <div class="prose">Weber razlikuje <em>socijalnu akciju</em> i <em>socijalnu strukturu</em>. Komponente socijalne strukture su temelj za razumijevanje svega što dolazi kasnije (uloge, grupe, institucije).</div>
    <div class="sg">
      <div class="sc"><div class="sc-ico si-am">POLOŽAJ</div><div class="sc-name">Društveni položaj</div><div class="sc-desc">Mjesto u strukturi. Ako je povezan s pravima i dužnostima → STATUS</div></div>
      <div class="sc"><div class="sc-ico si-ho">ULOGA</div><div class="sc-name">Društvena uloga</div><div class="sc-desc">Očekivana ponašanja vezana uz položaj. Primjer: učenik treba učiti</div></div>
      <div class="sc"><div class="sc-ico si-v">GRUPA</div><div class="sc-name">Društvena grupa</div><div class="sc-desc">2+ osobe u stabilnoj interakciji sa zajedničkim identitetom</div></div>
      <div class="sc"><div class="sc-ico si-g">INSTITUCIJA</div><div class="sc-name">Društvena institucija</div><div class="sc-desc">Redovite aktivnosti regulirane normama: ekonomija, politika, obitelj, obrazovanje</div></div>
      <div class="sc"><div class="sc-ico si-b">VRIJEDNOSTI</div><div class="sc-name">Vrijednosti i norme</div><div class="sc-desc">Vrijednosti = moralna uvjerenja. Norme = pravila ponašanja temeljena na njima</div></div>
      <div class="sc"><div class="sc-ico si-r">ORGANIZAC.</div><div class="sc-name">Formalne organizacije</div><div class="sc-desc">Grupe s ciljem, pravilima, hijerarhijom. Primjer: škola, tvornica, bolnica</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">09 · Nastanak sociologije — kontekst</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="prose">Sociologija nastaje zbog ogromnih društvenih promjena: <em>prosvjetiteljstvo</em>, <em>industrijska revolucija</em>, <em>urbanizacija</em>, <em>političke revolucije</em>. Stari poredak se raspada → trebalo je novo objašnjenje kako društvo funkcionira.</div>

    <!-- INTERACTIVE TIMELINE -->
    <div class="tl">
      <div class="tl-item" style="animation-delay:.1s"><div class="tl-dot"></div><div class="tl-year">1798–1857</div><div class="tl-name">Auguste Comte</div><div class="tl-desc">„Otac sociologije." Socijalna fizika → sociologija. Pozitivist. Tri stadija: teološki → metafizički → pozitivni. Osnovna ćelija društva = obitelj.</div><span class="tl-tag p-am">pozitivizam · 3 stadija</span></div>
      <div class="tl-item" style="animation-delay:.2s"><div class="tl-dot"></div><div class="tl-year">1818–1883</div><div class="tl-name">Karl Marx</div><div class="tl-desc">Historijski materijalizam. Baza (ekonomija) → nadgradnja (pravo, religija). Klasna borba = motor povijesti. Buržoazija vs proletarijat → revolucija → komunizam.</div><span class="tl-tag p-r">baza · nadgradnja · alijenacija</span></div>
      <div class="tl-item" style="animation-delay:.25s"><div class="tl-dot"></div><div class="tl-year">1820–1903</div><div class="tl-name">Herbert Spencer</div><div class="tl-desc">Evolucija = homogenost → heterogenost. Društvo = organizam. Militarističko (prisila) vs industrijsko (suradnja). Socijalni darvinizam.</div><span class="tl-tag p-ho">evolucija · organicizam</span></div>
      <div class="tl-item" style="animation-delay:.35s"><div class="tl-dot"></div><div class="tl-year">1858–1917</div><div class="tl-name">Émile Durkheim</div><div class="tl-desc">Društvene činjenice. Samoubojstva (integracija + regulacija). Mehanička vs organska solidarnost. Sveto vs profano.</div><span class="tl-tag p-g">društvene činjenice · solidarnost</span></div>
      <div class="tl-item" style="animation-delay:.45s"><div class="tl-dot"></div><div class="tl-year">1864–1920</div><div class="tl-name">Max Weber</div><div class="tl-desc">Verstehen. 4 tipa djelovanja. Idealni tip. Birokracija. 3 tipa vlasti. Racionalizacija. Protestantska etika i duh kapitalizma.</div><span class="tl-tag p-v">Verstehen · birokracija · racionalizacija</span></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">10 · Kako ovo dolazi na maturi — 3 primjera</div><div class="sec-line"></div></div>
    <div class="prose">Ovo su <strong>pitanja iz oglednog ispita NCVVO</strong>. Analiziraj ih — na pravoj maturi dolaze gotovo identična.</div>

    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 1 — Višestruki izbor</div><div class="mat-ex-type">Područje 1 · Perspektive · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Koja sociološka perspektiva tumači društvo kao sustav sastavljen od međusobno povezanih dijelova koji imaju određenu ulogu i pridonose održavanju stabilnosti društva?</div>
        <div class="mat-ex-opts" id="mex1-opts">
          <div class="mat-ex-opt"><span class="opt-letter">A.</span> feministička</div>
          <div class="mat-ex-opt correct"><span class="opt-letter">B.</span> funkcionalistička ✓</div>
          <div class="mat-ex-opt"><span class="opt-letter">C.</span> interakcionistička</div>
          <div class="mat-ex-opt"><span class="opt-letter">D.</span> konfliktna</div>
        </div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mex1-a').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mex1-a">
          <div class="mat-ex-analysis-title">Zašto je B točan?</div>
          <div class="mat-ex-analysis-txt">Ključne riječi u pitanju: <strong>„sustav"</strong>, <strong>„međusobno povezani dijelovi"</strong>, <strong>„ulogu"</strong>, <strong>„stabilnost"</strong> → sve upućuje na funkcionalizam (strukturalni). Funkcionalisti vide društvo kao organizam čiji dijelovi surađuju. Feministička se bavi rodom, interakcionistička se bavi mikro značenjima, konfliktna se bavi moći i sukobom — nijedna ne koristi riječ „stabilnost" kao centralnu ideju.</div>
        </div>
      </div>
    </div>

    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 2 — Kratki odgovor</div><div class="mat-ex-type">Područje 1 · Mills · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Kako C. Wright Mills naziva sposobnost razumijevanja odnosa pojedinca i društva?</div>
        <div style="font-family:var(--mono);font-size:11px;color:var(--amber-l);padding:8px 14px;background:var(--dim-am);border:1px solid var(--bd-am);border-radius:var(--r2);display:inline-block;margin-bottom:12px">Odgovor: sociološka imaginacija</div>
    <div class="pro-chip-wrap">
      <span class="pro-chip-pre">Ne kužiš Millsovu <b>sociološku imaginaciju</b>?</span>
      <a href="/ai-profesor?ctx=s01_mills" target="_blank" rel="noopener" class="pro-chip" onclick="track('upsell_click',{ctx:'pro_chip_s01_mills',variant:'chip',target:'ai_profesor'},'conversion')"><span class="pro-chip-ico">✦</span>Pitaj AI profesora</a>
    </div>


        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mex2-a').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mex2-a">
          <div class="mat-ex-analysis-title">Kako riješiti ovaj tip?</div>
          <div class="mat-ex-analysis-txt">Kratki odgovori traže <strong>preciznost</strong>. Moraš znati: Mills = sociološka imaginacija, Berger = „prepoznavanje općeg u pojedinačnome", Durkheim = društvene činjenice. Nema prostora za „skoro točno" — ili znaš pojam ili ne. Zato su flashcards idealan alat za ovaj tip pitanja.</div>
        </div>
      </div>
    </div>

    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 3 — Skupni zadatak</div><div class="mat-ex-type">Područje 1 · Marx · 1+2 boda</div></div>
      <div class="mat-ex-body">
        <div style="font-family:var(--serif);font-size:13.5px;color:var(--t2);line-height:1.7;padding:12px;background:rgba(218,165,32,.04);border-radius:var(--r2);border-left:3px solid var(--amber);margin-bottom:12px">„Prema Marxu, kapitalizam je u biti klasni sustav u kojem klasne odnose obilježava sukob. Premda vlasnici kapitala i radnici ovise jedni o drugima — kapitalisti trebaju rad, a radnici nadnice; ta je ovisnost neuravnotežena. (...) Društvene se promjene zbivaju primarno pod utjecajem ekonomije. Klasni sukobi omogućuju motivaciju za povijesni razvoj."</div>
        <div class="mat-ex-q">32.1. Kojoj sociološkoj razini analize pripada Marxovo tumačenje?<br>32.2. Navedite i objasnite sociološku perspektivu koja objašnjava društvene promjene kao povijest klasnih borbi.</div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mex3-a').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mex3-a">
          <div class="mat-ex-analysis-title">Model odgovora</div>
          <div class="mat-ex-analysis-txt"><strong>32.1.</strong> Makrorazina (Marx proučava velike sustave — klase, ekonomiju, društvo kao cjelinu).<br><br><strong>32.2.</strong> Konfliktna perspektiva — sukobi među grupama (klasama) su glavni izvor društvenih promjena. Marx smatra da se buržoazija i proletarijat nalaze u stalnom sukobu oko kontrole sredstava za proizvodnju. Taj sukob je „motor povijesti" jer tjera društvo na transformaciju. Za 2 boda moraš: (1) imenovati perspektivu I (2) objasniti je u kontekstu teksta.</div>
        </div>
      </div>
    </div>

    <div class="print-header"><h1>Maturiraj.hr — Sociologija S01</h1><p>Sociološka imaginacija · Zapamti u 30 sekundi</p></div>
    <div class="box-20" id="zapamti-box">
      <div class="b20-lbl" style="display:flex;justify-content:space-between;align-items:center">
        <span>⚡ Zapamti u 30 sekundi</span>
        <button class="print-btn no-print" onclick="printZapamti()">🖨 Isprintaj</button>
      </div>
      <ul class="b20-list">
        <li class="b20-item"><span class="b20-dot"></span><strong>C. Wright Mills</strong> → sociološka imaginacija (biografija ↔ povijest)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Berger</strong> → prepoznavanje općeg u pojedinačnome</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Durkheim</strong> → društvene činjenice + integracija/regulacija</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Weber</strong> → Verstehen + 4 tipa djelovanja</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Merton</strong> → manifestne vs latentne funkcije</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Comte</strong> → pozitivizam, 3 stadija</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Marx</strong> → baza/nadgradnja, klasna borba</li>
              <li class="b20-item"><span class="b20-dot"></span><strong>Mills</strong>: socioloKO maštanje = povezivanje osobnih nevolja s javnim pitanjima (strukturalnim)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Comte</strong>: 3 stadija — teoloski / metafizicki / pozitivni • osnivac sociologije</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Weber</strong>: idealni tip = apstraktni analiticki model (ne moralna preporuka) • razlikuje klasu, status i moc</li>
      </ul>
    </div>

    <!-- DISCERE BANNER -->
    <a href="/discere/sociologija" target="_blank" rel="noopener" class="discere-banner" style="text-decoration:none">
      <div class="discere-logo">D</div>
      <div class="discere-body">
        <div class="discere-tag">⭐ Discere</div>
        <div class="discere-title">Svi maturalni zadaci iz sociologije (2010.–2025.)</div>
        <div class="discere-sub">Quiz engine · XP sustav · statistike po temama · simulacija ispita · 33+ zadataka po roku</div>
      </div>
      <span class="discere-cta">Vježbaj zadatke →</span>
    </a>

    <!-- CTA NEXT CHAPTER -->
    <div style="background:var(--card);border:1px solid var(--bd-am);border-radius:22px;padding:24px 28px;margin:26px 0;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;position:relative;overflow:hidden">
      <div style="position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--amber),var(--honey),transparent)"></div>
      <div>
        <div style="font-family:var(--display);font-size:8px;color:var(--amber);letter-spacing:2.5px;text-transform:uppercase;margin-bottom:6px">→ Sljedeće poglavlje</div>
        <div style="font-family:var(--serif);font-size:18px;font-weight:600;color:var(--t1);margin-bottom:4px">S02 · Metode istraživanja u sociologiji</div>
        <div style="font-family:var(--serif);font-size:13px;color:var(--t2)">Anketa, eksperiment, promatranje, varijable, pouzdanost, valjanost</div>
      </div>
      <span style="padding:11px 24px;background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;border-radius:var(--r2);font-family:var(--display);font-size:10px;font-weight:700;letter-spacing:1.5px;box-shadow:0 4px 20px rgba(218,165,32,.28);cursor:pointer;text-transform:uppercase">Nastavi →</span>
    </div>

    
    <div class="auth-box">
      <div class="auth-ico">🇭🇷</div>
      <div class="auth-body">
        <div class="auth-ttl">Usklađeno s NCVVO katalogom · Potpodručje 1.1 i 1.3: <em>Sociološka imaginacija + Perspektive</em></div>
        <div class="auth-txt">Sadržaj ove skripte prati službeni <strong>Ispitni katalog za državnu maturu — Sociologija</strong> koji izdaje Nacionalni centar za vanjsko vrednovanje obrazovanja.</div>
        <div class="auth-links">
          <a href="https://www.ncvvo.hr/ispitni-katalozi-za-drzavnu-maturu-2026-2027/" target="_blank" rel="noopener noreferrer" class="auth-link" onclick="track('ext_link_click',{target:'ncvvo_katalozi'},'engagement')">Svi katalozi 2026/2027 →</a>
          <a href="https://www.ncvvo.hr/wp-content/uploads/2026/09/SOC-2027.pdf" target="_blank" rel="noopener noreferrer" class="auth-link" onclick="track('ext_link_click',{target:'ncvvo_soc_pdf'},'engagement')">Sociologija · PDF →</a>
        </div>
      </div>
    </div>
    <div class="nav-row"><button class="nb off">← S00</button><button class="nb primary" onclick="sw(1)">Perspektive →</button></div>
  </div>

  <!-- ═══════ TAB 1 · PERSPEKTIVE ═══════ -->
  <div class="layer" id="l1">
    <div class="slbl">01 · Tri sociološke perspektive</div>
    <div class="prose">Usporedi što svaka perspektiva pokušava objasniti i na koje pojave usmjerava pozornost.</div>

    <!-- FULL 4-COLUMN TABLE -->
    <div style="overflow-x:auto;margin:14px 0" class="scroll-hint">
    <div class="cmp" style="grid-template-columns:minmax(100px,22%) 1fr 1fr 1fr;min-width:640px">
      <div class="cmp-cell cmp-hd">Aspekt</div><div class="cmp-cell cmp-hd">⚙️ Funkcionalizam</div><div class="cmp-cell cmp-hd">⚡ Konfliktna</div><div class="cmp-cell cmp-hd">🎭 Interakcionizam</div>
      <div class="cmp-cell"><strong>Ključno pitanje</strong></div><div class="cmp-cell">Kako društvo <em>funkcionira</em> kao cjelina?</div><div class="cmp-cell">Tko ima <em>moć</em> i tko je potlačen?</div><div class="cmp-cell">Kako ljudi <em>stvaraju značenja</em> u interakciji?</div>
      <div class="cmp-cell"><strong>Razina</strong></div><div class="cmp-cell"><em>Makro</em></div><div class="cmp-cell"><em>Makro</em></div><div class="cmp-cell"><em>Mikro</em></div>
      <div class="cmp-cell"><strong>Metafora</strong></div><div class="cmp-cell">Društvo = <em>organizam</em></div><div class="cmp-cell">Društvo = <em>arena borbe</em></div><div class="cmp-cell">Društvo = <em>pozornica</em></div>
      <div class="cmp-cell"><strong>Autori</strong></div><div class="cmp-cell"><em>Spencer, Durkheim, Parsons, Merton, Gans</em></div><div class="cmp-cell"><em>Marx, Coser</em></div><div class="cmp-cell"><em>Weber, Goffman, Mead, Cooley, Garfinkel</em></div>
      <div class="cmp-cell"><strong>O školi</strong></div><div class="cmp-cell">Selekcija najsposobnijih, prenosi vrijednosti</div><div class="cmp-cell">Ideološki aparat države, reproducira nejednakost</div><div class="cmp-cell">Tipiziranje i etiketiranje učenika, samoispunjujuće proročanstvo</div>
      <div class="cmp-cell"><strong>O religiji</strong></div><div class="cmp-cell">Integracija društva, socijalna kontrola</div><div class="cmp-cell">„Opijum za mase" — opravdava nejednakost</div><div class="cmp-cell">Kako vjernici pridaju značenje ritualima</div>
      <div class="cmp-cell"><strong>O obitelji</strong></div><div class="cmp-cell">Socijalizacija, emocionalna potpora, stabilizacija ličnosti</div><div class="cmp-cell">Mjesto dominacije muškaraca, klasna borba u malom</div><div class="cmp-cell">Svakodnevna pregovaranja uloga unutar obitelji</div>
      <div class="cmp-cell"><strong>Promjena</strong></div><div class="cmp-cell">Spora, evolucijska, za stabilnost</div><div class="cmp-cell">Sukob je motor promjene</div><div class="cmp-cell">Promjene nastaju iz interakcija</div>
      <div class="cmp-cell"><strong>Slabost</strong></div><div class="cmp-cell">Ignorira nejednakost i sukobe</div><div class="cmp-cell">Pretjerano naglašava sukobe</div><div class="cmp-cell">Ignorira šire strukturalne sile</div>
    </div>
    </div>

    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Maturski trick — prepoznaj po ključnim riječima</div><div class="bt-txt"><strong>Funkcionalizam:</strong> „sustav", „funkcija", „stabilnost", „konsenzus", „integracija" → odgovor je funkcionalizam.<br><strong>Konfliktna:</strong> „moć", „nejednakost", „sukob", „eksploatacija", „klasa" → konfliktna perspektiva.<br><strong>Interakcionizam:</strong> „značenje", „interakcija", „svakodnevica", „interpretacija", „simboli" → interakcionistička.</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">Coser — spoj dviju perspektiva</div><div class="sec-line"></div></div>
    <div class="box-int">
      <div class="box-int-lbl">⚡ Lewis Coser — omiljeno matursko pitanje</div>
      <div class="box-int-txt"><strong>Lewis Coser</strong> kaže da je <em>sukob funkcionalan za grupu</em> jer pojačava unutarnju koheziju i skreće pozornost javnosti na probleme. Ovo je omiljeno na maturi jer <strong>spaja konfliktnu i funkcionalističku perspektivu</strong>. Zapamti: sukob ≠ nasilje. Sukob znači napetost, konkurencija, neslaganje.<br><br><strong>Trick:</strong> Ako vidiš „sukob koji jača grupu" ili „pozitivne funkcije sukoba" → Coser, uvijek.</div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">Herbert Gans — pozitivne funkcije siromaštva</div><div class="sec-line"></div></div>
    <div class="box-key">
      <div class="box-key-lbl">📌 Gans — još jedan spoj perspektiva</div>
      <div class="box-key-txt"><strong>Herbert Gans</strong> pokazuje da siromaštvo ima <strong>pozitivne funkcije za društvo</strong> — ekonomske (jeftina radna snaga), socijalne (volonterski rad usmjeren na siromašne), političke (glasovi za lijeve stranke), estetske (inspiracija za umjetnost). Zvuči cinično, ali to je funkcionalistička analiza — čak i nešto "loše" može imati funkciju u sustavu. Na maturi se pojavljuje jer testira razumijevanje funkcionalizma na neočekivanom primjeru.</div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">Kako perspektive vide školu — vizualno</div><div class="sec-line"></div></div>
    <div class="av-canvas">
      <div class="av-title">🏫 Tri perspektive o obrazovanju</div>
      <svg viewBox="0 0 680 220" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <rect x="10" y="15" width="210" height="190" rx="12" fill="rgba(218,165,32,.05)" stroke="rgba(218,165,32,.18)" stroke-width="1"/>
        <text x="115" y="40" text-anchor="middle" font-family="Instrument Sans" font-size="11" fill="#DAA520" font-weight="700">⚙️ FUNKCIONALIZAM</text>
        <text x="115" y="62" text-anchor="middle" font-family="DM Serif Display" font-size="11" fill="#F0E0B0">Selekcija najsposobnijih</text>
        <text x="115" y="82" text-anchor="middle" font-family="DM Serif Display" font-size="10" fill="#A89860">Prenosi norme i vrijednosti</text>
        <text x="115" y="100" text-anchor="middle" font-family="DM Serif Display" font-size="10" fill="#A89860">Alokacijska funkcija</text>
        <text x="115" y="118" text-anchor="middle" font-family="DM Serif Display" font-size="10" fill="#A89860">Univerzalistička mjerila</text>
        <text x="115" y="145" text-anchor="middle" font-family="ui-monospace" font-size="8" fill="#8B6914">Durkheim · Parsons</text>
        <text x="115" y="175" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#5A4828" font-style="italic">Manifestne + latentne funkcije</text>

        <rect x="235" y="15" width="210" height="190" rx="12" fill="rgba(192,57,43,.05)" stroke="rgba(192,57,43,.18)" stroke-width="1"/>
        <text x="340" y="40" text-anchor="middle" font-family="Instrument Sans" font-size="11" fill="#E74C3C" font-weight="700">⚡ KONFLIKTNA</text>
        <text x="340" y="62" text-anchor="middle" font-family="DM Serif Display" font-size="11" fill="#F0E0B0">Ideološki aparat države</text>
        <text x="340" y="82" text-anchor="middle" font-family="DM Serif Display" font-size="10" fill="#A89860">Princip korespondencije</text>
        <text x="340" y="100" text-anchor="middle" font-family="DM Serif Display" font-size="10" fill="#A89860">Latentni nastavni program</text>
        <text x="340" y="118" text-anchor="middle" font-family="DM Serif Display" font-size="10" fill="#A89860">Kredencijalizam (Collins)</text>
        <text x="340" y="145" text-anchor="middle" font-family="ui-monospace" font-size="8" fill="#8B6914">Althusser · Bowles &amp; Gintis</text>
        <text x="340" y="175" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#5A4828" font-style="italic">Reproducira klasnu nejednakost</text>

        <rect x="460" y="15" width="210" height="190" rx="12" fill="rgba(124,92,191,.05)" stroke="rgba(124,92,191,.18)" stroke-width="1"/>
        <text x="565" y="40" text-anchor="middle" font-family="Instrument Sans" font-size="11" fill="#9B59B6" font-weight="700">🎭 INTERAKCIONIZAM</text>
        <text x="565" y="62" text-anchor="middle" font-family="DM Serif Display" font-size="11" fill="#F0E0B0">Tipiziranje učenika</text>
        <text x="565" y="82" text-anchor="middle" font-family="DM Serif Display" font-size="10" fill="#A89860">Etiketiranje (negativno tip.)</text>
        <text x="565" y="100" text-anchor="middle" font-family="DM Serif Display" font-size="10" fill="#A89860">Samoispunjujuće proročanstvo</text>
        <text x="565" y="118" text-anchor="middle" font-family="DM Serif Display" font-size="10" fill="#A89860">Učeničke strategije (Woods)</text>
        <text x="565" y="145" text-anchor="middle" font-family="ui-monospace" font-size="8" fill="#8B6914">Goffman · Woods</text>
        <text x="565" y="175" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#5A4828" font-style="italic">Značenja u učionici</text>
      </svg>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">Kako ovo dolazi na maturi — primjeri</div><div class="sec-line"></div></div>
    <div class="box-warn">
      <div class="bw-ico">📝</div>
      <div class="bw-body">
        <div class="bw-title">Primjer maturskog pitanja — višestruki izbor</div>
        <div class="bw-txt">„Koja sociološka perspektiva tumači društvo kao sustav sastavljen od međusobno povezanih dijelova koji imaju određenu ulogu i pridonose održavanju stabilnosti društva?" → A. feministička, B. <strong>funkcionalistička ✓</strong>, C. interakcionistička, D. konfliktna. Ključne riječi: „sustav", „međusobno povezani", „stabilnost" → uvijek funkcionalizam.</div>
      </div>
    </div>
    <div class="box-warn">
      <div class="bw-ico">📝</div>
      <div class="bw-body">
        <div class="bw-title">Primjer maturskog pitanja — kratki odgovor</div>
        <div class="bw-txt">„Koja se teorijska perspektiva temelji na Weberovu proučavanju društvenoga djelovanja pojedinaca te interpretaciji takvoga djelovanja?" → Odgovor: <strong>interakcionistička perspektiva</strong>. Ključne riječi: „Weber", „djelovanje", „interpretacija" → interakcionizam.</div>
      </div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">Brzi test — sortiraj primjer u perspektivu</div><div class="sec-line"></div></div>
    <div class="pg-wrap">
      <div class="pg-hd"><div class="pg-title">🎯 Kojoj perspektivi pripada?</div><div class="pg-score" id="pg-sc">0 / 8</div></div>
      <div class="pg-body">
        <div class="pg-example" id="pg-ex">Učitavanje...</div>
        <div class="pg-fb" id="pg-fb"></div>
        <div class="pg-opts" id="pg-opts"></div>
        <div style="text-align:center"><button class="pg-next" id="pg-next" onclick="pgNext()">Sljedeće →</button></div>
        <div class="pg-bar"><div class="pg-bar-fill" id="pg-fill" style="width:0%"></div></div>
      </div>
    </div>

    <!-- Discere CTA -->
    <div class="discere-mini">
      <div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div>
      <span><strong>Discere:</strong> Vježbaj s pravim maturalnim pitanjima o perspektivama</span>
      <a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a>
    </div>

    <div class="nav-row"><button class="nb" onclick="sw(0)">← Gradivo</button><button class="nb primary" onclick="sw(2)">Kartice →</button></div>
  </div>

  <!-- ═══════ TAB 2 · FLASHCARDS ═══════ -->
  <div class="layer" id="l2">
    <div class="slbl">Flip kartice — s praćenjem znanja</div>
    <div class="fc-controls">
      <button class="fc-btn" onclick="fcShuffle()">🔀 Promiješaj</button>
      <button class="fc-btn" onclick="fcReset()">🔄 Resetiraj</button>
      <button class="fc-btn" onclick="fcShowAll()">👁 Pokaži sve</button>
      <div class="fc-stats">
        <span class="fc-knew" id="fc-knew-n">0</span> znao
        <span class="fc-didnt" id="fc-didnt-n">0</span> ne znam
        <span style="color:var(--t3)" id="fc-remaining">/ 12</span>
      </div>
    </div>
    <div class="prose" style="margin-bottom:10px">Klikni karticu da vidiš odgovor → ocijeni se sa <strong style="color:var(--green)">Znao ✓</strong> ili <strong style="color:var(--red)">Ne znam ✗</strong>.</div>
    <div class="fc-grid" id="fc-container"></div>
    <div class="fc-done" id="fc-done">
      <div class="fc-done-num" id="fc-done-num">0/0</div>
      <div class="fc-done-txt" id="fc-done-txt">Rezultat</div>
      <div style="margin-top:12px"><button class="fc-btn" onclick="fcReset()" style="padding:8px 20px">🔄 Ponovi samo neznane</button></div>
    </div>
    <div class="nav-row"><button class="nb" onclick="sw(1)">← Perspektive</button><button class="nb primary" onclick="sw(3)">Scenariji →</button></div>
  </div>

  <!-- ═══════ TAB 3 · SCENARIJI ═══════ -->
  <div class="layer" id="l3">
    <div class="slbl">Primijeni na primjer — maturski format</div>
    <div class="prose">Na pravoj maturi dobiješ <strong>situaciju iz života</strong> i moraš prepoznati koji se sociološki pojam primjenjuje. Evo treninga:</div>
    <div class="scenario-box">
      <div class="sc-hd"><div class="sc-hd-title">🔍 Scenarij — primijeni znanje</div><div class="sc-hd-sub">Format identičan maturskom skupnom zadatku</div></div>
      <div class="sc-body">
        <div class="sc-text" id="scn-text"></div>
        <div class="sc-q" id="scn-q"></div>
        <div class="sc-opts" id="scn-opts"></div>
        <div class="sc-fb" id="scn-fb"></div>
        <div class="sc-nav"><button class="sc-next" id="scn-next" onclick="scnNext()">Sljedeći scenarij →</button></div>
        <div class="scn-prog"><div class="scn-prog-fill" id="scn-prog-fill" style="width:0%"></div></div>
        <div class="sc-counter" id="scn-counter"></div>
        <div class="sc-fb" id="scn-score" style="display:none;background:var(--dim-am);border:1px solid var(--bd-am);color:var(--amber-l);text-align:center;padding:16px;margin-top:12px;border-radius:var(--r3)"></div>
      </div>
    </div>
    <div class="nav-row"><button class="nb" onclick="sw(2)">← Kartice</button><button class="nb primary" onclick="sw(4)">Drill →</button></div>
  </div>

  <!-- ═══════ TAB 4 · DRILL ═══════ -->
  <div class="layer" id="l4">
    <div class="slbl">Speed drill — odgovori brzo</div>
    <div class="drill-wrap">
      <div class="drill-hd"><div class="drill-lvl med">⚡ SOCIOLOGIJA DRILL</div><div style="display:flex;gap:12px;align-items:center"><div class="drill-timer" id="drill-timer">0:00</div><span class="drill-wrong-badge" id="drill-wrong-badge" style="display:none">0 ✗</span><div class="drill-prog" id="drill-prog">1 / 18</div></div></div>
      <div class="drill-body">
        <div class="drill-q" id="drill-q">Učitavanje...</div>
        <div id="drill-fb" class="drill-fb"></div>
        <div class="drill-opts" id="drill-opts"></div>
        <button class="drill-next" id="drill-next" onclick="drillNext()">Sljedeće →</button>
      </div>
      <div class="drill-bar"><div class="drill-bar-fill" id="drill-fill" style="width:0%"></div></div>
      <div class="drill-best" id="drill-best"></div>
      <div style="text-align:center"><button class="drill-retry-wrong" id="drill-retry-wrong" onclick="drillRetryWrong()">🎯 Ponovi samo pogrešne</button></div>
    </div>
    <div class="nav-row"><button class="nb" onclick="sw(3)">← Scenariji</button><button class="nb primary" onclick="sw(5)">Poveži →</button></div>
  </div>

  <!-- ═══════ TAB 5 · MATCH ═══════ -->
  <div class="layer" id="l5">
    <div class="slbl">Poveži autora s pojmom</div>
    <div class="mg-diff">
      <span class="mg-diff-lbl">Težina:</span>
      <button class="mg-diff-btn" onclick="setMatchDiff(4)" id="md-4">Lako (4)</button>
      <button class="mg-diff-btn active" onclick="setMatchDiff(6)" id="md-6">Srednje (6)</button>
      <button class="mg-diff-btn" onclick="setMatchDiff(8)" id="md-8">Teško (8)</button>
    </div>
    <div class="match-game">
      <div class="mg-head" id="mg-head"><div class="mg-title">🎯 Poveži — 6 parova</div><div style="display:flex;align-items:center;gap:8px"><span class="match-timer" id="match-timer">0:00</span><div class="mg-score" id="mg-sc">0 / 6</div></div></div>
      <div class="mg-body">
        <div class="mg-cols"><div><div class="mg-col-lbl">Autor / pojam</div><div class="mg-items" id="mg-left"></div></div><div><div class="mg-col-lbl">Definicija / doprinos</div><div class="mg-items" id="mg-right"></div></div></div>
        <div class="mg-fb" id="mg-fb"></div>
        <button class="mg-reset" id="mg-reset" onclick="matchReset()">🔄 Igraj ponovo</button>
      </div>
    </div>
    <div class="nav-row"><button class="nb" onclick="sw(4)">← Drill</button><button class="nb primary" onclick="sw(6)">Kviz →</button></div>
  </div>

  <!-- ═══════ TAB 6 · KVIZ ═══════ -->
  <div class="layer" id="l6">
    <div class="slbl">Provjera znanja — 12 pitanja</div>
    <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">
      <button class="fc-btn" onclick="shuffleQuiz()" style="font-size:10px">🔀 Promiješaj redoslijed</button>
      <button class="fc-btn" onclick="restartQuiz()" style="font-size:10px">🔄 Resetiraj</button>
    </div>
    <!-- Score history -->
    <div class="qh-wrap" id="qh-wrap">
      <div class="qh-title"><span>📈 Povijest rezultata</span><span class="qh-clear" onclick="clearHistory()">Obriši</span></div>
      <div id="qh-body"><div class="qh-empty" id="qh-empty">Još nema rezultata — riješi kviz prvi put.</div></div>
    </div>
    <div class="quiz-prog-label"><span id="quiz-prog-txt">0 / 16 odgovoreno</span></div>
    <div class="quiz-prog-bar"><div class="quiz-prog-fill" id="quiz-prog-fill" style="width:0%"></div></div>
    <div id="quiz-container"></div>
    <div class="score-box" id="score">
      <div class="score-num" id="snum">0/0</div>
      <div class="score-lbl" id="slbl2">Rezultat</div>
      <div class="score-btns">
        <button class="nb primary" onclick="restartQuiz()">🔄 Ponovi</button>
        <button class="nb" id="retry-btn" onclick="startRetry()" style="display:none">🎯 Ponovi pogrešne</button>
      </div>
    </div>
    <div class="retry-banner" id="retry-banner"><div class="retry-banner-txt">Ponavljaš samo pogrešne odgovore (<span id="retry-count">0</span>)</div></div>
    <!-- Discere CTA in quiz -->
    <div class="discere-mini">
      <div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div>
      <span>Želiš još zadataka? <strong>Discere</strong> ima sve maturalne zadatke iz sociologije 2010.–2025.</span>
      <a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a>
    </div>
    <div class="nav-row"><button class="nb" onclick="sw(5)">← Poveži</button><button class="nb primary" onclick="sw(7)">Checkpoint →</button></div>
  </div>

  <!-- ═══════ TAB 7 · CHECKPOINT ═══════ -->
  <div class="layer" id="l7">
    <div class="slbl">Checkpoint — označi što si svladao/la</div>
    <div class="cp-wrap">
      <div class="cp-hd"><div class="cp-title">✅ Kontrolna lista — S01</div><div style="display:flex;gap:8px;align-items:center"><button class="cp-reset" onclick="cpResetAll()">Resetiraj</button><div class="cp-pct" id="cp-pct">0%</div></div></div>
      <div class="cp-body">
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam definirati sociološku imaginaciju (Mills)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam što su društvene činjenice (Durkheim)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem 4 tipa samoubojstava i integraciju/regulaciju</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam 4 Weberova tipa socijalnog djelovanja</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razlikujem manifestne i latentne funkcije (Merton)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razlikujem 3 perspektive i njihove autore</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam ključne pojmove: Comte, Spencer, Marx, Durkheim, Weber</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam razliku mikro vs makro sociologije</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Mogu primijeniti pojmove na scenarij iz života</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Riješio/la kviz s 80%+ točnosti</div></div>
      </div>
      <div class="cp-footer"><span class="cp-footer-txt" id="cp-footer-txt">0 / 10 završeno</span><div class="cp-bar"><div class="cp-bar-fill" id="cp-bar-fill" style="width:0%"></div></div></div>
    </div>
    <div class="nav-row"><button class="nb" onclick="sw(6)">← Kviz</button><button class="nb primary" onclick="sw(8)">Pojmovnik →</button></div>
  </div>

  <!-- TAB 8 · POJMOVNIK (S01 only — has 8 tabs) -->
  <div class="layer" id="l8">
    <div class="slbl">Pojmovnik — 70 ključnih sociologijskih pojmova</div>
    <div class="tags"><span class="pill p-am">70 pojmova</span><span class="pill p-ho">12 kategorija</span><span class="pill p-v">maturski vokabular</span></div>

    <div class="box-int">
      <div class="box-int-lbl">📚 Kako koristiti</div>
      <div class="box-int-txt">Svaki maturski ispit traži poznavanje definicija. Koristi <strong>pretragu</strong> (pojam, prezime sociologa, ključna riječ) ili <strong>filtere po kategoriji</strong>. Svaki pojam ima oznaku skripte (S01–S12) gdje je detaljno obrađen.</div>
    </div>

    <div class="pojm-tools">
      <div class="pojm-search-row">
        <input type="text" id="pojm-search" class="pojm-search" placeholder="🔍 Pretraži pojmove (npr. otudjenost, Bourdieu, anomija, gentrifikacija...)" aria-label="Pretraži pojmove" autocomplete="off">
        <button type="button" class="pojm-clear" onclick="pojmClear()" aria-label="Očisti pretragu">✕ Očisti</button>
      </div>
      <div class="pojm-filters" role="group" aria-label="Filtriraj po kategoriji">
        <button class="pojm-filter on" data-cat="all" onclick="pojmFilter('all')">Sve<span class="n">· 70</span></button>
        <button class="pojm-filter" data-cat="paradigma" onclick="pojmFilter('paradigma')">Paradigme<span class="n">· 5</span></button>
        <button class="pojm-filter" data-cat="klasici" onclick="pojmFilter('klasici')">Klasici (Marx/Weber/Durkheim)<span class="n">· 13</span></button>
        <button class="pojm-filter" data-cat="stratifikacija" onclick="pojmFilter('stratifikacija')">Stratifikacija<span class="n">· 7</span></button>
        <button class="pojm-filter" data-cat="devijantnost" onclick="pojmFilter('devijantnost')">Kultura + devijantnost<span class="n">· 6</span></button>
        <button class="pojm-filter" data-cat="socijalizacija" onclick="pojmFilter('socijalizacija')">Socijalizacija<span class="n">· 6</span></button>
        <button class="pojm-filter" data-cat="obitelj" onclick="pojmFilter('obitelj')">Obitelj i brak<span class="n">· 6</span></button>
        <button class="pojm-filter" data-cat="obrazovanje" onclick="pojmFilter('obrazovanje')">Obrazovanje<span class="n">· 4</span></button>
        <button class="pojm-filter" data-cat="religija" onclick="pojmFilter('religija')">Religija<span class="n">· 3</span></button>
        <button class="pojm-filter" data-cat="rad" onclick="pojmFilter('rad')">Rad i ekonomija<span class="n">· 5</span></button>
        <button class="pojm-filter" data-cat="urbanizam" onclick="pojmFilter('urbanizam')">Urbanizam<span class="n">· 6</span></button>
        <button class="pojm-filter" data-cat="promjene" onclick="pojmFilter('promjene')">Društvene promjene<span class="n">· 3</span></button>
        <button class="pojm-filter" data-cat="metode" onclick="pojmFilter('metode')">Metodologija<span class="n">· 6</span></button>
      </div>
      <div class="pojm-stats" id="pojm-stats">Prikazano <b>70</b> od <b>70</b> pojmova</div>
    </div>

    <div class="pojm-grid" id="pojm-grid">
      <div class="pojm" data-cat="paradigma" data-ch="S01" data-search="sociološka imaginacija millsov pojam — sposobnost povezivanja osobnih problema s širim društvenim strukturama i povijesnim procesima. mills imaginacija osobno drustveno"><div class="pojm-head"><div class="pojm-word">Sociološka imaginacija</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Millsov pojam — sposobnost povezivanja osobnih problema s širim društvenim strukturama i povijesnim procesima.</div></div>
      <div class="pojm" data-cat="paradigma" data-ch="S01" data-search="funkcionalizam paradigma koja promatra društvo kao sustav međusobno povezanih dijelova, gdje svaki dio ima svoju funkciju. durkheim, parsons. durkheim parsons sustav ravnoteza"><div class="pojm-head"><div class="pojm-word">Funkcionalizam</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Paradigma koja promatra društvo kao sustav međusobno povezanih dijelova, gdje svaki dio ima svoju funkciju. Durkheim, Parsons.</div></div>
      <div class="pojm" data-cat="paradigma" data-ch="S01" data-search="konfliktna perspektiva paradigma koja naglašava sukobe interesa između društvenih skupina kao motor promjene. marx, dahrendorf. marx klasna borba sukob"><div class="pojm-head"><div class="pojm-word">Konfliktna perspektiva</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Paradigma koja naglašava sukobe interesa između društvenih skupina kao motor promjene. Marx, Dahrendorf.</div></div>
      <div class="pojm" data-cat="paradigma" data-ch="S01" data-search="simbolički interakcionizam mikro paradigma — ljudi djeluju na osnovu značenja koje pridaju stvarima. mead, blumer, goffman. mead blumer goffman znacenja"><div class="pojm-head"><div class="pojm-word">Simbolički interakcionizam</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Mikro paradigma — ljudi djeluju na osnovu značenja koje pridaju stvarima. Mead, Blumer, Goffman.</div></div>
      <div class="pojm" data-cat="paradigma" data-ch="S01" data-search="anomija durkheimov pojam — stanje bezakonja ili slabih normi u društvu. merton kasnije primjenjuje na devijantnost. durkheim merton bezakonje norme"><div class="pojm-head"><div class="pojm-word">Anomija</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Durkheimov pojam — stanje bezakonja ili slabih normi u društvu. Merton kasnije primjenjuje na devijantnost.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S01" data-search="baza i nadgradnja marxov koncept — ekonomska baza (odnosi proizvodnje) određuje nadgradnju (pravo, politiku, kulturu, religiju). marx ekonomija ideologija"><div class="pojm-head"><div class="pojm-word">Baza i nadgradnja</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Marxov koncept — ekonomska baza (odnosi proizvodnje) određuje nadgradnju (pravo, politiku, kulturu, religiju).</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S11" data-search="otuđenost marxov pojam — radnik u kapitalizmu otuđen od 4 stvari: procesa rada, proizvoda, drugih radnika, samog sebe. marx rad alienacija"><div class="pojm-head"><div class="pojm-word">Otuđenost</div><span class="pojm-chip" title="Obrađeno u S11">S11</span></div><div class="pojm-def">Marxov pojam — radnik u kapitalizmu otuđen od 4 stvari: procesa rada, proizvoda, drugih radnika, samog sebe.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S06" data-search="klasa po sebi / za sebe marx: „klasa po sebi" = objektivno postoji; „klasa za sebe" = svjesna svojih interesa i djeluje politički. marx klasna svijest"><div class="pojm-head"><div class="pojm-word">Klasa po sebi / za sebe</div><span class="pojm-chip" title="Obrađeno u S06">S06</span></div><div class="pojm-def">Marx: „klasa po sebi" = objektivno postoji; „klasa za sebe" = svjesna svojih interesa i djeluje politički.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S10" data-search="opijum za narod marx — religija kao sredstvo kojim vladajuća klasa umiruje eksploatirane, preusmjeravajući ih na zagrobni život. marx religija klasa"><div class="pojm-head"><div class="pojm-word">Opijum za narod</div><span class="pojm-chip" title="Obrađeno u S10">S10</span></div><div class="pojm-def">Marx — religija kao sredstvo kojim vladajuća klasa umiruje eksploatirane, preusmjeravajući ih na zagrobni život.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S06" data-search="tripartitna stratifikacija weber: društvena nejednakost ima 3 dimenzije — klasa (ekonomska), status (prestiž), moć (politika). protiv marxove jednodimenzionalne klasne analize. weber klasa status moc"><div class="pojm-head"><div class="pojm-word">Tripartitna stratifikacija</div><span class="pojm-chip" title="Obrađeno u S06">S06</span></div><div class="pojm-def">Weber: društvena nejednakost ima 3 dimenzije — klasa (ekonomska), status (prestiž), moć (politika). Protiv Marxove jednodimenzionalne klasne analize.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S03" data-search="racionalizacija weberov pojam — proces u kojem racionalnost i kalkulacija zamjenjuju tradiciju i magiju u modernom društvu. weber birokracija modernost"><div class="pojm-head"><div class="pojm-word">Racionalizacija</div><span class="pojm-chip" title="Obrađeno u S03">S03</span></div><div class="pojm-def">Weberov pojam — proces u kojem racionalnost i kalkulacija zamjenjuju tradiciju i magiju u modernom društvu.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S10" data-search="protestantska etika weber: kalvinistička etika (poziv, štednja, rad) nehotično stvorila kapitalizam. iz „protestantska etika i duh kapitalizma" (1905). weber kalvin kapitalizam"><div class="pojm-head"><div class="pojm-word">Protestantska etika</div><span class="pojm-chip" title="Obrađeno u S10">S10</span></div><div class="pojm-def">Weber: kalvinistička etika (poziv, štednja, rad) nehotično stvorila kapitalizam. Iz „Protestantska etika i duh kapitalizma" (1905).</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S03" data-search="birokracija weber: idealno-tipska organizacija modernog društva — hijerarhija, pravila, specijalizacija, impersonalnost. weber organizacija modernost"><div class="pojm-head"><div class="pojm-word">Birokracija</div><span class="pojm-chip" title="Obrađeno u S03">S03</span></div><div class="pojm-def">Weber: idealno-tipska organizacija modernog društva — hijerarhija, pravila, specijalizacija, impersonalnost.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S01" data-search="idealni tip weberov metodološki alat — apstraktni model stvarnosti za usporedbu, ne realan opis. „čista" birokracija, „čisti" kapitalizam. weber metoda model"><div class="pojm-head"><div class="pojm-word">Idealni tip</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Weberov metodološki alat — apstraktni model stvarnosti za usporedbu, ne realan opis. „Čista" birokracija, „čisti" kapitalizam.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S03" data-search="mehanička solidarnost durkheim: integracija tradicionalnog društva — jaka kolektivna svijest, slična iskustva, malo podjele rada. durkheim tradicionalno selo"><div class="pojm-head"><div class="pojm-word">Mehanička solidarnost</div><span class="pojm-chip" title="Obrađeno u S03">S03</span></div><div class="pojm-def">Durkheim: integracija tradicionalnog društva — jaka kolektivna svijest, slična iskustva, malo podjele rada.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S03" data-search="organska solidarnost durkheim: integracija modernog društva — razvijena podjela rada, međuovisnost specijaliziranih pojedinaca. durkheim moderno podjela rada"><div class="pojm-head"><div class="pojm-word">Organska solidarnost</div><span class="pojm-chip" title="Obrađeno u S03">S03</span></div><div class="pojm-def">Durkheim: integracija modernog društva — razvijena podjela rada, međuovisnost specijaliziranih pojedinaca.</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S01" data-search="društvena činjenica durkheim: stvari koje postoje izvan pojedinca i prisiljavaju ga (zakon, moral, jezik). proučavaju se „kao stvari". durkheim metoda objektivno"><div class="pojm-head"><div class="pojm-word">Društvena činjenica</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Durkheim: stvari koje postoje izvan pojedinca i prisiljavaju ga (zakon, moral, jezik). Proučavaju se „kao stvari".</div></div>
      <div class="pojm" data-cat="klasici" data-ch="S01" data-search="kolektivna svijest durkheim: zajednička vjerovanja i osjećaji članova društva. jaka u tradicionalnom, slaba u modernom. durkheim kolektivno"><div class="pojm-head"><div class="pojm-word">Kolektivna svijest</div><span class="pojm-chip" title="Obrađeno u S01">S01</span></div><div class="pojm-def">Durkheim: zajednička vjerovanja i osjećaji članova društva. Jaka u tradicionalnom, slaba u modernom.</div></div>
      <div class="pojm" data-cat="stratifikacija" data-ch="S06" data-search="stratifikacija sustavna nejednakost — raspored ljudi u hijerarhijske slojeve prema bogatstvu, statusu, moći. slojevi nejednakost hijerarhija"><div class="pojm-head"><div class="pojm-word">Stratifikacija</div><span class="pojm-chip" title="Obrađeno u S06">S06</span></div><div class="pojm-def">Sustavna nejednakost — raspored ljudi u hijerarhijske slojeve prema bogatstvu, statusu, moći.</div></div>
      <div class="pojm" data-cat="stratifikacija" data-ch="S06" data-search="socijalna pokretljivost kretanje pojedinaca i skupina između društvenih slojeva. vertikalna (gore/dolje), horizontalna (isti sloj, nova pozicija). vertikalna horizontalna mobilnost"><div class="pojm-head"><div class="pojm-word">Socijalna pokretljivost</div><span class="pojm-chip" title="Obrađeno u S06">S06</span></div><div class="pojm-def">Kretanje pojedinaca i skupina između društvenih slojeva. Vertikalna (gore/dolje), horizontalna (isti sloj, nova pozicija).</div></div>
      <div class="pojm" data-cat="stratifikacija" data-ch="S06" data-search="davis-moore teza funkcionalistička teza — nejednakost je funkcionalna jer privlači talentirane u važna, zahtjevna zanimanja (liječnike, znanstvenike). funkcionalizam nejednakost zanimanje"><div class="pojm-head"><div class="pojm-word">Davis-Moore teza</div><span class="pojm-chip" title="Obrađeno u S06">S06</span></div><div class="pojm-def">Funkcionalistička teza — nejednakost je funkcionalna jer privlači talentirane u važna, zahtjevna zanimanja (liječnike, znanstvenike).</div></div>
      <div class="pojm" data-cat="stratifikacija" data-ch="S07" data-search="apsolutno siromaštvo nedostatak osnovnih sredstava za preživljavanje — hrana, voda, smještaj. mjeri se fiksnom linijom. siromastvo prezivljavanje"><div class="pojm-head"><div class="pojm-word">Apsolutno siromaštvo</div><span class="pojm-chip" title="Obrađeno u S07">S07</span></div><div class="pojm-def">Nedostatak osnovnih sredstava za preživljavanje — hrana, voda, smještaj. Mjeri se fiksnom linijom.</div></div>
      <div class="pojm" data-cat="stratifikacija" data-ch="S07" data-search="relativno siromaštvo životni standard ispod prosjeka društva — ne nužno gladovanje, ali isključenost iz uobičajenih obrazaca. siromastvo prosjek iskljucenost"><div class="pojm-head"><div class="pojm-word">Relativno siromaštvo</div><span class="pojm-chip" title="Obrađeno u S07">S07</span></div><div class="pojm-def">Životni standard ispod prosjeka društva — ne nužno gladovanje, ali isključenost iz uobičajenih obrazaca.</div></div>
      <div class="pojm" data-cat="stratifikacija" data-ch="S07" data-search="socijalna isključenost šira od siromaštva — onemogućenost sudjelovanja u ekonomskom, političkom i društvenom životu (romi, beskućnici, invalidi). iskljucenost marginalizacija"><div class="pojm-head"><div class="pojm-word">Socijalna isključenost</div><span class="pojm-chip" title="Obrađeno u S07">S07</span></div><div class="pojm-def">Šira od siromaštva — onemogućenost sudjelovanja u ekonomskom, političkom i društvenom životu (Romi, beskućnici, invalidi).</div></div>
      <div class="pojm" data-cat="stratifikacija" data-ch="S04" data-search="kulturni kapital bourdieuov pojam — znanje, ukusi, načini ponašanja koje baština djeca srednje klase, a koji im otvaraju vrata u obrazovanju i karijeri. bourdieu obrazovanje ukus"><div class="pojm-head"><div class="pojm-word">Kulturni kapital</div><span class="pojm-chip" title="Obrađeno u S04">S04</span></div><div class="pojm-def">Bourdieuov pojam — znanje, ukusi, načini ponašanja koje baština djeca srednje klase, a koji im otvaraju vrata u obrazovanju i karijeri.</div></div>
      <div class="pojm" data-cat="devijantnost" data-ch="S04" data-search="kultura način života neke zajednice — jezik, vjerovanja, norme, vrijednosti, rituali, materijalni predmeti. vrijednosti norme jezik"><div class="pojm-head"><div class="pojm-word">Kultura</div><span class="pojm-chip" title="Obrađeno u S04">S04</span></div><div class="pojm-def">Način života neke zajednice — jezik, vjerovanja, norme, vrijednosti, rituali, materijalni predmeti.</div></div>
      <div class="pojm" data-cat="devijantnost" data-ch="S04" data-search="etnocentrizam procjena drugih kultura iz perspektive vlastite (koja se smatra „normalnom"). suprotno: kulturni relativizam. kultura procjena"><div class="pojm-head"><div class="pojm-word">Etnocentrizam</div><span class="pojm-chip" title="Obrađeno u S04">S04</span></div><div class="pojm-def">Procjena drugih kultura iz perspektive vlastite (koja se smatra „normalnom"). Suprotno: kulturni relativizam.</div></div>
      <div class="pojm" data-cat="devijantnost" data-ch="S04" data-search="subkultura skupina unutar šire kulture s vlastitim normama, stilom, vrijednostima (hipsteri, gameri, gotharska subkultura). potkultura stilovi"><div class="pojm-head"><div class="pojm-word">Subkultura</div><span class="pojm-chip" title="Obrađeno u S04">S04</span></div><div class="pojm-def">Skupina unutar šire kulture s vlastitim normama, stilom, vrijednostima (hipsteri, gameri, gotharska subkultura).</div></div>
      <div class="pojm" data-cat="devijantnost" data-ch="S04" data-search="devijantnost ponašanje koje krši društvene norme. relativno — što je devijantno u jednom društvu može biti normalno u drugom. norme krsenje"><div class="pojm-head"><div class="pojm-word">Devijantnost</div><span class="pojm-chip" title="Obrađeno u S04">S04</span></div><div class="pojm-def">Ponašanje koje krši društvene norme. Relativno — što je devijantno u jednom društvu može biti normalno u drugom.</div></div>
      <div class="pojm" data-cat="devijantnost" data-ch="S04" data-search="mertonova tipologija 5 načina adaptacije na jaz između kulturnih ciljeva i legalnih sredstava: konformist, inovator, ritualist, povlačeni, buntovnik. merton anomija adaptacija"><div class="pojm-head"><div class="pojm-word">Mertonova tipologija</div><span class="pojm-chip" title="Obrađeno u S04">S04</span></div><div class="pojm-def">5 načina adaptacije na jaz između kulturnih ciljeva i legalnih sredstava: konformist, inovator, ritualist, povlačeni, buntovnik.</div></div>
      <div class="pojm" data-cat="devijantnost" data-ch="S04" data-search="labeling teorija becker: devijantnost nastaje kad moćniji etiketiraju (označe) ponašanje kao takvo. „outsajderi" postaju devijantni kroz etiketu. becker etikete outsideri"><div class="pojm-head"><div class="pojm-word">Labeling teorija</div><span class="pojm-chip" title="Obrađeno u S04">S04</span></div><div class="pojm-def">Becker: devijantnost nastaje kad moćniji etiketiraju (označe) ponašanje kao takvo. „Outsajderi" postaju devijantni kroz etiketu.</div></div>
      <div class="pojm" data-cat="socijalizacija" data-ch="S05" data-search="socijalizacija proces učenja kulture vlastitog društva — vrijednosti, norme, uloge. traje cijeli život. ucenje kultura uloge"><div class="pojm-head"><div class="pojm-word">Socijalizacija</div><span class="pojm-chip" title="Obrađeno u S05">S05</span></div><div class="pojm-def">Proces učenja kulture vlastitog društva — vrijednosti, norme, uloge. Traje cijeli život.</div></div>
      <div class="pojm" data-cat="socijalizacija" data-ch="S05" data-search="primarna socijalizacija najranija faza — u obitelji, u djetinjstvu. temeljna — oblikuje osobnost. obitelj djetinjstvo"><div class="pojm-head"><div class="pojm-word">Primarna socijalizacija</div><span class="pojm-chip" title="Obrađeno u S05">S05</span></div><div class="pojm-def">Najranija faza — u obitelji, u djetinjstvu. Temeljna — oblikuje osobnost.</div></div>
      <div class="pojm" data-cat="socijalizacija" data-ch="S05" data-search="sekundarna socijalizacija kasnija faza — u školi, s vršnjacima, na poslu, kroz medije. nadogradnja primarne. skola vrsnjaci mediji"><div class="pojm-head"><div class="pojm-word">Sekundarna socijalizacija</div><span class="pojm-chip" title="Obrađeno u S05">S05</span></div><div class="pojm-def">Kasnija faza — u školi, s vršnjacima, na poslu, kroz medije. Nadogradnja primarne.</div></div>
      <div class="pojm" data-cat="socijalizacija" data-ch="S05" data-search="i i me (mead) mead: „i" = spontano, kreativno ja. „me" = socijalizirano ja, unutarnji glas društva. self = interakcija i i me. mead self identitet"><div class="pojm-head"><div class="pojm-word">I i Me (Mead)</div><span class="pojm-chip" title="Obrađeno u S05">S05</span></div><div class="pojm-def">Mead: „I" = spontano, kreativno ja. „Me" = socijalizirano ja, unutarnji glas društva. Self = interakcija I i Me.</div></div>
      <div class="pojm" data-cat="socijalizacija" data-ch="S05" data-search="goffmanova dramaturgija život kao predstava — „prednja pozornica" (javni performans) i „stražnja" (privatno ja). instagram je prednja pozornica. goffman predstava instagram"><div class="pojm-head"><div class="pojm-word">Goffmanova dramaturgija</div><span class="pojm-chip" title="Obrađeno u S05">S05</span></div><div class="pojm-def">Život kao predstava — „prednja pozornica" (javni performans) i „stražnja" (privatno ja). Instagram je prednja pozornica.</div></div>
      <div class="pojm" data-cat="socijalizacija" data-ch="S05" data-search="značajni drugi osobe važne za izgradnju identiteta — roditelji, prijatelji, učitelji. mead: preko njih učimo „generaliziranog drugog". mead roditelji identitet"><div class="pojm-head"><div class="pojm-word">Značajni drugi</div><span class="pojm-chip" title="Obrađeno u S05">S05</span></div><div class="pojm-def">Osobe važne za izgradnju identiteta — roditelji, prijatelji, učitelji. Mead: preko njih učimo „generaliziranog drugog".</div></div>
      <div class="pojm" data-cat="obitelj" data-ch="S08" data-search="nuklearna obitelj roditelji + djeca pod istim krovom. tipična za industrijska društva (parsons: funkcionalna za kapitalizam — mobilna). parsons industrijsko mala"><div class="pojm-head"><div class="pojm-word">Nuklearna obitelj</div><span class="pojm-chip" title="Obrađeno u S08">S08</span></div><div class="pojm-def">Roditelji + djeca pod istim krovom. Tipična za industrijska društva (Parsons: funkcionalna za kapitalizam — mobilna).</div></div>
      <div class="pojm" data-cat="obitelj" data-ch="S08" data-search="proširena obitelj tri ili više generacija zajedno — djedovi, roditelji, djeca, stričevi. tipična za tradicionalna društva. tradicionalno tri generacije"><div class="pojm-head"><div class="pojm-word">Proširena obitelj</div><span class="pojm-chip" title="Obrađeno u S08">S08</span></div><div class="pojm-def">Tri ili više generacija zajedno — djedovi, roditelji, djeca, stričevi. Tipična za tradicionalna društva.</div></div>
      <div class="pojm" data-cat="obitelj" data-ch="S08" data-search="monoparentalna jedan roditelj + djeca. posljedica razvoda, smrti partnera, izbora. rastući tip u modernom društvu. samohrana razvod"><div class="pojm-head"><div class="pojm-word">Monoparentalna</div><span class="pojm-chip" title="Obrađeno u S08">S08</span></div><div class="pojm-def">Jedan roditelj + djeca. Posljedica razvoda, smrti partnera, izbora. Rastući tip u modernom društvu.</div></div>
      <div class="pojm" data-cat="obitelj" data-ch="S08" data-search="parsonsove funkcije parsons: 2 ključne funkcije obitelji u modernom društvu: (1) primarna socijalizacija djece, (2) stabilizacija odraslih osobnosti. parsons funkcionalizam"><div class="pojm-head"><div class="pojm-word">Parsonsove funkcije</div><span class="pojm-chip" title="Obrađeno u S08">S08</span></div><div class="pojm-def">Parsons: 2 ključne funkcije obitelji u modernom društvu: (1) primarna socijalizacija djece, (2) stabilizacija odraslih osobnosti.</div></div>
      <div class="pojm" data-cat="obitelj" data-ch="S08" data-search="čisti odnos (giddens) moderna veza temeljena na emocionalnom zadovoljstvu — traje dok oboje uživaju. suprotno tradicionalnom braku „dok smrt nas ne rastavi". giddens moderna veza"><div class="pojm-head"><div class="pojm-word">Čisti odnos (Giddens)</div><span class="pojm-chip" title="Obrađeno u S08">S08</span></div><div class="pojm-def">Moderna veza temeljena na emocionalnom zadovoljstvu — traje dok oboje uživaju. Suprotno tradicionalnom braku „dok smrt nas ne rastavi".</div></div>
      <div class="pojm" data-cat="obitelj" data-ch="S08" data-search="incest tabu univerzalna zabrana seksualnih odnosa između bliskih srodnika. lévi-strauss: temelj za razmjenu i savezništvo između grupa. levi-strauss zabrana"><div class="pojm-head"><div class="pojm-word">Incest tabu</div><span class="pojm-chip" title="Obrađeno u S08">S08</span></div><div class="pojm-def">Univerzalna zabrana seksualnih odnosa između bliskih srodnika. Lévi-Strauss: temelj za razmjenu i savezništvo između grupa.</div></div>
      <div class="pojm" data-cat="obrazovanje" data-ch="S09" data-search="skriveni kurikulum implicitne lekcije koje škola uči osim eksplicitnog gradiva — poslušnost, hijerarhija, natjecanje, točnost. bowles/gintis. bowles gintis poslusnost"><div class="pojm-head"><div class="pojm-word">Skriveni kurikulum</div><span class="pojm-chip" title="Obrađeno u S09">S09</span></div><div class="pojm-def">Implicitne lekcije koje škola uči osim eksplicitnog gradiva — poslušnost, hijerarhija, natjecanje, točnost. Bowles/Gintis.</div></div>
      <div class="pojm" data-cat="obrazovanje" data-ch="S09" data-search="teorija podudaranja bowles/gintis: škola odgovara potrebama kapitalizma — uči discipline, hijerarhiju, prihvaćanje autoriteta. reproducira klasne nejednakosti. bowles gintis reprodukcija"><div class="pojm-head"><div class="pojm-word">Teorija podudaranja</div><span class="pojm-chip" title="Obrađeno u S09">S09</span></div><div class="pojm-def">Bowles/Gintis: škola odgovara potrebama kapitalizma — uči discipline, hijerarhiju, prihvaćanje autoriteta. Reproducira klasne nejednakosti.</div></div>
      <div class="pojm" data-cat="obrazovanje" data-ch="S09" data-search="meritokracija ideal društva gdje uspjeh ovisi o zaslugama (talent + trud), ne porijeklu. kritičari: mit koji legitimira nejednakost. zasluge talent"><div class="pojm-head"><div class="pojm-word">Meritokracija</div><span class="pojm-chip" title="Obrađeno u S09">S09</span></div><div class="pojm-def">Ideal društva gdje uspjeh ovisi o zaslugama (talent + trud), ne porijeklu. Kritičari: mit koji legitimira nejednakost.</div></div>
      <div class="pojm" data-cat="obrazovanje" data-ch="S09" data-search="deschooling (illich) illich: radikalna kritika — škole zatvaraju pamet i stvaraju ovisnost o „stručnjacima". predlaže „učeće mreže" umjesto institucija. illich kritika škole"><div class="pojm-head"><div class="pojm-word">Deschooling (Illich)</div><span class="pojm-chip" title="Obrađeno u S09">S09</span></div><div class="pojm-def">Illich: radikalna kritika — škole zatvaraju pamet i stvaraju ovisnost o „stručnjacima". Predlaže „učeće mreže" umjesto institucija.</div></div>
      <div class="pojm" data-cat="religija" data-ch="S10" data-search="sekularizacija opadanje utjecaja religije u društvu — manja vjera, manje prakse, manja uloga religije u javnom životu. zapadna europa, hrvatska. opadanje vjera"><div class="pojm-head"><div class="pojm-word">Sekularizacija</div><span class="pojm-chip" title="Obrađeno u S10">S10</span></div><div class="pojm-def">Opadanje utjecaja religije u društvu — manja vjera, manje prakse, manja uloga religije u javnom životu. Zapadna Europa, Hrvatska.</div></div>
      <div class="pojm" data-cat="religija" data-ch="S10" data-search="civilna religija bellah: „religija nacije" — zajednički simboli, rituali, mitovi (zastava, himna, predsjednici kao figure). primjer: sad. bellah nacija simboli"><div class="pojm-head"><div class="pojm-word">Civilna religija</div><span class="pojm-chip" title="Obrađeno u S10">S10</span></div><div class="pojm-def">Bellah: „religija nacije" — zajednički simboli, rituali, mitovi (zastava, himna, predsjednici kao figure). Primjer: SAD.</div></div>
      <div class="pojm" data-cat="religija" data-ch="S10" data-search="denominacija veća religijska skupina u pluralističkom društvu, tolerantna prema drugima. nije dominantna crkva, nije sekta. crkva sekta"><div class="pojm-head"><div class="pojm-word">Denominacija</div><span class="pojm-chip" title="Obrađeno u S10">S10</span></div><div class="pojm-def">Veća religijska skupina u pluralističkom društvu, tolerantna prema drugima. Nije dominantna crkva, nije sekta.</div></div>
      <div class="pojm" data-cat="rad" data-ch="S11" data-search="tayloristički menadžment taylor: „znanstveni menadžment" — raščlaniti zadatak na najmanje dijelove, mjeriti vrijeme, kontrolirati radnika. tekuća vrpca. taylor vrpca kontrola"><div class="pojm-head"><div class="pojm-word">Tayloristički menadžment</div><span class="pojm-chip" title="Obrađeno u S11">S11</span></div><div class="pojm-def">Taylor: „znanstveni menadžment" — raščlaniti zadatak na najmanje dijelove, mjeriti vrijeme, kontrolirati radnika. Tekuća vrpca.</div></div>
      <div class="pojm" data-cat="rad" data-ch="S11" data-search="fordizam proizvodni sustav henryja forda — tekuća vrpca, masovna proizvodnja, visoke plaće radnicima da kupuju vlastite proizvode. ford masovna vrpca"><div class="pojm-head"><div class="pojm-word">Fordizam</div><span class="pojm-chip" title="Obrađeno u S11">S11</span></div><div class="pojm-def">Proizvodni sustav Henryja Forda — tekuća vrpca, masovna proizvodnja, visoke plaće radnicima da kupuju vlastite proizvode.</div></div>
      <div class="pojm" data-cat="rad" data-ch="S11" data-search="postfordizam fleksibilna proizvodnja — mali šarže, personalizacija, outsourcing, prekarni rad. apple, zara, uber. fleksibilna prekarni uber"><div class="pojm-head"><div class="pojm-word">Postfordizam</div><span class="pojm-chip" title="Obrađeno u S11">S11</span></div><div class="pojm-def">Fleksibilna proizvodnja — mali šarže, personalizacija, outsourcing, prekarni rad. Apple, Zara, Uber.</div></div>
      <div class="pojm" data-cat="rad" data-ch="S11" data-search="informacijski kapitalizam castells: nova faza kapitalizma — informacija je ključni resurs, mreža ključna organizacija, digitalna podjela rada. castells informacija mreza"><div class="pojm-head"><div class="pojm-word">Informacijski kapitalizam</div><span class="pojm-chip" title="Obrađeno u S11">S11</span></div><div class="pojm-def">Castells: nova faza kapitalizma — informacija je ključni resurs, mreža ključna organizacija, digitalna podjela rada.</div></div>
      <div class="pojm" data-cat="rad" data-ch="S11" data-search="društvo rizika beck: moderno društvo proizvodi nove rizike (klima, nuklearna, genetika) koje ne možemo kontrolirati ni izračunati. beck klima rizik"><div class="pojm-head"><div class="pojm-word">Društvo rizika</div><span class="pojm-chip" title="Obrađeno u S11">S11</span></div><div class="pojm-def">Beck: moderno društvo proizvodi nove rizike (klima, nuklearna, genetika) koje ne možemo kontrolirati ni izračunati.</div></div>
      <div class="pojm" data-cat="urbanizam" data-ch="S12" data-search="urbanizacija proces porasta gradskog stanovništva i nastanka urbanog načina života. mjeri se postotkom stanovništva u gradovima. grad stanovnistvo"><div class="pojm-head"><div class="pojm-word">Urbanizacija</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">Proces porasta gradskog stanovništva i nastanka urbanog načina života. Mjeri se postotkom stanovništva u gradovima.</div></div>
      <div class="pojm" data-cat="urbanizam" data-ch="S12" data-search="gemeinschaft tönnies: „zajednica" — tradicionalne, bliske veze, povjerenje, mala sela. temelj ljudske interakcije u predmodernim društvima. tonnies zajednica selo"><div class="pojm-head"><div class="pojm-word">Gemeinschaft</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">Tönnies: „zajednica" — tradicionalne, bliske veze, povjerenje, mala sela. Temelj ljudske interakcije u predmodernim društvima.</div></div>
      <div class="pojm" data-cat="urbanizam" data-ch="S12" data-search="gesellschaft tönnies: „društvo" — formalni ugovori, anonimnost, racionalnost. moderni grad. prijelaz g→g = modernizacija. tonnies drustvo grad"><div class="pojm-head"><div class="pojm-word">Gesellschaft</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">Tönnies: „društvo" — formalni ugovori, anonimnost, racionalnost. Moderni grad. Prijelaz G→G = modernizacija.</div></div>
      <div class="pojm" data-cat="urbanizam" data-ch="S12" data-search="gentrifikacija „urbano recikliranje" — bogati se vraćaju u zapuštene dijelove grada, obnavljaju zgrade, istiskuju siromašne stanovnike. bogati centar istiskivanje"><div class="pojm-head"><div class="pojm-word">Gentrifikacija</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">„Urbano recikliranje" — bogati se vraćaju u zapuštene dijelove grada, obnavljaju zgrade, istiskuju siromašne stanovnike.</div></div>
      <div class="pojm" data-cat="urbanizam" data-ch="S12" data-search="megalopolis neprekinuti niz povezanih gradova i naselja. tokyo-yokohama-kawasaki (38 mil), boswash (boston-washington). povezani gradovi tokyo"><div class="pojm-head"><div class="pojm-word">Megalopolis</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">Neprekinuti niz povezanih gradova i naselja. Tokyo-Yokohama-Kawasaki (38 mil), BosWash (Boston-Washington).</div></div>
      <div class="pojm" data-cat="urbanizam" data-ch="S12" data-search="wirthov urbanizam wirth: grad = velicina + gustoca + heterogenost → površna poznanstva, anomija, tolerancija prema različitostima. wirth anomija velicina"><div class="pojm-head"><div class="pojm-word">Wirthov urbanizam</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">Wirth: grad = velicina + gustoca + heterogenost → površna poznanstva, anomija, tolerancija prema različitostima.</div></div>
      <div class="pojm" data-cat="promjene" data-ch="S12" data-search="modernizacija proces epohalne promjene — prijelaz iz tradicionalnog u moderno društvo. pokrenut industrijskom i demokratskom revolucijom. moderno industrijska revolucija"><div class="pojm-head"><div class="pojm-word">Modernizacija</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">Proces epohalne promjene — prijelaz iz tradicionalnog u moderno društvo. Pokrenut industrijskom i demokratskom revolucijom.</div></div>
      <div class="pojm" data-cat="promjene" data-ch="S12" data-search="ogburnovo kulturno zaostajanje materijalna kultura (tehnologija) napreduje brže od nematerijalne (vrijednosti, zakoni). npr. društvene mreže prije normi. ogburn tehnologija zakoni"><div class="pojm-head"><div class="pojm-word">Ogburnovo kulturno zaostajanje</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">Materijalna kultura (tehnologija) napreduje brže od nematerijalne (vrijednosti, zakoni). Npr. društvene mreže prije normi.</div></div>
      <div class="pojm" data-cat="promjene" data-ch="S12" data-search="demografska tranzicija Tri etape razvoja stanovništva su predtranzicijska (visoka rodnost i smrtnost), tranzicijska (prvo pada smrtnost, zatim rodnost) i posttranzicijska (niska rodnost i smrtnost). Hrvatska je u trećoj etapi."><div class="pojm-head"><div class="pojm-word">Demografska tranzicija</div><span class="pojm-chip" title="Obrađeno u S12">S12</span></div><div class="pojm-def">Tri etape razvoja stanovništva su predtranzicijska (visoka rodnost i smrtnost), tranzicijska (prvo pada smrtnost, zatim rodnost) i posttranzicijska (niska rodnost i smrtnost). Hrvatska je u trećoj etapi.</div></div>
      <div class="pojm" data-cat="metode" data-ch="S02" data-search="kvantitativne metode mjere i brojevi — ankete, statistike, eksperiment. velik uzorak, generalizacija, objektivnost. anketa brojevi uzorak"><div class="pojm-head"><div class="pojm-word">Kvantitativne metode</div><span class="pojm-chip" title="Obrađeno u S02">S02</span></div><div class="pojm-def">Mjere i brojevi — ankete, statistike, eksperiment. Velik uzorak, generalizacija, objektivnost.</div></div>
      <div class="pojm" data-cat="metode" data-ch="S02" data-search="kvalitativne metode dubinsko razumijevanje — intervju, etnografija, promatranje, analiza sadržaja. mali uzorak, značenja, kontekst. intervju etnografija"><div class="pojm-head"><div class="pojm-word">Kvalitativne metode</div><span class="pojm-chip" title="Obrađeno u S02">S02</span></div><div class="pojm-def">Dubinsko razumijevanje — intervju, etnografija, promatranje, analiza sadržaja. Mali uzorak, značenja, kontekst.</div></div>
      <div class="pojm" data-cat="metode" data-ch="S02" data-search="uzorkovanje odabir dijela populacije za istraživanje. slučajni, sistematski, stratificirani. reprezentativnost = ključ generalizacije. uzorak reprezentativnost"><div class="pojm-head"><div class="pojm-word">Uzorkovanje</div><span class="pojm-chip" title="Obrađeno u S02">S02</span></div><div class="pojm-def">Odabir dijela populacije za istraživanje. Slučajni, sistematski, stratificirani. Reprezentativnost = ključ generalizacije.</div></div>
      <div class="pojm" data-cat="metode" data-ch="S02" data-search="kuhnova paradigma kuhn: znanost ne napreduje linearno nego kroz revolucije — stari okvir zamjenjuje se novim (kopernik, einstein). „paradigmatski pomak". kuhn revolucija"><div class="pojm-head"><div class="pojm-word">Kuhnova paradigma</div><span class="pojm-chip" title="Obrađeno u S02">S02</span></div><div class="pojm-def">Kuhn: znanost ne napreduje linearno nego kroz revolucije — stari okvir zamjenjuje se novim (Kopernik, Einstein). „Paradigmatski pomak".</div></div>
      <div class="pojm" data-cat="metode" data-ch="S02" data-search="mertonov etos znanosti 4 norme: cudos — komunalizam, univerzalizam, dezinteresiranost, organizirani skepticizam. ideal znanstvene zajednice. merton cudos norme"><div class="pojm-head"><div class="pojm-word">Mertonov etos znanosti</div><span class="pojm-chip" title="Obrađeno u S02">S02</span></div><div class="pojm-def">4 norme: CUDOS — komunalizam, univerzalizam, dezinteresiranost, organizirani skepticizam. Ideal znanstvene zajednice.</div></div>
      <div class="pojm" data-cat="metode" data-ch="S02" data-search="totalna institucija (goffman) goffman: zatvor, bolnica, samostan — odsječeno mjesto gdje se život „resetira". uniforma, rutina, pokoravanje, gubitak identiteta. goffman zatvor bolnica"><div class="pojm-head"><div class="pojm-word">Totalna institucija (Goffman)</div><span class="pojm-chip" title="Obrađeno u S02">S02</span></div><div class="pojm-def">Goffman: zatvor, bolnica, samostan — odsječeno mjesto gdje se život „resetira". Uniforma, rutina, pokoravanje, gubitak identiteta.</div></div>
    </div>

    <div class="pojm-empty" id="pojm-empty" style="display:none">Nema rezultata za tvoju pretragu. Probaj drugačije ključne riječi ili resetiraj filter.</div>

    <div class="discere-mini"><div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div><span><strong>Discere:</strong> Vježbaj prepoznavanje pojmova na pravim maturskim zadacima</span><a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a></div>

    <div class="nav-row"><button class="nb" onclick="sw(7)">← Checkpoint</button><button class="nb off">Kraj ✓</button></div>
  </div>


</div></main></div>

<!-- Scroll to top -->
<button class="scroll-top" id="scroll-top" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑</button>

<div class="svg-tooltip" id="svg-tt"><div class="svg-tt-title" id="svg-tt-t"></div><div class="svg-tt-body" id="svg-tt-b"></div></div>

<script>
var LS_PREFIX='soc_s01_';
/* ══ UTILS ══ */
function lsSave(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function lsLoad(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}}
function beep(f,d,v,t){try{var c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=f;o.type=t||'sine';g.gain.setValueAtTime(v||0.08,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+d);o.start(c.currentTime);o.stop(c.currentTime+d)}catch(e){}}
function soundOk(){beep(660,.1,.08);setTimeout(function(){beep(880,.14,.07)},110)}
function soundNg(){beep(200,.18,.08,'sawtooth')}
function soundDone(){[440,550,660,880].forEach(function(f,i){setTimeout(function(){beep(f,.18,.07)},i*90)})}
function toggleSidebar(){document.getElementById('sidebar').classList.toggle('mobile-open');document.getElementById('overlay').classList.toggle('show')}
function closeSidebar(){document.getElementById('sidebar').classList.remove('mobile-open');document.getElementById('overlay').classList.remove('show')}

/* ══ CONFETTI ══ */
function confetti(){for(var i=0;i<40;i++){var el=document.createElement('div');el.className='confetti-piece';el.style.left=Math.random()*100+'vw';el.style.background=['#DAA520','#F0C040','#E8B830','#27AE60','#9B59B6','#E74C3C','#2980B9'][Math.floor(Math.random()*7)];el.style.width=el.style.height=Math.random()*8+4+'px';el.style.borderRadius=Math.random()>.5?'50%':'2px';el.style.animationDuration=Math.random()*2+2+'s';el.style.animationDelay=Math.random()*.5+'s';document.body.appendChild(el);setTimeout(function(){el.remove()},4500)}}

/* ══ SVG TOOLTIP ══ */
var ttTimer;
function showSvgTt(e,title,body){clearTimeout(ttTimer);var tt=document.getElementById('svg-tt');document.getElementById('svg-tt-t').textContent=title;document.getElementById('svg-tt-b').innerHTML=body;var x=e.clientX+12,y=e.clientY+12;if(x+280>window.innerWidth)x=e.clientX-280;if(y+200>window.innerHeight)y=e.clientY-200;tt.style.left=x+'px';tt.style.top=y+'px';tt.classList.add('show');ttTimer=setTimeout(function(){tt.classList.remove('show')},5000)}
document.addEventListener('click',function(e){if(!e.target.closest('.svg-hotspot'))document.getElementById('svg-tt').classList.remove('show')});

/* ══ TAB SWITCH ══ */
function sw(n){
  document.querySelectorAll('.tab').forEach(function(t,i){t.classList.toggle('on',i===n)});
  document.querySelectorAll('.layer').forEach(function(l,i){l.classList.toggle('on',i===n)});
  window.scrollTo({top:0,behavior:'smooth'});
  scrollTabIntoView(n);
  if(n===2&&!fcInitDone){fcRender();fcInitDone=true;}
  if(n===3&&!scnInit)initScenarios();
  if(n===4)drillInit();
  if(n===5)matchInit();
  if(n===6&&!quizRendered){renderQuiz();quizRendered=true;loadHistory();}
  if(n===7)loadCheckpoints();
  if(n===1&&!pgInited)pgInit();
}

/* ══ SCENARIOS ══ */
var SCENARIOS=[
  {text:'Marko dolazi iz radničke obitelji u malom selu. Unatoč odličnom uspjehu, odlučuje ne ići na fakultet jer nitko iz njegove obitelji nikad nije studirao. Kaže: „To nije za ljude poput nas."',q:'Koji sociološki koncept najbolje objašnjava Markovu odluku?',opts:['Sociološka imaginacija','Pozicijska teorija','Afektivno djelovanje','Organska solidarnost'],ok:1,fb:'Pozicijska teorija — djeca su sklona postići istu razinu obrazovanja kao roditelji jer „važu" prednosti i mane drugačije.'},
  {text:'Na nogometnoj utakmici tisuće navijača skandiraju iste pjesme, nose iste boje i osjećaju snažnu pripadnost klubu. Pojedinac koji bi inače bio miran, u gomili postaje glasan i agresivan.',q:'Koji Durkheimov pojam najbolje opisuje ponašanje navijača?',opts:['Regulacija','Anomija','Integracija','Racionalizacija'],ok:2,fb:'Integracija — snažna povezanost s grupom. Gomila pojačava osjećaj pripadnosti i deindividualizacije.'},
  {text:'Josip želi biti odličan učenik. Na satu Sociologije želi pokazati da je zainteresiran i pozorno sluša. Za vrijeme odmora prijateljima govori da mu je sociologija dosadna i da se trudi samo zbog prosjeka.',q:'Kako se naziva Goffmanova teorija kojom se objašnjava Josipovo različito ponašanje?',opts:['Simbolički interakcionizam','Teorija etiketiranja','Dramaturgija','Funkcionalna analiza'],ok:2,fb:'Dramaturgija (Goffman) — na nastavi je „prednji plan" (front stage), a na odmoru „stražnji plan" (backstage).'},
  {text:'Novo istraživanje pokazuje da u Hrvatskoj stopa samoubojstava raste nakon naglog ekonomskog rasta, a ne samo tijekom kriza. Ljudi koji su brzo obogatili osjećaju prazninu i gubitak smisla.',q:'Koji tip samoubojstva prema Durkheimu ovo opisuje?',opts:['Egoistično','Altruistično','Anomično','Fatalističko'],ok:2,fb:'Anomično — preslaba regulacija. Anomija nastaje i kod pozitivnih i negativnih ekonomskih promjena jer se norme raspadaju.'},
  {text:'Influencerica na Instagramu ima 500.000 pratitelja i visok društveni ugled. Ipak, dolazi iz radničke obitelji i nema visoko obrazovanje. Njezin ekonomski položaj ne odgovara njezinom statusu.',q:'Koji Weberov pojam najbolje opisuje ovu situaciju?',opts:['Klasna situacija vs statusna situacija','Tradicionalno djelovanje','Idealni tip','Mehanička solidarnost'],ok:0,fb:'Weber razlikuje 3 dimenzije: ekonomski poredak (klase), socijalni poredak (statusne grupe/prestiž), politički poredak. Klasa i status mogu biti neovisni.'},
  {text:'Učiteljica na početku školske godine pogleda dnevnik i vidi da je učenikov stariji brat bio problematičan. Od prvog dana tretira učenika kao potencijalnog problematičara, a on se počne tako i ponašati.',q:'Koji sociološki koncept objašnjava ovo?',opts:['Anomija','Organska solidarnost','Samoispunjujuće proročanstvo','Pozicijska teorija'],ok:2,fb:'Samoispunjujuće proročanstvo (interakcionistička perspektiva) — očekivanja stvaraju stvarnost. Učiteljica je etiketirala učenika i time proizvela ponašanje koje je očekivala.'},
  {text:'U Hrvatskoj raste postotak kohabitacije (zajednički život bez braka), samačkih domaćinstava i obitelji s jednim roditeljem. Istovremeno, stopa razvoda je viša nego ikad, a prosječna dob prvog braka raste.',q:'Koji proces najbolje opisuje ove promjene?',opts:['Anomija','Modernizacija obitelji','Mehanička solidarnost','Sekularizacija'],ok:1,fb:'Modernizacija obitelji — sve važniji su osobna sloboda, osjećaji i privatnost. Tradicionalni oblici (proširena, patrijarhalna obitelj) ustupaju mjesto raznolikim alternativnim stilovima.'},
  {text:'Tvrtka Apple ima veći godišnji prihod od BDP-a mnogih država. Apple može seliti proizvodnju u zemlje s jeftinijom radnom snagom, izbjegavajući strožu regulaciju u SAD-u.',q:'Koji je sociološki pojam za tvrtke poput Applea koje djeluju u više zemalja?',opts:['Birokracija','Transnacionalne korporacije','Formalna organizacija','Civilno društvo'],ok:1,fb:'Transnacionalne (multinacionalne) korporacije — djeluju u 2+ zemalja, iskorištavaju komparativne prednosti, geografski fleksibilne, uzrokuju novu međunarodnu podjelu rada.'},
  {text:'Mladic koji je nezaposlen smatra da je problem u njemu samom — nije dovoljno marljiv, nije imao srece. Sociolog mu objasnjava da u njegovom gradu 30% mladih nema posao zbog zatvaranja tvornica i da je to STRUKTURNI problem ekonomije, a ne osobni neuspjeh.',q:'Koji koncept C. Wrighta Millsa najbolje opisuje ovu razliku?',opts:['Druge cinjenice (Durkheim)','Sociolosko mastanje — osobne nevolje vs javna pitanja','Idealni tipovi (Weber)','Klasna borba (Marx)'],ok:1,fb:'Sociolosko maštanje (Mills): sposobnost povezivanja osobnih iskustava s drustvenim strukturama. Razlikuje OSOBNE NEVOLJE (problem pojedinca) od JAVNIH PITANJA (strukturni problem koji pogada mnoge). Nezaposlenost 30% mladih = javno pitanje.'},
  {text:'U malom selu na hrvatskim otocima svi rade poljoprivredu i ribarstvo. Imaju slicna iskustva, znaju jedni druge generacijama, dijele iste vrijednosti i obicaje. Kad netko prekrsi normu, cijela zajednica reagira jednako.',q:'Kakva je solidarnost u ovom selu prema Durkheimu?',opts:['Organska solidarnost','Mehanicka solidarnost','Anomicna','Egoisticna'],ok:1,fb:'Mehanicka solidarnost (Durkheim) — tradicionalna drustva s manje razvijenom podjelom rada. Slicna iskustva, jaka kolektivna svijest, snazni osjecaj pripadnosti. Suprotno: organska solidarnost u modernim gradovima gdje su ljudi medjuovisni preko podjele rada.'}
];
var scnIdx=0,scnInit=false;
function initScenarios(){scnInit=true;scnIdx=0;scnScore=0;shuffle(SCENARIOS);showScenario();}
function scnAns(pick,ok){
  var btns=document.querySelectorAll('.sc-opt');btns.forEach(function(b,i){b.classList.add('dis');if(i===ok)b.classList.add('ok');if(i===pick&&i!==ok)b.classList.add('ng');});
  var fb=document.getElementById('scn-fb');
  if(pick===ok){fb.className='sc-fb show ok';fb.textContent='✓ Točno! '+SCENARIOS[scnIdx].fb;scnScore++;soundOk();}
  else{fb.className='sc-fb show ng';fb.textContent='✗ '+SCENARIOS[scnIdx].fb;soundNg();}
  document.getElementById('scn-next').style.display='inline-block';
}
function scnNext(){scnIdx++;showScenario();}
var scnScore=0;
function showScenario(){
  if(scnIdx>=SCENARIOS.length){
    document.getElementById('scn-text').innerHTML='';
    document.getElementById('scn-q').textContent='';
    document.getElementById('scn-opts').innerHTML='';
    document.getElementById('scn-fb').className='sc-fb';document.getElementById('scn-fb').style.display='none';
    document.getElementById('scn-next').style.display='none';
    document.getElementById('scn-counter').textContent='';
    var pct=Math.round(scnScore/SCENARIOS.length*100);
    var el=document.getElementById('scn-score');
    el.style.display='block';
    el.innerHTML='<div style="font-family:var(--display);font-size:36px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">'+scnScore+'/'+SCENARIOS.length+'</div><div style="font-family:var(--serif);font-size:14px;color:var(--t2);margin-top:8px">'+(pct>=80?'Odlično! Možeš primijeniti pojmove na stvarne situacije.':pct>=50?'Dobro — ponovi gradivo za teme koje si fulao/la.':'Vrati se na Gradivo tab i ponovi pojmove.')+'</div><button class="fc-btn" onclick="scnScore=0;scnIdx=0;document.getElementById(\\'scn-score\\').style.display=\\'none\\';initScenarios()" style="margin-top:12px;padding:8px 20px">🔄 Ponovi</button>';
    if(pct===100)confetti();
    soundDone();markTab(3);
    return;
  }
  var _origShow=arguments.callee;
  var s=SCENARIOS[scnIdx];
  document.getElementById('scn-text').textContent=s.text;
  document.getElementById('scn-q').textContent=s.q;
  document.getElementById('scn-fb').className='sc-fb';document.getElementById('scn-fb').style.display='none';
  document.getElementById('scn-next').style.display='none';
  document.getElementById('scn-counter').textContent=(scnIdx+1)+' / '+SCENARIOS.length;updateScnProg(scnIdx,SCENARIOS.length);
  var h='';s.opts.forEach(function(o,i){h+='<button class="sc-opt" onclick="scnAns('+i+','+s.ok+')">'+o+'</button>';});
  document.getElementById('scn-opts').innerHTML=h;
}

/* ══ DRILL ══ */
var DRILL=[
  {q:"Tko uvodi pojam 'sociološka imaginacija'?",opts:["Durkheim","Mills","Weber","Comte"],ok:1,fb:"C. Wright Mills."},
  {q:"Društvene činjenice nameću se prinudnom snagom. Čiji pojam?",opts:["Weber","Marx","Durkheim","Parsons"],ok:2,fb:"Émile Durkheim."},
  {q:"Verstehen znači:",opts:["Mjerenje","Razumijevanje značenja","Eksperiment","Evolucija"],ok:1,fb:"Razumijevanje — Weber."},
  {q:"Funkcionalizam = društvo kao:",opts:["Arena","Organizam","Pozornica","Tržište"],ok:1,fb:"Organizam čiji dijelovi surađuju."},
  {q:"Preslaba integracija → koje samoubojstvo?",opts:["Anomično","Fatalist.","Altruist.","Egoistično"],ok:3,fb:"Egoistično."},
  {q:"Manifestne funkcije su:",opts:["Nenamjeravane","Namjeravane","Skrivene","Negativne"],ok:1,fb:"Manifestne = namjeravane (Merton)."},
  {q:"Berger: sociologija = prepoznavanje ... u pojedinačnome",opts:["Posebnog","Općeg","Privatnog","Novog"],ok:1,fb:"Općeg u pojedinačnome."},
  {q:"Marx: baza obuhvaća:",opts:["Religiju","Proizvodne odnose","Obrazovanje","Pravo"],ok:1,fb:"Baza = proizvodni odnosi."},
  {q:"Comte: treći stadij =",opts:["Teološki","Metafizički","Pozitivni","Industrijski"],ok:2,fb:"Pozitivni (znanost)."},
  {q:"Goffman: ponašanje pred publikom =",opts:["Backstage","Front stage","Anomija","Ritual"],ok:1,fb:"Front stage = prednji plan."},
  {q:"Coser: sukob može biti ... za grupu",opts:["Destruktivan","Funkcionalan","Irelevantan","Fatalan"],ok:1,fb:"Funkcionalan — pojačava koheziju."},
  {q:"Spencer: industrijsko društvo =",opts:["Prisila","Dobrovoljna suradnja","Kaste","Robovlasništvo"],ok:1,fb:"Dobrovoljna suradnja, decentralizacija."},
  {q:"Mills — osobne nevolje vs javna pitanja =",opts:["Razlika malo i veliko","Sociolosko maštanje","Klasna borba","Idealni tip"],ok:1,fb:"Mills: socioloko maštanje = povezivanje OSOBNIH nevolja s JAVNIM pitanjima (strukturalnim)."},
  {q:"Spencer — organicizam =",opts:["Eko teorija","Drustvo kao zivi organizam s organima","Marxova kritika","Webrov idealni tip"],ok:1,fb:"Spencer: drustvo kao zivi organizam — institucije su organi (drzava=mozak, ekonomija=krv)."},
  {q:"Weber — idealni tip =",opts:["Najbolji sustav","Apstraktni model za usporedbu sa stvarnošcu","Komunizam","Religijska utopija"],ok:1,fb:"Idealni tip = ANALITICKI alat. &quot;Idealan&quot; znaci pojednostavljen za analizu, ne moralna preporuka."},
  {q:"Durkheim — podjela rada =",opts:["Marksisticka teorija","Mehanicka vs organska solidarnost","Birokracija","Klasna borba"],ok:1,fb:"Durkheim: razvoj drustva = od mehanicke (slicna iskustva, jaka kolektivna svijest) ka organskoj solidarnosti (medjuovisnost preko podjele rada)."},
  {q:"Simbolicki interakcionizam =",opts:["Marx i Weber","Mead, Blumer, Goffman — mikro razina","Spencer i Comte","Funkcionalizam"],ok:1,fb:"Simbolicki interakcionizam: mikro perspektiva (Mead, Blumer, Goffman). Fokus na svakodnevne interakcije i znacenje koje pojedinci pridaju situacijama."},
  {q:"Berger: sociologija prepoznaje opce u pojedinacnome — to znaci:",opts:["Statisticka analiza","Vidjeti kako drustvo oblikuje individualno","Filozofska refleksija","Numerologija"],ok:1,fb:"Berger: sociologija je sposobnost da u pojedinacnim slučajevima prepoznamo OPCE drustvene obrasce."}
];
var di=0,dScore=0,dTotal=DRILL.length,dTimerInt=null,dSeconds=0;
var DRILL_MASTER=DRILL.slice();
function drillInit(){di=0;dScore=0;dSeconds=0;drillWrongQ=[];DRILL=DRILL_MASTER.slice();dTotal=DRILL.length;document.getElementById('drill-retry-wrong').style.display='none';updateDrillWrongBadge();shuffle(DRILL);clearInterval(dTimerInt);dTimerInt=setInterval(function(){dSeconds++;var m=Math.floor(dSeconds/60);var s=dSeconds%60;document.getElementById('drill-timer').textContent=m+':'+(s<10?'0':'')+s},1000);loadDrillBest();drillShow();}
function drillShow(){
  if(di>=dTotal){clearInterval(dTimerInt);document.getElementById('drill-q').innerHTML='<span style="color:var(--amber-l)">Završeno! '+dScore+'/'+dTotal+' za '+document.getElementById('drill-timer').textContent+'</span>';document.getElementById('drill-opts').innerHTML='';document.getElementById('drill-fb').textContent='';document.getElementById('drill-next').style.display='none';saveDrillBest();markTab(4);if(drillWrongQ.length>0){document.getElementById('drill-retry-wrong').style.display='block';}soundDone();return;}
  var d=DRILL[di];document.getElementById('drill-q').textContent=d.q;document.getElementById('drill-fb').textContent='';document.getElementById('drill-fb').className='drill-fb';document.getElementById('drill-next').style.display='none';document.getElementById('drill-prog').textContent=(di+1)+'/'+dTotal;document.getElementById('drill-fill').style.width=Math.round(di/dTotal*100)+'%';
  var h='';d.opts.forEach(function(o,i){h+='<button class="drill-opt" onclick="drillAns('+i+','+d.ok+')">'+o+'</button>';});document.getElementById('drill-opts').innerHTML=h;
}
function drillAns(pick,ok){var btns=document.querySelectorAll('.drill-opt');btns.forEach(function(b,i){b.classList.add('dis');if(i===ok)b.classList.add('ok');if(i===pick&&i!==ok)b.classList.add('ng');});var fb=document.getElementById('drill-fb');if(pick===ok){dScore++;fb.textContent='✓ '+DRILL[di].fb;fb.className='drill-fb ok';soundOk();}else{fb.textContent='✗ '+DRILL[di].fb;fb.className='drill-fb ng';soundNg();drillWrongQ.push(DRILL[di]);updateDrillWrongBadge();}document.getElementById('drill-next').style.display='inline-block';}
function drillNext(){di++;drillShow();}

/* ══ MATCH ══ */
var PAIRS=[
  {id:'m1',left:'C. W. Mills',right:'Sociološka imaginacija'},
  {id:'m2',left:'Durkheim',right:'Društvene činjenice'},
  {id:'m3',left:'Weber',right:'Verstehen + idealni tip'},
  {id:'m4',left:'Comte',right:'Pozitivizam, 3 stadija'},
  {id:'m5',left:'Marx',right:'Baza i nadgradnja'},
  {id:'m6',left:'Merton',right:'Manifestne i latentne funkcije'},
  {id:'m7',left:'Parsons',right:'Vrijednosni konsenzus'},
  {id:'m8',left:'Goffman',right:'Dramaturgija (front/backstage)'}
];
var mSel=null,mMatched=0,mTotal=6;
function matchInit(){mSel=null;mMatched=0;var usePairs=PAIRS.slice(0,matchDiff);mTotal=usePairs.length;document.getElementById('mg-sc').textContent='0 / '+mTotal;document.getElementById('mg-fb').textContent='Klikni autora, pa pojam.';document.getElementById('mg-reset').style.display='none';document.getElementById('mg-head').querySelector('.mg-title').textContent='🎯 Poveži — '+mTotal+' parova';var left=usePairs.map(function(p){return{id:p.id,text:p.left}});var right=usePairs.map(function(p){return{id:p.id,text:p.right}});shuffle(left);shuffle(right);var lh='',rh='';left.forEach(function(l){lh+='<button class="match-btn" data-pair="'+l.id+'" data-side="L" onclick="matchClick(this)">'+l.text+'</button>';});right.forEach(function(r){rh+='<button class="match-btn" data-pair="'+r.id+'" data-side="R" onclick="matchClick(this)">'+r.text+'</button>';});document.getElementById('mg-left').innerHTML=lh;document.getElementById('mg-right').innerHTML=rh;matchTimerStart();}
function matchClick(el){if(el.classList.contains('matched'))return;if(!mSel){el.classList.add('sel');mSel=el;return;}if(el.dataset.side===mSel.dataset.side){mSel.classList.remove('sel');el.classList.add('sel');mSel=el;return;}if(el.dataset.pair===mSel.dataset.pair){el.classList.add('matched');mSel.classList.remove('sel');mSel.classList.add('matched');mMatched++;soundOk();document.getElementById('mg-sc').textContent=mMatched+' / '+mTotal;document.getElementById('mg-fb').textContent='✓ '+mMatched+'/'+mTotal;if(mMatched===mTotal){document.getElementById('mg-fb').textContent='🎉 Sve spojeno!';document.getElementById('mg-reset').style.display='block';matchTimerStop();markTab(5);soundDone();confetti();}mSel=null;}else{el.classList.add('wrong');mSel.classList.add('wrong');soundNg();document.getElementById('mg-fb').textContent='✗ Pokušaj ponovo';var a=el,b=mSel;setTimeout(function(){a.classList.remove('wrong');b.classList.remove('sel','wrong');},600);mSel=null;}}
function matchReset(){matchInit();}

/* ══ QUIZ ══ */
var ALL_Q=[
  {id:'q1',meta:'Mills · Sociološka imaginacija',text:'Kako C. Wright Mills naziva sposobnost razumijevanja odnosa pojedinca i društva?',opts:[{t:'Društvena činjenica',ok:false},{t:'Sociološka imaginacija',ok:true},{t:'Verstehen',ok:false},{t:'Organska solidarnost',ok:false}],c:'✓ Sociološka imaginacija = sposobnost povezivanja osobne biografije s širim društvenim procesima. Mills kaže: ono što ti doživljavaš kao osobni problem (nezaposlenost) je zapravo javno pitanje (struktura tržišta rada).',w:'✗ Odgovor je sociološka imaginacija (Mills). Društvena činjenica je Durkheimov pojam, Verstehen je Weberov, a organska solidarnost je Durkheimov koncept o modernim društvima.'},
  {id:'q2',meta:'Merton · Funkcije',text:'Koji sociolog razlikuje manifestne i latentne funkcije?',opts:[{t:'Émile Durkheim',ok:false},{t:'Talcott Parsons',ok:false},{t:'Robert K. Merton',ok:true},{t:'Herbert Spencer',ok:false}],c:'✓ Robert K. Merton. Manifestne = namjeravane, svjesne posljedice (škola obrazuje). Latentne = nenamjeravane (škola čuva djecu dok roditelji rade). Uz to ide i efekt agregacije — kad svi rade isto, nastane suprotan rezultat.',w:'✗ Robert K. Merton. Parsons je razvio strukturalni funkcionalizam, Durkheim je začetnik, Spencer je organicist — ali manifestne/latentne funkcije su isključivo Mertonov doprinos.'},
  {id:'q3',meta:'Perspektive · Funkcionalizam',text:'Koja sociološka perspektiva tumači društvo kao sustav čiji međusobno povezani dijelovi pridonose stabilnosti?',opts:[{t:'Feministička',ok:false},{t:'Funkcionalistička',ok:true},{t:'Interakcionistička',ok:false},{t:'Konfliktna',ok:false}],c:'✓ Funkcionalizam (strukturalni). Ključne riječi u pitanju: „sustav", „međusobno povezani", „stabilnost" → uvijek upućuju na funkcionalizam. Autori: Spencer, Durkheim, Parsons, Merton.',w:'✗ Funkcionalistička perspektiva. Trick: kad god vidiš „sustav", „funkcija dijelova", „stabilnost" → to je funkcionalizam.'},
  {id:'q4',meta:'Perspektive · Interakcionizam',text:'Koja se teorijska perspektiva temelji na Weberovu proučavanju društvenoga djelovanja te interpretaciji takvoga djelovanja?',opts:[{t:'Feministička',ok:false},{t:'Funkcionalistička',ok:false},{t:'Interakcionistička',ok:true},{t:'Konfliktna',ok:false}],c:'✓ Interakcionistička. Weber je začetnik s pojmom socijalne akcije i Verstehena. Ovu perspektivu razvijaju Goffman (dramaturgija), Mead (simbolički interakcionizam), Cooley (ogledalo sebe) i Garfinkel (etnometodologija).',w:'✗ Interakcionistička perspektiva. Ključne riječi: „djelovanje", „interpretacija", „Weber" → uvijek interakcionizam. Funkcionalizam se bavi sustavom, konfliktna se bavi moći.'},
  {id:'q5',meta:'Metode · Promatranje',text:'Koju metodu primjenjuje sociolog koji participira u svim aktivnostima i načinu života beskućnika tijekom istraživanja?',opts:[{t:'Anketa',ok:false},{t:'Analiza sadržaja',ok:false},{t:'Promatranje sa sudjelovanjem',ok:true},{t:'Sekundarna analiza',ok:false}],c:'✓ Promatranje sa sudjelovanjem. Ključna riječ je „participira" = sudjeluje. Istraživač živi s grupom i dijeli njihova iskustva. Goffman je koristio ovu metodu u mentalnim bolnicama (knjiga Asylums).',w:'✗ Promatranje sa sudjelovanjem. Kad god u pitanju vidite „participira", „sudjeluje u aktivnostima" → odgovor je uvijek ova metoda. Anketa je upitnik, sekundarna analiza koristi tuđe podatke.'},
  {id:'q6',meta:'Comte · Stadiji',text:'Koja je pravilna kronologija Comteovih stadija razvoja društva?',opts:[{t:'Pozitivni → teološki → metafizički',ok:false},{t:'Teološki → metafizički → pozitivni',ok:true},{t:'Metafizički → teološki → pozitivni',ok:false},{t:'Teološki → pozitivni → metafizički',ok:false}],c:'✓ Teološki (do 1300. — religija, proroci) → Metafizički (1300–1800. — apstraktne sile, pravnici) → Pozitivni (od 1800. — znanost, industrijalci). Zapamti: T-M-P, od „najstarijeg" do „najnovijeg".',w:'✗ Teološki → Metafizički → Pozitivni. Mnemonik: T-M-P. Teološki je najstariji (religija), pozitivni je najnoviji (znanost).'},
  {id:'q7',meta:'Durkheim · Samoubojstva',text:'Koji tip samoubojstva prema Durkheimu nastaje zbog preslabe regulacije?',opts:[{t:'Egoistično',ok:false},{t:'Anomično',ok:true},{t:'Altruistično',ok:false},{t:'Fatalističko',ok:false}],c:'✓ Anomično = preslaba regulacija. Norme se raspadaju, želje su nekontrolirane. Ključno: anomija nastaje i kod POZITIVNIH ekonomskih promjena (npr. nagli dobitak na lotu), ne samo negativnih. To je omiljeni distraktor na maturi!',w:'✗ Anomično samoubojstvo. Egoistično = preslaba INTEGRACIJA (ne regulacija). Fatalističko = presnažna regulacija (suprotno). Altruistično = presnažna integracija.'},
  {id:'q8',meta:'Weber · Struktura',text:'Max Weber opisuje „relativno trajan, stabilan i uređen skup odnosa među ljudima". Koji je to pojam?',opts:[{t:'Afektivno djelovanje',ok:false},{t:'Socijalna struktura',ok:true},{t:'Društvena činjenica',ok:false},{t:'Klasna borba',ok:false}],c:'✓ Socijalna struktura. Komponente: položaji, uloge, društvene grupe, organizacije, institucije. Podržava ju institucionalizirana vjerovanja (vrijednosti) i pravila ponašanja (norme).',w:'✗ Socijalna (društvena) struktura. Afektivno djelovanje je TIP djelovanja (emocije), društvena činjenica je Durkheimov pojam, klasna borba je Marxov koncept.'},
  {id:'q9',meta:'Spencer · Tipovi društva',text:'Spencer razlikuje dva tipa društva. Koji karakterizira dobrovoljna suradnja i decentralizacija vlasti?',opts:[{t:'Militarističko',ok:false},{t:'Industrijsko',ok:true},{t:'Feudalno',ok:false},{t:'Teološko',ok:false}],c:'✓ Industrijsko društvo — dobrovoljna suradnja, decentralizacija, slobodni pojedinci, ekonomska međuzavisnost, otvorenost prema drugima. Suprotno: militarističko = prisila, centralizacija, potčinjavanje pojedinca, zatvorenost.',w:'✗ Industrijsko društvo. Militarističko je suprotno (prisila, centralizacija). Spencer ova dva tipa razlikuje prema načinu unutarnje regulacije — koliko je društvo otvoreno i slobodno.'},
  {id:'q10',meta:'Marx · Baza/nadgradnja',text:'Prema Marxu, „baza" (osnovica) društva obuhvaća:',opts:[{t:'Pravo, religiju i obrazovanje',ok:false},{t:'Ukupnost proizvodnih odnosa',ok:true},{t:'Kulturu i moral',ok:false},{t:'Političke institucije',ok:false}],c:'✓ Baza = ukupnost odnosa u proizvodnji (tko posjeduje sredstva za proizvodnju). SVE OSTALO je nadgradnja: pravo, religija, obrazovanje, kultura, moral, politika = ideologija koja opravdava postojeći poredak.',w:'✗ Baza = proizvodni odnosi. Pravo, religija, obrazovanje, kultura, politika su sve dio NADGRADNJE (superstrukture). Zapamti: baza = ekonomija, nadgradnja = sve ostalo.'},
  {id:'q11',meta:'Goffman · Dramaturgija',text:'Josip se na nastavi ponaša zainteresirano, ali na odmoru prijateljima govori da mu je predmet dosadan. Koja teorija to objašnjava?',opts:[{t:'Simbolički interakcionizam',ok:false},{t:'Dramaturgija',ok:true},{t:'Etiketiranje',ok:false},{t:'Funkcionalizam',ok:false}],c:'✓ Dramaturgija (Erving Goffman). Nastava = front stage (prednji plan) — Josip „glumi" zainteresiranog učenika. Odmor = backstage (stražnji plan) — pokazuje pravo mišljenje. Život je pozornica s različitim „predstavama".',w:'✗ Dramaturgija (Goffman). Ovo je klasični primjer front stage vs backstage. Na nastavi „nastupa" za nastavnika, na odmoru skida masku. Simbolički interakcionizam je širi okvir, dramaturgija je specifična Goffmanova teorija.'},
  {id:'q12',meta:'Durkheim · Solidarnost',text:'Mehanička solidarnost prema Durkheimu prevladava u:',opts:[{t:'Modernim industrijskim društvima',ok:false},{t:'Društvima s razvijenom podjelom rada',ok:false},{t:'Društvima s manje razvijenom podjelom rada',ok:true},{t:'Postindustrijskim društvima',ok:false}],c:'✓ Mehanička solidarnost = društva s manje razvijenom podjelom rada. Ljudi rade slične poslove → slična iskustva → jak osjećaj pripadnosti. Organska solidarnost je suprotno — razvijena podjela rada, specijalizacija, međuovisnost.',w:'✗ Društva s MANJE razvijenom podjelom rada. Učenici često miješaju: MEHANIČKA = jednostavna, slična (slična kao mehanizam sata gdje su dijelovi isti). ORGANSKA = složena, različita (kao organi u tijelu — različiti, ali surađuju).'},
  {id:'q13',meta:'Mills · Sociološka imaginacija',text:'Sto C. Wright Mills naziva &quot;sociološkim maštanjem&quot;?',opts:[{t:'Sposobnost izmisljanja teorija',ok:false},{t:'Povezivanje osobnih iskustava s drustvenim strukturama',ok:true},{t:'Krestivno pisanje o drustvu',ok:false},{t:'Empirijsko istrazivanje',ok:false}],c:'Sociološko maštanje (Mills): kljucna sociologijska sposobnost — prepoznati kako STRUKTURALNI problemi (drustveni, ekonomski, povijesni) oblikuju INDIVIDUALNA iskustva. Razlika izmedju OSOBNIH nevolja (problem pojedinca) i JAVNIH pitanja (strukturalni problem).',w:'Mills: maštanje = povezivanje OSOBNOG s JAVNIM, STRUKTURALNIM. Nije izmisljanje ni krestivnost.'},
  {id:'q14',meta:'Comte · 3 stadija',text:'Auguste Comte razlikuje 3 stadija razvoja ljudskog drustva. Koji su to?',opts:[{t:'Lov / poljoprivreda / industrija',ok:false},{t:'Robovlasnistvo / feudalizam / kapitalizam',ok:false},{t:'Teoloski / metafizicki / pozitivni',ok:true},{t:'Mitsko / religijsko / znanstveno',ok:false}],c:'Comte (osnivac sociologije): 3 stadija — (1) teoloski (objasnjenja kroz bogove), (2) metafizicki (apstraktne sile prirode), (3) pozitivni (znanstveno objasnjenje pomocu zakona). Sociologija pripada pozitivnom stadiju.',w:'Comte = teoloski, metafizicki, pozitivni. Marx = robovlasnistvo, feudalizam, kapitalizam.'},
  {id:'q15',meta:'Weber · Idealni tip',text:'Sto je Weberov &quot;idealni tip&quot;?',opts:[{t:'Najbolji moguci politicki sustav',ok:false},{t:'Apstraktni analiticki model za usporedbu sa stvarnoscu',ok:true},{t:'Komunisticko drustvo bez klasa',ok:false},{t:'Religijska utopija',ok:false}],c:'Idealni tip (Weber): apstraktni model koji isticce kljucne karakteristike pojave. NIJE moralna preporuka (&quot;idealan&quot; znaci &quot;analiticki cist&quot;, ne &quot;najbolji&quot;) — koristi se za usporedbu i razumijevanje stvarnosti. Primjer: idealni tip birokracije.',w:'Idealni tip = ANALITICKI alat, ne moralna preporuka. &quot;Idealan&quot; = pojednostavljen za analizu.'},
  {id:'q16',meta:'Goffman · Dramaturgija',text:'Erving Goffman koristi metaforu kazalista za drustveni zivot. Koja je razlika izmedju &quot;front stage&quot; i &quot;back stage&quot;?',opts:[{t:'Front = bogati, back = siromasni',ok:false},{t:'Front = nastup pred drugima, back = privatno bez publike',ok:true},{t:'Front = realnost, back = laz',ok:false},{t:'Front = mladi, back = stari',ok:false}],c:'Goffmanova dramaturgija: FRONT STAGE = situacije gdje &quot;nastupamo&quot; pred drugima (radno mjesto, drustveni dogadjaj), back stage = privatne situacije gdje smo opusteni (kod kuce). Impression management = svjesno upravljanje dojmovima koje ostavljamo.',w:'Front/back nije bogati/siromasni nego JAVNO/PRIVATNO. Dramaturgija = nastup vs opustenost.'}
];
var answered={},correct=0,total=ALL_Q.length,quizRendered=false,wrongIds=[],retryMode=false,retryPool=[];
function renderQuiz(pool){var qs=pool||ALL_Q;if(!pool){answered={};correct=0;wrongIds=[];}var c=document.getElementById('quiz-container');c.innerHTML='';qs.forEach(function(q,qi){var oh=q.opts.map(function(o,oi){return '<button class="qo" onclick="qa(\\''+q.id+'\\','+oi+','+o.ok+',\\''+q.id+'e\\')"><span class="qo-num">'+['A','B','C','D'][oi]+'</span>'+o.t+'</button>';}).join('');c.innerHTML+='<div class="qb" id="qb-'+q.id+'"><div class="qm">'+q.meta+'</div><div class="qq">'+q.text+'</div><div class="qb-opts">'+oh+'</div><div class="qe" id="'+q.id+'e"></div></div>';});}
function qa(qid,idx,ok,eid){if(answered[qid]!==undefined)return;var pool=retryMode?retryPool:ALL_Q;answered[qid]=ok;if(ok){correct++;soundOk();}else{soundNg();wrongIds.push(qid);}var qd=pool.find(function(q){return q.id===qid});document.querySelectorAll('#qb-'+qid+' .qo').forEach(function(o,i){o.classList.add('dis');if(i===idx)o.classList.add(ok?'ok':'ng');if(!ok&&qd.opts[i].ok)o.classList.add('ok')});var e=document.getElementById(eid);e.innerHTML='<div class="'+(ok?'qe-ok':'qe-no')+'">'+(ok?qd.c:qd.w)+'</div>';e.classList.add('show');var done=Object.keys(answered).length;var curTotal=pool.length;var pct=Math.round(done/curTotal*100);document.getElementById('quiz-prog-fill').style.width=pct+'%';document.getElementById('quiz-prog-txt').textContent=done+' / '+curTotal+' odgovoreno';var next=pool.slice(pool.indexOf(qd)+1).find(function(q){return answered[q.id]===undefined});if(next)setTimeout(function(){document.getElementById('qb-'+next.id).scrollIntoView({behavior:'smooth',block:'center'})},300);if(done===curTotal){var p=Math.round(correct/curTotal*100);document.getElementById('snum').textContent=correct+'/'+curTotal;document.getElementById('slbl2').textContent=p>=80?'Odlično! Solidan temelj za Područje 1!':p>=60?'Dobro! Ponovi slabije teme.':'Vrati se na Gradivo i Perspektive.';document.getElementById('score').classList.add('show');if(p===100)confetti();soundDone();markTab(6);if(!retryMode){saveHistory(correct,curTotal);loadHistory();if(wrongIds.length>0){document.getElementById('retry-btn').style.display='inline-flex';document.getElementById('retry-count').textContent=wrongIds.length;}}else{retryMode=false;}}}
function restartQuiz(){answered={};correct=0;wrongIds=[];retryMode=false;retryPool=[];document.getElementById('score').classList.remove('show');document.getElementById('retry-btn').style.display='none';document.getElementById('retry-banner').classList.remove('show');document.getElementById('quiz-prog-fill').style.width='0%';document.getElementById('quiz-prog-txt').textContent='0 / '+total+' odgovoreno';renderQuiz();window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});}
function startRetry(){retryPool=ALL_Q.filter(function(q){return wrongIds.indexOf(q.id)>=0});if(!retryPool.length)return;retryMode=true;answered={};correct=0;wrongIds=[];document.getElementById('score').classList.remove('show');document.getElementById('retry-btn').style.display='none';document.getElementById('retry-count').textContent=retryPool.length;document.getElementById('retry-banner').classList.add('show');document.getElementById('quiz-prog-fill').style.width='0%';document.getElementById('quiz-prog-txt').textContent='0 / '+retryPool.length+' odgovoreno';renderQuiz(retryPool);window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});}

/* ══ SCORE HISTORY ══ */
function saveHistory(c,t){var h=lsLoad('soc_s01_history',[]);var now=new Date();h.unshift({date:now.getDate()+'.'+(now.getMonth()+1)+'. '+now.getHours()+':'+String(now.getMinutes()).padStart(2,'0'),score:c,total:t,pct:Math.round(c/t*100)});if(h.length>5)h=h.slice(0,5);lsSave('soc_s01_history',h);}
function loadHistory(){var h=lsLoad('soc_s01_history',[]);var body=document.getElementById('qh-body');var empty=document.getElementById('qh-empty');if(!h||!h.length){if(empty)empty.style.display='block';return;}if(empty)empty.style.display='none';var html='';h.forEach(function(r){var cls=r.pct>=80?'great':r.pct>=60?'good':'poor';html+='<div class="qh-row"><span class="qh-date">'+r.date+'</span><div class="qh-bar-wrap"><div class="qh-bar '+cls+'" style="width:'+r.pct+'%"></div></div><span class="qh-pct '+cls+'">'+r.score+'/'+r.total+'</span></div>';});body.innerHTML=html;}
function clearHistory(){try{localStorage.removeItem('soc_s01_history')}catch(e){}document.getElementById('qh-body').innerHTML='<div class="qh-empty" id="qh-empty">Još nema rezultata.</div>';}

/* ══ FLASHCARD SYSTEM ══ */
var FC_DATA=[
  {e:'🧠',term:'Sociološka imaginacija',def:'Sposobnost razumijevanja odnosa između osobnog života (biografije) i širih društvenih sila (povijesti).',author:'C. Wright Mills'},
  {e:'📊',term:'Društvene činjenice',def:'Načini razmišljanja, djelovanja i osjećanja izvanjski pojedincu, koji mu se nameću prinudnom snagom.',author:'Émile Durkheim'},
  {e:'🔍',term:'Verstehen',def:'Razumijevanje smisla i značenja koje ljudi pridaju vlastitom djelovanju.',author:'Max Weber'},
  {e:'⚙️',term:'Idealni tip',def:'Metoda generalizacije — objedini bitne zajedničke značajke pojave, zanemari posebnosti. „Čist" model.',author:'Max Weber'},
  {e:'👁️',term:'Manifestne vs latentne funkcije',def:'Manifestne = namjeravane. Latentne = nenamjeravane. Efekt agregacije = mnogi čine isto → suprotan rezultat.',author:'Robert K. Merton'},
  {e:'🏗️',term:'Baza i nadgradnja',def:'Baza = proizvodni odnosi. Nadgradnja = pravo, religija, obrazovanje = ideologija. Baza ODREĐUJE nadgradnju.',author:'Karl Marx'},
  {e:'🤝',term:'Mehanička vs organska solidarnost',def:'Mehanička = slična iskustva, jaka pripadnost. Organska = specijalizacija, međuovisnost.',author:'Émile Durkheim'},
  {e:'🎭',term:'Dramaturgija',def:'Život = pozornica. Front stage = kako se predstavljamo. Backstage = pravo ponašanje.',author:'Erving Goffman'},
  {e:'⚡',term:'Anomija',def:'Norme se raspadaju, želje nekontrolirane. Javlja se u brzim promjenama — i pozitivnim i negativnim!',author:'Émile Durkheim'},
  {e:'🔄',term:'Racionalizacija',def:'Tradicija ustupa mjesto racionalnom proračunu i efikasnosti. Birokracija je njen vrh.',author:'Max Weber'},
  {e:'🏭',term:'Historijski materijalizam',def:'Pokretačka snaga u povijesti nisu ideje, nego načini proizvodnje materijalnog života.',author:'Karl Marx'},
  {e:'📈',term:'Pozitivizam',def:'Društvom vladaju isti zakoni kao prirodom. Sociologija = „socijalna fizika".',author:'Auguste Comte'}
];
var fcKnew=0,fcDidnt=0,fcRated={},fcPool=[];
function fcRender(pool){
  var p=pool||FC_DATA;fcPool=p;fcRated={};fcKnew=0;fcDidnt=0;
  document.getElementById('fc-knew-n').textContent='0';
  document.getElementById('fc-didnt-n').textContent='0';
  document.getElementById('fc-remaining').textContent='/ '+p.length;
  document.getElementById('fc-done').classList.remove('show');
  var c=document.getElementById('fc-container');c.innerHTML='';
  p.forEach(function(f,i){
    c.innerHTML+='<div class="fc" id="fc-'+i+'" onclick="this.classList.toggle(\\'flipped\\')"><div class="fc-inner"><div class="fc-front"><div class="fc-emoji">'+f.e+'</div><div class="fc-term">'+f.term+'</div><div class="fc-hint">Klikni za odgovor</div></div><div class="fc-back"><div class="fc-def">'+f.def+'</div><div class="fc-author">'+f.author+'</div><div class="fc-rate-row"><button class="fc-rate knew" onclick="event.stopPropagation();fcRate('+i+',true)">✓ Znao/la</button><button class="fc-rate didnt" onclick="event.stopPropagation();fcRate('+i+',false)">✗ Ne znam</button></div></div></div></div>';
  });
}
function fcRate(idx,knew){
  if(fcRated[idx]!==undefined)return;fcRated[idx]=knew;
  if(knew)fcKnew++;else fcDidnt++;
  document.getElementById('fc-knew-n').textContent=fcKnew;
  document.getElementById('fc-didnt-n').textContent=fcDidnt;
  var btns=document.querySelectorAll('#fc-'+idx+' .fc-rate');btns.forEach(function(b){b.classList.add('rated')});
  if(knew){document.getElementById('fc-'+idx).style.borderColor='rgba(39,174,96,.3)';soundOk();}
  else{document.getElementById('fc-'+idx).style.borderColor='rgba(192,57,43,.3)';soundNg();}
  var totalRated=fcKnew+fcDidnt;
  if(totalRated>=fcPool.length){
    var pct=Math.round(fcKnew/fcPool.length*100);
    document.getElementById('fc-done-num').textContent=fcKnew+'/'+fcPool.length;
    document.getElementById('fc-done-txt').textContent=pct>=80?'Odlično! Pojmovi su ti jasni.':pct>=50?'Ponovi kartice koje nisi znao/la.':'Vrati se na gradivo pa pokušaj ponovo.';
    document.getElementById('fc-done').classList.add('show');
    if(pct===100)confetti();soundDone();markTab(2);
  }
}
function fcShuffle(){var p=FC_DATA.slice();shuffle(p);fcRender(p);}
function fcReset(){
  // If there were "didnt know" cards, filter to only those
  var unknowns=[];
  fcPool.forEach(function(f,i){if(fcRated[i]===false)unknowns.push(f)});
  if(unknowns.length>0){shuffle(unknowns);fcRender(unknowns);}
  else{fcRender(fcPool);}
}
function fcShowAll(){document.querySelectorAll('.fc').forEach(function(f){f.classList.add('flipped')});}
var fcInitDone=false;

/* ══ PERSPEKTIVE GAME ══ */
var PG_DATA=[
  {ex:'„Škola prenosi vrijednosti društva i odabire najsposobnije za najvažnije položaje."',ok:'Funkcionalizam',fb:'Funkcionalizam — alokacijska funkcija, prenošenje vrijednosti (Parsons).'},
  {ex:'„Škola je ideološki aparat države koji reproducira klasnu nejednakost."',ok:'Konfliktna',fb:'Konfliktna — Althusser, princip korespondencije (Bowles & Gintis).'},
  {ex:'„Učiteljica etiketira učenika kao problematičnog i on počne tako se i ponašati."',ok:'Interakcionizam',fb:'Interakcionizam — etiketiranje i samoispunjujuće proročanstvo.'},
  {ex:'„Religija stvara solidarnost ritualima u kojima društvo zapravo štuje sebe."',ok:'Funkcionalizam',fb:'Funkcionalizam — Durkheim: religija integrira i kontrolira društvo.'},
  {ex:'„Religija opravdava nepravde prikazujući ih kao dane od Boga i nepromjenjive."',ok:'Konfliktna',fb:'Konfliktna — Marx: religija kao opijum za mase.'},
  {ex:'„Obitelj je mjesto dominacije muškaraca i eksploatacije besplatnog ženskog rada."',ok:'Konfliktna',fb:'Konfliktna/feministička — Engels, Collins: brak kao klasna borba.'},
  {ex:'„Obitelj stabilizira ličnosti odraslih i provodi primarnu socijalizaciju djece."',ok:'Funkcionalizam',fb:'Funkcionalizam — Parsons: instrumentalna i ekspresivna uloga.'},
  {ex:'„Josip na nastavi glumi zainteresiranog, ali na odmoru kaže da mu je dosadno."',ok:'Interakcionizam',fb:'Interakcionizam — Goffman: dramaturgija, front stage vs backstage.'}
];
var pgIdx=0,pgScore=0,pgTotal=PG_DATA.length,pgInited=false;
function pgInit(){pgInited=true;pgIdx=0;pgScore=0;shuffle(PG_DATA);pgShow();}
function pgShow(){
  if(pgIdx>=pgTotal){document.getElementById('pg-ex').innerHTML='<span style="color:var(--amber-l);font-weight:700">🎉 Gotovo! '+pgScore+'/'+pgTotal+' točno</span>';document.getElementById('pg-opts').innerHTML='';document.getElementById('pg-fb').textContent='';document.getElementById('pg-next').style.display='none';document.getElementById('pg-fill').style.width='100%';if(pgScore===pgTotal)confetti();soundDone();markTab(1);return;}
  var p=PG_DATA[pgIdx];
  document.getElementById('pg-ex').innerHTML=p.ex;
  document.getElementById('pg-fb').textContent='';document.getElementById('pg-fb').className='pg-fb';
  document.getElementById('pg-next').style.display='none';
  document.getElementById('pg-sc').textContent=pgScore+' / '+pgTotal;
  document.getElementById('pg-fill').style.width=Math.round(pgIdx/pgTotal*100)+'%';
  document.getElementById('pg-opts').innerHTML='<button class="pg-opt" onclick="pgAns(this,\\'Funkcionalizam\\')">⚙️ Funkcionalizam</button><button class="pg-opt" onclick="pgAns(this,\\'Konfliktna\\')">⚡ Konfliktna</button><button class="pg-opt" onclick="pgAns(this,\\'Interakcionizam\\')">🎭 Interakcionizam</button>';
}
function pgAns(el,pick){
  var p=PG_DATA[pgIdx];
  document.querySelectorAll('.pg-opt').forEach(function(b){b.classList.add('dis');if(b.textContent.indexOf(p.ok)>-1)b.classList.add('ok')});
  if(pick===p.ok){el.classList.add('ok');pgScore++;soundOk();document.getElementById('pg-fb').textContent='✓ '+p.fb;document.getElementById('pg-fb').className='pg-fb ok';}
  else{el.classList.add('ng');soundNg();document.getElementById('pg-fb').textContent='✗ '+p.fb;document.getElementById('pg-fb').className='pg-fb ng';}
  document.getElementById('pg-sc').textContent=pgScore+' / '+pgTotal;
  document.getElementById('pg-next').style.display='inline-block';
}
function pgNext(){pgIdx++;pgShow();}

/* ══ QUIZ SHUFFLE ══ */
function shuffleQuiz(){
  shuffle(ALL_Q);answered={};correct=0;wrongIds=[];retryMode=false;retryPool=[];
  document.getElementById('score').classList.remove('show');
  document.getElementById('retry-btn').style.display='none';
  document.getElementById('retry-banner').classList.remove('show');
  document.getElementById('quiz-prog-fill').style.width='0%';
  document.getElementById('quiz-prog-txt').textContent='0 / '+total+' odgovoreno';
  renderQuiz();
  window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});
}

/* ══ CHECKPOINT ══ */
function cpToggle(el){el.classList.toggle('done');saveCheckpoints();updateCpUI();}
function updateCpUI(){var done=document.querySelectorAll('.cp-item.done').length;var tot=document.querySelectorAll('.cp-item').length;var pct=Math.round(done/tot*100);document.getElementById('cp-pct').textContent=pct+'%';document.getElementById('cp-footer-txt').textContent=done+' / '+tot+' završeno';document.getElementById('cp-bar-fill').style.width=pct+'%';updateProgress(pct);if(pct>=100)markTab(7);}
function saveCheckpoints(){var states=[];document.querySelectorAll('.cp-item').forEach(function(el){states.push(el.classList.contains('done'));});lsSave('soc_s01_cp',states);}
function loadCheckpoints(){var states=lsLoad('soc_s01_cp',[]);if(!states.length)return;document.querySelectorAll('.cp-item').forEach(function(el,i){if(states[i])el.classList.add('done');else el.classList.remove('done');});updateCpUI();}
function updateProgress(pct){
  // Checkpoint-driven progress feeds into combined
  updateCombinedProgress();
  if(pct>=100){var h01=document.querySelector('.sb-item.active');if(h01)h01.classList.add('done-chapter');}
}
function cpResetAll(){document.querySelectorAll('.cp-item').forEach(function(el){el.classList.remove('done')});saveCheckpoints();updateCpUI();}

/* ══ PRINT MODE ══ */
function printZapamti(){
  document.getElementById('l0').classList.add('print-target');
  window.print();
  setTimeout(function(){document.getElementById('l0').classList.remove('print-target')},500);
}

/* ══ COMBINED PROGRESS ══ */
function updateCombinedProgress(){
  var completed=Object.keys(tabCompleted).filter(function(k){return tabCompleted[k]}).length;
  var total=7;
  var pct=Math.round(completed/total*100);
  var circle=document.getElementById('hero-ring-circle');
  if(circle){var circ=138.23;circle.setAttribute('stroke-dashoffset',String(circ-(pct/100*circ)));}
  var rt=document.getElementById('hero-ring-text');if(rt)rt.textContent=pct+'%';
  var hpb=document.getElementById('hero-pb');if(hpb)hpb.style.width=pct+'%';
  var hpl=document.getElementById('hero-prog-lbl');if(hpl)hpl.textContent=completed+' / '+total+' tabova završeno';
  var pp=document.getElementById('prog-pct');if(pp)pp.textContent=pct+'%';
  var pb=document.getElementById('prog-bar');if(pb)pb.style.width=pct+'%';
  if(pct>=100){var h01=document.querySelector('.sb-item.active');if(h01)h01.classList.add('done-chapter');}
}

/* ══ SCROLL TO TOP ══ */
window.addEventListener('scroll',function(){var btn=document.getElementById('scroll-top');if(window.scrollY>400)btn.classList.add('show');else btn.classList.remove('show');});

/* ══ TAB COMPLETION BADGES ══ */
var tabCompleted=lsLoad('soc_s01_tabs',{});
function markTab(n){tabCompleted[n]=true;lsSave('soc_s01_tabs',tabCompleted);renderBadges();updateCombinedProgress();checkSessionComplete();}
function renderBadges(){Object.keys(tabCompleted).forEach(function(k){var t=document.getElementById('tab-'+k);if(t&&tabCompleted[k])t.classList.add('completed');});}

/* ══ MATCH DIFFICULTY ══ */
var matchDiff=6;
function setMatchDiff(n){matchDiff=n;document.querySelectorAll('.mg-diff-btn').forEach(function(b){b.classList.remove('active')});document.getElementById('md-'+n).classList.add('active');matchInit();}

/* ══ DRILL BEST TIME + RETRY WRONG ══ */
var drillWrongQ=[];
function loadDrillBest(){var best=lsLoad('soc_s01_drill_best',null);var el=document.getElementById('drill-best');if(best){el.innerHTML='Najbolje: <span>'+best.time+'</span> ('+best.score+'/'+best.total+')';el.style.display='block';}else{el.style.display='none';}}
function saveDrillBest(){var time=document.getElementById('drill-timer').textContent;var best=lsLoad('soc_s01_drill_best',null);if(!best||dScore>best.score||(dScore===best.score&&dSeconds<best.seconds)){lsSave('soc_s01_drill_best',{time:time,score:dScore,total:dTotal,seconds:dSeconds});}loadDrillBest();}
function drillRetryWrong(){if(!drillWrongQ.length)return;DRILL=drillWrongQ.slice();dTotal=DRILL.length;drillWrongQ=[];di=0;dScore=0;dSeconds=0;document.getElementById('drill-retry-wrong').style.display='none';clearInterval(dTimerInt);dTimerInt=setInterval(function(){dSeconds++;var m=Math.floor(dSeconds/60);var s=dSeconds%60;document.getElementById('drill-timer').textContent=m+':'+(s<10?'0':'')+s},1000);drillShow();}

/* ══ KEYBOARD ══ */
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeSidebar();return;}var map={'1':0,'2':1,'3':2,'4':3,'a':0,'b':1,'c':2,'d':3};var k=e.key.toLowerCase();if(!(k in map))return;var idx=map[k];var active=document.querySelector('.layer.on');if(active&&active.id==='l6'){var pool=retryMode?retryPool:ALL_Q;var uq=pool.find(function(q){return answered[q.id]===undefined});if(uq){var opts=document.querySelectorAll('#qb-'+uq.id+' .qo:not(.dis)');if(opts[idx])opts[idx].click();}}if(active&&active.id==='l4'){var dos=document.querySelectorAll('#drill-opts .drill-opt:not(.dis)');if(dos[idx])dos[idx].click();}});

/* ══ TAB SCROLL INDICATORS ══ */
function updateTabScroll(){
  var tb=document.getElementById('tabbar');
  var wrap=document.getElementById('tabs-wrap');
  if(!tb||!wrap)return;
  var sl=tb.scrollLeft,sw=tb.scrollWidth,cw=tb.clientWidth;
  wrap.classList.toggle('can-scroll-right',sl+cw<sw-4);
  wrap.classList.toggle('can-scroll-left',sl>4);
}
function scrollTabIntoView(n){
  var tab=document.getElementById('tab-'+n);
  var tb=document.getElementById('tabbar');
  if(!tab||!tb)return;
  var tl=tab.offsetLeft;var tw=tab.offsetWidth;var cl=tb.scrollLeft;var cw=tb.clientWidth;
  if(tl<cl){tb.scrollTo({left:tl-8,behavior:'smooth'});}
  else if(tl+tw>cl+cw){tb.scrollTo({left:tl+tw-cw+8,behavior:'smooth'});}
  setTimeout(updateTabScroll,350);
}

/* ══ INIT ══ */
(function(){
  loadCheckpoints();renderBadges();updateCombinedProgress();
  // Tab scroll indicators
  var tb=document.getElementById('tabbar');
  if(tb){tb.addEventListener('scroll',updateTabScroll);setTimeout(updateTabScroll,100);}
  window.addEventListener('resize',updateTabScroll);
})();

// === STANDARD STD-2 PATCH ===
function hideSvgTt(){var tt=document.getElementById('svg-tt')||document.getElementById('svg-tooltip');if(tt)tt.classList.remove('show');}
function fcFlipBack(){document.querySelectorAll('.fc').forEach(function(f){f.classList.remove('flipped')});}
function updateScnProg(idx,total){var el=document.getElementById('scn-prog-fill');if(el)el.style.width=Math.round((idx/total)*100)+'%';}
var matchTimerInt_std=null,matchSeconds_std=0;
function matchTimerStart(){clearInterval(matchTimerInt_std);matchSeconds_std=0;var el=document.getElementById('match-timer');if(el)el.textContent='0:00';matchTimerInt_std=setInterval(function(){matchSeconds_std++;var m=Math.floor(matchSeconds_std/60),s=matchSeconds_std%60;var el=document.getElementById('match-timer');if(el)el.textContent=m+':'+(s<10?'0':'')+s;},1000);}
function matchTimerStop(){clearInterval(matchTimerInt_std);}
function updateDrillWrongBadge(){var el=document.getElementById('drill-wrong-badge');if(!el||typeof drillWrongQ==='undefined')return;if(drillWrongQ.length>0){el.style.display='inline-flex';el.textContent=drillWrongQ.length+' \\u2717';}else el.style.display='none';}
function checkSessionComplete(){if(typeof tabCompleted==='undefined')return;var done=Object.keys(tabCompleted).filter(function(k){return tabCompleted[k];}).length;var tabs=document.querySelectorAll('.tab').length;if(done<tabs)return;var ss=document.getElementById('session-summary');if(!ss||ss.classList.contains('show'))return;var lsP=(typeof LS_PREFIX!=='undefined')?LS_PREFIX:'soc_';var quizH=lsLoad(lsP+'history',[]);var bestQuiz=quizH.length?quizH.reduce(function(a,b){return b.pct>a.pct?b:a},quizH[0]):null;var drillB=lsLoad(lsP+'drill_best',null);var cpDone=document.querySelectorAll('.cp-item.done').length,cpTotal=document.querySelectorAll('.cp-item').length;var grid=document.getElementById('ss-grid');if(grid)grid.innerHTML='<div class="ss-stat"><div class="ss-num">'+(bestQuiz?bestQuiz.score+'/'+bestQuiz.total:'--')+'</div><div class="ss-lbl">Kviz (best)</div></div><div class="ss-stat"><div class="ss-num">'+(drillB?drillB.time:'--')+'</div><div class="ss-lbl">Drill (best)</div></div><div class="ss-stat"><div class="ss-num">'+cpDone+'/'+cpTotal+'</div><div class="ss-lbl">Checkpoint</div></div>';ss.classList.add('show');if(typeof confetti==='function')confetti();if(typeof soundDone==='function')soundDone();}


// ══ TRACKING + FEEDBACK (v1) ══
var CURRENT_CHAPTER={subject:'sociologija',code:'s01'};
var TRACK_SESSION_ID=null,TRACK_ANON_ID=null;
function _uuid(){return'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0,v=c==='x'?r:(r&0x3|0x8);return v.toString(16);});}
function _initTracking(){TRACK_SESSION_ID=sessionStorage.getItem('mt.session_id');if(!TRACK_SESSION_ID){TRACK_SESSION_ID=_uuid();try{sessionStorage.setItem('mt.session_id',TRACK_SESSION_ID);}catch(e){}}TRACK_ANON_ID=lsLoad('mt.anon_id',null);if(!TRACK_ANON_ID){TRACK_ANON_ID=_uuid();lsSave('mt.anon_id',TRACK_ANON_ID);}}
function track(){}
function openFeedbackModal(){var bd=document.getElementById('fb-modal-backdrop');if(!bd)return;var form=document.getElementById('fb-form');if(form){form.reset();form.style.display='flex';}var def=document.querySelector('input[name="fb-type"][value="content_error"]');if(def)def.checked=true;var msg=document.getElementById('fb-msg');if(msg){msg.className='modal-msg';msg.textContent='';}var c=document.getElementById('fb-char-count');if(c)c.textContent='0';var btn=document.getElementById('fb-submit');if(btn){btn.disabled=false;btn.textContent='Pošalji →';}bd.classList.add('show');setTimeout(function(){var ta=document.getElementById('fb-message');if(ta)ta.focus();},100);track('feedback_modal_open',{},'engagement');}
function closeFeedbackModal(){var bd=document.getElementById('fb-modal-backdrop');if(bd)bd.classList.remove('show');}
function submitFeedback(ev){ev.preventDefault();var g=function(i){return document.getElementById(i)},m=g('fb-msg'),t=(g('fb-message')&&g('fb-message').value||'').trim(),e=(g('fb-email')&&g('fb-email').value||'').trim(),k=document.querySelector('input[name="fb-type"]:checked');function p(c,x){if(m){m.className='modal-msg show '+c;m.textContent=x;}}if(t.length<3){p('error','✗ Poruka mora imati barem 3 znaka.');return false;}if(t.length>1500){p('error','✗ Poruka ne smije biti dulja od 1500 znakova.');return false;}window.location.href='mailto:maturirajgreske@gmail.com?subject='+encodeURIComponent('Skripta SOC S01 ('+(k&&k.value||'general')+')')+'&body='+encodeURIComponent(t+(e?'\\r\\n\\r\\nE-mail za odgovor: '+e:''));p('success','Pošalji poruku iz programa za e-poštu. Ako se nije otvorio, piši na maturirajgreske@gmail.com.');return false;}
// Bind char counter + ESC close + auto-init
document.addEventListener('DOMContentLoaded',function(){var ta=document.getElementById('fb-message'),cnt=document.getElementById('fb-char-count');if(ta&&cnt)ta.addEventListener('input',function(){cnt.textContent=ta.value.length;});document.addEventListener('keydown',function(e){if(e.key==='Escape'){var bd=document.getElementById('fb-modal-backdrop');if(bd&&bd.classList.contains('show'))closeFeedbackModal();}});_initTracking();track('page_view',{},'navigation');});

var MATURA_NEXT=new Date('2027-06-04T14:00:00+02:00');
var MATURA_LABEL='Ljetni rok · 4. lipnja 2027.';
function daysToMatura(){var now=new Date(),ms=MATURA_NEXT-now;return Math.max(0,Math.ceil(ms/(1000*60*60*24)));}
function renderCountdown(targetId){var el=document.getElementById(targetId);if(!el)return;var d=daysToMatura(),urg=d<=60;var noun=d===1?'dan':(d<5?'dana':'dana');el.innerHTML='<div class="cd-ico">'+(urg?'⏰':'🎯')+'</div><div class="cd-body"><div class="cd-label">'+(urg?'Zavr\\u0161ni sprint':'Do sociologije')+'</div><div class="cd-main"><b>'+d+'</b> '+noun+'</div><div class="cd-sub">'+MATURA_LABEL+' · '+(urg?'svaki dan bez vje\\u017ebe = izgubljeni bodovi':'jo\\u0161 ima vremena \\u2014 pametno u\\u010di')+'</div></div>';}
(function(){var d=daysToMatura();if(d>0&&d<=120){var cd=document.getElementById('countdown');if(cd){cd.style.display='flex';renderCountdown('countdown');}}})();

// ══ POJMOVNIK ══
var POJM_STATE={q:'',cat:'all'};
function pojmFilter(cat){POJM_STATE.cat=cat;document.querySelectorAll('.pojm-filter').forEach(function(b){b.classList.toggle('on',b.dataset.cat===cat);});pojmApply();track('pojm_filter',{cat:cat},'engagement');}
function pojmClear(){POJM_STATE.q='';document.getElementById('pojm-search').value='';pojmApply();}
function pojmApply(){var q=POJM_STATE.q.toLowerCase().trim(),cat=POJM_STATE.cat,cards=document.querySelectorAll('.pojm'),visible=0,total=cards.length;cards.forEach(function(c){var matchCat=(cat==='all'||c.dataset.cat===cat);var matchQ=(!q||c.dataset.search.indexOf(q)>=0);if(matchCat&&matchQ){c.classList.remove('hidden');visible++;}else c.classList.add('hidden');});var stats=document.getElementById('pojm-stats');if(stats)stats.innerHTML='Prikazano <b>'+visible+'</b> od <b>'+total+'</b> pojmova';var empty=document.getElementById('pojm-empty'),grid=document.getElementById('pojm-grid');if(visible===0){if(empty)empty.style.display='block';if(grid)grid.style.display='none';}else{if(empty)empty.style.display='none';if(grid)grid.style.display='';}}
document.addEventListener('DOMContentLoaded',function(){var s=document.getElementById('pojm-search');if(s){s.addEventListener('input',function(){POJM_STATE.q=s.value;pojmApply();if(s.value.length>2)track('pojm_search',{q_length:s.value.length},'engagement');});}});
// ══ END TRACKING + FEEDBACK ══

</script>

<div class="session-summary" id="session-summary"><div class="ss-title">🎉 Poglavlje završeno!</div><div class="ss-grid" id="ss-grid"></div><button class="nb primary" onclick="document.getElementById('session-summary').classList.remove('show')">Nastavi →</button></div>


<!-- Feedback modal (v1) -->
<div class="modal-backdrop" id="fb-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="fb-modal-title" onclick="if(event.target===this)closeFeedbackModal()">
  <div class="modal" role="document">
    <button class="modal-close" onclick="closeFeedbackModal()" aria-label="Zatvori">✕</button>
    <div class="modal-ico">📝</div>
    <div class="modal-eye">PRIJAVA · PRIJEDLOG</div>
    <div class="modal-title" id="fb-modal-title">Javi nam što ne valja</div>
    <div class="modal-desc">Uočio/la si grešku u sadržaju, bug ili imaš prijedlog? <strong>Opiši ovdje</strong> — čitamo svaku poruku.</div>
    <div class="modal-msg" id="fb-msg"></div>
    <form class="fb-form" id="fb-form" onsubmit="return submitFeedback(event)">
      <label class="fb-label">Vrsta poruke</label>
      <div class="fb-types" role="radiogroup" aria-label="Vrsta poruke">
        <label class="fb-type-opt"><input type="radio" name="fb-type" value="content_error" checked><span>📖 Greška u sadržaju</span></label>
        <label class="fb-type-opt"><input type="radio" name="fb-type" value="bug"><span>🐛 Bug u aplikaciji</span></label>
        <label class="fb-type-opt"><input type="radio" name="fb-type" value="suggestion"><span>💡 Prijedlog</span></label>
        <label class="fb-type-opt"><input type="radio" name="fb-type" value="praise"><span>💚 Pohvala</span></label>
      </div>
      <label class="fb-label" for="fb-message">Poruka <span class="fb-req">*</span></label>
      <textarea id="fb-message" class="fb-textarea" required minlength="3" maxlength="5000" rows="5" placeholder="Opiši što si uočio/la — što detaljnije, lakše ćemo popraviti. Npr. 'U kvizu pitanje 3 ima grešku: točan odgovor je X, a ne Y.'"></textarea>
      <div class="fb-counter"><span id="fb-char-count">0</span> / 5000</div>
      <label class="fb-label" for="fb-email">Tvoj e-mail <span class="fb-hint">(neobavezno — samo ako želiš odgovor)</span></label>
      <input type="email" id="fb-email" class="modal-input" placeholder="tvoj@email.hr" autocomplete="email">
      <button type="submit" class="modal-submit" id="fb-submit" style="width:100%;margin-top:14px">Pošalji →</button>
      <div class="modal-small" style="margin-top:10px">Tvoj e-mail čuvamo samo za odgovor. Ništa drugo ne šaljemo.</div>
    </form>
  </div>
</div>
<button type="button" class="fb-float" onclick="openFeedbackModal()" aria-label="Javi grešku ili prijedlog" title="Prijavi grešku / prijedlog">📝</button>

</body>
</html>
`
