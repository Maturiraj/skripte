// Preuzeto iz skripte Sociologija S01 (isti raspored i mehanizmi), u bojama geografije.
export const STIL = `

/* ══ PRINT MODE ══ */
@media print{
  body{background:#fff!important;color:#111!important}
  body::before,body::after,.sidebar,.sb-hamburger,.sb-overlay,.tabs-wrap,.tabs,.nav-row,.hero,.scroll-top,.confetti-piece{display:none!important}
  .shell{display:block!important}.main{width:100%!important}
  .content-wrap{padding:0!important;max-width:100%!important;animation:none!important}
  .layer{display:none!important}
  .layer.print-target{display:block!important;animation:none!important}
  .box-20{background:#f8f6f0!important;border:2px solid #38BDF8!important;padding:20px!important;page-break-inside:avoid}
  .box-20 *{color:#111!important}
  .b20-lbl{color:#0369A1!important;font-size:14px!important}
  .b20-item{font-size:14px!important;color:#111!important}
  .b20-dot{background:#38BDF8!important}
  .print-header{display:block!important;text-align:center;margin-bottom:20px;padding-bottom:14px;border-bottom:2px solid #38BDF8}
  .print-header h1{font-family:'Outfit',sans-serif;font-size:22px;color:#0369A1;margin-bottom:4px}
  .print-header p{font-family:'Lora',serif;font-size:12px;color:#666}
  .no-print{display:none!important}
}
:root{
  --bg:#050B11;--sur:#09131B;--ele:#0D1B26;--card:#11222F;--hov:#173044;--inp:#09131B;
  --bd:rgba(56,189,248,.10);--bdm:rgba(56,189,248,.18);--bdl:rgba(56,189,248,.32);
  --amber:#38BDF8;--amber-l:#7DD3FC;--amber-d:#0369A1;
  --bd-am:rgba(56,189,248,.26);--dim-am:rgba(56,189,248,.09);--glow-am:rgba(56,189,248,.045);
  --honey:#2DD4BF;--bd-ho:rgba(45,212,191,.24);--dim-ho:rgba(45,212,191,.09);
  --cream:#A7D8E8;--bd-cr:rgba(167,216,232,.22);--dim-cr:rgba(167,216,232,.07);
  --violet:#7C5CBF;--bd-v:rgba(124,92,191,.22);--dim-v:rgba(124,92,191,.09);
  --red:#C0392B;--bd-r:rgba(192,57,43,.22);--dim-r:rgba(192,57,43,.10);
  --green:#27AE60;--bd-g:rgba(39,174,96,.22);--dim-g:rgba(39,174,96,.09);
  --blue:#2980B9;--bd-b:rgba(41,128,185,.22);--dim-b:rgba(41,128,185,.10);
  --t1:#E0F2FE;--t2:#A3C1D1;--t3:#7393A5;--t4:#34576B;
  --font:'Space Grotesk',system-ui,sans-serif;
  --serif:'Lora',Georgia,serif;
  --display:'Outfit',sans-serif;
  --mono:'JetBrains Mono',monospace;
  --r1:4px;--r2:8px;--r3:12px;--r4:16px;--r5:24px;--sb:258px;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{font-size:16px;scroll-behavior:smooth}
body{font-family:var(--font);background:var(--bg);color:var(--t1);min-height:100vh;-webkit-font-smoothing:antialiased;overflow-x:hidden}
a{color:inherit;text-decoration:none}
body::before{content:'';position:fixed;inset:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Ccircle cx='40' cy='40' r='30' fill='none' stroke='%23DAA520' stroke-width='.25' opacity='.04'/%3E%3Ccircle cx='40' cy='40' r='15' fill='none' stroke='%23DAA520' stroke-width='.2' opacity='.03'/%3E%3Cline x1='10' y1='40' x2='70' y2='40' stroke='%23DAA520' stroke-width='.15' opacity='.02'/%3E%3Cline x1='40' y1='10' x2='40' y2='70' stroke='%23DAA520' stroke-width='.15' opacity='.02'/%3E%3C/svg%3E");background-size:80px 80px;pointer-events:none;z-index:0}
body::after{content:'';position:fixed;inset:0;background:radial-gradient(ellipse 60% 50% at 50% 0%,rgba(56,189,248,.06) 0%,transparent 70%);pointer-events:none;z-index:0}
.shell,.sidebar,.main{position:relative;z-index:1}.shell{display:flex;min-height:100vh}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(56,189,248,.3)}50%{box-shadow:0 0 0 8px rgba(56,189,248,.0)}}
@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
@keyframes orbA{0%,100%{transform:scale(1) translate(0,0)}50%{transform:scale(1.15) translate(20px,-10px)}}
@keyframes orbB{0%,100%{transform:scale(1) translate(0,0)}50%{transform:scale(0.9) translate(-15px,12px)}}
@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
@keyframes confettiFall{0%{transform:translateY(-10px) rotate(0deg);opacity:1}100%{transform:translateY(100vh) rotate(720deg);opacity:0}}
@keyframes flipIn{0%{transform:rotateY(90deg);opacity:0}100%{transform:rotateY(0deg);opacity:1}}
@keyframes glowPulse{0%,100%{box-shadow:0 0 8px rgba(56,189,248,.2)}50%{box-shadow:0 0 20px rgba(56,189,248,.4)}}

/* ══ SIDEBAR ══ */
.sidebar{width:var(--sb);flex-shrink:0;background:var(--sur);border-right:1px solid var(--bdm);position:sticky;top:0;height:100vh;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:thin;scrollbar-color:var(--bdm) transparent}
.sidebar::-webkit-scrollbar{width:3px}.sidebar::-webkit-scrollbar-thumb{background:var(--bdm);border-radius:2px}
.sb-brand{padding:16px 14px 14px;border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:10px}
.sb-logo{width:34px;height:34px;background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));border-radius:var(--r2);display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 0 20px rgba(56,189,248,.35);animation:pulse 3s ease-in-out infinite;font-size:18px}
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
.tab.on{background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#050B11;font-weight:700;box-shadow:0 2px 18px rgba(56,189,248,.32)}
.layer{display:none;animation:fadeUp .25s ease both}.layer.on{display:block}
.tabs-spacer{height:12px}

/* ══ HERO ══ */
.hero{margin-bottom:28px;padding:36px 40px;background:var(--card);border:1px solid var(--bdm);border-radius:22px;position:relative;overflow:hidden}
.hero::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,var(--amber-d),var(--amber),var(--honey),var(--cream),transparent)}
.hero-orb-a{position:absolute;top:-80px;right:-60px;width:360px;height:360px;background:radial-gradient(circle,rgba(56,189,248,.07) 0%,transparent 65%);border-radius:50%;pointer-events:none;animation:orbA 8s ease-in-out infinite}
.hero-orb-b{position:absolute;bottom:-60px;left:10%;width:260px;height:260px;background:radial-gradient(circle,rgba(45,212,191,.04) 0%,transparent 65%);border-radius:50%;pointer-events:none;animation:orbB 10s ease-in-out infinite}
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
.prose{font-family:var(--serif);font-size:15.5px;line-height:1.95;color:rgba(224,242,254,.82);margin-bottom:14px}
.prose b,.prose strong{color:var(--t1);font-weight:600}.prose em{color:var(--amber-l);font-style:italic}
.sec-hdr{display:flex;align-items:center;gap:14px;margin:32px 0 18px}
.sec-line{flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--bdm),transparent)}
.sec-badge{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;padding:5px 16px;border:1px solid var(--bd-am);border-radius:20px;background:var(--dim-am);white-space:nowrap}
.sg{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:10px;margin-bottom:24px}
.sc{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:15px 16px;transition:border-color .15s,transform .2s,box-shadow .2s;cursor:default}
.sc:hover{border-color:var(--bd-am);transform:translateY(-3px);box-shadow:0 8px 24px rgba(56,189,248,.08)}
.sc-ico{font-family:var(--mono);font-size:9.5px;font-weight:700;padding:3px 9px;border-radius:var(--r1);display:inline-flex;margin-bottom:11px}
.si-am{background:var(--dim-am);color:var(--amber)}.si-ho{background:var(--dim-ho);color:var(--honey)}
.si-v{background:var(--dim-v);color:var(--violet)}.si-g{background:var(--dim-g);color:var(--green)}
.si-r{background:var(--dim-r);color:var(--red)}.si-b{background:var(--dim-b);color:var(--blue)}
.sc-name{font-size:13px;font-weight:700;color:var(--t1);margin-bottom:5px;line-height:1.3;font-family:var(--serif)}
.sc-desc{font-size:11px;color:var(--t2);line-height:1.55;font-family:var(--mono)}

/* ══ BOX TYPES ══ */
.box-int{background:linear-gradient(135deg,rgba(56,189,248,.08),rgba(45,212,191,.03));border:1px solid var(--bd-am);border-radius:var(--r4);padding:18px 22px;margin:14px 0;position:relative;overflow:hidden}
.box-int::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,var(--amber),var(--honey))}
.box-int-lbl{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2.5px;color:var(--amber);text-transform:uppercase;margin-bottom:9px}
.box-int-txt{font-family:var(--serif);font-size:14.5px;color:var(--t1);line-height:1.9}
.box-int-txt em{color:var(--amber-l);font-style:italic}.box-int-txt strong{color:var(--honey);font-weight:600}
.box-key{background:linear-gradient(135deg,rgba(167,216,232,.08),rgba(56,189,248,.02));border:1px solid var(--bd-cr);border-radius:var(--r4);padding:17px 22px;margin:14px 0;position:relative;overflow:hidden}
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
.cr:last-child{border-bottom:none}.cr:nth-child(even){background:rgba(56,189,248,.02)}.cr:hover{background:rgba(56,189,248,.05)}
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
.fc:hover{transform:translateY(-4px);box-shadow:0 8px 24px rgba(56,189,248,.1)}
.fc-inner{position:relative;width:100%;height:100%;min-height:180px;transition:transform .5s;transform-style:preserve-3d}
.fc.flipped .fc-inner{transform:rotateY(180deg)}
.fc-front,.fc-back{position:absolute;inset:0;backface-visibility:hidden;border-radius:var(--r3);padding:20px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}
.fc-front{background:linear-gradient(135deg,rgba(56,189,248,.1),rgba(56,189,248,.03))}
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
.tl-item:hover .tl-dot{background:var(--amber);box-shadow:0 0 12px rgba(56,189,248,.5)}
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
.sc-text{font-family:var(--serif);font-size:15px;color:var(--t1);line-height:1.8;margin-bottom:16px;padding:14px;background:rgba(56,189,248,.04);border-radius:var(--r2);border-left:3px solid var(--amber)}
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
.sc-next:hover{background:var(--amber);color:#050B11}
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
.qo.ok .qo-num{background:var(--green);border-color:var(--green);color:#050B11}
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
.drill-prog{font-family:var(--mono);font-size:10px;color:var(--t3)}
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
.drill-next:hover{background:var(--amber);color:#050B11}
.drill-bar{height:4px;background:var(--bd);border-radius:2px;margin:14px 0 0;overflow:hidden}
.drill-bar-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .4s;animation:shimmer 2s linear infinite}
.drill-timer{font-family:var(--mono);font-size:12px;color:var(--amber-l);font-weight:700}
.match-game{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:16px 0}
.mg-head{padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between}
.mg-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase}
.mg-score{font-family:var(--mono);font-size:10.5px;color:var(--t3)}
.mg-body{padding:18px}
.mg-cols{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.mg-col-lbl{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid var(--bd)}
.mg-items{display:flex;flex-direction:column;gap:6px}
.match-btn{padding:9px 14px;background:var(--inp);border:1.5px solid var(--bdm);border-radius:var(--r2);font-family:var(--serif);font-size:13px;color:var(--t2);cursor:pointer;transition:all .15s;text-align:left;width:100%}
.match-btn:hover:not(.matched):not(.sel){border-color:var(--bd-am);color:var(--amber-l)}
.match-btn.sel{border-color:var(--amber);background:var(--dim-am);color:var(--amber-l);box-shadow:0 0 12px rgba(56,189,248,.15)}
.match-btn.matched{border-color:var(--bd-g);background:var(--dim-g);color:var(--green);cursor:default;pointer-events:none}
.match-btn.wrong{border-color:var(--bd-r);background:var(--dim-r);color:var(--red);animation:shake .3s ease}
.mg-fb{text-align:center;font-family:var(--serif);font-size:13px;color:var(--t2);margin-top:12px;min-height:22px}
.mg-reset{display:none;margin:10px auto 0;padding:7px 18px;border:1px solid var(--bd-am);background:var(--dim-am);color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:10.5px;cursor:pointer}
.mg-reset:hover{background:var(--amber);color:#050B11}

/* ══ NAV / CTA ══ */
.nav-row{display:flex;justify-content:space-between;align-items:center;margin-top:32px;padding-top:20px;border-top:1px solid var(--bd)}
.nb{display:inline-flex;align-items:center;gap:6px;font-family:var(--mono);font-size:11px;color:var(--t2);cursor:pointer;padding:9px 14px;border:1px solid var(--bdm);border-radius:var(--r2);background:transparent;transition:all .15s}
.nb:hover{color:var(--t1);background:var(--card);border-color:var(--bdl)}
.nb.primary{background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#050B11;border-color:transparent;font-weight:700;box-shadow:0 3px 16px rgba(56,189,248,.24)}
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
.pg-example{font-family:var(--serif);font-size:15px;font-weight:600;color:var(--t1);text-align:center;margin-bottom:16px;line-height:1.6;padding:14px;background:rgba(56,189,248,.04);border-radius:var(--r2);border-left:3px solid var(--amber);text-align:left}
.pg-opts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:12px}
.pg-opt{padding:10px 24px;border:1.5px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--display);font-size:12px;font-weight:600;cursor:pointer;transition:all .15s;display:flex;align-items:center;gap:8px}
.pg-opt:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}
.pg-opt.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}
.pg-opt.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}
.pg-opt.dis{cursor:default;pointer-events:none}
.pg-fb{text-align:center;font-family:var(--serif);font-size:13px;color:var(--t2);min-height:20px;line-height:1.6;margin-bottom:8px}
.pg-fb.ok{color:var(--green)}.pg-fb.ng{color:var(--red)}
.pg-next{padding:8px 20px;border:1px solid var(--bd-am);background:var(--dim-am);color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:11px;font-weight:700;cursor:pointer;display:none;margin:8px auto 0}
.pg-next:hover{background:var(--amber);color:#050B11}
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
.scroll-top{position:fixed;bottom:24px;right:24px;width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,var(--amber-d),var(--amber));color:#050B11;border:none;font-size:16px;cursor:pointer;z-index:100;display:none;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(56,189,248,.35);transition:all .2s}
.scroll-top:hover{transform:translateY(-3px);box-shadow:0 8px 28px rgba(56,189,248,.45)}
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
.drill-retry-wrong{padding:6px 16px;border:1px solid var(--bd-r);background:transparent;color:var(--red);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s;display:none;margin:8px auto 0}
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
.discere-banner{background:linear-gradient(135deg,rgba(56,189,248,.08),rgba(56,189,248,.02));border:1.5px solid rgba(56,189,248,.22);border-radius:var(--r4);padding:18px 22px;margin:20px 0;display:flex;align-items:center;gap:16px;position:relative;overflow:hidden;transition:border-color .2s}
.discere-banner:hover{border-color:rgba(56,189,248,.4)}
.discere-banner::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,#38BDF8,#7DD3FC)}
.discere-logo{width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,#38BDF8,#7DD3FC);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:20px;font-weight:900;color:#04121A;flex-shrink:0;box-shadow:0 4px 16px rgba(56,189,248,.25)}
.discere-body{flex:1;min-width:0}
.discere-tag{display:inline-flex;align-items:center;gap:4px;font-family:var(--mono);font-size:8px;font-weight:700;letter-spacing:2px;color:#38BDF8;text-transform:uppercase;margin-bottom:5px}
.discere-title{font-family:var(--serif);font-size:14px;color:var(--t1);font-weight:600;line-height:1.5;margin-bottom:3px}
.discere-sub{font-family:var(--mono);font-size:10px;color:var(--t3);line-height:1.5}
.discere-cta{padding:9px 20px;background:linear-gradient(135deg,#38BDF8,#7DD3FC);color:#04121A;border:none;border-radius:var(--r2);font-family:var(--display);font-size:10px;font-weight:700;letter-spacing:1px;cursor:pointer;text-decoration:none;white-space:nowrap;box-shadow:0 3px 14px rgba(56,189,248,.25);transition:all .15s;text-transform:uppercase;flex-shrink:0;display:inline-flex;align-items:center;gap:5px}
.discere-cta:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(56,189,248,.35)}
.discere-mini{background:rgba(56,189,248,.06);border:1px solid rgba(56,189,248,.18);border-radius:var(--r3);padding:11px 14px;margin:12px 0;display:flex;align-items:center;gap:10px;font-family:var(--serif);font-size:12px;color:var(--t2)}
.discere-mini strong{color:#38BDF8}
.discere-mini a{color:#7DD3FC;text-decoration:none;font-weight:700;margin-left:auto;font-family:var(--mono);font-size:10px;white-space:nowrap}
.discere-mini a:hover{text-decoration:underline}
@media(max-width:720px){.discere-banner{flex-direction:column;text-align:center;gap:12px}.discere-cta{width:100%;justify-content:center}}

.sb-item{cursor:pointer}
.sb-era{color:var(--amber-l)}
#hero-prog-lbl{margin-bottom:8px}
@media(max-width:720px){.scroll-hint{overflow-x:auto}.sec-hdr{flex-wrap:wrap}}
.geo-izvor{font-size:11px;color:var(--t3);line-height:1.6;margin:14px 0}
.geo-izvor a{color:var(--amber-l)}
.geo-graf{overflow-x:auto}.geo-graf svg{display:block;width:100%;min-width:480px;height:auto}
.geo-graf:focus-visible{outline:2px solid #38bdf8;outline-offset:-2px}
.geo-graf-usko svg{min-width:0;max-width:460px;margin:0 auto}
.geo-graf .k-t{fill:var(--t1);font:600 14px var(--font)}.geo-graf .k-s{fill:var(--t2);font:12px var(--font)}
.geo-graf .k-l{fill:none;stroke:var(--t3);stroke-width:1.5}.geo-graf .k-la{fill:none;stroke:var(--amber);stroke-width:3}.geo-graf .k-lh{fill:none;stroke:var(--honey);stroke-width:3}
.geo-graf .k-kut{fill:var(--card);stroke:var(--t3);stroke-width:1.5}.geo-graf .k-a{fill:var(--amber)}.geo-graf .k-h{fill:var(--honey)}.geo-graf .k-r{fill:var(--red)}.geo-graf .k-b{fill:var(--blue)}
.geo-graf .k-pa{fill:var(--amber);fill-opacity:.18;stroke:var(--amber);stroke-width:1.5}.geo-graf .k-ph{fill:var(--honey);fill-opacity:.18;stroke:var(--honey);stroke-width:1.5}.geo-graf .k-pr{fill:var(--red);fill-opacity:.2;stroke:var(--red);stroke-width:1.5}
.geo-graf-uputa{display:none;color:var(--t2);font-size:12px;margin:0 0 8px}
@media(max-width:590px){.geo-graf-uputa{display:block}}
.geo-tab{width:100%;border-collapse:collapse;font-size:13px;margin:12px 0;color:var(--t1)}
.geo-tab th,.geo-tab td{padding:8px 10px;border:1px solid var(--bdm);text-align:left;vertical-align:top}
.geo-tab th{background:var(--dim-am);color:var(--amber-l);font-size:12px}
.geo-shema{display:flex;flex-wrap:wrap;gap:8px;align-items:stretch}
.geo-cvor{flex:1 1 130px;background:var(--ele);border:1px solid var(--bd-am);border-radius:var(--r3);padding:12px;text-align:center;color:var(--t1);font:inherit;cursor:pointer}
.geo-cvor b{display:block;font-size:13px;margin-top:4px}.geo-cvor span{font-size:22px}
.geo-odg{color:var(--green);font-size:13px;margin:6px 0 10px;display:none}
`
