// Izrađeno iz Maturiraj_Sociologija_S08_v18.html (scripts/skripta-prompts/sociologija-emit.mjs). Ne uređuj ručno.

export default `<!DOCTYPE html>
<html lang="hr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Maturiraj.hr — Sociologija · S08 · Obitelj i brak</title>
<style>
@font-face{font-family:"Instrument Sans";src:url("/fonts/instrument-sans-normal-latin.woff2") format("woff2");font-style:normal;font-weight:400 700;font-display:swap;}
@font-face{font-family:"Instrument Sans";src:url("/fonts/instrument-sans-normal-latin-ext.woff2") format("woff2");font-style:normal;font-weight:400 700;font-display:swap;unicode-range:U+0100-024F,U+1E00-1EFF;}
@font-face{font-family:"Instrument Sans";src:url("/fonts/instrument-sans-italic-latin.woff2") format("woff2");font-style:italic;font-weight:400 700;font-display:swap;}
@font-face{font-family:"Instrument Sans";src:url("/fonts/instrument-sans-italic-latin-ext.woff2") format("woff2");font-style:italic;font-weight:400 700;font-display:swap;unicode-range:U+0100-024F,U+1E00-1EFF;}
@font-face{font-family:"DM Serif Display";src:url("/fonts/dm-serif-display-normal-latin.woff2") format("woff2");font-style:normal;font-weight:400;font-display:swap;}
@font-face{font-family:"DM Serif Display";src:url("/fonts/dm-serif-display-normal-latin-ext.woff2") format("woff2");font-style:normal;font-weight:400;font-display:swap;unicode-range:U+0100-024F,U+1E00-1EFF;}
@font-face{font-family:"DM Serif Display";src:url("/fonts/dm-serif-display-italic-latin.woff2") format("woff2");font-style:italic;font-weight:400;font-display:swap;}
@font-face{font-family:"DM Serif Display";src:url("/fonts/dm-serif-display-italic-latin-ext.woff2") format("woff2");font-style:italic;font-weight:400;font-display:swap;unicode-range:U+0100-024F,U+1E00-1EFF;}

@media print{body{background:#fff!important;color:#111!important}body::before,body::after,.sidebar,.sb-hamburger,.sb-overlay,.tabs-wrap,.nav-row,.hero,.scroll-top,.confetti-piece{display:none!important}.shell{display:block!important}.main{width:100%!important}.content-wrap{padding:0!important;animation:none!important}.layer{display:none!important}.layer.print-target{display:block!important}.box-20{background:#f8f6f0!important;border:2px solid #DAA520!important;padding:20px!important}.print-header{display:block!important;text-align:center;margin-bottom:20px;padding-bottom:14px;border-bottom:2px solid #DAA520}.print-header h1{font-family:'Instrument Sans',sans-serif;font-size:22px;color:#8B6914}.print-header p{font-family:'DM Serif Display',serif;font-size:12px;color:#666}.no-print{display:none!important}}
:root{--bg:#0C0A04;--sur:#141008;--ele:#1C160A;--card:#221A0B;--hov:#2E2210;--inp:#141008;--bd:rgba(218,165,32,.10);--bdm:rgba(218,165,32,.18);--bdl:rgba(218,165,32,.32);--amber:#DAA520;--amber-l:#F0C040;--amber-d:#8B6914;--bd-am:rgba(218,165,32,.26);--dim-am:rgba(218,165,32,.09);--glow-am:rgba(218,165,32,.045);--honey:#E8B830;--bd-ho:rgba(232,184,48,.24);--dim-ho:rgba(232,184,48,.09);--cream:#D4C088;--bd-cr:rgba(212,192,136,.22);--dim-cr:rgba(212,192,136,.07);--violet:#7C5CBF;--bd-v:rgba(124,92,191,.22);--dim-v:rgba(124,92,191,.09);--red:#C0392B;--bd-r:rgba(192,57,43,.22);--dim-r:rgba(192,57,43,.10);--green:#27AE60;--bd-g:rgba(39,174,96,.22);--dim-g:rgba(39,174,96,.09);--blue:#2980B9;--bd-b:rgba(41,128,185,.22);--dim-b:rgba(41,128,185,.10);--t1:#F0E0B0;--t2:#A89860;--t3:#5A4828;--t4:#3A2810;--font:'Instrument Sans',system-ui,sans-serif;--serif:'DM Serif Display',Georgia,serif;--display:'Instrument Sans',sans-serif;--mono:'ui-monospace',monospace;--r1:4px;--r2:8px;--r3:12px;--r4:16px;--r5:24px;--sb:258px}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}html{font-size:16px;scroll-behavior:smooth}body{font-family:var(--font);background:var(--bg);color:var(--t1);min-height:100vh;-webkit-font-smoothing:antialiased;overflow-x:hidden}a{color:inherit;text-decoration:none}
body::before{content:'';position:fixed;inset:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Ccircle cx='40' cy='40' r='30' fill='none' stroke='%23DAA520' stroke-width='.25' opacity='.04'/%3E%3C/svg%3E");background-size:80px 80px;pointer-events:none;z-index:0}
body::after{content:'';position:fixed;inset:0;background:radial-gradient(ellipse 60% 50% at 50% 0%,rgba(218,165,32,.06) 0%,transparent 70%);pointer-events:none;z-index:0}
.shell,.sidebar,.main{position:relative;z-index:1}.shell{display:flex;min-height:100vh}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}@keyframes fadeIn{from{opacity:0}to{opacity:1}}@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(218,165,32,.3)}50%{box-shadow:0 0 0 8px rgba(218,165,32,.0)}}@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}@keyframes orbA{0%,100%{transform:scale(1) translate(0,0)}50%{transform:scale(1.15) translate(20px,-10px)}}@keyframes orbB{0%,100%{transform:scale(1) translate(0,0)}50%{transform:scale(0.9) translate(-15px,12px)}}@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}@keyframes confettiFall{0%{transform:translateY(-10px) rotate(0deg);opacity:1}100%{transform:translateY(100vh) rotate(720deg);opacity:0}}
.sidebar{width:var(--sb);flex-shrink:0;background:var(--sur);border-right:1px solid var(--bdm);position:sticky;top:0;height:100vh;overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:thin;scrollbar-color:var(--bdm) transparent}.sidebar::-webkit-scrollbar{width:3px}.sidebar::-webkit-scrollbar-thumb{background:var(--bdm);border-radius:2px}.sb-brand{padding:16px 14px 14px;border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:10px}.sb-logo{width:34px;height:34px;background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));border-radius:var(--r2);display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 0 20px rgba(218,165,32,.35);animation:pulse 3s ease-in-out infinite;font-size:18px}.sb-name{font-family:var(--display);font-size:12px;font-weight:700;color:var(--t1)}.sb-sub{font-size:9px;color:var(--t3);margin-top:2px;font-family:var(--mono);letter-spacing:1.5px;text-transform:uppercase}.sb-hamburger{display:none;position:fixed;top:12px;left:12px;z-index:200;width:38px;height:38px;background:var(--sur);border:1px solid var(--bdm);border-radius:var(--r2);align-items:center;justify-content:center;cursor:pointer;flex-direction:column;gap:4px}.sb-hamburger span{display:block;width:16px;height:1.5px;background:var(--t2);border-radius:1px}.sb-overlay{display:none;position:fixed;inset:0;background:rgba(0,0,0,.75);z-index:150}.sb-overlay.show{display:block}.sb-prog-wrap{padding:10px 14px;border-bottom:1px solid var(--bd)}.sb-prog-label{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-bottom:6px;display:flex;justify-content:space-between}.sb-prog-track{height:4px;background:var(--bd);border-radius:2px;overflow:hidden}.sb-prog-bar{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .6s;animation:shimmer 2.5s linear infinite}.sb-era{font-family:var(--display);font-size:8px;font-weight:600;letter-spacing:2.5px;color:var(--amber-d);text-transform:uppercase;padding:14px 14px 4px;border-top:1px solid var(--bd);margin-top:4px}.sb-item{display:flex;align-items:center;gap:9px;padding:6px 14px;font-size:11.5px;color:var(--t2);cursor:pointer;border-left:2px solid transparent;transition:all .12s;line-height:1.35;font-family:var(--serif)}.sb-item:hover{color:var(--t1);background:var(--hov)}.sb-item.active{color:var(--amber-l);background:var(--glow-am);border-left-color:var(--amber);font-weight:600}.sb-dot{width:4px;height:4px;border-radius:50%;background:currentColor;flex-shrink:0;opacity:.35}.sb-item.active .sb-dot{opacity:1}.sb-item.done-chapter{color:var(--green)!important;border-left-color:var(--green)!important}.sb-footer{margin-top:auto;padding:10px 14px;border-top:1px solid var(--bd);font-size:9px;color:var(--t3);line-height:1.75;font-family:var(--mono)}
.main{flex:1;min-width:0}.content-wrap{max-width:860px;width:100%;margin:0 auto;padding:32px 44px 120px;animation:fadeUp .4s ease both}.bc{display:flex;align-items:center;gap:8px;font-size:11px;color:var(--t3);margin-bottom:24px;font-family:var(--mono)}.bc-sep{opacity:.3}.bc-cur{color:var(--amber)}
.tabs-wrap{position:sticky;top:0;z-index:50;background:var(--bg);padding:8px 0 0;margin:0 -44px;padding-left:44px;padding-right:44px;border-bottom:1px solid var(--bd)}.tabs{display:flex;gap:0;background:var(--sur);border:1px solid var(--bdm);border-radius:var(--r2);padding:3px;width:100%;overflow-x:auto;scrollbar-width:none}.tabs::-webkit-scrollbar{display:none}.tabs-wrap::after{content:'';position:absolute;right:44px;top:8px;bottom:1px;width:40px;background:linear-gradient(90deg,transparent,var(--bg));pointer-events:none;z-index:2;opacity:0;transition:opacity .2s}.tabs-wrap.can-scroll-right::after{opacity:1}.tabs-wrap::before{content:'';position:absolute;left:44px;top:8px;bottom:1px;width:40px;background:linear-gradient(270deg,transparent,var(--bg));pointer-events:none;z-index:2;opacity:0;transition:opacity .2s}.tabs-wrap.can-scroll-left::before{opacity:1}.tab{padding:7px 14px;font-size:10.5px;font-weight:600;color:var(--t2);cursor:pointer;border-radius:5px;transition:all .18s;white-space:nowrap;font-family:var(--mono);position:relative;z-index:1;flex-shrink:0}.tab:hover{color:var(--t1)}.tab.on{background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;font-weight:700;box-shadow:0 2px 18px rgba(218,165,32,.32)}.layer{display:none;animation:fadeUp .25s ease both}.layer.on{display:block}.tabs-spacer{height:12px}
.hero{margin-bottom:28px;padding:36px 40px;background:var(--card);border:1px solid var(--bdm);border-radius:22px;position:relative;overflow:hidden}.hero::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,var(--amber-d),var(--amber),var(--honey),var(--cream),transparent)}.hero-orb-a{position:absolute;top:-80px;right:-60px;width:360px;height:360px;background:radial-gradient(circle,rgba(218,165,32,.07) 0%,transparent 65%);border-radius:50%;pointer-events:none;animation:orbA 8s ease-in-out infinite}.hero-orb-b{position:absolute;bottom:-60px;left:10%;width:260px;height:260px;background:radial-gradient(circle,rgba(232,184,48,.04) 0%,transparent 65%);border-radius:50%;pointer-events:none;animation:orbB 10s ease-in-out infinite}.hero-chapter{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:9px;color:var(--amber);letter-spacing:3px;margin-bottom:14px;text-transform:uppercase}.hero-chapter::before,.hero-chapter::after{content:'';display:inline-block;width:24px;height:1px;background:var(--amber);opacity:.5}.hero-title{font-family:var(--display);font-size:30px;font-weight:700;color:var(--t1);line-height:1.12;margin-bottom:10px}.hero-title span{background:linear-gradient(135deg,var(--amber-l),var(--honey),var(--cream));background-size:200% 100%;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 4s linear infinite}.hero-sub{font-family:var(--serif);font-size:15.5px;color:var(--t2);margin-bottom:20px;line-height:1.8;font-style:italic;max-width:580px}.hero-meta{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:22px}.hchip{font-family:var(--mono);font-size:9.5px;padding:4px 11px;border-radius:var(--r1);border:1px solid;letter-spacing:.5px;font-weight:600}.hchip.am{background:var(--dim-am);color:var(--amber-l);border-color:var(--bd-am)}.hchip.ho{background:var(--dim-ho);color:var(--honey);border-color:var(--bd-ho)}.hchip.vi{background:var(--dim-v);color:var(--violet);border-color:var(--bd-v)}.hero-progress-row{display:flex;align-items:center;gap:12px}.hero-ring{position:relative;width:52px;height:52px;flex-shrink:0}.hero-ring svg{transform:rotate(-90deg)}.hero-ring-text{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-family:var(--mono);font-size:11px;font-weight:700;color:var(--amber-l)}.pt{height:3px;background:var(--bd);border-radius:2px;overflow:visible;flex:1;max-width:400px;position:relative}.pb{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .8s;animation:shimmer 2.5s linear infinite}.pb::after{content:'';position:absolute;right:-4px;top:-4px;width:10px;height:10px;background:var(--honey);border-radius:50%;box-shadow:0 0 12px var(--honey)}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:22px}.pill{display:inline-flex;align-items:center;padding:3px 10px;border-radius:var(--r1);font-size:10px;font-weight:700;font-family:var(--mono);border:1px solid}.p-am{background:var(--dim-am);color:var(--amber-l);border-color:var(--bd-am)}.p-ho{background:var(--dim-ho);color:var(--honey);border-color:var(--bd-ho)}.p-v{background:var(--dim-v);color:var(--violet);border-color:var(--bd-v)}.p-r{background:var(--dim-r);color:var(--red);border-color:var(--bd-r)}.p-g{background:var(--dim-g);color:var(--green);border-color:var(--bd-g)}.p-b{background:var(--dim-b);color:var(--blue);border-color:var(--bd-b)}
.slbl{font-family:var(--mono);font-size:9px;font-weight:700;letter-spacing:3px;color:var(--t3);text-transform:uppercase;margin-bottom:13px;padding-bottom:8px;border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:8px}.slbl::before{content:'◉';color:var(--amber-d);font-size:7px}.prose{font-family:var(--serif);font-size:15.5px;line-height:1.95;color:rgba(240,224,176,.82);margin-bottom:14px}.prose strong{color:var(--t1)}.prose em{color:var(--amber-l);font-style:italic}
.sec-hdr{display:flex;align-items:center;gap:14px;margin:32px 0 18px}.sec-line{flex:1;height:1px;background:linear-gradient(90deg,transparent,var(--bdm),transparent)}.sec-badge{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;padding:5px 16px;border:1px solid var(--bd-am);border-radius:20px;background:var(--dim-am);white-space:nowrap}
.sg{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:10px;margin-bottom:24px}.sc{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:15px 16px;transition:border-color .15s,transform .2s}.sc:hover{border-color:var(--bd-am);transform:translateY(-3px)}.sc-ico{font-family:var(--mono);font-size:9.5px;font-weight:700;padding:3px 9px;border-radius:var(--r1);display:inline-flex;margin-bottom:11px}.si-am{background:var(--dim-am);color:var(--amber)}.si-ho{background:var(--dim-ho);color:var(--honey)}.si-v{background:var(--dim-v);color:var(--violet)}.si-g{background:var(--dim-g);color:var(--green)}.si-r{background:var(--dim-r);color:var(--red)}.si-b{background:var(--dim-b);color:var(--blue)}.sc-name{font-size:13px;font-weight:700;color:var(--t1);margin-bottom:5px;line-height:1.3;font-family:var(--serif)}.sc-desc{font-size:11px;color:var(--t2);line-height:1.55;font-family:var(--mono)}
.box-int{background:linear-gradient(135deg,rgba(218,165,32,.08),rgba(232,184,48,.03));border:1px solid var(--bd-am);border-radius:var(--r4);padding:18px 22px;margin:14px 0;position:relative;overflow:hidden}.box-int::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,var(--amber),var(--honey))}.box-int-lbl{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2.5px;color:var(--amber);text-transform:uppercase;margin-bottom:9px}.box-int-txt{font-family:var(--serif);font-size:14.5px;color:var(--t1);line-height:1.9}.box-int-txt em{color:var(--amber-l);font-style:italic}.box-int-txt strong{color:var(--honey)}
.box-warn{background:rgba(192,57,43,.07);border:1px solid var(--bd-r);border-radius:var(--r3);padding:14px 18px;margin:13px 0;display:flex;gap:13px;position:relative;overflow:hidden}.box-warn::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--red)}.bw-ico{font-size:17px;flex-shrink:0;margin-top:1px}.bw-body{flex:1}.bw-title{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--red);margin-bottom:5px}.bw-txt{font-family:var(--serif);font-size:13.5px;line-height:1.78;color:var(--t2)}.bw-txt strong{color:var(--red)}
.box-tip{background:rgba(124,92,191,.07);border:1px solid var(--bd-v);border-radius:var(--r3);padding:14px 18px;margin:13px 0;display:flex;gap:13px;position:relative;overflow:hidden}.box-tip::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--violet)}.bt-ico{font-size:16px;flex-shrink:0;margin-top:1px}.bt-body{flex:1}.bt-title{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--violet);margin-bottom:5px}.bt-txt{font-family:var(--serif);font-size:13.5px;line-height:1.78;color:var(--t2)}.bt-txt strong{color:var(--violet)}
.box-20{background:linear-gradient(135deg,rgba(39,174,96,.08),rgba(41,128,185,.03));border:1px solid var(--bd-g);border-radius:var(--r4);padding:17px 22px;margin:16px 0;position:relative;overflow:hidden}.box-20::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--green)}.b20-lbl{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2.5px;color:var(--green);text-transform:uppercase;margin-bottom:11px}.b20-list{list-style:none;display:flex;flex-direction:column;gap:7px}.b20-item{display:flex;align-items:flex-start;gap:11px;font-family:var(--serif);font-size:14px;color:var(--t1);line-height:1.7}.b20-dot{width:6px;height:6px;background:var(--green);border-radius:1px;flex-shrink:0;margin-top:6px;transform:rotate(45deg)}
.con{border:1px solid var(--bdm);border-radius:var(--r3);overflow:hidden;margin:13px 0 22px}.cr{display:grid;grid-template-columns:minmax(155px,34%) 1fr;border-bottom:1px solid var(--bd);transition:background .1s}.cr:last-child{border-bottom:none}.cr:nth-child(even){background:rgba(218,165,32,.02)}.cr:hover{background:rgba(218,165,32,.05)}.ck{padding:10px 14px;font-family:var(--display);font-size:12.5px;font-weight:600;color:var(--amber-l);border-right:1px solid var(--bd);display:flex;align-items:center;gap:8px}.cv{padding:10px 14px;font-family:var(--serif);font-size:13.5px;color:var(--t2);line-height:1.65}.cv strong{color:var(--t1)}
.read-time{display:inline-flex;align-items:center;gap:5px;font-family:var(--mono);font-size:9px;color:var(--t3);padding:3px 8px;border:1px solid var(--bd);border-radius:10px;margin-left:8px}.print-btn{padding:5px 14px;border:1px solid var(--bd-am);background:transparent;color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:9px;font-weight:600;cursor:pointer;transition:all .15s;display:inline-flex;align-items:center;gap:5px}.print-btn:hover{background:var(--dim-am)}.print-header{display:none}
.av-canvas{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);padding:18px;margin:16px 0;overflow:hidden}.av-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;margin-bottom:14px;text-align:center}
.svg-hotspot{cursor:pointer;transition:opacity .15s}.svg-hotspot:hover{opacity:.85}
.svg-tooltip{display:none;position:fixed;z-index:300;background:var(--card);border:1px solid var(--bd-am);border-radius:var(--r3);padding:14px 18px;max-width:280px;box-shadow:0 8px 32px rgba(0,0,0,.5)}.svg-tooltip.show{display:block;animation:fadeIn .15s ease}.svg-tt-title{font-family:var(--display);font-size:10px;font-weight:700;color:var(--amber-l);letter-spacing:1px;text-transform:uppercase;margin-bottom:6px}.svg-tt-body{font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.7}.svg-tt-close{float:right;font-family:var(--mono);font-size:10px;color:var(--t3);cursor:pointer;margin-left:8px}
.mat-ex{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:16px 0;transition:border-color .15s}.mat-ex:hover{border-color:var(--bd-am)}.mat-ex-hd{padding:13px 18px;border-bottom:1px solid var(--bd);background:var(--dim-am);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}.mat-ex-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase}.mat-ex-type{font-family:var(--mono);font-size:10px;color:var(--t3)}.mat-ex-body{padding:18px}.mat-ex-q{font-family:var(--serif);font-size:14.5px;font-weight:600;color:var(--t1);line-height:1.7;margin-bottom:14px}.mat-ex-opts{display:flex;flex-direction:column;gap:5px;margin-bottom:12px}.mat-ex-opt{padding:8px 14px;border-radius:var(--r2);font-family:var(--serif);font-size:13px;color:var(--t2);display:flex;align-items:center;gap:10px;background:var(--inp);border:1px solid var(--bd)}.mat-ex-opt.correct{background:var(--dim-g);border-color:var(--bd-g);color:var(--green);font-weight:600}.mat-ex-opt .opt-letter{font-family:var(--mono);font-size:10px;font-weight:700;min-width:18px;color:var(--t3)}.mat-ex-opt.correct .opt-letter{color:var(--green)}.mat-ex-reveal{padding:6px 16px;border:1px solid var(--bd-am);background:transparent;color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s}.mat-ex-reveal:hover{background:var(--dim-am)}.mat-ex-analysis{display:none;margin-top:12px;padding:14px;background:rgba(39,174,96,.06);border:1px solid var(--bd-g);border-radius:var(--r2)}.mat-ex-analysis.show{display:block;animation:fadeIn .2s ease}.mat-ex-analysis-title{font-family:var(--display);font-size:8.5px;font-weight:600;letter-spacing:2px;color:var(--green);text-transform:uppercase;margin-bottom:6px}.mat-ex-analysis-txt{font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.75}.mat-ex-analysis-txt strong{color:var(--green)}
.sc-opts{display:flex;flex-direction:column;gap:6px}.sc-opt{padding:10px 16px;border:1.5px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--serif);font-size:13.5px;cursor:pointer;transition:all .15s;text-align:left;width:100%;display:block}.sc-opt:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.sc-opt.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}.sc-opt.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}.sc-opt.dis{cursor:default;pointer-events:none}.sc-fb{font-family:var(--serif);font-size:13px;line-height:1.75;margin-top:12px;padding:12px;border-radius:var(--r2);display:none}.sc-fb.ok{background:var(--dim-g);border:1px solid var(--bd-g);color:var(--green);display:block}.sc-fb.ng{background:var(--dim-r);border:1px solid var(--bd-r);color:var(--red);display:block}
.mg-cols{display:grid;grid-template-columns:1fr 1fr;gap:20px}.match-btn{padding:9px 14px;background:var(--inp);border:1.5px solid var(--bdm);border-radius:var(--r2);font-family:var(--serif);font-size:12.5px;color:var(--t2);cursor:pointer;transition:all .15s;text-align:left;width:100%;display:block;margin-bottom:6px;line-height:1.4}.match-btn:hover:not(.matched):not(.sel){border-color:var(--bd-am);color:var(--amber-l)}.match-btn.sel{border-color:var(--amber);background:var(--dim-am);color:var(--amber-l);box-shadow:0 0 12px rgba(218,165,32,.15)}.match-btn.matched{border-color:var(--bd-g);background:var(--dim-g);color:var(--green);cursor:default;pointer-events:none}.match-btn.wrong{border-color:var(--bd-r);background:var(--dim-r);color:var(--red);animation:shake .3s ease}
.mg-diff{display:flex;gap:6px;margin-bottom:14px;align-items:center;flex-wrap:wrap}.mg-diff-lbl{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-right:4px}.mg-diff-btn{padding:4px 14px;border:1px solid var(--bdm);background:transparent;color:var(--t2);border-radius:var(--r1);font-family:var(--mono);font-size:10px;font-weight:600;cursor:pointer;transition:all .15s}.mg-diff-btn:hover{border-color:var(--bd-am);color:var(--amber-l)}.mg-diff-btn.active{background:var(--dim-am);border-color:var(--bd-am);color:var(--amber-l)}
.qb{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:18px;margin-bottom:12px;animation:fadeUp .3s ease both;transition:border-color .15s}.qb:hover{border-color:var(--bd-am)}.qm{font-family:var(--mono);font-size:9px;color:var(--t3);margin-bottom:8px;text-transform:uppercase;letter-spacing:.5px}.qq{font-family:var(--serif);font-size:15.5px;font-weight:600;color:var(--t1);margin-bottom:13px;line-height:1.55}.qb-opts{display:flex;flex-direction:column;gap:6px}.qo{padding:9px 14px;border:1px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--serif);font-size:13.5px;cursor:pointer;transition:all .13s;display:flex;align-items:center;gap:12px;text-align:left;width:100%}.qo-num{font-family:var(--mono);font-size:10px;font-weight:700;color:var(--t3);background:var(--sur);border:1px solid var(--bdm);border-radius:var(--r1);width:22px;height:22px;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .13s}.qo:hover:not(.dis) .qo-num{border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.qo.ok .qo-num{background:var(--green);border-color:var(--green);color:#0C0A04}.qo.ng .qo-num{background:var(--red);border-color:var(--red);color:#fff}.qo:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.qo.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}.qo.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}.qo.dis{cursor:default;pointer-events:none}.qe{display:none;margin-top:9px;font-family:var(--serif);font-size:13px;line-height:1.75}.qe.show{display:block;animation:fadeIn .2s ease}.qe-ok{color:var(--green)}.qe-no{color:var(--red)}.score-box{display:none;text-align:center;padding:40px 24px;background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);margin-top:16px}.score-box.show{display:block;animation:fadeUp .4s ease}.score-num{font-family:var(--display);font-size:60px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey),var(--cream));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}.score-lbl{font-family:var(--serif);font-size:15px;color:var(--t2);margin-top:10px}.score-btns{display:flex;gap:8px;justify-content:center;margin-top:16px;flex-wrap:wrap}.quiz-prog-bar{height:3px;background:var(--bd);border-radius:2px;overflow:hidden;margin-bottom:16px}.quiz-prog-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .4s;animation:shimmer 2s linear infinite}.quiz-prog-label{font-family:var(--mono);font-size:10px;color:var(--t3);margin-bottom:6px;display:flex;justify-content:space-between}
.drill-wrap{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden}.drill-hd{padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between}.drill-lvl{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--amber)}.drill-body{padding:20px 18px}.drill-q{font-family:var(--serif);font-size:16px;font-weight:600;color:var(--t1);margin-bottom:18px;line-height:1.55;text-align:center}.drill-opts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-bottom:14px}.drill-opt{padding:10px 22px;border:1.5px solid var(--bdm);background:var(--inp);color:var(--t2);border-radius:var(--r2);font-family:var(--serif);font-size:14px;cursor:pointer;transition:all .14s}.drill-opt:hover:not(.dis){border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.drill-opt.ok{background:var(--dim-g);border-color:var(--bd-g);color:var(--green)}.drill-opt.ng{background:var(--dim-r);border-color:var(--bd-r);color:var(--red)}.drill-opt.dis{cursor:default;pointer-events:none}.drill-fb{text-align:center;font-family:var(--serif);font-size:13.5px;color:var(--t2);min-height:22px;margin-bottom:6px;line-height:1.6}.drill-fb.ok{color:var(--green)}.drill-fb.ng{color:var(--red)}.drill-next{padding:8px 20px;border:1px solid var(--bd-am);background:var(--dim-am);color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:11px;font-weight:700;cursor:pointer;display:none;margin:10px auto 0}.drill-next:hover{background:var(--amber);color:#0C0A04}.drill-bar{height:4px;background:var(--bd);border-radius:2px;margin:14px 0 0;overflow:hidden}.drill-bar-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .4s;animation:shimmer 2s linear infinite}.drill-timer{font-family:var(--mono);font-size:12px;color:var(--amber-l);font-weight:700}.drill-best{font-family:var(--mono);font-size:10px;color:var(--t3);text-align:center;margin-top:8px;display:none}.drill-best span{color:var(--amber-l);font-weight:700}.drill-retry-wrong{padding:6px 16px;border:1px solid var(--bd-r);background:transparent;color:var(--red);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s;display:none;margin:8px auto 0}.drill-retry-wrong:hover{background:var(--dim-r)}
.fc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px;margin:16px 0}.fc{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);min-height:180px;cursor:pointer;perspective:800px;transition:transform .2s}.fc:hover{transform:translateY(-4px);box-shadow:0 8px 24px rgba(218,165,32,.1)}.fc-inner{position:relative;width:100%;height:100%;min-height:180px;transition:transform .5s;transform-style:preserve-3d}.fc.flipped .fc-inner{transform:rotateY(180deg)}.fc-front,.fc-back{position:absolute;inset:0;backface-visibility:hidden;border-radius:var(--r3);padding:20px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}.fc-front{background:linear-gradient(135deg,rgba(218,165,32,.1),rgba(218,165,32,.03))}.fc-back{background:linear-gradient(135deg,rgba(39,174,96,.1),rgba(39,174,96,.03));transform:rotateY(180deg)}.fc-emoji{font-size:28px;margin-bottom:10px}.fc-term{font-family:var(--display);font-size:15px;font-weight:700;color:var(--amber-l);margin-bottom:6px}.fc-hint{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase}.fc-def{font-family:var(--serif);font-size:13.5px;color:var(--t1);line-height:1.7}.fc-author{font-family:var(--mono);font-size:10px;color:var(--green);margin-top:8px;font-weight:600}
.fc-controls{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:14px}.fc-btn{padding:6px 14px;border:1px solid var(--bdm);background:transparent;color:var(--t2);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:600;cursor:pointer;transition:all .15s}.fc-btn:hover{border-color:var(--bd-am);color:var(--amber-l);background:var(--dim-am)}.fc-stats{margin-left:auto;font-family:var(--mono);font-size:10px;color:var(--t3);display:flex;gap:12px}.fc-knew{color:var(--green)!important;font-weight:700}.fc-didnt{color:var(--red)!important;font-weight:700}.fc-rate-row{display:flex;gap:8px;justify-content:center;margin-top:10px}.fc-rate{padding:6px 16px;border:1.5px solid var(--bdm);border-radius:var(--r2);font-family:var(--mono);font-size:10px;font-weight:700;cursor:pointer;transition:all .15s}.fc-rate.knew{color:var(--green);border-color:var(--bd-g)}.fc-rate.knew:hover{background:var(--dim-g)}.fc-rate.didnt{color:var(--red);border-color:var(--bd-r)}.fc-rate.didnt:hover{background:var(--dim-r)}.fc-rate.rated{opacity:.4;pointer-events:none}.fc-done{text-align:center;padding:28px;background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);margin-top:16px;display:none}.fc-done.show{display:block;animation:fadeUp .3s ease}.fc-done-num{font-family:var(--display);font-size:48px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}.fc-done-txt{font-family:var(--serif);font-size:14px;color:var(--t2);margin-top:8px}
.cp-wrap{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:20px 0}.cp-hd{padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;justify-content:space-between;align-items:center}.cp-title{font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase}.cp-pct{font-family:var(--mono);font-size:11px;color:var(--amber-l);font-weight:700}.cp-body{padding:14px 18px}.cp-item{display:flex;align-items:center;gap:12px;padding:8px 12px;border-radius:var(--r2);cursor:pointer;transition:all .15s;margin-bottom:4px}.cp-item:hover{background:var(--hov)}.cp-check{width:20px;height:20px;border:2px solid var(--bdm);border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;transition:all .2s;font-size:11px;color:transparent}.cp-item.done .cp-check{background:var(--green);border-color:var(--green);color:#fff}.cp-label{font-family:var(--serif);font-size:13px;color:var(--t2);transition:color .15s}.cp-item.done .cp-label{color:var(--green);text-decoration:line-through;text-decoration-color:rgba(39,174,96,.3)}.cp-footer{padding:10px 18px;border-top:1px solid var(--bd);display:flex;justify-content:space-between;align-items:center}.cp-footer-txt{font-family:var(--mono);font-size:10px;color:var(--t3)}.cp-bar{height:4px;background:var(--bd);border-radius:2px;flex:1;margin-left:14px;overflow:hidden}.cp-bar-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--green));border-radius:2px;transition:width .4s}.cp-reset{font-family:var(--mono);font-size:9px;color:var(--t3);cursor:pointer;padding:2px 8px;border:1px solid var(--bd);border-radius:3px;background:transparent;transition:all .15s}.cp-reset:hover{color:var(--red);border-color:var(--bd-r)}
.nav-row{display:flex;justify-content:space-between;align-items:center;margin-top:32px;padding-top:20px;border-top:1px solid var(--bd)}.nb{display:inline-flex;align-items:center;gap:6px;font-family:var(--mono);font-size:11px;color:var(--t2);cursor:pointer;padding:9px 14px;border:1px solid var(--bdm);border-radius:var(--r2);background:transparent;transition:all .15s;text-decoration:none}.nb:hover{color:var(--t1);background:var(--card);border-color:var(--bdl)}.nb.primary{background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;border-color:transparent;font-weight:700;box-shadow:0 3px 16px rgba(218,165,32,.24)}.nb.primary:hover{opacity:.88;transform:translateY(-1px)}.nb.off{opacity:.2;pointer-events:none}
.confetti-piece{position:fixed;top:-10px;z-index:9999;pointer-events:none;animation:confettiFall linear forwards}
.tab-badge{position:absolute;top:-3px;right:-3px;width:14px;height:14px;border-radius:50%;background:var(--green);border:2px solid var(--sur);display:none;align-items:center;justify-content:center;font-size:7px;color:#fff;font-weight:700}.tab.completed .tab-badge{display:flex}.tab{position:relative}
.scroll-top{position:fixed;bottom:24px;right:24px;width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,var(--amber-d),var(--amber));color:#0C0A04;border:none;font-size:16px;cursor:pointer;z-index:100;display:none;align-items:center;justify-content:center;box-shadow:0 4px 20px rgba(218,165,32,.35);transition:all .2s}.scroll-top:hover{transform:translateY(-3px)}.scroll-top.show{display:flex}
.qh-row{display:flex;align-items:center;gap:10px;margin-bottom:6px}.qh-date{font-family:var(--mono);font-size:10px;color:var(--t3);min-width:80px}.qh-bar-wrap{flex:1;height:6px;background:var(--bd);border-radius:3px;overflow:hidden}.qh-bar{height:100%;border-radius:3px}.qh-bar.great{background:var(--green)}.qh-bar.good{background:var(--amber)}.qh-bar.poor{background:var(--red)}.qh-pct{font-family:var(--mono);font-size:10px;font-weight:700;min-width:40px;text-align:right}.qh-pct.great{color:var(--green)}.qh-pct.good{color:var(--amber)}.qh-pct.poor{color:var(--red)}
.discere-banner{background:linear-gradient(135deg,rgba(233,180,70,.08),rgba(233,180,70,.02));border:1.5px solid rgba(233,180,70,.22);border-radius:var(--r4);padding:18px 22px;margin:20px 0;display:flex;align-items:center;gap:16px;position:relative;overflow:hidden;transition:border-color .2s;text-decoration:none}.discere-banner:hover{border-color:rgba(233,180,70,.4)}.discere-banner::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:linear-gradient(180deg,#DAA520,#f5d170)}.discere-logo{width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:20px;font-weight:900;color:#120900;flex-shrink:0}.discere-body{flex:1;min-width:0}.discere-tag{display:inline-flex;align-items:center;gap:4px;font-family:var(--mono);font-size:8px;font-weight:700;letter-spacing:2px;color:#DAA520;text-transform:uppercase;margin-bottom:5px}.discere-title{font-family:var(--serif);font-size:14px;color:var(--t1);font-weight:600;line-height:1.5;margin-bottom:3px}.discere-sub{font-family:var(--mono);font-size:10px;color:var(--t3)}.discere-cta{padding:9px 20px;background:linear-gradient(135deg,#DAA520,#f5d170);color:#120900;border:none;border-radius:var(--r2);font-family:var(--display);font-size:10px;font-weight:700;letter-spacing:1px;cursor:pointer;white-space:nowrap;flex-shrink:0;display:inline-flex;align-items:center;text-transform:uppercase}.discere-mini{background:rgba(233,180,70,.06);border:1px solid rgba(233,180,70,.18);border-radius:var(--r3);padding:11px 14px;margin:12px 0;display:flex;align-items:center;gap:10px;font-family:var(--serif);font-size:12px;color:var(--t2)}.discere-mini strong{color:#DAA520}.discere-mini a{color:#f5d170;text-decoration:none;font-weight:700;margin-left:auto;font-family:var(--mono);font-size:10px;white-space:nowrap}
.from-banner{background:linear-gradient(135deg,rgba(39,174,96,.08),rgba(39,174,96,.02));border:1px solid var(--bd-g);border-radius:var(--r3);padding:10px 14px;margin-bottom:16px;display:flex;align-items:center;gap:10px;font-family:var(--serif);font-size:12px;color:var(--green)}.from-banner-ico{font-size:14px;flex-shrink:0}
.scroll-hint{position:relative;margin-bottom:20px}.scroll-hint::after{content:'← scrollaj →';position:absolute;bottom:-16px;left:50%;transform:translateX(-50%);font-family:var(--mono);font-size:8px;color:var(--t3);letter-spacing:1px;display:none;white-space:nowrap}

/* ══ DRILL WRONG COUNTER ══ */
.drill-wrong-badge{display:inline-flex;align-items:center;gap:4px;font-family:var(--mono);font-size:10px;color:var(--red);background:var(--dim-r);border:1px solid var(--bd-r);border-radius:var(--r1);padding:2px 8px;margin-left:8px}

/* ══ SCN PROGRESS BAR ══ */
.scn-prog{height:3px;background:var(--bd);border-radius:2px;overflow:hidden;margin-bottom:14px}
.scn-prog-fill{height:100%;background:linear-gradient(90deg,var(--amber-d),var(--amber),var(--honey));background-size:200% 100%;border-radius:2px;transition:width .4s;animation:shimmer 2s linear infinite}

/* ══ SESSION SUMMARY ══ */
.session-summary{display:none;background:linear-gradient(135deg,rgba(218,165,32,.1),rgba(232,184,48,.03));border:1.5px solid var(--bd-am);border-radius:var(--r5);padding:28px 32px;margin:24px 0;text-align:center;position:relative;overflow:hidden}
.session-summary::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,var(--amber),var(--honey),transparent)}
.session-summary.show{display:block;animation:fadeUp .4s ease}
.ss-title{font-family:var(--display);font-size:11px;font-weight:600;letter-spacing:3px;color:var(--amber);text-transform:uppercase;margin-bottom:18px}
.ss-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px}
.ss-stat{background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:14px 10px}
.ss-num{font-family:var(--display);font-size:28px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.ss-lbl{font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1px;text-transform:uppercase;margin-top:4px}

/* ══ MATCH TIMER ══ */
.match-timer{font-family:var(--mono);font-size:11px;color:var(--amber-l);font-weight:700;padding:3px 10px;background:var(--dim-am);border:1px solid var(--bd-am);border-radius:var(--r1)}
@media(max-width:720px){.sidebar{display:none;position:fixed;z-index:160;height:100vh;transform:translateX(-100%);transition:transform .25s}.sidebar.mobile-open{display:flex;transform:translateX(0)}.sb-hamburger{display:flex}.content-wrap{padding:20px 16px 80px}.tabs-wrap{margin:0 -16px;padding-left:16px;padding-right:16px}.tabs-wrap::after{right:16px}.tabs-wrap::before{left:16px}.hero{padding:24px 20px}.hero-title{font-size:22px}.sg{grid-template-columns:1fr 1fr}.cr{grid-template-columns:1fr}.ck{border-right:none;border-bottom:1px solid var(--bd)}.tab{flex:0 0 auto;font-size:10px;padding:7px 11px}.fc-grid{grid-template-columns:1fr}.scroll-top{bottom:16px;right:16px;width:36px;height:36px;font-size:14px}.discere-banner{flex-direction:column;text-align:center;gap:12px}.discere-cta{width:100%;justify-content:center}.mg-cols{grid-template-columns:1fr;gap:12px}.scroll-hint::after{display:block}}
@media(max-width:900px){.content-wrap{padding:26px 22px 80px}}
@media(max-width:480px){.sg{grid-template-columns:1fr}}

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


/* ══ COMPARISON TABLE — .cmp (used in Perspektive Tab 1) ══ */
.cmp{display:grid;grid-template-columns:1fr 1fr 1fr;gap:0;border:1px solid var(--bdm);border-radius:var(--r3);overflow:hidden;margin:14px 0}
.cmp-cell{padding:12px 14px;border-right:1px solid var(--bd);border-bottom:1px solid var(--bd);font-family:var(--serif);font-size:13px;color:var(--t2);line-height:1.6}
.cmp-cell:nth-child(3n){border-right:none}
.cmp-cell:nth-last-child(-n+3){border-bottom:none}
.cmp-hd{background:var(--dim-am);font-family:var(--display);font-size:10px;font-weight:700;color:var(--amber-l);letter-spacing:1px;text-transform:uppercase;text-align:center}
.cmp-cell strong{color:var(--t1)}
.cmp-cell em{color:var(--amber-l);font-style:normal;font-weight:600}
@media(max-width:720px){.cmp{grid-template-columns:1fr}.cmp-cell:nth-child(3n){border-right:1px solid var(--bd)}.cmp-cell:nth-last-child(-n+3){border-bottom:1px solid var(--bd)}.cmp-cell:last-child{border-bottom:none}}
/* ══ END .cmp ══ */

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


/* ══ LENS BOX — embedded perspektive reminder in Gradivo ══ */
.lens-box{display:flex;align-items:center;gap:14px;padding:14px 18px;background:linear-gradient(135deg,rgba(124,92,191,.08),rgba(124,92,191,.02));border:1px solid rgba(124,92,191,.25);border-left:3px solid #7C5CBF;border-radius:var(--r3);margin:18px 0}
.lens-ico{font-size:22px;flex-shrink:0}
.lens-body{flex:1;min-width:0}
.lens-title{font-family:var(--display);font-size:11px;font-weight:700;color:#C5B0E8;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:4px}
.lens-txt{font-family:var(--serif);font-size:12.5px;color:var(--t2);line-height:1.55}
.lens-txt strong{color:#C5B0E8;font-weight:600}
.lens-cta{padding:7px 14px;background:transparent;border:1px solid rgba(124,92,191,.4);color:#C5B0E8;border-radius:var(--r1);font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:.5px;text-transform:uppercase;cursor:pointer;white-space:nowrap;transition:all .15s;flex-shrink:0}
.lens-cta:hover{background:rgba(124,92,191,.12);border-color:#7C5CBF;transform:translateY(-1px)}
@media(max-width:560px){.lens-box{flex-direction:column;align-items:stretch;gap:10px}.lens-cta{width:100%}}
/* ══ END LENS ══ */

/* ══ RESTORED CSS — missing class definitions ══ */
.drill-prog{font-family:var(--mono);font-size:10px;color:var(--t3)}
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
  <div class="sb-prog-wrap"><div class="sb-prog-label"><span>napredak</span><span id="prog-pct">0%</span></div><div class="sb-prog-track"><div class="sb-prog-bar" id="prog-bar" style="width:0%"></div></div></div>
  <div class="sb-era">// 1. Sociološka imaginacija</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-01'},'*');return false"><span class="sb-dot"></span>S01 · Sociološki pogled</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-02'},'*');return false"><span class="sb-dot"></span>S02 · Metode istraživanja</a>
  <div class="sb-era">// 2. Pojedinac i društvo</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-03'},'*');return false"><span class="sb-dot"></span>S03 · Razvoj društava</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-04'},'*');return false"><span class="sb-dot"></span>S04 · Kultura i devijantnost</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-05'},'*');return false"><span class="sb-dot"></span>S05 · Socijalizacija i identitet</a>
  <div class="sb-era">// 3. Stratifikacija</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-06'},'*');return false"><span class="sb-dot"></span>S06 · Stratifikacija i pokretljivost</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-07'},'*');return false"><span class="sb-dot"></span>S07 · Siromaštvo i isključenost</a>
  <div class="sb-era">// 4. Institucije</div>
  <a class="sb-item active" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-08'},'*');return false"><span class="sb-dot"></span>S08 · Obitelj i brak</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-09'},'*');return false"><span class="sb-dot"></span>S09 · Obrazovanje i školstvo</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-10'},'*');return false"><span class="sb-dot"></span>S10 · Religija i ideologija</a>
  <div class="sb-era">// 5. Analiza društva</div>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-11'},'*');return false"><span class="sb-dot"></span>S11 · Rad i ekonomija</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-12'},'*');return false"><span class="sb-dot"></span>S12 · Društvene promjene</a>
  <div style="padding:10px 14px;margin-top:auto"><a href="/discere/sociologija" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:8px;padding:10px 12px;background:rgba(233,180,70,.06);border:1px solid rgba(233,180,70,.18);border-radius:8px;text-decoration:none"><div style="width:22px;height:22px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:11px;font-weight:900;color:#120900;flex-shrink:0">D</div><div><div style="font-family:var(--display);font-size:9px;font-weight:700;color:#DAA520;letter-spacing:1px">DISCERE</div><div style="font-family:var(--mono);font-size:8px;color:var(--t3)">Zadaci s matura 2010.–2025.</div></div></a></div>
  <div class="sb-footer">08 / 12 · obitelj i brak<br>maturiraj.hr · sociologija · v1</div>
</nav>
<main class="main">
<div class="content-wrap">
  <div class="bc"><span>maturiraj.hr</span><span class="bc-sep">/</span><span>sociologija</span><span class="bc-sep">/</span><span class="bc-cur">S08 · Obitelj i brak</span></div>
  <div id="from-banner" class="from-banner" style="display:none"><span class="from-banner-ico">←</span><span>Dolaziš iz <strong>S07 · Siromaštvo i isključenost</strong>. Nastavljaš s obitelji.</span></div>

  <div class="hero">
    <div class="hero-orb-a"></div><div class="hero-orb-b"></div>
    <div class="hero-chapter">S08 &nbsp;·&nbsp; Područje 2.4 &nbsp;·&nbsp; Institucije</div>
    <div class="hero-title">Obitelj<br><span>i brak</span></div>
    <div class="hero-sub">Nuklearna vs proširena. Parsons, Engels, Giddens — tri perspektive na obitelj. Monogamija, poligamija, incest. Promjene u suvremenoj obitelji.</div>
    <div class="hero-meta"><span class="hchip am">⏱ 28 min</span><span class="hchip vi">📊 ~5 bodova</span></div>
    <div class="hero-progress-row">
      <div class="hero-ring"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" fill="none" stroke="rgba(218,165,32,.12)" stroke-width="4"/><circle cx="26" cy="26" r="22" fill="none" stroke="url(#rg8)" stroke-width="4" stroke-linecap="round" stroke-dasharray="138.23" stroke-dashoffset="138.23" id="hero-ring-circle"/><defs><linearGradient id="rg8" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#8B6914"/><stop offset="100%" style="stop-color:#F0C040"/></linearGradient></defs></svg><div class="hero-ring-text" id="hero-ring-text">0%</div></div>
      <div><div style="font-family:var(--mono);font-size:10px;color:var(--t3)" id="hero-prog-lbl">0 / 8 tabova završeno</div><div class="pt" style="margin-top:4px"><div class="pb" id="hero-pb" style="width:0%"></div></div></div>
    </div>
  </div>
  <div class="countdown" id="countdown" aria-label="Do mature" style="display:none"></div>


  <div class="tabs-wrap" id="tabs-wrap"><div class="tabs" id="tabbar">
    <div class="tab on" onclick="sw(0)" id="tab-0">📖 Gradivo<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(1)" id="tab-1">🔬 Perspektive<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(2)" id="tab-2">📍 Scenariji<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(3)" id="tab-3">🃏 Kartice<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(4)" id="tab-4">⚡ Drill<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(5)" id="tab-5">🎯 Poveži<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(6)" id="tab-6">🧠 Kviz<span class="tab-badge">✓</span></div>
    <div class="tab" onclick="sw(7)" id="tab-7">✅ Checkpoint<span class="tab-badge">✓</span></div>


  </div></div>
  <div class="tabs-spacer"></div>

  <!-- TAB 0 · GRADIVO -->
  <div class="layer on" id="l0">
    <div class="tags"><span class="pill p-am">obitelj</span><span class="pill p-ho">brak</span><span class="pill p-v">Parsons</span><span class="pill p-g">Giddens</span><span class="pill p-r">nuklearna</span><span class="pill p-b">poligamija</span></div>
    <div class="box-warn">
      <div class="bw-ico">🇭🇷</div>
      <div class="bw-body">
        <div class="bw-title">Obitelj u HR — suvremene promjene</div>
        <div class="bw-txt">Hrvatska bilježi trend zapada: <strong>kasniji brak</strong> (prosječna dob žene pri sklapanju prvog braka ≈ 30 godina, 2022.), <strong>rast kohabitacije</strong>, <strong>visoka stopa razvoda</strong> (oko 1 razvod na 2 braka). <strong>Jednoroditeljske obitelji</strong> ≈ 15% svih obitelji. Giddensov "čisti odnos" sve prisutniji kao norma.</div>
      </div>
    </div>


    <div class="lens-box">
      <div class="lens-ico">🔬</div>
      <div class="lens-body">
        <div class="lens-title">Kako 3 perspektive gledaju obitelj i brak?</div>
        <div class="lens-txt"><strong>Funkcionalizam</strong> · Obitelj = <em>stup društva</em>. Parsonsove 2 funkcije: primarna socijalizacija + stabilizacija ličnosti. · <strong>Konflikt</strong> · Obitelj = <em>mjesto patrijarhalne dominacije</em> i reprodukcije klase. Engels: monogamija nastala s privatnim vlasništvom. · <strong>Interakcionizam</strong> · Obitelj = <em>konstruirana u interakciji</em></div>
      </div>
      <button class="lens-cta" onclick="sw(1)" aria-label="Otvori tab Perspektive">Puna analiza →</button>
    </div>


    <div class="slbl">01 · Što je obitelj? <span class="read-time">⏱ 2 min</span></div>
    <div class="box-int"><div class="box-int-lbl">👨‍👩‍👧 Definicija</div><div class="box-int-txt"><strong>Obitelj</strong> = relativno trajna grupa povezana srodstvom, brakom ili usvajanjem, čiji članovi žive zajedno, ekonomski surađuju i skrbe za potomstvo.<br><br>Razlikujemo: <em>nuklearnu obitelj</em> (supružnici + djeca), <em>proširenu obitelj</em> (svi krvni srodnici), <em>obitelj orijentacije</em> (ona u kojoj smo odrasli) i <em>obitelj prokreacije</em> (ona koju sami osnivamo).</div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">02 · Oblici obitelji i braka</div>

<span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="pro-chip-wrap">
      <span class="pro-chip-pre">Zbunjuju te <b>oblici obitelji</b> (nuklearna, proširena, monoparentalna)?</span>
      <a href="/ai-profesor?ctx=s08_obitelj" target="_blank" rel="noopener" class="pro-chip" onclick="track('upsell_click',{ctx:'pro_chip_s08_obitelj',variant:'chip',target:'ai_profesor'},'conversion')"><span class="pro-chip-ico">✦</span>Pitaj AI profesora</a>
    </div>
    <div class="sg">
      <div class="sc"><div class="sc-ico si-am">NUKLEARNA</div><div class="sc-name">Nuklearna obitelj</div><div class="sc-desc">Supružnici i njihova djeca. Dominantan oblik u zapadnim industrijskim društvima. Parsons: idealna za kapitalizam — mobilna i specijalizirana.</div>
    <div class="pro-card">
      <div class="pro-header">
        <span class="pro-badge"><span class="pro-badge-dot"></span>Pro</span>
        <span class="pro-eyebrow">AI profesor</span>
      </div>
      <div class="pro-title">Ne razumiješ <b>Parsonsove funkcije obitelji</b>?</div>
      <div class="pro-sub">AI profesor ti razdvoji primarnu socijalizaciju i stabilizaciju osobnosti kroz primjer iz tvog života.</div>
      <div class="pro-cta-row">
        <a href="/ai-profesor?ctx=s08_parsons" target="_blank" rel="noopener" class="pro-cta" onclick="track('upsell_click',{ctx:'pro_card_s08_parsons',variant:'card',target:'ai_profesor'},'conversion')">Pokreni razgovor →</a>
        <span class="pro-cta-sec">3 min odgovor · <b>u Pro planu</b></span>
      </div>
    </div>

</div>
      <div class="sc"><div class="sc-ico si-ho">PROŠIRENA</div><div class="sc-name">Proširena obitelj</div><div class="sc-desc">Svi krvni srodnici — bake, djedovi, stričevi, braća i sestre. Dominantna u predindustrijskim i ruralnim društvima. Više ekonomske i socijalne podrške.</div></div>
      <div class="sc"><div class="sc-ico si-v">MONOGAMIJA</div><div class="sc-name">Monogamija</div><div class="sc-desc">Brak jedne osobe s jednom drugom osobom. Dominantna forma u zapadnim društvima. Serijska monogamija = više brakova kroz život (razvod → ponovan brak).</div></div>
      <div class="sc"><div class="sc-ico si-r">POLIGINIJA</div><div class="sc-name">Poliginija</div><div class="sc-desc">Jedan muškarac — više žena. Najčešći oblik poligamije (80% zabilježenih društava). Često vezan uz ekonomske i statusne razloge.</div></div>
      <div class="sc"><div class="sc-ico si-b">POLIANDRIJA</div><div class="sc-name">Poliandrija</div><div class="sc-desc">Jedna žena — više muškaraca. Rijedak oblik, javlja se u specifičnim uvjetima (npr. Tibet — nedostatak obradive zemlje, braća dijele ženu).</div></div>
      <div class="sc"><div class="sc-ico si-g">KOHABITACIJA</div><div class="sc-name">Kohabitacija</div><div class="sc-desc">Zajednički život bez formalno sklopljenog braka. Sve češće u suvremenim društvima — posebno mladi parovi. "Probni brak".</div></div>
      <div class="sc"><div class="sc-ico si-am">JEDNORODITELJSKA</div><div class="sc-name">Jednoroditeljska obitelj</div><div class="sc-desc">Jedan roditelj odgaja djecu sam. Najčešće majke (80%+). Uzroci: razvod, izvanbračna rađanja, smrt partnera. Sve češće u suvremenim zapadnim društvima.</div></div>
      <div class="sc"><div class="sc-ico si-ho">REKONSTITUIRANA</div><div class="sc-name">Rekonstituirana obitelj</div><div class="sc-desc">Step-family — djeca iz prethodnih brakova + novi partner. Složeni obiteljski odnosi. Sve češća posljedica rastućih stopa razvoda.</div></div>
      <div class="sc"><div class="sc-ico si-v">EGALITARNA</div><div class="sc-name">Egalitarna obitelj</div><div class="sc-desc">Jednaka raspodjela moći i obiteljskih uloga između supružnika. Ideal suvremenih zapadnih društava. Suprotno od patrijarhalne.</div></div>
      <div class="sc"><div class="sc-ico si-r">KOMUNE</div><div class="sc-name">Komune</div><div class="sc-desc">Alternativni stil: svaki muškarac u zajednici s svakom ženom, svi zajedno odgajaju djecu. Rijedak eksperimentalni oblik, 1960-e i 70-e. Hippy pokret.</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">03 · Odnosi moći i nasljeđivanje</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="con scroll-hint">
      <div class="cr"><div class="ck">👴 Patrijarhalnost</div><div class="cv">Najvažnije odluke donosi <strong>najstariji muškarac</strong> u obitelji. Dominantan obrazac kroz povijest. Feministi: patrijarhat odražava širu dominaciju muškaraca u društvu.</div></div>
      <div class="cr"><div class="ck">👵 Matrijarhalnost</div><div class="cv">Odluke donose <strong>žene</strong>. Nema povijesnih dokaza da je ikada u nekom društvu ovo prevladavalo kao norma (za razliku od patrijarhalnosti).</div></div>
      <div class="cr"><div class="ck">🤝 Egalitarna obitelj</div><div class="cv"><strong>Jednaka raspodjela moći</strong> između supružnika. Trend u suvremenim zapadnim društvima uz sve veću ekonomsku neovisnost žena.</div></div>
      <div class="cr"><div class="ck">📜 Patrilinearno</div><div class="cv">Nasljeđivanje <strong>po očevoj liniji</strong>. Prezime, imovina i status prenose se kroz mušku liniju. Dominantno u većini tradicijskih društava.</div></div>
      <div class="cr"><div class="ck">📜 Matrilinearno</div><div class="cv">Nasljeđivanje <strong>po majčinoj liniji</strong>. Primjeri: Minangkabau (Indonezija), Navajo (SAD). Rjeđe od patrilinearnog.</div></div>
      <div class="cr"><div class="ck">🏠 Obitavanje</div><div class="cv">Patrilokalno (uz muževe roditelje), matrilokalno (uz ženine), neolokalno (neovisno — tipično za suvremena zapadna društva).</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">04 · Incest tabu i zabrana</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="prose"><strong>Incest tabu</strong> = kulturna zabrana spolnih odnosa između bliskih srodnika. <strong>Univerzalna</strong> — postoji u svim poznatim kulturama, ali s varijacijama tko je "blizak srodnik".</div>
    <div class="con scroll-hint">
      <div class="cr"><div class="ck">🧠 Bronisław Malinowski</div><div class="cv">Spolni odnosi unutar nuklearne obitelji bi <strong>izazvali ljubomoru i razdor</strong> koji bi uništio obitelj kao funkcionalnu jedinicu.</div></div>
      <div class="cr"><div class="ck">🌐 Lévi-Strauss</div><div class="cv">Zabrana incesta <strong>prisiljava ljude da traže partnere izvan obitelji</strong> → sklapaju saveze s drugim skupinama → prijelaz iz prirode u kulturu. Osnova društvenosti.</div></div>
      <div class="cr"><div class="ck">🧬 Westermarck</div><div class="cv"><strong>Psihološka nezainteresiranost</strong> između osoba koje su odrasle zajedno. Biološki mehanizam (ne moral) sprečava incest.</div></div>
      <div class="cr"><div class="ck">🔬 Biološko</div><div class="cv">Incest povećava rizik genetskih bolesti zbog <strong>homozigotnosti</strong>. Evolucijski pritisak prema egzogamiji.</div></div>
    </div>

    <!-- SVG: Incest tabu objašnjenja -->
    <div class="av-canvas">
      <div class="av-title">🚫 Incest tabu — 4 objašnjenja (klikni za detalje)</div>
      <svg viewBox="0 0 680 100" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <g class="svg-hotspot" onclick="showSvgTt(event,'Malinowski — Sociokulturno','Incest bi izazvao LJUBOMORU I RAZDOR unutar nuklearne obitelji — npr. otac i sin natječu se za isti objekt ljubavi. Obitelj bi se raspala kao funkcionalna jedinica. Funkcionalistički argument: zabrana incesta štiti obitelj od unutarnjeg sukoba.')">
          <rect x="8" y="10" width="155" height="80" rx="10" fill="rgba(218,165,32,.07)" stroke="rgba(218,165,32,.25)" stroke-width="1.5"/>
          <text x="85" y="32" text-anchor="middle" font-family="Instrument Sans" font-size="9.5" fill="#F0C040" font-weight="700">MALINOWSKI</text>
          <text x="85" y="50" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">Ljubomora i razdor</text>
          <text x="85" y="66" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">uništio bi obitelj</text>
          <text x="85" y="84" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">sociokulturno · ↗</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Lévi-Strauss — Sociokulturno','Zabrana incesta prisiljava ljude da TRAŽE PARTNERE IZVAN vlastite grupe → sklapaju saveze s drugima → osnova svakog društva. Prijelaz iz čisto prirodnog (životinja se pari s kim hoće) u kulturno (mi imamo pravila). Osnova civilizacije i kulture.')">
          <rect x="175" y="10" width="155" height="80" rx="10" fill="rgba(124,92,191,.07)" stroke="rgba(124,92,191,.25)" stroke-width="1.5"/>
          <text x="252" y="32" text-anchor="middle" font-family="Instrument Sans" font-size="9.5" fill="#9B59B6" font-weight="700">LÉVI-STRAUSS</text>
          <text x="252" y="50" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">Savezi između grupa</text>
          <text x="252" y="66" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">→ prijelaz u kulturu</text>
          <text x="252" y="84" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">sociokulturno · ↗</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Westermarck — Psihološko','Osobe koje su odrasle zajedno razvijaju PSIHOLOŠKU NEZAINTERESIRANOST jedna za drugu — čak i ako nisu biološki srodnici (dokazano u izraelskim kibucima i kineskim sim-pua brakovima). Biološki mehanizam evolucije: prirodna selekcija favorizira izbjegavanje parenja s bliskim srodnicima.')">
          <rect x="342" y="10" width="155" height="80" rx="10" fill="rgba(41,128,185,.07)" stroke="rgba(41,128,185,.25)" stroke-width="1.5"/>
          <text x="420" y="32" text-anchor="middle" font-family="Instrument Sans" font-size="9.5" fill="#2980B9" font-weight="700">WESTERMARCK</text>
          <text x="420" y="50" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">Psihološka</text>
          <text x="420" y="66" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">nezainteresiranost</text>
          <text x="420" y="84" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">psihološko/biološko · ↗</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Biološko objašnjenje','Incest povećava rizik GENETSKIH BOLESTI zbog homozigotnosti — recesivni geni imaju veću šansu da se izraze. Evolucijski pritisak prema izbjegavanju parenja s bliskim srodnicima: potomstvo s raznovrsnijim genima preživljava bolje. Radi se o genetičkoj a ne moralnoj zabrani.')">
          <rect x="509" y="10" width="163" height="80" rx="10" fill="rgba(39,174,96,.07)" stroke="rgba(39,174,96,.25)" stroke-width="1.5"/>
          <text x="591" y="32" text-anchor="middle" font-family="Instrument Sans" font-size="9.5" fill="#27AE60" font-weight="700">BIOLOŠKO</text>
          <text x="591" y="50" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">Genetske bolesti</text>
          <text x="591" y="66" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">homozigotnost</text>
          <text x="591" y="84" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">evolucijsko · ↗</text>
        </g>
      </svg>
    </div>

    <div class="box-warn"><div class="bw-ico">⚠️</div><div class="bw-body"><div class="bw-title">Maturska zamka — Malinowski vs Lévi-Strauss vs Westermarck</div><div class="bw-txt"><strong>Malinowski</strong> = ljubomora i razdor unutar obitelji · <strong>Lévi-Strauss</strong> = savezi između grupa, prijelaz iz prirode u kulturu · <strong>Westermarck</strong> = psihološka nezainteresiranost (biološki). Pitanje: "Tko govori o prijelazu iz prirode u kulturu?" → uvijek Lévi-Strauss. "Tko govori o ljubomori?" → uvijek Malinowski.</div></div></div>
    <div class="prose" style="margin-top:8px"><strong>Egzogamija</strong> = pravilo koje zabranjuje brak unutar srodničke grupe. <strong>Endogamija</strong> = sklapanje braka unutar neke grupe (rasne, vjerske, etničke, klasne).</div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">05 · Funkcionalistički pogled — Parsons</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="prose"><strong>Talcott Parsons</strong>: nuklearna obitelj savršeno odgovara potrebama industrijskog kapitalizma.</div>

    <!-- SVG: Parsons funkcije obitelji -->
    <div class="av-canvas">
      <div class="av-title">⚙️ Parsons — Funkcije nuklearne obitelji (klikni za detalje)</div>
      <svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <g class="svg-hotspot" onclick="showSvgTt(event,'Primarna socijalizacija (Parsons)','Obitelj je nezamjenjiva za PRIMARNU socijalizaciju — usvajanje temeljnih vrijednosti, normi, jezika i identiteta. Parsons: samo obitelj može pružiti emotivno okruženje nužno za zdrav razvoj djece. Škola i ostale institucije preuzimaju sekundarnu socijalizaciju.')">
          <rect x="10" y="15" width="200" height="90" rx="12" fill="rgba(218,165,32,.07)" stroke="rgba(218,165,32,.22)" stroke-width="1.5"/>
          <text x="110" y="40" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#F0C040" font-weight="700">PRIMARNA</text>
          <text x="110" y="56" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#F0C040" font-weight="700">SOCIJALIZACIJA</text>
          <text x="110" y="76" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#F0E0B0">Temeljne vrijednosti</text>
          <text x="110" y="92" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#A89860">jezik · norme · identitet</text>
          <text x="110" y="108" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">↗ klikni</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Stabilizacija ličnosti (Parsons)','Odrasli trebaju emocionalnu potporu, ljubav i psihološku sigurnost — to pruža obitelj. Parsons: moderna obitelj je \\"haven in a heartless world\\" — utočište od hladnog radnog tržišta. Bez obitelji odrasli bi imali psihološke probleme u suočavanju s tržišnim imperativima.')">
          <rect x="240" y="15" width="200" height="90" rx="12" fill="rgba(124,92,191,.07)" stroke="rgba(124,92,191,.22)" stroke-width="1.5"/>
          <text x="340" y="40" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#9B59B6" font-weight="700">STABILIZACIJA</text>
          <text x="340" y="56" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#9B59B6" font-weight="700">LIČNOSTI</text>
          <text x="340" y="76" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#F0E0B0">Emocionalna potpora</text>
          <text x="340" y="92" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#A89860">ljubav · psihološka sigurnost</text>
          <text x="340" y="108" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">↗ klikni</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Mobilnost (Parsons)','Nuklearna obitelj je GEOGRAFSKI MOBILNA — bez tereta proširene obitelji, par se može preseliti gdje god posao zahtijeva. Parsons: industrijski kapitalizam treba mobilan rad. Proširena obitelj bi bila suviše ukorijenjena. Nuklearna = savršena za tržište rada.')">
          <rect x="470" y="15" width="200" height="90" rx="12" fill="rgba(39,174,96,.07)" stroke="rgba(39,174,96,.22)" stroke-width="1.5"/>
          <text x="570" y="40" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#27AE60" font-weight="700">GEOGRAFSKA</text>
          <text x="570" y="56" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#27AE60" font-weight="700">MOBILNOST</text>
          <text x="570" y="76" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#F0E0B0">Pokretna za tržište rada</text>
          <text x="570" y="92" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#A89860">kapitalizam treba fleksibil.</text>
          <text x="570" y="108" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">↗ klikni</text>
        </g>
      </svg>
    </div>
    <div class="svg-tooltip" id="svg-tooltip" onclick="hideSvgTt()"><span class="svg-tt-close" onclick="hideSvgTt()">✕</span><div class="svg-tt-title" id="svg-tt-title"></div><div class="svg-tt-body" id="svg-tt-body"></div></div>

    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Maturski trick — Parsons i nuklearna obitelj</div><div class="bt-txt">Parsons govori o <strong>nuklearnoj</strong> obitelji (ne proširenoj!) kao idealnoj za kapitalizam. Razlog: (1) geografski mobilna — seli se za poslom, (2) specijalizirana — ne mora sama proizvoditi hranu, (3) emocionalnim utočištem. Pitanje: "Zašto Parsons podržava nuklearnu (a ne proširenu) obitelj?" → mobilnost i specijalizacija.</div></div></div>
    <div class="prose">Parsons razlikuje i <strong>instrumentalne uloge</strong> (muž — zarađuje, donosi odluke) i <strong>ekspresivne uloge</strong> (žena — emocionalna potpora, briga za djecu). Kritika: ove uloge nisu prirodne nego društveno konstruirane.</div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">06 · Konfliktna perspektiva — Engels i marksisti</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="con scroll-hint">
      <div class="cr"><div class="ck">⚡ Engels</div><div class="cv">Brak je <strong>pozornica klasne borbe</strong> — dobrobit jedne grupe (muškaraca) ostvaruje se na račun potlačenosti druge (žena). Obitelj = mikrokosmos kapitalizma.</div></div>
      <div class="cr"><div class="ck">🏭 Marksistički feminizam</div><div class="cv">Kapitalistički sustav <strong>iskorištava besplatni rad kućanica</strong>. Ženska radna snaga je "rezervna armija rada" — zaposli se kad treba, otpusti kad ne treba, plaća manje.</div></div>
      <div class="cr"><div class="ck">💢 Nasilje u obitelji</div><div class="cv">Marksisti: <strong>napaćeni radnik se doma iskaljava</strong> na ženi i djeci. Obitelj nije utočište — za mnoge je mjesto nasilja i eksploatacije.</div></div>
      <div class="cr"><div class="ck">👩 Patrijarhalnost</div><div class="cv">Feministice: ženski kućanski rad je <strong>posljedica isključivanja žena s tržišta rada</strong>, ne urođena sklonost. Strukturalni, ne biološki uzrok.</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">07 · Giddens — čisti odnos i suvremena obitelj</div>
<span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="pro-chip-wrap">
      <span class="pro-chip-pre">Treba ti <b>Giddensov čisti odnos</b> kroz primjer?</span>
      <a href="/ai-profesor?ctx=s08_giddens" target="_blank" rel="noopener" class="pro-chip" onclick="track('upsell_click',{ctx:'pro_chip_s08_giddens',variant:'chip',target:'ai_profesor'},'conversion')"><span class="pro-chip-ico">✦</span>Pitaj AI profesora</a>
    </div>
    <div class="box-int"><div class="box-int-lbl">🌹 Čisti odnos (Giddens)</div><div class="box-int-txt"><strong>Anthony Giddens</strong>: suvremeni odnosi nisu vezani uz tradiciju, ekonomiju ili reprodukciju — drže se samo dok donose <em>zadovoljstvo i ispunjenje</em> oboma partnera. Temelji se na <strong>povjerenju, intimnosti i razotkrivanju sebe</strong>.<br><br>Brak se sve više sklapa iz ljubavi, a ne ekonomskih razloga → razvod je legitiman izlaz ako odnos prestane pružati ispunjenje.</div></div>

    <!-- SVG: Promjene u suvremenoj obitelji -->
    <div class="av-canvas">
      <div class="av-title">📊 Promjene u suvremenoj obitelji — klikni za detalje</div>
      <svg viewBox="0 0 680 160" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <g class="svg-hotspot" onclick="showSvgTt(event,'Veće stope razvoda','Razvod je legaliziran i destigmatiziran u većini zapadnih zemalja. Razlozi: veća očekivanja od braka (čisti odnos), ekonomska neovisnost žena, sekularizacija. Kritičari: povećanje razvoda narušava stabilnost obitelji i šteti djeci. Giddens: razvod je legitiman odgovor na nezadovoljavajući odnos.')">
          <rect x="8" y="8" width="148" height="68" rx="10" fill="rgba(192,57,43,.07)" stroke="rgba(192,57,43,.22)" stroke-width="1.5"/>
          <text x="82" y="28" text-anchor="middle" font-family="Instrument Sans" font-size="9" fill="#C0392B" font-weight="700">STOPE RAZVODA ↑</text>
          <text x="82" y="46" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">Destigmatizacija</text>
          <text x="82" y="62" text-anchor="middle" font-family="DM Serif Display" font-size="8" fill="#A89860">čisti odnos · ↗ klikni</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Kohabitacija i alternativni stilovi','Sve više parova živi zajedno bez formalnog braka (kohabitacija). Samačka domaćinstva rastu. LGBT+ obitelji pravno priznatije. Jednoroditeljske obitelji — najčešće majke. Rekonstituirane obitelji (step-families) — djeca iz različitih brakova.')">
          <rect x="170" y="8" width="148" height="68" rx="10" fill="rgba(124,92,191,.07)" stroke="rgba(124,92,191,.22)" stroke-width="1.5"/>
          <text x="244" y="28" text-anchor="middle" font-family="Instrument Sans" font-size="9" fill="#9B59B6" font-weight="700">KOHABITACIJA ↑</text>
          <text x="244" y="46" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">Alternativni stilovi</text>
          <text x="244" y="62" text-anchor="middle" font-family="DM Serif Display" font-size="8" fill="#A89860">LGBT+ · samci · ↗ klikni</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Rađanje izvan braka','U mnogim europskim državama više od 50% djece radi se izvan formalnog braka. Deinstitucionalizacija braka — veza ne treba biti formalizirana. Nordijske države: 60%+ izvanbračnih rađanja, ali parovi su stabilni. Nije nužno znak nestabilnosti.')">
          <rect x="332" y="8" width="148" height="68" rx="10" fill="rgba(41,128,185,.07)" stroke="rgba(41,128,185,.22)" stroke-width="1.5"/>
          <text x="406" y="28" text-anchor="middle" font-family="Instrument Sans" font-size="9" fill="#2980B9" font-weight="700">IZVANBRAČNA</text>
          <text x="406" y="44" text-anchor="middle" font-family="Instrument Sans" font-size="9" fill="#2980B9" font-weight="700">RAĐANJA ↑</text>
          <text x="406" y="62" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">Deinstitucionalizacija</text>
          <text x="406" y="76" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">↗ klikni</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Promjena uloga u obitelji','Instrumentalne i ekspresivne uloge (Parsons) sve manje jasno podijeljene. Žene su ekonomski neovisnije, muškarci više sudjeluju u kućanskim poslovima i odgoju. Egalitarna obitelj kao ideal. No: istraživanja pokazuju da i dalje postoji "drugi posao" žena — kućanstvo.')">
          <rect x="494" y="8" width="178" height="68" rx="10" fill="rgba(39,174,96,.07)" stroke="rgba(39,174,96,.22)" stroke-width="1.5"/>
          <text x="583" y="28" text-anchor="middle" font-family="Instrument Sans" font-size="9" fill="#27AE60" font-weight="700">PROMJENA ULOGA</text>
          <text x="583" y="46" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">Egalitarna obitelj</text>
          <text x="583" y="62" text-anchor="middle" font-family="DM Serif Display" font-size="8" fill="#A89860">žene neovisnije · ↗ klikni</text>
        </g>
        <!-- Bottom row -->
        <g class="svg-hotspot" onclick="showSvgTt(event,'Jednoroditeljske obitelji','Porast jednoroditeljskih (samohranih roditelja) obitelji — najčešće majke (80%+). Uzroci: razvodi, izvanbračna rađanja, smrt partnera. Istraživanja: djeca iz jednoroditeljskih obitelji u prosjeku imaju niži akademski uspjeh — ali korelacija, ne uzrok.')">
          <rect x="8" y="88" width="148" height="66" rx="10" fill="rgba(232,184,48,.07)" stroke="rgba(232,184,48,.22)" stroke-width="1.5"/>
          <text x="82" y="108" text-anchor="middle" font-family="Instrument Sans" font-size="9" fill="#E8B830" font-weight="700">JEDNORODITELJSKE</text>
          <text x="82" y="124" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">Obitelji ↑</text>
          <text x="82" y="148" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">↗ klikni</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Kasniji brak i manje djece','Prosječna dob pri prvom braku u EU raste — sada 30+ godina. Fertiliteti pada ispod razine zamjene (2.1) u gotovo svim razvijenim državama. Razlozi: obrazovanje žena, troškovi stanovanja, nesigurnost tržišta rada, promjena vrijednosti.')">
          <rect x="170" y="88" width="148" height="66" rx="10" fill="rgba(218,165,32,.07)" stroke="rgba(218,165,32,.22)" stroke-width="1.5"/>
          <text x="244" y="108" text-anchor="middle" font-family="Instrument Sans" font-size="9" fill="#DAA520" font-weight="700">KASNIJI BRAK</text>
          <text x="244" y="124" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">Manje djece · ↗ klikni</text>
          <text x="244" y="144" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">fertilitet pada</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Demokratizacija obitelji','Giddens: moderna obitelj je demokratičnija — djeci se daje više prava i autonomije, odluke se više dogovaraju. Djete više nije "mali čovjek" nego osoba s posebnim potrebama i pravima. Konvencija UN o pravima djeteta (1989.) formalizirala ova prava.')">
          <rect x="332" y="88" width="148" height="66" rx="10" fill="rgba(39,174,96,.07)" stroke="rgba(39,174,96,.22)" stroke-width="1.5"/>
          <text x="406" y="108" text-anchor="middle" font-family="Instrument Sans" font-size="9" fill="#27AE60" font-weight="700">DEMOKRATIZACIJA</text>
          <text x="406" y="124" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">Djeca imaju prava</text>
          <text x="406" y="144" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">↗ klikni</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Rekonstituirane obitelji (step-families)','Porast razvoda → porast rekonstituiranih obitelji: djeca iz prethodnih brakova, novi partneri. Složeni obiteljski odnosi — stepmother, stepfather. Sociolog David Morgan: "obitelj je sve ono što људи smatraju obitelji" — definicija postaje fluidna.')">
          <rect x="494" y="88" width="178" height="66" rx="10" fill="rgba(192,57,43,.07)" stroke="rgba(192,57,43,.22)" stroke-width="1.5"/>
          <text x="583" y="108" text-anchor="middle" font-family="Instrument Sans" font-size="9" fill="#C0392B" font-weight="700">REKONSTITUIRANE</text>
          <text x="583" y="124" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#F0E0B0">Step-families ↑</text>
          <text x="583" y="144" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">↗ klikni</text>
        </g>
      </svg>
    </div>

    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Maturski trick — Giddens "čisti odnos"</div><div class="bt-txt">Giddens: <strong>čisti odnos</strong> nije "čist" u smislu morala — znači <em>pročišćen od vanjskih pritisaka</em> (ekonomija, tradicija, religija). Ostaje samo ono što ga drži zajedno: uzajamno zadovoljstvo. Zato su razvodi legitimni — nema razloga ostati u lošem odnosu. Demokratizacija: djeca više nisu "mali odrasli" nego subjekti s pravima.</div></div></div>
    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">08 · Funkcionalistički vs konfliktni — usporedba</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="con scroll-hint">
      <div class="cr"><div class="ck">⚙️ Funkcionalizam (Parsons)</div><div class="cv">Obitelj je <strong>nužna i korisna</strong> institucija. Funkcije: socijalizacija, stabilizacija ličnosti, geografska mobilnost, reprodukcija. Nuklearna = idealna za kapitalizam.</div></div>
      <div class="cr"><div class="ck">⚡ Konfliktna (Engels/marksisti)</div><div class="cv">Obitelj <strong>reproducira nejednakost</strong> — eksploatacija kućanica, nasilje, patrijarhalna dominacija. Odražava klasnu strukturu šire društva.</div></div>
      <div class="cr"><div class="ck">👩 Feminizam</div><div class="cv">Obitelj je <strong>mjesto reprodukcije rodne nejednakosti</strong>. Kućanski rad nije cijenjen. "Drugi posao" žena. Instrumentalne/ekspresivne uloge nisu prirodne.</div></div>
      <div class="cr"><div class="ck">🌹 Giddens</div><div class="cv">Obitelj se <strong>demokratizira</strong>. Čisti odnos — slobodan izbor, ne tradicija. Razvod je legitiman. Alternativni oblici su jednako valjani.</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">09 · Alternativni stilovi i promjene u braku</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="con scroll-hint">
      <div class="cr"><div class="ck">🏘 Komune</div><div class="cv">Alternativni stil: svaki muškarac u zajednici živi s svakom ženom, svi zajedno odgajaju djecu. Eksperimentalni oblik, vezan uz kontrakulturne pokrete 1960-ih (hippy). Rijedak i kratkotrajan u praksi.</div></div>
      <div class="cr"><div class="ck">💑 Kohabitacija</div><div class="cv">Najčešći alternativni stil. Zajednički život bez formalne bračne veze. U Skandinaviji norma — više od 50% prvih zajednica počinje kohabitacijom. U HR: i dalje rjeđe nego na zapadu.</div></div>
      <div class="cr"><div class="ck">🏠 Samačka domaćinstva</div><div class="cv">Sve veći udio u zapadnim društvima — posebno u gradovima. Posljedica: kasnijeg sklapanja braka, razvoda, starenja stanovništva. Individualizacija društva.</div></div>
      <div class="cr"><div class="ck">👩 Jednoroditeljske obitelji</div><div class="cv">Najčešće majke (80%+). Uzroci: razvod, izvanbračna rađanja, smrt partnera. Ekonomski ranjivije — višestruki teret zarađivanja + odgoja. Socijalna isključenost kao rizik.</div></div>
      <div class="cr"><div class="ck">🌈 LGBT+ obitelji</div><div class="cv">Sve veće pravno i socijalno priznanje. Istraživanja: djeca iz istospolnih obitelji ne razlikuju se u razvoju od djece heteroseksualnih roditelja. Suprotno konzervativnoj kritici.</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">10 · Maturski primjeri</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 1 — Višestruki izbor</div><div class="mat-ex-type">Parsons · Funkcije obitelji · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Talcott Parsons smatra da nuklearna obitelj savršeno odgovara potrebama industrijskog kapitalizma. Koja je od navedenih JEDNA od njegovih funkcija obitelji?</div>
        <div class="mat-ex-opts">
          <div class="mat-ex-opt"><span class="opt-letter">A.</span> reproducira klasnu nejednakost</div>
          <div class="mat-ex-opt correct"><span class="opt-letter">B.</span> stabilizacija ličnosti odraslih ✓</div>
          <div class="mat-ex-opt"><span class="opt-letter">C.</span> stvara patrijarhalnu dominaciju</div>
          <div class="mat-ex-opt"><span class="opt-letter">D.</span> destabilizira tržište rada</div>
        </div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mx1').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mx1"><div class="mat-ex-analysis-title">Zašto B?</div><div class="mat-ex-analysis-txt">Parsons (funkcionalizam): obitelj ima dvije ključne funkcije — <strong>primarna socijalizacija</strong> djece i <strong>stabilizacija ličnosti</strong> odraslih (emocionalna potpora u hladnom poslovnom svijetu). Reprodukcija nejednakosti = marksistička perspektiva. Patrijarhalna dominacija = feministička kritika.</div></div>
      </div>
    </div>
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 2 — Višestruki izbor</div><div class="mat-ex-type">Giddens · Čisti odnos · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Anthony Giddens tvrdi da se suvremeni brak temelji na "čistom odnosu". Što to znači?</div>
        <div class="mat-ex-opts">
          <div class="mat-ex-opt"><span class="opt-letter">A.</span> brak se sklapa iz ekonomskih razloga</div>
          <div class="mat-ex-opt"><span class="opt-letter">B.</span> brak je tradicijski i religiozno određen</div>
          <div class="mat-ex-opt correct"><span class="opt-letter">C.</span> odnos traje samo dok donosi zadovoljstvo — temelji se na povjerenju i intimnosti ✓</div>
          <div class="mat-ex-opt"><span class="opt-letter">D.</span> brak je ekonomska institucija za reprodukciju</div>
        </div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mx2').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mx2"><div class="mat-ex-analysis-title">Ključni pojam:</div><div class="mat-ex-analysis-txt">Giddens: <strong>čisti odnos</strong> = odnos koji traje samo dok donosi uzajamno zadovoljstvo. Temelji se na povjerenju, intimnosti i razotkrivanju sebe. Nije vezan uz ekonomiju, tradiciju ni religiju. Posljedica: legitimni razvod kad odnos prestane funkcionirati.</div></div>
      </div>
    </div>
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 3 — Kratki odgovor</div><div class="mat-ex-type">Lévi-Strauss · Incest tabu · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Lévi-Strauss objašnjava zabranu incesta. Koje je njegovo objašnjenje?</div>
        <div style="font-family:var(--mono);font-size:11px;color:var(--amber-l);padding:8px 14px;background:var(--dim-am);border:1px solid var(--bd-am);border-radius:var(--r2);display:inline-block;margin-bottom:12px">Zabrana primorava na traženje partnera izvan obitelji → savezi → prijelaz iz prirode u kulturu</div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mx3').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mx3"><div class="mat-ex-analysis-title">Razlikuj autore:</div><div class="mat-ex-analysis-txt"><strong>Lévi-Strauss</strong>: zabrana = osnova društvenosti, prisiljava na egzogamiju i saveze. <strong>Malinowski</strong>: zabrana = zaštita obiteljske kohezije od ljubomore. <strong>Westermarck</strong>: psihološka nezainteresiranost (biološki). Na maturi: "tko govori o prijelazu iz prirode u kulturu?" → uvijek Lévi-Strauss.</div></div>
      </div>
    </div>

    <div class="print-header"><h1>Maturiraj.hr — Sociologija S08</h1><p>Obitelj i brak · Zapamti u 30 sekundi</p></div>
    <div class="box-20" id="zapamti-box">
      <div class="b20-lbl" style="display:flex;justify-content:space-between;align-items:center"><span>⚡ Zapamti u 30 sekundi</span><button class="print-btn no-print" onclick="printZapamti()">🖨 Isprintaj</button></div>
      <ul class="b20-list">
        <li class="b20-item"><span class="b20-dot"></span><strong>Nuklearna</strong> = supružnici + djeca · <strong>Proširena</strong> = svi krvni srodnici · <strong>Kohabitacija</strong> = bez braka</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Poliginija</strong> = 1 muškarac + više žena (najčešća poligamija) · <strong>Poliandrija</strong> = 1 žena + više muškaraca (rijetka)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Egzogamija</strong> = brak izvan grupe · <strong>Endogamija</strong> = brak unutar grupe (rasna, vjerska, klasna)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Incest tabu</strong>: Malinowski = ljubomora/razdor · Lévi-Strauss = savezi/kultura · Westermarck = psihološka nezainteresiranost</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Parsons</strong> (funkcionalizam): primarna socijalizacija + stabilizacija ličnosti + geografska mobilnost</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Engels/marksisti</strong>: obitelj = eksploatacija kućanica, žene = rezervna armija rada, nasilje</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Giddens</strong>: čisti odnos = povjerenje + intimnost + razotkrivanje · traje dok donosi zadovoljstvo · legitimni razvod</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Instrumentalne uloge</strong> (Parsons) = muž/zarađuje · <strong>Ekspresivne</strong> = žena/emocionalna potpora · kritika: socijalna konstrukcija</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Promjene</strong>: stope razvoda ↑ · kohabitacija ↑ · jednoroditeljske ↑ · kasniji brak · izvanbračna rađanja ↑</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Patrijarhalnost</strong> = muškarac odlučuje · <strong>Matrijarhalnost</strong> = nema dokaza da je prevladavala · <strong>Egalitarna</strong> = jednaka moć</li>
      </ul>
    </div>

    <a href="/discere/sociologija" target="_blank" rel="noopener" class="discere-banner">
      <div class="discere-logo">D</div>
      <div class="discere-body"><div class="discere-tag">⭐ Discere</div><div class="discere-title">Maturalni zadaci o obitelji i braku (2010.–2025.)</div><div class="discere-sub">Parsons · Giddens · Engels · incest tabu · promjene u obitelji</div></div>
      <span class="discere-cta">Vježbaj →</span>
    </a>
    <div style="background:var(--card);border:1px solid var(--bd-am);border-radius:22px;padding:24px 28px;margin:26px 0;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;position:relative;overflow:hidden"><div style="position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,var(--amber),var(--honey),transparent)"></div><div><div style="font-family:var(--display);font-size:8px;color:var(--amber);letter-spacing:2.5px;text-transform:uppercase;margin-bottom:6px">→ Sljedeće poglavlje</div><div style="font-family:var(--serif);font-size:18px;font-weight:600;color:var(--t1);margin-bottom:4px">S09 · Obrazovanje</div><div style="font-family:var(--serif);font-size:13px;color:var(--t2)">Funkcije obrazovanja · skriveni kurikulum · Bourdieu · nejednakost</div></div><span style="padding:11px 24px;background:linear-gradient(135deg,var(--amber-d),var(--amber),var(--honey));color:#0C0A04;border-radius:var(--r2);font-family:var(--display);font-size:10px;font-weight:700;letter-spacing:1.5px;cursor:pointer;text-transform:uppercase">Nastavi →</span></div>
    
    <div class="auth-box">
      <div class="auth-ico">🇭🇷</div>
      <div class="auth-body">
        <div class="auth-ttl">Usklađeno s NCVVO katalogom · Potpodručje 2.4: <em>Obitelj i brak</em></div>
        <div class="auth-txt">Sadržaj ove skripte prati službeni <strong>Ispitni katalog za državnu maturu — Sociologija</strong> koji izdaje Nacionalni centar za vanjsko vrednovanje obrazovanja.</div>
        <div class="auth-links">
          <a href="https://www.ncvvo.hr/ispitni-katalozi-za-drzavnu-maturu-2026-2027/" target="_blank" rel="noopener noreferrer" class="auth-link" onclick="track('ext_link_click',{target:'ncvvo_katalozi'},'engagement')">Svi katalozi 2026/2027 →</a>
          <a href="https://www.ncvvo.hr/wp-content/uploads/2026/09/SOC-2027.pdf" target="_blank" rel="noopener noreferrer" class="auth-link" onclick="track('ext_link_click',{target:'ncvvo_soc_pdf'},'engagement')">Sociologija · PDF →</a>
        </div>
      </div>
    </div>
    <div class="nav-row"><a class="nb" href="#" onclick="history.back();return false">← S07</a><button class="nb primary" onclick="sw(1)">Perspektive →</button></div>
  </div>

  <!-- TAB 1 · SCENARIJI -->
  
  <!-- TAB 1 · PERSPEKTIVE -->
  <div class="layer" id="l1">
<div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">01 · Kako 3 perspektive gledaju obitelj i brak</div><div class="sec-line"></div></div>
    <div class="prose">Je li obitelj „temelj društva" ili „mjesto dominacije"? 3 perspektive radikalno se razlikuju — <strong>čest maturski esej</strong>.</div>

    <div class="box-key"><div class="box-key-lbl">⚙️ Funkcionalizam</div><div class="box-key-body"><p><strong>Kako gledaju</strong> · Obitelj = <em>stup društva</em>. Parsonsove 2 funkcije: primarna socijalizacija + stabilizacija ličnosti.</p><p><strong>Ključni autori</strong> · <em>Parsons, Murdock (univerzalnost nuklearne obitelji)</em></p></div></div>
<div class="box-key"><div class="box-key-lbl">⚡ Konfliktna</div><div class="box-key-body"><p><strong>Kako gledaju</strong> · Obitelj = <em>mjesto patrijarhalne dominacije</em> i reprodukcije klase. Engels: monogamija nastala s privatnim vlasništvom.</p><p><strong>Ključni autori</strong> · <em>Engels, feminističke teoretičarke (Oakley, Delphy)</em></p></div></div>
<div class="box-key"><div class="box-key-lbl">🎭 Interakcionizam</div><div class="box-key-body"><p><strong>Kako gledaju</strong> · Obitelj = <em>konstruirana u interakciji</em> · „doing family" (Morgan) · značenja se pregovaraju.</p><p><strong>Ključni autori</strong> · <em>Morgan ("Family Practices"), Giddens ("čisti odnos")</em></p></div></div>

    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Maturski trick za prepoznavanje</div><div class="bt-txt"><strong>Funk:</strong> „funkcije obitelji", „socijalizacija", „stabilizacija" → Parsons/Murdock.<br><strong>Konflikt:</strong> „patrijarhat", „neplaćeni rad", „reprodukcija klase" → feministkinje/Engels.<br><strong>Inter:</strong> „čisti odnos", „doing family" → Giddens/Morgan.</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">02 · Maturski primjer</div><div class="sec-line"></div></div>
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer — prepoznaj perspektivu</div><div class="mat-ex-type">S08 perspektiva · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">„Žena u tradicionalnoj obitelji radi neplaćeni kućanski rad koji je ekonomski neophodan kapitalizmu — reproducira radnu snagu." Koja perspektiva?</div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('persp-s08-mat').classList.add('show')">Prikaži odgovor →</button>
        <div class="mat-ex-analysis" id="persp-s08-mat"><div class="mat-ex-analysis-title">Odgovor:</div><div class="mat-ex-analysis-txt">Konfliktna (marksističko-feministička). Oakley i Delphy — domaći rad = skrivena eksploatacija za kapital.</div></div>
      </div>
    </div>


    <!-- Discere CTA -->
    <div class="discere-mini">
      <div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div>
      <span><strong>Discere:</strong> Vježbaj prepoznavanje perspektiva na pravim maturskim zadacima</span>
      <a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a>
    </div>

    <div class="nav-row"><button class="nb" onclick="sw(0)">← Gradivo</button><button class="nb primary" onclick="sw(2)">Scenariji →</button></div>
  </div>

  <div class="layer" id="l2">
    <div class="slbl">Primijeni na primjer — maturski format</div>
    <div class="prose">Na pravoj maturi dobiješ <strong>situaciju iz života</strong> i moraš prepoznati pojam. Evo 8 treninga:</div>
    <div class="scn-prog"><div class="scn-prog-fill" id="scn-prog-fill" style="width:0%"></div></div>
    <div class="mat-ex"><div class="mat-ex-hd"><div class="mat-ex-title">🔍 Scenarij</div><div class="mat-ex-type" id="scn-counter">1 / 8</div></div><div class="mat-ex-body"><div id="scn-text" style="font-family:var(--serif);font-size:14.5px;color:var(--t1);line-height:1.8;margin-bottom:16px;padding:14px;background:rgba(218,165,32,.04);border-radius:var(--r2);border-left:3px solid var(--amber)"></div><div id="scn-q" class="mat-ex-q"></div><div id="scn-opts" class="sc-opts"></div><div id="scn-fb" class="sc-fb"></div><div style="text-align:center;margin-top:14px"><button id="scn-next" onclick="scnNext()" class="mat-ex-reveal" style="display:none">Sljedeći scenarij →</button></div><div id="scn-score" style="display:none"></div></div></div>
    <div class="discere-mini"><div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div><span><strong>Discere:</strong> Vježbaj s pravim maturalnim scenarijima</span><a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a></div>
    <div class="nav-row"><button class="nb" onclick="sw(1)">← Perspektive</button><button class="nb primary" onclick="sw(3)">Kartice →</button></div>
  </div>

  <!-- TAB 2 · FLASHCARDS -->
  <div class="layer" id="l3">
    <div class="slbl">Flip kartice — s praćenjem znanja</div>
    <div class="fc-controls"><button class="fc-btn" onclick="fcShuffle()">🔀 Promiješaj</button><button class="fc-btn" onclick="fcReset()">🔄 Resetiraj</button><button class="fc-btn" onclick="fcShowAll()">👁 Pokaži sve</button><button class="fc-btn" onclick="fcFlipBack()">🔄 Zatvori sve</button><div class="fc-stats"><span class="fc-knew" id="fc-knew-n">0</span> znao <span class="fc-didnt" id="fc-didnt-n">0</span> ne znam <span style="color:var(--t3)" id="fc-remaining">/ 18</span></div></div>
    <div class="fc-grid" id="fc-container"></div>
    <div class="fc-done" id="fc-done"><div class="fc-done-num" id="fc-done-num">0/0</div><div class="fc-done-txt" id="fc-done-txt">Rezultat</div><div style="margin-top:12px"><button class="fc-btn" onclick="fcReset()" style="padding:8px 20px">🔄 Ponovi neznane</button></div></div>
    <div class="nav-row"><button class="nb" onclick="sw(2)">← Scenariji</button><button class="nb primary" onclick="sw(4)">Drill →</button></div>
  </div>

  <!-- TAB 3 · DRILL -->
  <div class="layer" id="l4">
    <div class="slbl">Speed drill — odgovori brzo</div>
    <div class="drill-wrap">
      <div class="drill-hd"><div class="drill-lvl">⚡ OBITELJ DRILL</div><div style="display:flex;gap:8px;align-items:center"><div class="drill-timer" id="drill-timer">0:00</div><span class="drill-wrong-badge" id="drill-wrong-badge" style="display:none">0 ✗</span><div id="drill-prog">1 / 16</div></div></div>
      <div class="drill-body"><div class="drill-q" id="drill-q">Učitavanje...</div><div id="drill-fb" class="drill-fb"></div><div class="drill-opts" id="drill-opts"></div><button class="drill-next" id="drill-next" onclick="drillNext()">Sljedeće →</button></div>
      <div class="drill-bar"><div class="drill-bar-fill" id="drill-fill" style="width:0%"></div></div>
      <div class="drill-best" id="drill-best"></div>
      <div style="text-align:center"><button class="drill-retry-wrong" id="drill-retry-wrong" onclick="drillRetryWrong()">🎯 Ponovi pogrešne</button></div>
    </div>
    <div class="nav-row"><button class="nb" onclick="sw(3)">← Kartice</button><button class="nb primary" onclick="sw(5)">Poveži →</button></div>
  </div>

  <!-- TAB 4 · POVEŽI -->
  <div class="layer" id="l5">
    <div class="slbl">Poveži pojam s definicijom</div>
    <div class="mg-diff"><span class="mg-diff-lbl">Težina:</span><button class="mg-diff-btn" id="md-4" onclick="setMatchDiff(4)">Lako (4)</button><button class="mg-diff-btn active" id="md-6" onclick="setMatchDiff(6)">Srednje (6)</button><button class="mg-diff-btn" id="md-8" onclick="setMatchDiff(8)">Teško (8)</button></div>
    <div style="background:var(--card);border:1px solid var(--bdm);border-radius:var(--r4);overflow:hidden;margin:16px 0"><div style="padding:13px 18px;border-bottom:1px solid var(--bd);display:flex;align-items:center;justify-content:space-between"><div style="font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase">🎯 Poveži — <span id="mg-count">6</span> parova</div><div style="display:flex;align-items:center;gap:8px"><span class="match-timer" id="match-timer">0:00</span><div style="font-family:var(--mono);font-size:10.5px;color:var(--amber-l);font-weight:700" id="mg-sc">0 / 6</div></div></div><div style="padding:18px"><div class="mg-cols"><div><div style="font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid var(--bd)">Pojam</div><div id="mg-left"></div></div><div><div style="font-family:var(--mono);font-size:9px;color:var(--t3);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px;padding-bottom:6px;border-bottom:1px solid var(--bd)">Definicija</div><div id="mg-right"></div></div></div><div style="text-align:center;font-family:var(--serif);font-size:13px;color:var(--t2);margin-top:14px;min-height:22px" id="mg-fb">Klikni pojam, pa definiciju.</div><div style="text-align:center"><button id="mg-reset" onclick="matchReset()" style="display:none;margin:10px auto 0;padding:7px 18px;border:1px solid var(--bd-am);background:var(--dim-am);color:var(--amber-l);border-radius:var(--r2);font-family:var(--mono);font-size:10.5px;cursor:pointer">🔄 Igraj ponovo</button></div></div></div>
    <div class="nav-row"><button class="nb" onclick="sw(4)">← Drill</button><button class="nb primary" onclick="sw(6)">Kviz →</button></div>
  </div>

  <!-- TAB 5 · KVIZ -->
  <div class="layer" id="l6">
    <div class="slbl">Provjera znanja — 16 pitanja</div>
    <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap"><button class="fc-btn" onclick="shuffleQuiz()">🔀 Promiješaj</button><button class="fc-btn" onclick="restartQuiz()">🔄 Resetiraj</button></div>
    <div style="background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:14px 18px;margin-bottom:16px"><div style="font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center"><span>📈 Povijest rezultata</span><span onclick="clearHistory()" style="font-family:var(--mono);font-size:9px;color:var(--t3);cursor:pointer;padding:2px 8px;border:1px solid var(--bd);border-radius:3px">Obriši</span></div><div id="qh-body"><div style="font-family:var(--serif);font-size:12px;color:var(--t3);font-style:italic" id="qh-empty">Još nema rezultata — riješi kviz prvi put.</div></div></div>
    <div class="quiz-prog-label"><span id="quiz-prog-txt">0 / 16 odgovoreno</span></div>
    <div class="quiz-prog-bar"><div class="quiz-prog-fill" id="quiz-prog-fill" style="width:0%"></div></div>
    <div id="quiz-container"></div>
    <div class="score-box" id="score"><div class="score-num" id="snum">0/0</div><div class="score-lbl" id="slbl2">Rezultat</div><div class="score-btns"><button class="nb primary" onclick="restartQuiz()">🔄 Ponovi</button><button class="nb" id="retry-btn" onclick="startRetry()" style="display:none">🎯 Ponovi pogrešne</button></div></div>
    <div class="discere-mini"><div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div><span>Više zadataka? <strong>Discere</strong> ima sve o obitelji i braku.</span><a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a></div>
    <div class="nav-row"><button class="nb" onclick="sw(5)">← Poveži</button><button class="nb primary" onclick="sw(7)">Checkpoint →</button></div>
  </div>

  <!-- TAB 6 · CHECKPOINT -->
  <div class="layer" id="l7">
    <div class="slbl">Checkpoint — označi što si svladao/la</div>
    <div class="cp-wrap">
      <div class="cp-hd"><div class="cp-title">✅ Kontrolna lista — S08</div><div style="display:flex;gap:8px;align-items:center"><button class="cp-reset" onclick="cpResetAll()">Resetiraj</button><div class="cp-pct" id="cp-pct">0%</div></div></div>
      <div class="cp-body">
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam razliku nuklearne, proširene, obitelji orijentacije i prokreacije</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem monogamiju, poliginiju i poliandriju</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam egzogamiju vs endogamiju</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem 3 objašnjenja incest tabua (Malinowski, Lévi-Strauss, Westermarck)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam Parsonsove funkcije obitelji i instrumentalne/ekspresivne uloge</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem marksističku/feminističku kritiku obitelji (Engels, rezervna armija rada)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem Giddensov čisti odnos i demokratizaciju obitelji</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam promjene u suvremenoj obitelji (razvodi, kohabitacija, jednoroditeljske...)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem patrijarhalnost, matrijarhalnost i egalitarnu obitelj</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam alternativne stilove života (komune, kohabitacija, samačka domaćinstva)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem razliku patrilokalnog, matrilokalnog i neolokalnog obitavanja</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Riješio/la kviz s 80%+ točnosti</div></div>
      </div>
      <div class="cp-footer"><span class="cp-footer-txt" id="cp-footer-txt">0 / 10 završeno</span><div class="cp-bar"><div class="cp-bar-fill" id="cp-bar-fill" style="width:0%"></div></div></div>
    </div>
    <div class="nav-row"><button class="nb" onclick="sw(6)">← Kviz</button><button class="nb primary" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-01',tab:8},'*')">Pojmovnik u S01 →</button></div>
  </div>

  </div></main></div>
<div class="session-summary" id="session-summary"><div class="ss-title">🎉 Poglavlje završeno!</div><div class="ss-grid" id="ss-grid"></div><button class="nb primary" onclick="document.getElementById('session-summary').classList.remove('show')">Nastavi →</button></div>
<button class="scroll-top" id="scroll-top" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑</button>
<script>
var LS_PREFIX='soc_s08_';
function lsSave(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function lsLoad(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}}
function beep(f,d,v,t){try{var c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=f;o.type=t||'sine';g.gain.setValueAtTime(v||0.08,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+d);o.start(c.currentTime);o.stop(c.currentTime+d)}catch(e){}}
function soundOk(){beep(660,.1,.08);setTimeout(function(){beep(880,.14,.07)},110)}
function soundNg(){beep(200,.18,.08,'sawtooth')}
function soundDone(){[440,550,660,880].forEach(function(f,i){setTimeout(function(){beep(f,.18,.07)},i*90)})}
function toggleSidebar(){document.getElementById('sidebar').classList.toggle('mobile-open');document.getElementById('overlay').classList.toggle('show')}
function closeSidebar(){document.getElementById('sidebar').classList.remove('mobile-open');document.getElementById('overlay').classList.remove('show')}
function confetti(){for(var i=0;i<40;i++){var el=document.createElement('div');el.className='confetti-piece';el.style.left=Math.random()*100+'vw';el.style.background=['#DAA520','#F0C040','#E8B830','#27AE60','#9B59B6','#E74C3C','#2980B9'][Math.floor(Math.random()*7)];el.style.width=el.style.height=Math.random()*8+4+'px';el.style.borderRadius=Math.random()>.5?'50%':'2px';el.style.animationDuration=Math.random()*2+2+'s';el.style.animationDelay=Math.random()*.5+'s';document.body.appendChild(el);setTimeout(function(){el.remove()},4500)}}
function sw(n){document.querySelectorAll('.tab').forEach(function(t,i){t.classList.toggle('on',i===n)});document.querySelectorAll('.layer').forEach(function(l,i){l.classList.toggle('on',i===n)});window.scrollTo({top:0,behavior:'smooth'});scrollTabIntoView(n);if(n===2&&!scnInit)initScenarios();if(n===3&&!fcInitDone){fcRender();fcInitDone=true;}if(n===4)drillInit();if(n===5)matchInit();if(n===6&&!quizRendered){renderQuiz();quizRendered=true;loadHistory();}if(n===7)loadCheckpoints();}
function showSvgTt(e,title,body){var tt=document.getElementById('svg-tooltip');if(!tt)return;document.getElementById('svg-tt-title').textContent=title;document.getElementById('svg-tt-body').innerHTML=body;tt.classList.add('show');var x=e.clientX+12,y=e.clientY+12;if(x+290>window.innerWidth)x=e.clientX-300;if(y+160>window.innerHeight)y=e.clientY-160;tt.style.left=x+'px';tt.style.top=y+'px';}
function hideSvgTt(){var tt=document.getElementById('svg-tooltip');if(tt)tt.classList.remove('show');}
function fcFlipBack(){document.querySelectorAll('.fc').forEach(function(f){f.classList.remove('flipped')});}
function updateScnProg(idx,total){var el=document.getElementById('scn-prog-fill');if(el)el.style.width=Math.round((idx/total)*100)+'%';}
var matchTimerInt=null,matchSeconds=0;
function matchTimerStart(){clearInterval(matchTimerInt);matchSeconds=0;var el=document.getElementById('match-timer');if(el)el.textContent='0:00';matchTimerInt=setInterval(function(){matchSeconds++;var m=Math.floor(matchSeconds/60);var s=matchSeconds%60;var el=document.getElementById('match-timer');if(el)el.textContent=m+':'+(s<10?'0':'')+s;},1000);}
function matchTimerStop(){clearInterval(matchTimerInt);}
function updateDrillWrongBadge(){var el=document.getElementById('drill-wrong-badge');if(!el)return;if(drillWrongQ.length>0){el.style.display='inline-flex';el.textContent=drillWrongQ.length+' ✗';}else{el.style.display='none';}}
function checkSessionComplete(){var done=Object.keys(tabCompleted).filter(function(k){return tabCompleted[k];}).length;if(done<6)return;var ss=document.getElementById('session-summary');if(!ss||ss.classList.contains('show'))return;var quizH=lsLoad(LS_PREFIX+'history',[]);var bestQuiz=quizH.length?quizH.reduce(function(a,b){return b.pct>a.pct?b:a},quizH[0]):null;var drillB=lsLoad(LS_PREFIX+'drill_best',null);var cpDone=document.querySelectorAll('.cp-item.done').length;var cpTotal=document.querySelectorAll('.cp-item').length;var grid=document.getElementById('ss-grid');if(grid){grid.innerHTML='<div class="ss-stat"><div class="ss-num">'+(bestQuiz?bestQuiz.score+'/'+bestQuiz.total:'—')+'</div><div class="ss-lbl">Kviz (best)</div></div>'+'<div class="ss-stat"><div class="ss-num">'+(drillB?drillB.time:'—')+'</div><div class="ss-lbl">Drill (best)</div></div>'+'<div class="ss-stat"><div class="ss-num">'+cpDone+'/'+cpTotal+'</div><div class="ss-lbl">Checkpoint</div></div>';}ss.classList.add('show');confetti();soundDone();}

var SCENARIOS=[
  {text:'Talcott Parsons objašnjava zašto je nuklearna obitelj postala dominantna u industrijskom kapitalizmu. Tvrdi da je mala nuklearna obitelj bez bake i djeda idealna jer se može brzo preseliti tamo gdje posao zahtijeva.',q:'Koji Parsonsov argument se opisuje?',opts:['Stabilizacija ličnosti','Primarna socijalizacija','Geografska mobilnost nuklearne obitelji','Instrumentalne uloge'],ok:2,fb:'Geografska mobilnost nuklearne obitelji (Parsons) — bez tereta proširene obitelji par može pratiti tržište rada. Parsons: nuklearna obitelj je idealna za industrijski kapitalizam upravo zbog mobilnosti.'},
  {text:'Ana i Marko žive zajedno 5 godina, dijele troškove, odluke donose zajedno. Nisu sklopili formalni brak — nemaju papire, nemaju vjenčanje. No, ponašaju se kao supružnici u svemu osim formalnog statusa.',q:'Koji je pojam za ovaj oblik zajedničkog života?',opts:['Nuklearna obitelj','Poligamija','Kohabitacija','Proširena obitelj'],ok:2,fb:'Kohabitacija = zajednički život bez formalno sklopljenog braka. Sve češće u suvremenim društvima. Alternativni stil života.'},
  {text:'Anthropolog Claude Lévi-Strauss proučava zašto sve kulture imaju zabranu incesta. Zaključuje da ta zabrana primorava ljude da traže partnere izvan vlastite obitelji, čime se stvaraju savezi između grupa — osnova svakog društva.',q:'Koje je Lévi-Straussovo objašnjenje zabrane incesta?',opts:['Psihološka nezainteresiranost (Westermarck)','Zaštita od ljubomore (Malinowski)','Savezi između grupa — prijelaz iz prirode u kulturu','Genetska zaštita'],ok:2,fb:'Lévi-Strauss: zabrana incesta prisiljava na egzogamiju → savezi između grupa → prijelaz iz prirode u kulturu. Malinowski = ljubomora/razdor. Westermarck = psihološka nezainteresiranost. Na maturi: "savezi i kultura" = uvijek Lévi-Strauss.'},
  {text:'Friedrich Engels tvrdi da je brak u kapitalističkom društvu ekonomska institucija gdje muškarci dominiraju ženama. Obitelj je pozornica klasne borbe u malome — žene su potlačena klasa u obiteljskom životu.',q:'Iz koje perspektive polazi Engels?',opts:['Funkcionalistička (Parsons)','Interakcionistička (Giddens)','Konfliktna / marksistička','Feminizam drugog vala'],ok:2,fb:'Engels polazi iz konfliktne/marksističke perspektive: brak = klasna borba, žene = potlačena klasa. Parsons bi rekao da obitelj funkcionira dobro. Giddens bi govorio o demokratizaciji.'},
  {text:'Ivan i Maja su godinama u braku. Maja je odrasla u muslimanski obitelji i njeni roditelji žele da se uda za muslimana. Kada se Ivan obratio za njenu ruku, njeni su roditelji oklijevali jer Ivan nije musliman.',q:'Koji je sociološki pojam koji opisuje kulturno pravilo prema kojemu su Majini roditelji razmišljali?',opts:['Egzogamija','Endogamija','Poliandrija','Matrilinearnost'],ok:1,fb:'Endogamija = brak unutar vlastite grupe (rasne, vjerske, etničke, klasne). Majini roditelji preferiraju endogamni brak unutar muslimanske zajednice. Suprotno: egzogamija = brak izvan grupe.'},
  {text:'Petra je razvela se od muža i sada sama odgaja dvoje djece. Rade ona sama sve — zarađuje, kuha, čisti, odvodi djecu u školu. Nema partnera, nema bake ili djeda koji žive blizu.',q:'U kakvoj obitelji živi Petra?',opts:['Nuklearna obitelj','Proširena obitelj','Jednoroditeljska obitelj','Rekonstituirana obitelj'],ok:2,fb:'Jednoroditeljska obitelj (single-parent family) — jedan roditelj sam odgaja djecu. Najčešće majke (80%+). Uzroci: razvod, izvanbračna rađanja, smrt partnera. Sve češća u suvremenim zapadnim društvima.'},
  {text:'Anthony Giddens objašnjava da se suvremeni brak ne temelji na ekonomskim razlozima niti tradiciji — parovi su zajedno jer im odnos pruža zadovoljstvo, intimnost i osobni razvoj. Kad to prestane, razvod je legitiman.',q:'Koji Giddensov pojam opisuje ovakav tip odnosa?',opts:['Egalitarna obitelj','Čisti odnos','Instrumentalne uloge','Endogamija'],ok:1,fb:'Čisti odnos (Giddens) = odnos koji traje samo dok donosi uzajamno zadovoljstvo i ispunjenje. Temelji se na povjerenju i intimnosti, a ne ekonomiji ili tradiciji. Razvod = legitiman izlaz.'},
  {text:'U jednom tibetanskom selu braća tradicionalno dijele jednu ženu jer nema dovoljno obradive zemlje za svako od braće. Svi zajedno obrađuju isto imanje i žive u jednom kućanstvu.',q:'Koji je oblik braka?',opts:['Poliginija','Monogamija','Poliandrija','Egzogamija'],ok:2,fb:'Poliandrija = jedna žena + više muškaraca. Rijetka forma, javlja se u specifičnim uvjetima (Tibet, Nepal, dijelovi Indije) — ekonomski razlozi (nedostatak zemlje). Poliginija = jedan muškarac + više žena (mnogo češće).'},
  {text:'Mladi par završi fakultet u Zagrebu, ali posao nalaze u Münchenu. Sele se tamo bez ikakvih rodbinskih veza — ni Ani ni Marku nitko od roditelja nije u blizini. Žive sami, u vlastitu stanu, neovisno od oba roditeljska doma.',q:'Koji tip obitavanja opisuje ovaj primjer?',opts:['Patrilokalno','Matrilokalno','Neolokalno','Egzogamno'],ok:2,fb:'Neolokalno obitavanje = par živi neovisno od oba roditeljska doma — vlastiti prostor, vlastiti život. Dominantno u suvremenim zapadnim industrijskim društvima. Patrilokalno = uz muževe roditelje. Matrilokalno = uz ženine.'},
  {text:'Sociologinja proučava kako žene u kućanstvima obavljaju kuhanje, čišćenje i brigu o djeci — i to bez plaće, uz pun radno-tjedni angažman. Tvrdi da kapitalistički sustav ovaj besplatni rad koristi u svoju korist jer reprodukcija radne snage ne košta kapitaliste ništa.',q:'Iz koje perspektive polazi ova sociologinja?',opts:['Funkcionalistička (Parsons)','Interakcionistička (Giddens)','Marksistička/feministička kritika obitelji','Strukturalni funkcionalizam'],ok:2,fb:'Marksistička/feministička kritika: kućanski rad žena je besplatni rad koji kapitalizam iskorištava. Engels: žene su potlačena klasa u obitelji. Marksistički feminizam: žene = rezervna armija rada.'}
];
var scnIdx=0,scnInit=false,scnScore=0;
function initScenarios(){scnInit=true;scnIdx=0;scnScore=0;shuffle(SCENARIOS);showScenario();}
function showScenario(){if(scnIdx>=SCENARIOS.length){document.getElementById('scn-text').innerHTML='';document.getElementById('scn-q').textContent='';document.getElementById('scn-opts').innerHTML='';var fb=document.getElementById('scn-fb');fb.className='sc-fb';fb.style.display='none';document.getElementById('scn-next').style.display='none';document.getElementById('scn-counter').textContent='Gotovo';var pct=Math.round(scnScore/SCENARIOS.length*100);var el=document.getElementById('scn-score');el.style.display='block';el.innerHTML='<div style="background:var(--dim-am);border:1px solid var(--bd-am);border-radius:var(--r3);padding:20px;text-align:center"><div style="font-family:var(--display);font-size:40px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">'+scnScore+'/'+SCENARIOS.length+'</div><div style="font-family:var(--serif);font-size:14px;color:var(--t2);margin-top:8px">'+(pct>=80?'Odlično!':pct>=50?'Dobro — ponovi slabije.':'Vrati se na Gradivo.')+'</div><button class="fc-btn" onclick="scnScore=0;scnIdx=0;document.getElementById(\\'scn-score\\').style.display=\\'none\\';initScenarios()" style="margin-top:12px;padding:8px 20px">🔄 Ponovi</button></div>';if(pct===100)confetti();soundDone();markTab(2);return;}
var s=SCENARIOS[scnIdx];document.getElementById('scn-text').textContent=s.text;document.getElementById('scn-q').textContent=s.q;var fb=document.getElementById('scn-fb');fb.className='sc-fb';fb.style.display='none';fb.textContent='';document.getElementById('scn-next').style.display='none';document.getElementById('scn-counter').textContent=(scnIdx+1)+' / '+SCENARIOS.length;updateScnProg(scnIdx,SCENARIOS.length);var el=document.getElementById('scn-score');if(el)el.style.display='none';var h='';s.opts.forEach(function(o,i){h+='<button class="sc-opt" onclick="scnAns('+i+','+s.ok+')">'+o+'</button>';});document.getElementById('scn-opts').innerHTML=h;}
function scnAns(pick,ok){document.querySelectorAll('.sc-opt').forEach(function(b,i){b.classList.add('dis');if(i===ok)b.classList.add('ok');if(i===pick&&i!==ok)b.classList.add('ng');});var fb=document.getElementById('scn-fb');if(pick===ok){fb.className='sc-fb ok';fb.textContent='✓ Točno! '+SCENARIOS[scnIdx].fb;scnScore++;soundOk();}else{fb.className='sc-fb ng';fb.textContent='✗ '+SCENARIOS[scnIdx].fb;soundNg();}document.getElementById('scn-next').style.display='inline-block';}
function scnNext(){scnIdx++;showScenario();}

var FC_DATA=[
  {e:'👨‍👩‍👧',term:'Nuklearna obitelj',def:'Supružnici i njihova djeca. Dominantan oblik u zapadnim industrijskim društvima. Parsons: idealna za kapitalizam.',author:'Sociologija obitelji'},
  {e:'👴👵',term:'Proširena obitelj',def:'Svi krvni srodnici — bake, djedovi, braća, sestre, stričevi. Dominantna u predindustrijskim i ruralnim društvima.',author:'Sociologija obitelji'},
  {e:'💍',term:'Monogamija',def:'Brak jedne osobe s jednom drugom. Dominantna u zapadnim društvima. Serijska monogamija = više brakova kroz život.',author:'Oblici braka'},
  {e:'👑',term:'Poliginija',def:'Jedan muškarac — više žena. Najčešći oblik poligamije (80% društava koja prakticiraju poligamiju).',author:'Oblici braka'},
  {e:'🌸',term:'Poliandrija',def:'Jedna žena — više muškaraca. Rijetka forma. Primjer: Tibet — ekonomski razlozi (nedostatak zemlje).',author:'Oblici braka'},
  {e:'🏠',term:'Kohabitacija',def:'Zajednički život bez formalno sklopljenog braka. Sve češće u suvremenim društvima. Alternativni stil.',author:'Suvremena obitelj'},
  {e:'🔗',term:'Egzogamija',def:'Kulturno pravilo koje zabranjuje brak unutar srodničke/nasljedne grupe — mora se tražiti partner izvan.',author:'Pravila braka'},
  {e:'⭕',term:'Endogamija',def:'Brak unutar vlastite grupe (rasne, vjerske, etničke, klasne). Suprotno od egzogamije.',author:'Pravila braka'},
  {e:'🚫',term:'Incest tabu',def:'Kulturna zabrana spolnih odnosa između bliskih srodnika. Universalna — postoji u svim kulturama.',author:'Zabrana'},
  {e:'🌐',term:'Lévi-Strauss — incest tabu',def:'Zabrana prisiljava na egzogamiju → savezi između grupa → prijelaz iz prirode u kulturu. Osnova društvenosti.',author:'Claude Lévi-Strauss'},
  {e:'⚙️',term:'Parsons — funkcije obitelji',def:'Primarna socijalizacija + stabilizacija ličnosti odraslih + geografska mobilnost. Nuklearna = idealna za kapitalizam.',author:'Talcott Parsons'},
  {e:'💼',term:'Instrumentalne/Ekspresivne uloge',def:'Parsons: instrumentalne = muškarac zarađuje/odlučuje. Ekspresivne = žena emocionalna potpora. Kritika: socijalna konstrukcija.',author:'Talcott Parsons'},
  {e:'⚡',term:'Engels — obitelj i kapitalizam',def:'Brak = pozornica klasne borbe. Iskorištavanje besplatnog rada kućanica. Žene = rezervna armija rada.',author:'Friedrich Engels'},
  {e:'🌹',term:'Giddens — čisti odnos',def:'Odnos koji traje samo dok donosi zadovoljstvo. Temelji se na povjerenju i intimnosti. Legitimni razvod.',author:'Anthony Giddens'},
  {e:'👨‍👩‍👦',term:'Patrijarhalnost',def:'Najvažnije odluke donosi najstariji muškarac. Dominantan obrazac kroz povijest. Nema dokaza za matrijarhalnost.',author:'Odnosi moći'},
  {e:'📈',term:'Promjene u obitelji',def:'Stope razvoda ↑, kohabitacija ↑, izvanbračna rađanja ↑, kasniji brak, jednoroditeljske obitelji ↑, demokratizacija.',author:'Suvremena obitelj'},
  {e:'🏘',term:'Komune',def:'Alternativni stil: svi muškarci s svim ženama, zajedničko odgajanje djece. Kontrakultura 1960-ih. Rijedak i kratkotrajan u praksi.',author:'Alternativni stilovi'},
  {e:'🏠',term:'Neolokalno obitavanje',def:'Par živi neovisno od oba roditeljska doma. Dominantno u suvremenim zapadnim društvima. Patrilokalno = uz muža, matrilokalno = uz ženu.',author:'Obitavanje'}
];
var fcKnew=0,fcDidnt=0,fcRated={},fcPool=[];
function fcRender(pool){var p=pool||FC_DATA;fcPool=p;fcRated={};fcKnew=0;fcDidnt=0;document.getElementById('fc-knew-n').textContent='0';document.getElementById('fc-didnt-n').textContent='0';document.getElementById('fc-remaining').textContent='/ '+p.length;document.getElementById('fc-done').classList.remove('show');var c=document.getElementById('fc-container');c.innerHTML='';p.forEach(function(f,i){c.innerHTML+='<div class="fc" id="fc-'+i+'" onclick="this.classList.toggle(\\'flipped\\')"><div class="fc-inner"><div class="fc-front"><div class="fc-emoji">'+f.e+'</div><div class="fc-term">'+f.term+'</div><div class="fc-hint">Klikni za odgovor</div></div><div class="fc-back"><div class="fc-def">'+f.def+'</div><div class="fc-author">'+f.author+'</div><div class="fc-rate-row"><button class="fc-rate knew" onclick="event.stopPropagation();fcRate('+i+',true)">✓ Znao/la</button><button class="fc-rate didnt" onclick="event.stopPropagation();fcRate('+i+',false)">✗ Ne znam</button></div></div></div></div>';});}
function fcRate(idx,knew){if(fcRated[idx]!==undefined)return;fcRated[idx]=knew;if(knew)fcKnew++;else fcDidnt++;document.getElementById('fc-knew-n').textContent=fcKnew;document.getElementById('fc-didnt-n').textContent=fcDidnt;document.querySelectorAll('#fc-'+idx+' .fc-rate').forEach(function(b){b.classList.add('rated')});if(knew){document.getElementById('fc-'+idx).style.borderColor='rgba(39,174,96,.3)';soundOk();}else{document.getElementById('fc-'+idx).style.borderColor='rgba(192,57,43,.3)';soundNg();}if(fcKnew+fcDidnt>=fcPool.length){var pct=Math.round(fcKnew/fcPool.length*100);document.getElementById('fc-done-num').textContent=fcKnew+'/'+fcPool.length;document.getElementById('fc-done-txt').textContent=pct>=80?'Odlično!':pct>=50?'Ponovi neznane.':'Vrati se na gradivo.';document.getElementById('fc-done').classList.add('show');if(pct===100)confetti();soundDone();markTab(3);}}
function fcShuffle(){var p=FC_DATA.slice();shuffle(p);fcRender(p);}
function fcReset(){var u=[];fcPool.forEach(function(f,i){if(fcRated[i]===false)u.push(f)});if(u.length>0){shuffle(u);fcRender(u);}else fcRender(fcPool);}
function fcShowAll(){document.querySelectorAll('.fc').forEach(function(f){f.classList.add('flipped')});}
var fcInitDone=false;

var DRILL=[
  {q:"Nuklearna obitelj =",opts:["Svi krvni srodnici","Supružnici + djeca","Kohabitacija","Proširena obitelj"],ok:1,fb:"Nuklearna obitelj = supružnici i njihova djeca. Dominantna u zapadnim industrijskim društvima."},
  {q:"Poliginija =",opts:["1 žena + više muškaraca","1 muškarac + više žena","2 muškarca u braku","Kohabitacija"],ok:1,fb:"Poliginija = 1 muškarac + više žena. Najčešći oblik poligamije."},
  {q:"Poliandrija =",opts:["1 muškarac + više žena","1 žena + više muškaraca","Monogamija","Egzogamija"],ok:1,fb:"Poliandrija = 1 žena + više muškaraca. Rijetka forma (Tibet, Nepal)."},
  {q:"Lévi-Strauss — incest tabu =",opts:["Ljubomora bi uništila obitelj","Savezi između grupa — prijelaz iz prirode u kulturu","Psihološka nezainteresiranost","Genetska zaštita"],ok:1,fb:"Lévi-Strauss: zabrana → egzogamija → savezi → kultura. Osnova društvenosti."},
  {q:"Malinowski — incest tabu =",opts:["Savezi između grupa","Genetska zaštita","Ljubomora i razdor unutar obitelji","Psihološka nezainteresiranost"],ok:2,fb:"Malinowski: incest bi izazvao ljubomoru i razdor unutar nuklearne obitelji → uništio bi je."},
  {q:"Westermarck — incest tabu =",opts:["Savezi između grupa","Ljubomora","Psihološka nezainteresiranost (biološki)","Klasna borba"],ok:2,fb:"Westermarck: psihološka nezainteresiranost između osoba koje su odrasle zajedno — biološki mehanizam."},
  {q:"Parsons — 2 ključne funkcije obitelji?",opts:["Reprodukcija + ekonomija","Primarna socijalizacija + stabilizacija ličnosti","Egzogamija + endogamija","Patrijarhalnost + matrijarhalnost"],ok:1,fb:"Parsons: (1) primarna socijalizacija djece + (2) stabilizacija ličnosti odraslih + geografska mobilnost."},
  {q:"Giddens — čisti odnos =",opts:["Ekonomska zajednica","Tradicijsko-religiozna veza","Traje dok donosi zadovoljstvo — povjerenje i intimnost","Egalitarna obitelj"],ok:2,fb:"Čisti odnos (Giddens): traje samo dok donosi uzajamno zadovoljstvo. Razvod je legitiman izlaz."},
  {q:"Engels — žene u obitelji =",opts:["Egalitarne partnerice","Iskorištena radna snaga, rezervna armija rada","Ekspresivna uloga","Primarni agenti socijalizacije"],ok:1,fb:"Engels/marksisti: žene = iskorištavani kućanski rad, rezervna armija rada. Brak = klasna borba."},
  {q:"Instrumentalne uloge (Parsons) =",opts:["Žena — emocionalna potpora","Muškarac — zarađuje, donosi odluke","Oba partnera jednako","Djeca — socijalizacija"],ok:1,fb:"Instrumentalne = muškarac (zarađuje, odlučuje). Ekspresivne = žena (emocionalna potpora). Kritika: socijalna konstrukcija."},
  {q:"Egzogamija =",opts:["Brak unutar vlastite grupe","Brak izvan srodničke grupe","Incest tabu","Poligamija"],ok:1,fb:"Egzogamija = pravilo koje zabranjuje brak unutar srodničke grupe — mora se tražiti partner izvan."},
  {q:"Endogamija =",opts:["Brak izvan grupe","Brak unutar vlastite grupe (vjerske, etničke...)","Kohabitacija","Matrilinearnost"],ok:1,fb:"Endogamija = brak unutar vlastite grupe (vjerske, etničke, rasne, klasne). Suprotno od egzogamije."},
  {q:"Patrijarhalnost =",opts:["Žene odlučuju","Jednaka raspodjela moći","Najstariji muškarac donosi odluke","Matrilinearno nasljeđivanje"],ok:2,fb:"Patrijarhalnost = najvažnije odluke donosi najstariji muškarac. Dominantan obrazac kroz povijest."},
  {q:"Kohabitacija =",opts:["Formalni brak","Zajednički život bez braka","Proširena obitelj","Poliandrija"],ok:1,fb:"Kohabitacija = zajednički život bez formalno sklopljenog braka. Alternativni stil života."},
  {q:"Obitelj orijentacije =",opts:["Obitelj u kojoj odgajamo djecu","Obitelj u kojoj smo odrasli (naši roditelji, braća)","Proširena obitelj","Nuklearna obitelj"],ok:1,fb:"Obitelj orijentacije = ona u kojoj smo odrasli (naša majka, otac, braća i sestre). Suprotno: obitelj prokreacije = ona koju mi osnivamo."},
  {q:"Matrilinearno nasljeđivanje =",opts:["Po očevoj liniji","Po majčinoj liniji","Bilinearno","Egzogamno"],ok:1,fb:"Matrilinearno = nasljeđivanje po majčinoj liniji. Patrilinearno = po očevoj. Bilinearno = obje linije."},
  {q:"Neolokalno obitavanje =",opts:["Uz muževe roditelje","Uz ženine roditelje","Neovisno od oba roditeljska doma","U komuni"],ok:2,fb:"Neolokalno = par živi neovisno — vlastiti stan. Dominantno u zapadnim društvima. Patrilokalno = uz muža. Matrilokalno = uz ženu."},
  {q:"Komune (alternativni stil) =",opts:["Kohabitacija bez djece","Svi muškarci s svim ženama, zajedničko odgajanje","Nuklearna obitelj bez braka","LGBT+ obitelj"],ok:1,fb:"Komune: svaki muškarac u zajednici s svakom ženom, svi zajedno odgajaju djecu. Eksperimentalni oblik, 1960-e (hippy pokret). Iz Fanukove skripte: alternativni stili života."}
];
var DRILL_MASTER=DRILL.slice();var di=0,dScore=0,dTotal=DRILL.length,dTimerInt=null,dSeconds=0,drillWrongQ=[];
function drillInit(){di=0;dScore=0;dSeconds=0;drillWrongQ=[];DRILL=DRILL_MASTER.slice();dTotal=DRILL.length;document.getElementById('drill-retry-wrong').style.display='none';updateDrillWrongBadge();shuffle(DRILL);clearInterval(dTimerInt);dTimerInt=setInterval(function(){dSeconds++;var m=Math.floor(dSeconds/60);var s=dSeconds%60;document.getElementById('drill-timer').textContent=m+':'+(s<10?'0':'')+s},1000);loadDrillBest();drillShow();}
function drillShow(){if(di>=dTotal){clearInterval(dTimerInt);document.getElementById('drill-q').innerHTML='<span style="color:var(--amber-l)">Završeno! '+dScore+'/'+dTotal+' za '+document.getElementById('drill-timer').textContent+'</span>';document.getElementById('drill-opts').innerHTML='';document.getElementById('drill-fb').textContent='';document.getElementById('drill-next').style.display='none';saveDrillBest();markTab(4);if(drillWrongQ.length>0)document.getElementById('drill-retry-wrong').style.display='block';soundDone();return;}var d=DRILL[di];document.getElementById('drill-q').textContent=d.q;document.getElementById('drill-fb').textContent='';document.getElementById('drill-fb').className='drill-fb';document.getElementById('drill-next').style.display='none';document.getElementById('drill-prog').textContent=(di+1)+'/'+dTotal;document.getElementById('drill-fill').style.width=Math.round(di/dTotal*100)+'%';var h='';d.opts.forEach(function(o,i){h+='<button class="drill-opt" onclick="drillAns('+i+','+d.ok+')">'+o+'</button>';});document.getElementById('drill-opts').innerHTML=h;}
function drillAns(pick,ok){document.querySelectorAll('.drill-opt').forEach(function(b,i){b.classList.add('dis');if(i===ok)b.classList.add('ok');if(i===pick&&i!==ok)b.classList.add('ng');});var fb=document.getElementById('drill-fb');if(pick===ok){dScore++;fb.textContent='✓ '+DRILL[di].fb;fb.className='drill-fb ok';soundOk();}else{fb.textContent='✗ '+DRILL[di].fb;fb.className='drill-fb ng';soundNg();drillWrongQ.push(DRILL[di]);updateDrillWrongBadge();}document.getElementById('drill-next').style.display='inline-block';}
function drillNext(){di++;drillShow();}

var PAIRS=[
  {id:'m1',left:'Nuklearna obitelj',right:'Supružnici i djeca — dominantna u industrijskim društvima'},
  {id:'m2',left:'Poliginija',right:'Jedan muškarac — više žena'},
  {id:'m3',left:'Poliandrija',right:'Jedna žena — više muškaraca (Tibet)'},
  {id:'m4',left:'Egzogamija',right:'Brak izvan srodničke grupe'},
  {id:'m5',left:'Endogamija',right:'Brak unutar vlastite vjerske/etničke grupe'},
  {id:'m6',left:'Lévi-Strauss',right:'Incest tabu → savezi → prijelaz iz prirode u kulturu'},
  {id:'m7',left:'Parsons — stabilizacija ličnosti',right:'Obitelj kao emocionalno utočište za odrasle'},
  {id:'m8',left:'Engels',right:'Brak = klasna borba, žene = rezervna armija rada'},
  {id:'m9',left:'Giddens — čisti odnos',right:'Traje dok donosi zadovoljstvo — povjerenje i intimnost'},
  {id:'m10',left:'Kohabitacija',right:'Zajednički život bez formalno sklopljenog braka'}
];
var mSel=null,mMatched=0,mTotal=6,matchDiff=6;
function matchInit(){mSel=null;mMatched=0;var usePairs=PAIRS.slice(0,matchDiff);mTotal=usePairs.length;document.getElementById('mg-sc').textContent='0 / '+mTotal;var cnt=document.getElementById('mg-count');if(cnt)cnt.textContent=mTotal;document.getElementById('mg-fb').textContent='Klikni pojam, pa definiciju.';document.getElementById('mg-reset').style.display='none';var left=usePairs.map(function(p){return{id:p.id,text:p.left}});var right=usePairs.map(function(p){return{id:p.id,text:p.right}});shuffle(left);shuffle(right);var lh='',rh='';left.forEach(function(l){lh+='<button class="match-btn" data-pair="'+l.id+'" data-side="L" onclick="matchClick(this)">'+l.text+'</button>';});right.forEach(function(r){rh+='<button class="match-btn" data-pair="'+r.id+'" data-side="R" onclick="matchClick(this)">'+r.text+'</button>';});document.getElementById('mg-left').innerHTML=lh;document.getElementById('mg-right').innerHTML=rh;matchTimerStart();}
function matchClick(el){if(el.classList.contains('matched'))return;if(!mSel){el.classList.add('sel');mSel=el;return;}if(el.dataset.side===mSel.dataset.side){mSel.classList.remove('sel');el.classList.add('sel');mSel=el;return;}if(el.dataset.pair===mSel.dataset.pair){el.classList.add('matched');mSel.classList.remove('sel');mSel.classList.add('matched');mMatched++;soundOk();document.getElementById('mg-sc').textContent=mMatched+' / '+mTotal;document.getElementById('mg-fb').textContent='✓ '+mMatched+'/'+mTotal;if(mMatched===mTotal){document.getElementById('mg-fb').textContent='🎉 Sve spojeno!';document.getElementById('mg-reset').style.display='block';matchTimerStop();markTab(5);soundDone();confetti();}mSel=null;}else{el.classList.add('wrong');mSel.classList.add('wrong');soundNg();document.getElementById('mg-fb').textContent='✗ Pokušaj ponovo';var a=el,b=mSel;setTimeout(function(){a.classList.remove('wrong');b.classList.remove('sel','wrong');},600);mSel=null;}}
function matchReset(){matchInit();}
function setMatchDiff(n){matchDiff=n;document.querySelectorAll('.mg-diff-btn').forEach(function(b){b.classList.remove('active')});var btn=document.getElementById('md-'+n);if(btn)btn.classList.add('active');matchInit();}

var ALL_Q=[
  {id:'q1',meta:'Obitelj · Oblici',text:'Koji oblik obitelji uključuje samo supružnike i njihovu djecu?',opts:[{t:'Proširena obitelj',ok:false},{t:'Nuklearna obitelj',ok:true},{t:'Obitelj orijentacije',ok:false},{t:'Kohabitacija',ok:false}],c:'✓ Nuklearna obitelj = supružnici + djeca. Parsons: idealna za industrijski kapitalizam. Proširena = svi krvni srodnici. Obitelj orijentacije = ona u kojoj smo odrasli.',w:'✗ Nuklearna obitelj. Proširena obuhvaća sve krvne srodnike.'},
  {id:'q2',meta:'Brak · Poligamija',text:'Koji je najčešći oblik poligamije zabilježen u kulturama diljem svijeta?',opts:[{t:'Poliandrija',ok:false},{t:'Poliginija',ok:true},{t:'Monogamija',ok:false},{t:'Kohabitacija',ok:false}],c:'✓ Poliginija (1 muškarac + više žena) = najčešći oblik poligamije — zabilježen u ~80% društava koja prakticiraju poligamiju. Poliandrija (1 žena + više muškaraca) = rijetka.',w:'✗ Poliginija. Poliandrija je rijetka. Monogamija = 1+1.'},
  {id:'q3',meta:'Incest · Lévi-Strauss',text:'Koje je Lévi-Straussovo objašnjenje zabrane incesta?',opts:[{t:'Genetska zaštita od bolesti',ok:false},{t:'Psihološka nezainteresiranost (Westermarck)',ok:false},{t:'Ljubomora i razdor unutar obitelji (Malinowski)',ok:false},{t:'Egzogamija → savezi između grupa → prijelaz iz prirode u kulturu',ok:true}],c:'✓ Lévi-Strauss: zabrana incesta prisiljava na egzogamiju → savezi između različitih skupina → osnova društvenosti i kulture. Prijelaz iz prirode u kulturu. Malinowski = ljubomora. Westermarck = psihološka nezainteresiranost.',w:'✗ Lévi-Strauss = savezi i kultura. Malinowski = ljubomora. Westermarck = psihološka nezainteresiranost.'},
  {id:'q4',meta:'Parsons · Funkcije',text:'Parsons smatra da nuklearna obitelj ima dvije ključne funkcije za industrijska društva. Koje su to?',opts:[{t:'Reprodukcija i ekonomska proizvodnja',ok:false},{t:'Primarna socijalizacija i stabilizacija ličnosti',ok:true},{t:'Egzogamija i endogamija',ok:false},{t:'Patrijarhalnost i egalitarnost',ok:false}],c:'✓ Parsons: (1) primarna socijalizacija = djeca usvajaju temeljne vrijednosti, (2) stabilizacija ličnosti = obitelj kao emocionalno utočište za odrasle u teškom poslovnom svijetu. Plus: geografska mobilnost.',w:'✗ Parsons: primarna socijalizacija + stabilizacija ličnosti. Reprodukcija je biološka, ne sociološka funkcija.'},
  {id:'q5',meta:'Engels · Marksizam',text:'Što Friedrich Engels smatra da je obitelj u kapitalističkom društvu?',opts:[{t:'Utočište od eksploatacije',ok:false},{t:'Neutralna institucija bez klasnih odnosa',ok:false},{t:'Pozornica klasne borbe — žene su potlačena klasa',ok:true},{t:'Funkcionalna institucija za stabilizaciju ličnosti',ok:false}],c:'✓ Engels: brak = pozornica klasne borbe, žene = potlačena klasa. Marksisti: besplatni kućanski rad kućanica, žene = rezervna armija rada. Parsons bi rekao da je obitelj funkcionalna institucija.',w:'✗ Engels = konfliktna perspektiva. Obitelj nije neutralna — reproducira klasnu nejednakost.'},
  {id:'q6',meta:'Giddens · Čisti odnos',text:'Što Anthony Giddens podrazumijeva pod "čistim odnosom"?',opts:[{t:'Brak sklopljen isključivo zbog ljubavi, bez ekonomskih razloga',ok:false},{t:'Odnos koji traje samo dok donosi uzajamno zadovoljstvo — temelji se na povjerenju i intimnosti',ok:true},{t:'Čisto tradicionalni, religiozni brak',ok:false},{t:'Egalitarni brak sa jednakom podjelom uloga',ok:false}],c:'✓ Čisti odnos (Giddens) = odnos koji traje samo dok donosi uzajamno zadovoljstvo i osobni razvoj. Temelji se na povjerenju, intimnosti i razotkrivanju sebe. Razvod = legitiman izlaz kad odnos prestane funkcionirati.',w:'✗ Čisti odnos ≠ samo ljubav. To je odnos koji opstaje samo dok je obostrano zadovoljavajući — s mogućnosti prekida.'},
  {id:'q7',meta:'Brak · Egzogamija',text:'Egzogamija je kulturno pravilo koje propisuje:',opts:[{t:'Brak unutar vlastite etničke ili vjerske grupe',ok:false},{t:'Brak izvan srodničke ili nasljedne grupe',ok:true},{t:'Poligamni brak',ok:false},{t:'Monogamni brak',ok:false}],c:'✓ Egzogamija = brak izvan srodničke grupe — mora se tražiti partner van obitelji/klana. Lévi-Strauss: egzogamija je posljedica incest tabua i osnova međugrupnih saveza. Endogamija = brak unutar grupe.',w:'✗ Egzogamija = BK izvan grupe. Endogamija = unutar grupe.'},
  {id:'q8',meta:'Obitelj · Nasljeđivanje',text:'Koji sustav nasljeđivanja propisuje prenošenje imovine i statusa po majčinoj liniji?',opts:[{t:'Patrilinearno',ok:false},{t:'Bilinearno',ok:false},{t:'Matrilinearno',ok:true},{t:'Neolokalno',ok:false}],c:'✓ Matrilinearno = nasljeđivanje po majčinoj liniji. Primjeri: Minangkabau (Indonezija), Navajo (SAD). Patrilinearno = po očevoj (dominantno). Bilinearno = obje. Neolokalno = vrsta obitavanja.',w:'✗ Matrilinearno = po majčinoj liniji. Patrilinearno = po očevoj. Ne miješaj nasljeđivanje s obitavanjem.'},
  {id:'q9',meta:'Obitelj · Suvremene promjene',text:'Što je "serijska monogamija"?',opts:[{t:'Poligamija s više žena',ok:false},{t:'Kohabitacija bez braka',ok:false},{t:'Niz monogamnih brakova kroz život (razvod → novi brak)',ok:true},{t:'Tradicionalni jednobračni životni savez',ok:false}],c:'✓ Serijska monogamija = niz uzastopnih monogamnih brakova — razvod pa ponovan brak pa opet razvod... Sve češće u suvremenim zapadnim društvima. Nije poligamija jer su brakovi vremenski odvojeni.',w:'✗ Serijska monogamija = niz uzastopnih brakova. Nije poligamija (paralelni brakovi).'},
  {id:'q10',meta:'Parsons · Uloge',text:'Parsons razlikuje instrumentalne i ekspresivne uloge u obitelji. Koja je ekspresivna uloga?',opts:[{t:'Zarađivanje i donošenje ekonomskih odluka',ok:false},{t:'Emocionalna potpora i briga za djecu',ok:true},{t:'Geografska mobilnost za tržište rada',ok:false},{t:'Primarna socijalizacija djece',ok:false}],c:'✓ Ekspresivna uloga (Parsons) = emocionalna potpora, briga za djecu, toplina. Tradicijski pripisana ženama. Instrumentalna = zarađivanje i donošenje odluka (tradicijski muškarci). Kritika: ove uloge nisu prirodne.',w:'✗ Ekspresivna = emocionalna potpora. Instrumentalna = zarađivanje/odlučivanje.'},
  {id:'q11',meta:'Obitelj · Definicija',text:'Što je "obitelj prokreacije"?',opts:[{t:'Obitelj u kojoj smo odrasli (naši roditelji)',ok:false},{t:'Svi krvni srodnici',ok:false},{t:'Obitelj koju sami osnivamo — mi i naša djeca',ok:true},{t:'Proširena obitelj s bakama i djedovima',ok:false}],c:'✓ Obitelj prokreacije = obitelj koju mi sami osnivamo kao odrasli — mi (kao roditelj) i naša djeca. Obitelj orijentacije = ona u kojoj smo odrasli (naša majka, otac, braća i sestre).',w:'✗ Obitelj prokreacije = ona koju mi osnivamo. Obitelj orijentacije = ona u kojoj smo odrasli.'},
  {id:'q12',meta:'Brak · Incest',text:'Malinowski objašnjava incest tabu kao:',opts:[{t:'Osnovu saveza između društvenih skupina',ok:false},{t:'Psihološku nezainteresiranost zbog bliskosti',ok:false},{t:'Zaštitu od genetskih bolesti',ok:false},{t:'Prevenciju ljubomore i razdora unutar obitelji',ok:true}],c:'✓ Malinowski: incest bi izazvao ljubomoru i razdor unutar nuklearne obitelji — uništio bi je kao funkcionalnu jedinicu. Lévi-Strauss = savezi/kultura. Westermarck = psihološka nezainteresiranost.',w:'✗ Malinowski = ljubomora i razdor. Lévi-Strauss = savezi. Westermarck = psihološka nezainteresiranost.'},
  {id:'q13',meta:'Feminizam · Kritika obitelji',text:'Feministička kritika Parsonsove podjele instrumentalnih i ekspresivnih uloga tvrdi da su te uloge:',opts:[{t:'Prirodne i biološki određene',ok:false},{t:'Funkcionalne i korisne za društvo',ok:false},{t:'Društveno konstruirane — nisu urođene',ok:true},{t:'Jednake u svim kulturama',ok:false}],c:'✓ Feministice: instrumentalne/ekspresivne uloge nisu prirodne — to su DRUŠTVENE KONSTRUKCIJE koje odražavaju i reproduciraju rodnu nejednakost. Žene su primorane na ekspresivne uloge zbog isključivanja s tržišta rada.',w:'✗ Feministice: uloge su socijalne konstrukcije, ne biološki određene.'},
  {id:'q14',meta:'Obitelj · Promjene',text:'Prema Giddensu, koji je trend u suvremenoj obitelji?',opts:[{t:'Povratak tradicionalnoj patrijarhalnoj obitelji',ok:false},{t:'Smanjenje broja razvoda',ok:false},{t:'Demokratizacija — djeca imaju više prava, odnosi se ravnopravniji',ok:true},{t:'Dominacija proširene obitelji',ok:false}],c:'✓ Giddens: demokratizacija obitelji — djeca imaju više prava i autonomije, odnosi su ravnopravniji, obitelj postaje demokratičnija institucija. Čisti odnos = slobodan izbor, ne prisila tradicije.',w:'✗ Giddens govori o demokratizaciji, ne o povratku tradiciji.'},
  {id:'q15',meta:'Brak · Alternativni stilovi',text:'Što je "serijska monogamija"?',opts:[{t:'Poligamija s više žena paralelno',ok:false},{t:'Niz uzastopnih monogamnih brakova kroz život — razvod → novi brak',ok:true},{t:'Kohabitacija bez braka',ok:false},{t:'Komune — zajedničko odgajanje djece',ok:false}],c:'✓ Serijska monogamija = niz uzastopnih brakova kroz život — razvod, pa ponovan brak, pa eventualno opet razvod. Sve češće u suvremenim zapadnim društvima. Nije poligamija — brakovi su vremenski odvojeni.',w:'✗ Serijska monogamija = uzastopni (ne paralelni) brakovi. Poligamija = paralelni.'},
  {id:'q16',meta:'Obitavanje · Tipovi',text:'Koji je oblik obitavanja gdje par živi odvojeno od oba roditeljska doma — tipično u vlastitom stanu?',opts:[{t:'Patrilokalno',ok:false},{t:'Matrilokalno',ok:false},{t:'Neolokalno',ok:true},{t:'Endogamno',ok:false}],c:'✓ Neolokalno = par živi neovisno od oba roditeljska doma — vlastiti stan/kuća. Dominantno u suvremenim zapadnim društvima. Patrilokalno = uz muževe roditelje. Matrilokalno = uz ženine roditelje.',w:'✗ Neolokalno = neovisno. Patrilokalno = uz muža, matrilokalno = uz ženu.'}
];
var answered={},correct=0,total=ALL_Q.length,quizRendered=false,wrongIds=[],retryMode=false,retryPool=[];
function renderQuiz(pool){var qs=pool||ALL_Q;if(!pool){answered={};correct=0;wrongIds=[];}var c=document.getElementById('quiz-container');c.innerHTML='';qs.forEach(function(q){var oh=q.opts.map(function(o,oi){return'<button class="qo" onclick="qa(\\''+q.id+'\\','+oi+','+o.ok+',\\''+q.id+'e\\')"><span class="qo-num">'+['A','B','C','D'][oi]+'</span>'+o.t+'</button>';}).join('');c.innerHTML+='<div class="qb" id="qb-'+q.id+'"><div class="qm">'+q.meta+'</div><div class="qq">'+q.text+'</div><div class="qb-opts">'+oh+'</div><div class="qe" id="'+q.id+'e"></div></div>';});}
function qa(qid,idx,ok,eid){if(answered[qid]!==undefined)return;var pool=retryMode?retryPool:ALL_Q;answered[qid]=ok;if(ok){correct++;soundOk();}else{soundNg();wrongIds.push(qid);}var qd=pool.find(function(q){return q.id===qid});document.querySelectorAll('#qb-'+qid+' .qo').forEach(function(o,i){o.classList.add('dis');if(i===idx)o.classList.add(ok?'ok':'ng');if(!ok&&qd.opts[i].ok)o.classList.add('ok');});var e=document.getElementById(eid);e.innerHTML='<div class="'+(ok?'qe-ok':'qe-no')+'">'+(ok?qd.c:qd.w)+'</div>';e.classList.add('show');var done=Object.keys(answered).length;var curTotal=pool.length;var pct=Math.round(done/curTotal*100);document.getElementById('quiz-prog-fill').style.width=pct+'%';document.getElementById('quiz-prog-txt').textContent=done+' / '+curTotal+' odgovoreno';var next=pool.slice(pool.indexOf(qd)+1).find(function(q){return answered[q.id]===undefined});if(next)setTimeout(function(){document.getElementById('qb-'+next.id).scrollIntoView({behavior:'smooth',block:'center'});},300);if(done===curTotal){var p=Math.round(correct/curTotal*100);document.getElementById('snum').textContent=correct+'/'+curTotal;document.getElementById('slbl2').textContent=p>=80?'Odlično! Obitelj i brak su ti jasni!':p>=60?'Dobro — ponovi slabije.':'Vrati se na Gradivo.';document.getElementById('score').classList.add('show');if(p===100)confetti();soundDone();markTab(6);saveHistory(correct,curTotal);loadHistory();if(!retryMode&&wrongIds.length>0)document.getElementById('retry-btn').style.display='inline-flex';if(retryMode)retryMode=false;}}
function restartQuiz(){answered={};correct=0;wrongIds=[];retryMode=false;retryPool=[];document.getElementById('score').classList.remove('show');document.getElementById('retry-btn').style.display='none';document.getElementById('quiz-prog-fill').style.width='0%';document.getElementById('quiz-prog-txt').textContent='0 / '+total+' odgovoreno';renderQuiz();window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});}
function startRetry(){retryPool=ALL_Q.filter(function(q){return wrongIds.indexOf(q.id)>=0});if(!retryPool.length)return;retryMode=true;answered={};correct=0;wrongIds=[];document.getElementById('score').classList.remove('show');document.getElementById('retry-btn').style.display='none';document.getElementById('quiz-prog-fill').style.width='0%';document.getElementById('quiz-prog-txt').textContent='0 / '+retryPool.length+' odgovoreno';renderQuiz(retryPool);window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});}
function shuffleQuiz(){shuffle(ALL_Q);restartQuiz();}
function saveHistory(c,t){var h=lsLoad('soc_s08_history',[]);var now=new Date();h.unshift({date:now.getDate()+'.'+(now.getMonth()+1)+'. '+now.getHours()+':'+String(now.getMinutes()).padStart(2,'0'),score:c,total:t,pct:Math.round(c/t*100)});if(h.length>5)h=h.slice(0,5);lsSave('soc_s08_history',h);}
function loadHistory(){var h=lsLoad('soc_s08_history',[]);var body=document.getElementById('qh-body');var empty=document.getElementById('qh-empty');if(!h||!h.length){if(empty)empty.style.display='block';return;}if(empty)empty.style.display='none';var html='';h.forEach(function(r){var cls=r.pct>=80?'great':r.pct>=60?'good':'poor';html+='<div class="qh-row"><span class="qh-date">'+r.date+'</span><div class="qh-bar-wrap"><div class="qh-bar '+cls+'" style="width:'+r.pct+'%"></div></div><span class="qh-pct '+cls+'">'+r.score+'/'+r.total+'</span></div>';});body.innerHTML=html;}
function clearHistory(){try{localStorage.removeItem('soc_s08_history')}catch(e){}document.getElementById('qh-body').innerHTML='<div style="font-family:var(--serif);font-size:12px;color:var(--t3);font-style:italic" id="qh-empty">Još nema rezultata.</div>';}
function cpToggle(el){el.classList.toggle('done');saveCheckpoints();updateCpUI();}
function updateCpUI(){var done=document.querySelectorAll('.cp-item.done').length;var tot=document.querySelectorAll('.cp-item').length;var pct=Math.round(done/tot*100);document.getElementById('cp-pct').textContent=pct+'%';document.getElementById('cp-footer-txt').textContent=done+' / '+tot+' završeno';document.getElementById('cp-bar-fill').style.width=pct+'%';if(pct>=100)markTab(7);updateCombinedProgress();}
function saveCheckpoints(){var states=[];document.querySelectorAll('.cp-item').forEach(function(el){states.push(el.classList.contains('done'));});lsSave('soc_s08_cp',states);}
function loadCheckpoints(){var states=lsLoad('soc_s08_cp',[]);if(!states.length)return;document.querySelectorAll('.cp-item').forEach(function(el,i){if(states[i])el.classList.add('done');else el.classList.remove('done');});updateCpUI();}
function cpResetAll(){document.querySelectorAll('.cp-item').forEach(function(el){el.classList.remove('done');});saveCheckpoints();updateCpUI();}
function printZapamti(){document.getElementById('l0').classList.add('print-target');window.print();setTimeout(function(){document.getElementById('l0').classList.remove('print-target');},500);}
function updateCombinedProgress(){var completed=Object.keys(tabCompleted).filter(function(k){return tabCompleted[k];}).length;var t=7;var pct=Math.round(completed/t*100);var circle=document.getElementById('hero-ring-circle');if(circle){var circ=138.23;circle.setAttribute('stroke-dashoffset',String(circ-(pct/100*circ)));}var rt=document.getElementById('hero-ring-text');if(rt)rt.textContent=pct+'%';var hpb=document.getElementById('hero-pb');if(hpb)hpb.style.width=pct+'%';var hpl=document.getElementById('hero-prog-lbl');if(hpl)hpl.textContent=completed+' / '+t+' tabova završeno';var pp=document.getElementById('prog-pct');if(pp)pp.textContent=pct+'%';var pb=document.getElementById('prog-bar');if(pb)pb.style.width=pct+'%';if(pct>=100){var h=document.querySelector('.sb-item.active');if(h)h.classList.add('done-chapter');}}
function loadDrillBest(){var best=lsLoad('soc_s08_drill_best',null);var el=document.getElementById('drill-best');if(best){el.innerHTML='Najbolje: <span>'+best.time+'</span> ('+best.score+'/'+best.total+')';el.style.display='block';}else{el.style.display='none';}}
function saveDrillBest(){var time=document.getElementById('drill-timer').textContent;var best=lsLoad('soc_s08_drill_best',null);if(!best||dScore>best.score||(dScore===best.score&&dSeconds<best.seconds)){lsSave('soc_s08_drill_best',{time:time,score:dScore,total:dTotal,seconds:dSeconds});}loadDrillBest();}
function drillRetryWrong(){if(!drillWrongQ.length)return;var wrongCopy=drillWrongQ.slice();DRILL_MASTER=wrongCopy;DRILL=wrongCopy.slice();dTotal=DRILL.length;drillWrongQ=[];di=0;dScore=0;dSeconds=0;document.getElementById('drill-retry-wrong').style.display='none';updateDrillWrongBadge();clearInterval(dTimerInt);dTimerInt=setInterval(function(){dSeconds++;var m=Math.floor(dSeconds/60);var s=dSeconds%60;document.getElementById('drill-timer').textContent=m+':'+(s<10?'0':'')+s;},1000);drillShow();}
window.addEventListener('scroll',function(){var btn=document.getElementById('scroll-top');if(window.scrollY>400)btn.classList.add('show');else btn.classList.remove('show');});
var tabCompleted=lsLoad('soc_s08_tabs',{});
function markTab(n){tabCompleted[n]=true;lsSave('soc_s08_tabs',tabCompleted);renderBadges();updateCombinedProgress();checkSessionComplete();}
function renderBadges(){Object.keys(tabCompleted).forEach(function(k){var t=document.getElementById('tab-'+k);if(t&&tabCompleted[k])t.classList.add('completed');});}
function updateTabScroll(){var tb=document.getElementById('tabbar');var wrap=document.getElementById('tabs-wrap');if(!tb||!wrap)return;var sl=tb.scrollLeft,sw2=tb.scrollWidth,cw=tb.clientWidth;wrap.classList.toggle('can-scroll-right',sl+cw<sw2-4);wrap.classList.toggle('can-scroll-left',sl>4);}
function scrollTabIntoView(n){var tab=document.getElementById('tab-'+n);var tb=document.getElementById('tabbar');if(!tab||!tb)return;var tl=tab.offsetLeft,tw=tab.offsetWidth,cl=tb.scrollLeft,cw=tb.clientWidth;if(tl<cl)tb.scrollTo({left:tl-8,behavior:'smooth'});else if(tl+tw>cl+cw)tb.scrollTo({left:tl+tw-cw+8,behavior:'smooth'});setTimeout(updateTabScroll,350);}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){hideSvgTt();closeSidebar();return;}var map={'a':0,'b':1,'c':2,'d':3};var k=e.key.toLowerCase();if(!(k in map))return;var idx=map[k];var active=document.querySelector('.layer.on');if(active&&active.id==='l5'){var pool=retryMode?retryPool:ALL_Q;var uq=pool.find(function(q){return answered[q.id]===undefined;});if(uq){var opts=document.querySelectorAll('#qb-'+uq.id+' .qo:not(.dis)');if(opts[idx])opts[idx].click();}}if(active&&active.id==='l3'){var dos=document.querySelectorAll('#drill-opts .drill-opt:not(.dis)');if(dos[idx])dos[idx].click();}});
(function(){
  loadCheckpoints();renderBadges();updateCombinedProgress();loadHistory();
  try{var params=new URLSearchParams(window.location.search);if(params.get('from')==='S07'){var b=document.getElementById('from-banner');if(b)b.style.display='flex';}}catch(e){}
  var tb=document.getElementById('tabbar');if(tb){tb.addEventListener('scroll',updateTabScroll);setTimeout(updateTabScroll,100);}
  window.addEventListener('resize',updateTabScroll);
})();

// ══ TRACKING + FEEDBACK (v1) ══
var CURRENT_CHAPTER={subject:'sociologija',code:'s08'};
var TRACK_SESSION_ID=null,TRACK_ANON_ID=null;
function _uuid(){return'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0,v=c==='x'?r:(r&0x3|0x8);return v.toString(16);});}
function _initTracking(){TRACK_SESSION_ID=sessionStorage.getItem('mt.session_id');if(!TRACK_SESSION_ID){TRACK_SESSION_ID=_uuid();try{sessionStorage.setItem('mt.session_id',TRACK_SESSION_ID);}catch(e){}}TRACK_ANON_ID=lsLoad('mt.anon_id',null);if(!TRACK_ANON_ID){TRACK_ANON_ID=_uuid();lsSave('mt.anon_id',TRACK_ANON_ID);}}
function track(){}
function openFeedbackModal(){var bd=document.getElementById('fb-modal-backdrop');if(!bd)return;var form=document.getElementById('fb-form');if(form){form.reset();form.style.display='flex';}var def=document.querySelector('input[name="fb-type"][value="content_error"]');if(def)def.checked=true;var msg=document.getElementById('fb-msg');if(msg){msg.className='modal-msg';msg.textContent='';}var c=document.getElementById('fb-char-count');if(c)c.textContent='0';var btn=document.getElementById('fb-submit');if(btn){btn.disabled=false;btn.textContent='Pošalji →';}bd.classList.add('show');setTimeout(function(){var ta=document.getElementById('fb-message');if(ta)ta.focus();},100);track('feedback_modal_open',{},'engagement');}
function closeFeedbackModal(){var bd=document.getElementById('fb-modal-backdrop');if(bd)bd.classList.remove('show');}
function submitFeedback(ev){ev.preventDefault();var g=function(i){return document.getElementById(i)},m=g('fb-msg'),t=(g('fb-message')&&g('fb-message').value||'').trim(),e=(g('fb-email')&&g('fb-email').value||'').trim(),k=document.querySelector('input[name="fb-type"]:checked');function p(c,x){if(m){m.className='modal-msg show '+c;m.textContent=x;}}if(t.length<3){p('error','✗ Poruka mora imati barem 3 znaka.');return false;}if(t.length>1500){p('error','✗ Poruka ne smije biti dulja od 1500 znakova.');return false;}window.location.href='mailto:maturirajgreske@gmail.com?subject='+encodeURIComponent('Skripta SOC S08 ('+(k&&k.value||'general')+')')+'&body='+encodeURIComponent(t+(e?'\\r\\n\\r\\nE-mail za odgovor: '+e:''));p('success','Pošalji poruku iz programa za e-poštu. Ako se nije otvorio, piši na maturirajgreske@gmail.com.');return false;}
// Bind char counter + ESC close + auto-init
document.addEventListener('DOMContentLoaded',function(){var ta=document.getElementById('fb-message'),cnt=document.getElementById('fb-char-count');if(ta&&cnt)ta.addEventListener('input',function(){cnt.textContent=ta.value.length;});document.addEventListener('keydown',function(e){if(e.key==='Escape'){var bd=document.getElementById('fb-modal-backdrop');if(bd&&bd.classList.contains('show'))closeFeedbackModal();}});_initTracking();track('page_view',{},'navigation');});

var MATURA_NEXT=new Date('2027-06-04T14:00:00+02:00');
var MATURA_LABEL='Ljetni rok · 4. lipnja 2027.';
function daysToMatura(){var now=new Date(),ms=MATURA_NEXT-now;return Math.max(0,Math.ceil(ms/(1000*60*60*24)));}
function renderCountdown(targetId){var el=document.getElementById(targetId);if(!el)return;var d=daysToMatura(),urg=d<=60;var noun=d===1?'dan':(d<5?'dana':'dana');el.innerHTML='<div class="cd-ico">'+(urg?'⏰':'🎯')+'</div><div class="cd-body"><div class="cd-label">'+(urg?'Zavr\\u0161ni sprint':'Do sociologije')+'</div><div class="cd-main"><b>'+d+'</b> '+noun+'</div><div class="cd-sub">'+MATURA_LABEL+' · '+(urg?'svaki dan bez vje\\u017ebe = izgubljeni bodovi':'jo\\u0161 ima vremena \\u2014 pametno u\\u010di')+'</div></div>';}
(function(){var d=daysToMatura();if(d>0&&d<=120){var cd=document.getElementById('countdown');if(cd){cd.style.display='flex';renderCountdown('countdown');}}})();

// ══ END TRACKING + FEEDBACK ══

</script>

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
