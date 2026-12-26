// Izrađeno iz Maturiraj_Sociologija_S11_v13.html (scripts/skripta-prompts/sociologija-emit.mjs). Ne uređuj ručno.

export default `<!DOCTYPE html>
<html lang="hr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Maturiraj.hr — Sociologija · S11 · Rad i ekonomija</title>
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
<style>@media(max-width:720px){.tabs-wrap{padding-left:58px!important}.sb-hamburger{top:5px;left:8px}.sec-hdr,.slbl,.bc{flex-wrap:wrap}.sec-badge{max-width:100%;overflow-wrap:anywhere}}</style></head><body>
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
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-08'},'*');return false"><span class="sb-dot"></span>S08 · Obitelj i brak</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-09'},'*');return false"><span class="sb-dot"></span>S09 · Obrazovanje i školstvo</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-10'},'*');return false"><span class="sb-dot"></span>S10 · Religija i ideologija</a>
  <div class="sb-era">// 5. Analiza društva</div>
  <a class="sb-item active" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-11'},'*');return false"><span class="sb-dot"></span>S11 · Rad i ekonomija</a>
  <a class="sb-item" href="#" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-12'},'*');return false"><span class="sb-dot"></span>S12 · Društvene promjene</a>
  <div style="padding:10px 14px;margin-top:auto"><a href="/discere/sociologija" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:8px;padding:10px 12px;background:rgba(233,180,70,.06);border:1px solid rgba(233,180,70,.18);border-radius:8px;text-decoration:none"><div style="width:22px;height:22px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:11px;font-weight:900;color:#120900;flex-shrink:0">D</div><div><div style="font-family:var(--display);font-size:9px;font-weight:700;color:#DAA520;letter-spacing:1px">DISCERE</div><div style="font-family:var(--mono);font-size:8px;color:var(--t3)">Zadaci s matura 2010.–2025.</div></div></a></div>
  <div class="sb-footer">11 / 12 · rad i ekonomija<br>maturiraj.hr · sociologija · v1</div>
</nav>
<main class="main">
<div class="content-wrap">
  <div class="bc"><span>maturiraj.hr</span><span class="bc-sep">/</span><span>sociologija</span><span class="bc-sep">/</span><span class="bc-cur">S11 · Rad i ekonomija</span></div>
  <div id="from-banner" class="from-banner" style="display:none"><span class="from-banner-ico">←</span><span>Dolaziš iz <strong>S10 · Religija i ideologija</strong>. Nastavljaš na rad i ekonomiju.</span></div>

  <div class="hero">
    <div class="hero-orb-a"></div><div class="hero-orb-b"></div>
    <div class="hero-chapter">S11 &nbsp;·&nbsp; Analiza suvremenoga društva</div>
    <div class="hero-title">Rad<br><span>i ekonomija</span></div>
    <div class="hero-sub">Industrijska revolucija. Kapitalizam (Marx). Tejlorizam, fordizam, postfordizam. Otuđenost (Marx + Blauner). Postindustrijsko društvo (Bell). Informacijski kapitalizam (Castells). Društvo rizika (Beck). Globalizacija.</div>
    <div class="hero-meta"><span class="hchip am">⏱ 32 min</span><span class="hchip vi">📊 ~6 bodova</span></div>
    <div class="hero-progress-row">
      <div class="hero-ring"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="22" fill="none" stroke="rgba(218,165,32,.12)" stroke-width="4"/><circle cx="26" cy="26" r="22" fill="none" stroke="url(#rg11)" stroke-width="4" stroke-linecap="round" stroke-dasharray="138.23" stroke-dashoffset="138.23" id="hero-ring-circle"/><defs><linearGradient id="rg11" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" style="stop-color:#8B6914"/><stop offset="100%" style="stop-color:#F0C040"/></linearGradient></defs></svg><div class="hero-ring-text" id="hero-ring-text">0%</div></div>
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

  <!-- TAB 0: GRADIVO -->
  <div class="layer on" id="l0">
    <div class="tags"><span class="pill p-am">industrijalizam</span><span class="pill p-ho">Marx</span><span class="pill p-v">Bell</span><span class="pill p-g">Castells</span><span class="pill p-r">otuđenost</span><span class="pill p-b">Beck</span></div>
    <div class="box-warn">
      <div class="bw-ico">🇭🇷</div>
      <div class="bw-body">
        <div class="bw-title">Rad u HR — prekarnost i iseljavanje</div>
        <div class="bw-txt"><strong>Prekarni rad</strong> je sve prisutniji u HR: ugovori na određeno, agencijski rad, sezonski rad u turizmu. <strong>Brain drain</strong>: od ulaska u EU 2013., prema procjenama, >300.000 HR građana radno aktivnih iselilo u zapadnu Europu. Castells: oni ostaju u HR = generički rad (zamjenjivi), odlaze = samoprogramirajući (obrazovani).</div>
      </div>
    </div>


    <div class="lens-box">
      <div class="lens-ico">🔬</div>
      <div class="lens-body">
        <div class="lens-title">Kako 3 perspektive gledaju rad i ekonomiju?</div>
        <div class="lens-txt"><strong>Funkcionalizam</strong> · Rad = <em>funkcionalna uloga</em> u podjeli rada. Profesije specijalizirane, međuovisne. Organska solidarnost. · <strong>Konflikt</strong> · Rad = <em>otuđenje i eksploatacija</em> (Marx). 4 dimenzije otuđenja. Postfordizam = prekarnost. · <strong>Interakcionizam</strong> · Rad = <em>identitet i značenje</em>. „Što radim = tko jesam." Goffman: profesionalni self.</div>
      </div>
      <button class="lens-cta" onclick="sw(1)" aria-label="Otvori tab Perspektive">Puna analiza →</button>
    </div>


    <div class="slbl">01 · Industrijska revolucija <span class="read-time">⏱ 2 min</span></div>
    <div class="box-int"><div class="box-int-lbl">🏭 Definicija</div><div class="box-int-txt"><strong>Industrijska revolucija</strong> = proces koji je započeo u Engleskoj oko 1760. i trajao do polovice 19. stoljeća. Karakteristike: <em>zamjena ljudskog rada strojem</em> (parni stroj), primjena znanstvenih metoda u proizvodnji, masovna proizvodnja standardiziranih proizvoda, razvoj željezničkog i pomorskog prometa, <strong>prijelaz stanovništva iz poljoprivrede u industriju</strong>.</div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">02 · Industrijalizam i podjela rada</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="prose"><strong>Industrijalizam</strong> = nove metode organizacije proizvodnje, u potpunosti razvijene u 19. stoljeću. Glavne karakteristike: podjela rada na specijalizirane zadatke, koncentracija u velikim tvornicama, koordinacija rada od strane nadglednika i menadžera.</div>

    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Maturski trick — 2 vrste podjele rada</div><div class="bt-txt"><strong>Društvena podjela rada</strong> = podjela na sektore (poljoprivreda, industrija, usluge). <strong>Tehnička (industrijska) podjela rada</strong> = konkretna podjela radnih zadataka u proizvodnji → povećanje proizvodnosti, smanjenje nadnica (ne treba dugogodišnje naukovanje), povezivanje radnika.</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">03 · Kapitalizam — Marxova analiza</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="box-int"><div class="box-int-lbl">💰 Definicija</div><div class="box-int-txt"><strong>Kapitalizam</strong> = ekonomski poredak temeljen na <em>slobodnom tržištu</em> i <em>privatnom vlasništvu</em>. Javlja se u 16. st., zamah u 18.–19. st. Suprotno: <strong>socijalizam</strong> = temelji se na društvenom/javnom vlasništvu i državnom planiranju.</div></div>

    <!-- SVG: Marx — kapital + najamni rad → klasni tip društva -->
    <div class="av-canvas">
      <div class="av-title">⚙️ Marx — kapitalizam kao klasni tip društva (klikni za detalje)</div>
      <svg viewBox="0 0 680 150" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <g class="svg-hotspot" onclick="showSvgTt(event,'Kapital','Sredstva za proizvodnju u vlasnistvu vladajuce klase (burzoazije): tvornice, strojevi, zemlja, financijski resursi. Vlasnici kapitala koriste tude radnike za ostvarivanje profita. Ovo je ekonomska baza cijele kapitalisticke strukture.')">
          <rect x="20" y="15" width="290" height="55" rx="10" fill="rgba(218,165,32,.08)" stroke="rgba(218,165,32,.25)" stroke-width="1.5"/>
          <text x="165" y="40" text-anchor="middle" font-family="Instrument Sans" font-size="12" fill="#F0C040" font-weight="700">KAPITAL</text>
          <text x="165" y="58" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#A89860">Vlasnici: burzoazija</text>
        </g>
        <text x="340" y="48" text-anchor="middle" font-family="Instrument Sans" font-size="18" fill="#5A4828">+</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Najamni rad','Radnici koji nemaju sredstva za proizvodnju (proletarijat) moraju PRODAVATI svoju radnu snagu vlasnicima kapitala u zamjenu za placu. Ova prisila stvara klasnu podjelu. Marx: radnik stvara vrijednost, ali vecinu prisvoji kapitalist (viska vrijednost).')">
          <rect x="370" y="15" width="290" height="55" rx="10" fill="rgba(192,57,43,.08)" stroke="rgba(192,57,43,.25)" stroke-width="1.5"/>
          <text x="515" y="40" text-anchor="middle" font-family="Instrument Sans" font-size="12" fill="#C0392B" font-weight="700">NAJAMNI RAD</text>
          <text x="515" y="58" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#A89860">Prodaja radne snage</text>
        </g>
        <text x="340" y="95" text-anchor="middle" font-family="Instrument Sans" font-size="18" fill="#5A4828">↓</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Klasni tip drustva','Kapitalizam nije samo ekonomski poredak nego i TIP DRUSTVA. Klase se odreduju prema odnosu prema ekonomskim dobrima (tko posjeduje sredstva za proizvodnju). Dvije glavne klase: burzoazija (vlasnici) i proletarijat (radnici). Marxov temeljni doprinos sociologiji.')">
          <rect x="160" y="105" width="360" height="35" rx="10" fill="rgba(124,92,191,.08)" stroke="rgba(124,92,191,.25)" stroke-width="1.5"/>
          <text x="340" y="128" text-anchor="middle" font-family="Instrument Sans" font-size="11" fill="#9B59B6" font-weight="700">KLASNI TIP DRUSTVA (burzoazija vs proletarijat)</text>
        </g>
      </svg>
    </div>
    <div class="svg-tooltip" id="svg-tooltip" onclick="hideSvgTt()"><span class="svg-tt-close" onclick="hideSvgTt()">✕</span><div class="svg-tt-title" id="svg-tt-title"></div><div class="svg-tt-body" id="svg-tt-body"></div></div>

    <div class="box-warn"><div class="bw-ico">⚠️</div><div class="bw-body"><div class="bw-title">Maturska zamka — 2 revolucije (Marx)</div><div class="bw-txt">Za Marxa je <strong>modernost</strong> nastala iz DVIJE revolucije: (1) <strong>Industrijske</strong> (1760-ih) — dominacija kapitalističke proizvodnje, unutarnja nužnost za ekspanzijom, (2) <strong>Francuske revolucije</strong> (1789) — buržoaska revolucija, uspon kapitalističke klase na vlast. Pitanje: "Koje su dvije revolucije obilježile nastanak modernosti?" → industrijska + francuska.</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">04 · Faze razvoja kapitalizma</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>

    <!-- SVG: 3 faze kapitalizma -->
    <div class="av-canvas">
      <div class="av-title">🏢 Tri faze razvoja kapitalizma (klikni za detalje)</div>
      <svg viewBox="0 0 680 130" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <g class="svg-hotspot" onclick="showSvgTt(event,'Obiteljski kapitalizam','19. i pocetak 20. stoljeca. Cak najvece tvrtke vode clanovi JEDNE OBITELJI. Primjeri: Rockefeller, Ford, Agnelli (FIAT). Vlasnici cesto skrbe za zaposlene i pomazu im (PATERNALISTICKI odnos). Moc koncentrirana u obitelji.')">
          <rect x="20" y="15" width="210" height="100" rx="12" fill="rgba(218,165,32,.07)" stroke="rgba(218,165,32,.22)" stroke-width="1.5"/>
          <text x="125" y="38" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#F0C040" font-weight="700">1. OBITELJSKI</text>
          <text x="125" y="55" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#F0C040" font-weight="700">KAPITALIZAM</text>
          <text x="125" y="75" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#A89860">19. i poc. 20. st.</text>
          <text x="125" y="90" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#F0E0B0">Rockefeller, Ford</text>
          <text x="125" y="108" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">klikni ↗</text>
        </g>
        <text x="240" y="68" text-anchor="middle" font-family="Instrument Sans" font-size="18" fill="#5A4828">→</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Menadzerski kapitalizam','MENADZERI upravljaju tvrtkama i u odlucivanju potiskuju vlasnike (nasljednike osnivaca). Interes TVRTKE vazniji je od interesa obitelji. Pojava 20. stoljeca kada su tvrtke postale prevelike i prekomplicirane da bi ih obitelj mogla voditi. Profesionalizacija uprave.')">
          <rect x="250" y="15" width="210" height="100" rx="12" fill="rgba(39,174,96,.07)" stroke="rgba(39,174,96,.22)" stroke-width="1.5"/>
          <text x="355" y="38" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#27AE60" font-weight="700">2. MENADZERSKI</text>
          <text x="355" y="55" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#27AE60" font-weight="700">KAPITALIZAM</text>
          <text x="355" y="75" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#A89860">20. st.</text>
          <text x="355" y="90" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#F0E0B0">Menadzeri dominiraju</text>
          <text x="355" y="108" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">klikni ↗</text>
        </g>
        <text x="470" y="68" text-anchor="middle" font-family="Instrument Sans" font-size="18" fill="#5A4828">→</text>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Institucionalni kapitalizam','Sve ucestalija pojava danas. Vlasnici dionica nisu pojedinci nego KORPORACIJE. Institucije (mirovinski fondovi, investicijske grupe, banke) vlasnici su dionica u drugim tvrtkama. Dolazi do presijecanja vlasnistva preko citavih industrija. Kompleksna mreza medjukorporacijskih veza.')">
          <rect x="480" y="15" width="180" height="100" rx="12" fill="rgba(124,92,191,.07)" stroke="rgba(124,92,191,.22)" stroke-width="1.5"/>
          <text x="570" y="38" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#9B59B6" font-weight="700">3. INSTITUC.</text>
          <text x="570" y="55" text-anchor="middle" font-family="Instrument Sans" font-size="10" fill="#9B59B6" font-weight="700">KAPITALIZAM</text>
          <text x="570" y="75" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#A89860">Danas</text>
          <text x="570" y="90" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#F0E0B0">Korporacije vlasnici</text>
          <text x="570" y="108" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">klikni ↗</text>
        </g>
      </svg>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">05 · Industrijsko → postindustrijsko → informacijsko</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="prose">Današnja se društva nazivaju <strong>industrijskim</strong> (ne više "kapitalističkim"): proizvodnja temeljena na mehaniziranim strojevima, društveni položaji se postižu (ne naslijeđuju), klasni sukobi institucionalizirani u sindikatima, porast tercijarnog sektora, meritokracija. <strong>Teorija konvergencije</strong>: logika industrijalizma bez iznimke dovodi do sličnosti institucija industrijskih društava.</div>

    <div class="sg">
      <div class="sc"><div class="sc-ico si-am">INDUSTR.</div><div class="sc-name">Industrijsko društvo</div><div class="sc-desc">Proizvodnja DOBARA. Mehanizirana proizvodnja. Meritokratska mobilnost. Klasni sukob institucionaliziran. Porast tercijarnog sektora.</div></div>
      <div class="sc"><div class="sc-ico si-g">BELL</div><div class="sc-name">Postindustrijsko (Bell, 1970-e)</div><div class="sc-desc">Proizvodnja ZNANJA. Prijelaz s proizvodnje dobara na uslužnu ekonomiju. Važniji su stručnjaci, profesionalci. Teorijsko znanje = izvor inovacija. Orijentacija prema budućnosti.</div></div>
      <div class="sc"><div class="sc-ico si-v">CASTELLS</div>
    <div class="pro-chip-wrap">
      <span class="pro-chip-pre">Ne razumiješ <b>Castellsov informacijski kapitalizam</b>?</span>
      <a href="/ai-profesor?ctx=s11_castells" target="_blank" rel="noopener" class="pro-chip" onclick="track('upsell_click',{ctx:'pro_chip_s11_castells',variant:'chip',target:'ai_profesor'},'conversion')"><span class="pro-chip-ico">✦</span>Pitaj AI profesora</a>
    </div>

<div class="sc-name">Informacijsko društvo (Castells)</div><div class="sc-desc">Zamjena za "postindustrijsko". Info kao resurs. Razlikuje NAČIN PROIZVODNJE (kapitalizam/socijalizam = klasna podjela) od NAČINA RAZVOJA (informacijski = tehnološke promjene). <strong>Sva informacijska društva danas su kapitalistička — informacijski kapitalizam.</strong></div></div>
      <div class="sc"><div class="sc-ico si-ho">GENERIČKI</div><div class="sc-name">Generički rad (Castells)</div><div class="sc-desc">Lako ga je zamijeniti strojevima. Radnik samo prihvaća zadane smjernice i stoga je <strong>zamjenjiv</strong>. Najugroženiji na tržištu rada.</div></div>
      <div class="sc"><div class="sc-ico si-r">SAMOPROG.</div><div class="sc-name">Samoprogramirajući rad (Castells)</div><div class="sc-desc">Radnik je <strong>obrazovan i sposoban sam postići još višu razinu obrazovanja</strong>. Vještine brzo zastarijevaju, radnik mora sam održavati korak s vremenom. Budućnost tržišta rada.</div></div>
      <div class="sc"><div class="sc-ico si-b">KONVERG.</div><div class="sc-name">Teorija konvergencije</div><div class="sc-desc">Logika industrijalizma bez iznimke dovodi do <strong>sličnosti osnovnih institucija</strong> industrijskih društava — bez obzira na kulturne razlike. Primjer: škole, bolnice, korporacije su slične po cijelom svijetu.</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">06 · Organizacija rada — 3 pristupa</div><span class="read-time">⏱ 4 min</span><div class="sec-line"></div></div>

    <!-- SVG: Tejlorizam / Fordizam / Postfordizam -->
    <div class="av-canvas">
      <div class="av-title">⚙️ Organizacija rada kroz vrijeme (klikni za detalje)</div>
      <svg viewBox="0 0 680 130" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;height:auto">
        <g class="svg-hotspot" onclick="showSvgTt(event,'Tejlorizam (F. Taylor)','ZNANSTVENO UPRAVLJANJE. Detaljna podjela rada na najmanje dijelove koji trazu minimalne vjestine. MJERENJE IZVEDBE da se nade najbolji nacin (precizni pokreti, najkrace vrijeme). Selekcija i obuka radnika za odredjeni zadatak. Motiviranje PLACOM (po kolicini rada). INDIVIDUALIZAM — smanjivanje kontakta medju radnicima.')">
          <rect x="8" y="15" width="218" height="100" rx="12" fill="rgba(218,165,32,.07)" stroke="rgba(218,165,32,.22)" stroke-width="1.5"/>
          <text x="117" y="38" text-anchor="middle" font-family="Instrument Sans" font-size="11" fill="#F0C040" font-weight="700">TEJLORIZAM</text>
          <text x="117" y="55" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#A89860">Taylor · Znanstveno upr.</text>
          <text x="117" y="75" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#F0E0B0">Detaljna podjela rada</text>
          <text x="117" y="90" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#F0E0B0">Individualna motivacija</text>
          <text x="117" y="108" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">klikni ↗</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Fordizam (H. Ford)','MASOVNA PROIZVODNJA standardiziranih proizvoda za masovno trziste. TEKUCA VRPCA na kojoj svaki radnik obavlja svoj djelic rada. Visoke place radnicima (da bi mogli kupiti auto koji prave). Uspio s modelom Ford T. Fordizam + tejlorizam = klasicni model proizvodnje do 1970-ih.')">
          <rect x="236" y="15" width="218" height="100" rx="12" fill="rgba(192,57,43,.07)" stroke="rgba(192,57,43,.22)" stroke-width="1.5"/>
          <text x="345" y="38" text-anchor="middle" font-family="Instrument Sans" font-size="11" fill="#C0392B" font-weight="700">FORDIZAM</text>
          <text x="345" y="55" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#A89860">Ford · Masovna proizvod.</text>
          <text x="345" y="75" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#F0E0B0">Tekuca vrpca</text>
          <text x="345" y="90" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#F0E0B0">Standardizirani prod.</text>
          <text x="345" y="108" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">klikni ↗</text>
        </g>
        <g class="svg-hotspot" onclick="showSvgTt(event,'Postfordizam','Nova organizacija nakon 1970-ih. Usmjerena na KVALITETU, RAZNOLIKOST i INOVATIVNOST (ne masovnost). Od radnika se ocekuje veca FLEKSIBILNOST, vjestina i posvecenost. Obuceni i motivirani radnici, decentraliziran menadzment, kooperativni sindikati. Funkcionalna fleks. (radnik moze sve zadatke) + numericka fleks. (menadzment mijenja broj radnika po potrebi — uzrokuje nestabilnost).')">
          <rect x="464" y="15" width="208" height="100" rx="12" fill="rgba(39,174,96,.07)" stroke="rgba(39,174,96,.22)" stroke-width="1.5"/>
          <text x="568" y="38" text-anchor="middle" font-family="Instrument Sans" font-size="11" fill="#27AE60" font-weight="700">POSTFORDIZAM</text>
          <text x="568" y="55" text-anchor="middle" font-family="DM Serif Display" font-size="8.5" fill="#A89860">Nakon 1970-ih</text>
          <text x="568" y="75" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#F0E0B0">Kvaliteta, raznolikost</text>
          <text x="568" y="90" text-anchor="middle" font-family="DM Serif Display" font-size="9" fill="#F0E0B0">Fleksibilnost</text>
          <text x="568" y="108" text-anchor="middle" font-family="ui-monospace" font-size="7" fill="#5A4828">klikni ↗</text>
        </g>
      </svg>
    </div>

    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Humani odnosi (Human Relations)</div><div class="bt-txt">Između tejlorizma i postfordizma razvio se pristup <strong>humanih odnosa</strong>: priznavanje radnika kao ljudskih bića, prihvaćanje njihovih <em>neekonomskih</em> potreba. Dva ključna otkrića: <strong>Hawthorne efekt</strong> (ponašanje se mijenja kad nas promatraju) i <strong>učinak grupe na pojedinca</strong> (grupa spontano određuje razinu proizvodnosti za sve članove).</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">07 · Marxova otuđenost + Blauner</div>
<span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="pro-card">
      <div class="pro-header">
        <span class="pro-badge"><span class="pro-badge-dot"></span>Pro</span>
        <span class="pro-eyebrow">AI profesor</span>
      </div>
      <div class="pro-title">Zbunjuje te <b>Marxova 4 dimenzije otuđenosti</b>?</div>
      <div class="pro-sub">AI profesor ti ih objasni kroz konkretan posao (Amazon radnik, call-centar, tekuća vrpca) — i poveže s Blaunerom.</div>
      <div class="pro-cta-row">
        <a href="/ai-profesor?ctx=s11_marx" target="_blank" rel="noopener" class="pro-cta" onclick="track('upsell_click',{ctx:'pro_card_s11_marx',variant:'card',target:'ai_profesor'},'conversion')">Pokreni razgovor →</a>
        <span class="pro-cta-sec">3 min odgovor · <b>u Pro planu</b></span>
      </div>
    </div>
    <div class="box-int"><div class="box-int-lbl">😔 Marxova otuđenost (alienation)</div><div class="box-int-txt">Marx upozorava da je radnik u kapitalizmu <strong>otuđen od 4 stvari</strong>: (1) <em>procesa rada</em>, (2) <em>proizvoda svog rada</em>, (3) <em>drugih radnika</em>, (4) <em>samog sebe</em> (svojih sposobnosti kao produktivnog bića). Rezultat: promjena odnosa prema radu — ljudi više ne doživljavaju zadovoljstvo nego <strong>dosadu, apatiju i frustraciju</strong>.</div></div>

    <div class="con scroll-hint">
      <div class="cr"><div class="ck">💭 Bespomoćnost</div><div class="cv"><strong>Blauner</strong> (dimenzija 1): radnik ne kontrolira proces niti vlastiti rad. Nema utjecaja na odluke. Rutinski i mehanizirani radnik s tekuće vrpce.</div></div>
      <div class="cr"><div class="ck">🎯 Besmislenost</div><div class="cv"><strong>Blauner</strong> (dimenzija 2): radnik ne vidi svrhu onoga što radi. Obavlja samo djelić procesa, ne razumije cjelinu.</div></div>
      <div class="cr"><div class="ck">🏝 Izolacija</div><div class="cv"><strong>Blauner</strong> (dimenzija 3): radnik se ne osjeća povezan s kolegama ili organizacijom. Individualizacija proizvodnje.</div></div>
      <div class="cr"><div class="ck">🪞 Samootuđenje</div><div class="cv"><strong>Blauner</strong> (dimenzija 4): radnik se <strong>ne može izraziti</strong> radom niti rad ga "obuzima". Posao nije smislen dio života.</div></div>
    </div>

    <div class="box-warn"><div class="bw-ico">⚠️</div><div class="bw-body"><div class="bw-title">Blauner — 4 stupnja tehnologije i otuđenosti</div><div class="bw-txt"><strong>Paradoks:</strong> Blauner je otkrio da otuđenost NE raste linearno s tehnologijom! (1) <em>Zanatska</em> → niska otuđenost. (2) <em>Strojna industrijska</em> → ekonomska nesigurnost i dosada, ALI niska otuđenost zbog integracije u zajednicu. (3) <em>Mehanizirana (tekuća vrpca)</em> → <strong>NAJVIŠA otuđenost!</strong> (4) <em>Automatika</em> → niska otuđenost (odgovornost + sigurnost). U oblik: U-krivulja.</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">08 · Orijentacije prema radu (Goldthorpe, Lockwood)</div><span class="read-time">⏱ 2 min</span><div class="sec-line"></div></div>
    <div class="prose">Britanski sociolozi <strong>Goldthorpe i Lockwood</strong> uvode 3 tipa <em>orijentacije prema radu</em>:</div>
    <div class="sg">
      <div class="sc"><div class="sc-ico si-am">INSTR.</div><div class="sc-name">Instrumentalna orijentacija</div><div class="sc-desc">Rad je <strong>izvor prihoda</strong>. Pojedinac proračunato uključen u organizaciju. Rad NIJE središnji životni interes. Slobodno i radno vrijeme strogo odvojeni. "Radim da bih živio." (tipični radnik u tvornici)</div></div>
      <div class="sc"><div class="sc-ico si-v">BIROKR.</div><div class="sc-name">Birokratska orijentacija</div><div class="sc-desc">Radnik pruža usluge organizaciji u zamjenu za <strong>karijeru</strong>. Osjeća MORALNU OBAVEZU prema organizaciji. Karijera = središnji životni interes. "Bijeli ovratnici" — uredski radnici, menadžeri, službenici.</div></div>
      <div class="sc"><div class="sc-ico si-g">SOLID.</div><div class="sc-name">Solidaristička orijentacija</div><div class="sc-desc">Rad je <strong>grupna aktivnost</strong> i središnji životni interes. Radnik se identificira s poduzećem ili radnom grupom. Slobodno vrijeme provodi sa snažnom zajednicom ljudi istog zanimanja. Tradicionalne radničke organizacije (rudari, ribari).</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">09 · Beck — Društvo rizika</div>

<span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="pro-chip-wrap">
      <span class="pro-chip-pre">Treba ti <b>Beckovo društvo rizika</b> kroz klimu?</span>
      <a href="/ai-profesor?ctx=s11_beck" target="_blank" rel="noopener" class="pro-chip" onclick="track('upsell_click',{ctx:'pro_chip_s11_beck',variant:'chip',target:'ai_profesor'},'conversion')"><span class="pro-chip-ico">✦</span>Pitaj AI profesora</a>
    </div>
    <div class="box-int"><div class="box-int-lbl">⚠ Društvo rizika (Ulrich Beck)</div><div class="box-int-txt">Njemački sociolog <strong>Ulrich Beck</strong> naziva današnje društvo <em>društvom rizika</em>. Govori o <strong>brazilizaciji Zapada</strong> — uvjeti rada u zapadnim zemljama postaju sve nalik brazilskima: nestabilnost, neformalna ekonomija, prekarni rad. Ekonomiju takvog društva naziva <strong>političkom ekonomijom nesigurnosti</strong>.</div></div>

    <div class="con scroll-hint">
      <div class="cr"><div class="ck">🌐 Globalni rizici</div><div class="cv">Loše popratne pojave više nisu vidljive (smrad, prljavština) nego NEVIDLJIVE — nenamjeravane posljedice znanstvenog napretka. Svjetsko društvo rizika.</div></div>
      <div class="cr"><div class="ck">💀 Apstraktni rizici</div><div class="cv">Radioaktivnost, klima, virusi. Proizlaze iz sila van kontrole pojedinca. Rijetko se mogu koristiti kategorije krivnje ili odgovornosti.</div></div>
      <div class="cr"><div class="ck">⚖ Demokratski rizici</div><div class="cv">Prijete jednako bogatima i siromašnima! Prije ili kasnije, rizik se kao <strong>bumerang</strong> vraća i onima koji su pokušali profitirati.</div></div>
      <div class="cr"><div class="ck">🗳 Nova politika</div><div class="cv">Političke borbe mijenjaju teme — više nisu socijalna pitanja i oskudica, nego EKOLOŠKA PITANJA i SIGURNOST. Glad više nije glavni problem — tjeskoba i strah jesu.</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">10 · Globalizacija + transnacionalne korporacije</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="box-int"><div class="box-int-lbl">🌍 Globalizacija</div><div class="box-int-txt"><strong>Globalizacija</strong> = proces u kojem cijeli svijet postaje jedan jedinstveni sustav. Cijeli svijet postaje "jedno mjesto" — dolazi do <em>kompresije (sažimanja) svijeta</em>. Ekonomske posljedice: širenje svjetske trgovine, rast transnacionalnih korporacija, međunarodna podjela rada, razvoj novih tehnologija, ekspanzija svjetskog financijskog tržišta.</div></div>

    <div class="con scroll-hint">
      <div class="cr"><div class="ck">🏢 TNK — djeluju globalno</div><div class="cv"><strong>Transnacionalne korporacije</strong> djeluju u 2+ zemalja. Maksimalno iskorištavaju komparativne prednosti (troškovi, plaće, porezi). Geografski fleksibilne.</div></div>
      <div class="cr"><div class="ck">💸 Interni promet</div><div class="cv">Financijski promet i razmjena proizvoda <strong>VEĆI su unutar korporacije</strong> nego između korporacije i privrede zemlje u kojoj se nalazi! Korporacija kao zatvoreni ekonomski sustav.</div></div>
      <div class="cr"><div class="ck">🌏 Nova međunarodna podjela rada</div><div class="cv">U razvijenim zemljama koncentriraju se <strong>kapital i stručno znanje</strong>. Siromašne zemlje daju <strong>jeftinu radnu snagu</strong>. Proizvodnja preseljena u Bangladeš, Kinu, Vijetnam.</div></div>
      <div class="cr"><div class="ck">⚡ Globalni utjecaj</div><div class="cv">TNK imaju značajan ekonomski i socijalni utjecaj na svjetskoj razini. Apple, Amazon, Google imaju veći godišnji prihod od BDP-a mnogih država.</div></div>
    </div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">11 · Maturski primjeri</div><span class="read-time">⏱ 3 min</span><div class="sec-line"></div></div>
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 1 — Višestruki izbor</div><div class="mat-ex-type">Marx · Kapitalizam · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Prema Marxu, od kojih se DVIJE komponente sastoji kapitalizam kao ekonomski poredak?</div>
        <div class="mat-ex-opts">
          <div class="mat-ex-opt"><span class="opt-letter">A.</span> Poduzetništvo i inovacija</div>
          <div class="mat-ex-opt correct"><span class="opt-letter">B.</span> Kapital i najamni rad ✓</div>
          <div class="mat-ex-opt"><span class="opt-letter">C.</span> Tržište i država</div>
          <div class="mat-ex-opt"><span class="opt-letter">D.</span> Proizvodnja i potrošnja</div>
        </div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mx1').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mx1"><div class="mat-ex-analysis-title">Zašto B?</div><div class="mat-ex-analysis-txt">Marx: kapitalizam kao ekonomski poredak = KAPITAL (sredstva za proizvodnju u vlasništvu buržoazije) + NAJAMNI RAD (radnici prodaju svoju radnu snagu). Iz ovoga proizlazi da je kapitalizam KLASNI TIP DRUŠTVA — klase se određuju prema odnosu prema ekonomskim dobrima.</div></div>
      </div>
    </div>
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 2 — Višestruki izbor</div><div class="mat-ex-type">Castells · Rad · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Castells razlikuje generički i samoprogramirajući rad. Što karakterizira SAMOPROGRAMIRAJUĆI rad?</div>
        <div class="mat-ex-opts">
          <div class="mat-ex-opt"><span class="opt-letter">A.</span> Lako ga je zamijeniti strojevima</div>
          <div class="mat-ex-opt"><span class="opt-letter">B.</span> Radnik prihvaća zadane smjernice bez pitanja</div>
          <div class="mat-ex-opt correct"><span class="opt-letter">C.</span> Radnik je obrazovan i sposoban sam postići višu razinu obrazovanja ✓</div>
          <div class="mat-ex-opt"><span class="opt-letter">D.</span> Manualni rad u tvornicama</div>
        </div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mx2').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mx2"><div class="mat-ex-analysis-title">Generički vs samoprogramirajući:</div><div class="mat-ex-analysis-txt"><strong>Generički rad</strong> = lako zamjenjiv, radnik samo prihvaća smjernice. <strong>Samoprogramirajući rad</strong> = obrazovan radnik koji može sam postići još višu razinu. Vještine brzo zastarijevaju, pa mora sam održavati korak. Budućnost tržišta rada.</div></div>
      </div>
    </div>
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer 3 — Kratki odgovor</div><div class="mat-ex-type">Beck · Društvo rizika · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">Ulrich Beck tvrdi da su rizici u suvremenom društvu "DEMOKRATSKI". Što to znači?</div>
        <div style="font-family:var(--mono);font-size:11px;color:var(--amber-l);padding:8px 14px;background:var(--dim-am);border:1px solid var(--bd-am);border-radius:var(--r2);display:inline-block;margin-bottom:12px">Rizici prijete jednako bogatima i siromašnima — vraćaju se kao bumerang i onima koji su profitirali.</div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('mx3').classList.add('show')">Prikaži analizu →</button>
        <div class="mat-ex-analysis" id="mx3"><div class="mat-ex-analysis-title">Logika:</div><div class="mat-ex-analysis-txt">Tradicionalni rizici pogađaju siromašne (glad, bolest, loši radni uvjeti). Moderni rizici (Beck) su DEMOKRATSKI — klimatske promjene, radijacija, pandemije pogađaju SVE. Nitko nije imun. Bogati se ne mogu "zaštititi" od globalnih rizika — njihovo zagađenje se vraća kao bumerang.</div></div>
      </div>
    </div>

    <div class="print-header"><h1>Maturiraj.hr — Sociologija S11</h1><p>Rad i ekonomija · Zapamti u 30 sekundi</p></div>
    <div class="box-20" id="zapamti-box">
      <div class="b20-lbl" style="display:flex;justify-content:space-between;align-items:center"><span>⚡ Zapamti u 30 sekundi</span><button class="print-btn no-print" onclick="printZapamti()">🖨 Isprintaj</button></div>
      <ul class="b20-list">
        <li class="b20-item"><span class="b20-dot"></span><strong>Industrijska revolucija</strong>: 1760, Engleska, zamjena rada strojem, prijelaz stanovništva iz poljoprivrede u industriju</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Podjela rada</strong>: društvena (sektori) vs tehnička (zadaci u proizvodnji) · povećava proizvodnost, smanjuje nadnice</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Marx — kapitalizam</strong>: kapital + najamni rad → klasni tip društva (buržoazija vs proletarijat)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>3 faze kapitalizma</strong>: obiteljski (Rockefeller) → menadžerski → institucionalni (korporacije vlasnici)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Bell</strong>: postindustrijsko društvo (usluge + teorijsko znanje) · <strong>Castells</strong>: informacijsko (= info. kapitalizam)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Castells</strong>: generički (zamjenjiv) vs samoprogramirajući rad (obrazovan, ažuran)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Tejlorizam</strong>: znanstveno upravljanje, podjela rada, individualizam · <strong>Fordizam</strong>: tekuća vrpca, masovna proizvodnja · <strong>Postfordizam</strong>: fleksibilnost, kvaliteta</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Marx — otuđenost</strong>: od procesa, proizvoda, drugih radnika, sebe samoga</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Blauner</strong>: 4 dimenzije (bespomoćnost, besmislenost, izolacija, samootuđenje) · NAJVIŠA otuđenost na tekućoj vrpci (U-krivulja)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Goldthorpe/Lockwood</strong>: 3 orijentacije — instrumentalna (novac) · birokratska (karijera, bijeli ovratnici) · solidaristička (grupa)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Beck</strong>: društvo rizika, brazilizacija Zapada, rizici su globalni, apstraktni, DEMOKRATSKI (bumerang)</li>
        <li class="b20-item"><span class="b20-dot"></span><strong>Globalizacija</strong>: TNK · nova međunarodna podjela rada (kapital na Sjeveru, rad na Jugu)</li>
      </ul>
    </div>

    <a href="/discere/sociologija" target="_blank" rel="noopener" class="discere-banner">
      <div class="discere-logo">D</div>
      <div class="discere-body"><div class="discere-tag">⭐ Discere</div><div class="discere-title">Maturalni zadaci o radu i ekonomiji (2010.–2025.)</div><div class="discere-sub">Marx · Bell · Castells · tejlorizam · fordizam · Beck · globalizacija</div></div>
      <span class="discere-cta">Vježbaj →</span>
    </a>
    
    <div class="auth-box">
      <div class="auth-ico">🇭🇷</div>
      <div class="auth-body">
        <div class="auth-ttl">Usklađeno s NCVVO katalogom · Potpodručje 3.1 i 3.3: <em>Rad, ekonomija i društvene institucije</em></div>
        <div class="auth-txt">Sadržaj ove skripte prati službeni <strong>Ispitni katalog za državnu maturu — Sociologija</strong> koji izdaje Nacionalni centar za vanjsko vrednovanje obrazovanja.</div>
        <div class="auth-links">
          <a href="https://www.ncvvo.hr/ispitni-katalozi-za-drzavnu-maturu-2026-2027/" target="_blank" rel="noopener noreferrer" class="auth-link" onclick="track('ext_link_click',{target:'ncvvo_katalozi'},'engagement')">Svi katalozi 2026/2027 →</a>
          <a href="https://www.ncvvo.hr/wp-content/uploads/2026/09/SOC-2027.pdf" target="_blank" rel="noopener noreferrer" class="auth-link" onclick="track('ext_link_click',{target:'ncvvo_soc_pdf'},'engagement')">Sociologija · PDF →</a>
        </div>
      </div>
    </div>
    <div class="nav-row"><a class="nb" href="#" onclick="history.back();return false">← S10</a><button class="nb primary" onclick="sw(1)">Perspektive →</button></div>
  </div>

  <!-- TAB 1 · SCENARIJI -->
  
  <!-- TAB 1 · PERSPEKTIVE -->
  <div class="layer" id="l1">
<div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">01 · Kako 3 perspektive gledaju rad i ekonomiju</div><div class="sec-line"></div></div>
    <div class="prose">Rad je <strong>osnovni ljudski odnos</strong> u sociologiji. Je li tvoj posao prilika, eksploatacija, ili tvoj identitet? 3 perspektive.</div>

    <div class="box-key"><div class="box-key-lbl">⚙️ Funkcionalizam</div><div class="box-key-body"><p><strong>Kako gledaju</strong> · Rad = <em>funkcionalna uloga</em> u podjeli rada. Profesije specijalizirane, međuovisne. Organska solidarnost.</p><p><strong>Ključni autori</strong> · <em>Durkheim (podjela rada), Parsons</em></p></div></div>
<div class="box-key"><div class="box-key-lbl">⚡ Konfliktna</div><div class="box-key-body"><p><strong>Kako gledaju</strong> · Rad = <em>otuđenje i eksploatacija</em> (Marx). 4 dimenzije otuđenja. Postfordizam = prekarnost.</p><p><strong>Ključni autori</strong> · <em>Marx (otuđenje), Braverman ("Degradation of Work"), Castells</em></p></div></div>
<div class="box-key"><div class="box-key-lbl">🎭 Interakcionizam</div><div class="box-key-body"><p><strong>Kako gledaju</strong> · Rad = <em>identitet i značenje</em>. „Što radim = tko jesam." Goffman: profesionalni self.</p><p><strong>Ključni autori</strong> · <em>Weber (poziv), Hochschild (emocionalni rad), Goffman</em></p></div></div>

    <div class="box-tip"><div class="bt-ico">💡</div><div class="bt-body"><div class="bt-title">Maturski trick za prepoznavanje</div><div class="bt-txt"><strong>Funk:</strong> „podjela rada", „specijalizacija", „međuovisnost" → Durkheim.<br><strong>Konflikt:</strong> „otuđenje", „eksploatacija", „prekarni rad" → Marx/Braverman.<br><strong>Inter:</strong> „emocionalni rad", „profesionalni self" → Hochschild/Goffman.</div></div></div>

    <div class="sec-hdr"><div class="sec-line"></div><div class="sec-badge">02 · Maturski primjer</div><div class="sec-line"></div></div>
    <div class="mat-ex">
      <div class="mat-ex-hd"><div class="mat-ex-title">📝 Primjer — prepoznaj perspektivu</div><div class="mat-ex-type">S11 perspektiva · 1 bod</div></div>
      <div class="mat-ex-body">
        <div class="mat-ex-q">„Radnica u call centru mora glumiti veselje 8 sati dnevno bez obzira na svoje emocije — to je oblik rada koji se plaća." Koji pojam?</div>
        <button class="mat-ex-reveal" onclick="this.style.display='none';document.getElementById('persp-s11-mat').classList.add('show')">Prikaži odgovor →</button>
        <div class="mat-ex-analysis" id="persp-s11-mat"><div class="mat-ex-analysis-title">Odgovor:</div><div class="mat-ex-analysis-txt">Emocionalni rad (Hochschild) — interakcionistički pristup. Blizak Marxovom otuđenju (od emocija), ali fokus na mikro-razinu.</div></div>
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
    <div class="scn-prog"><div class="scn-prog-fill" id="scn-prog-fill" style="width:0%"></div></div>
    <div class="mat-ex"><div class="mat-ex-hd"><div class="mat-ex-title">🔍 Scenarij</div><div class="mat-ex-type" id="scn-counter">1 / 10</div></div><div class="mat-ex-body"><div id="scn-text" style="font-family:var(--serif);font-size:14.5px;color:var(--t1);line-height:1.8;margin-bottom:16px;padding:14px;background:rgba(218,165,32,.04);border-radius:var(--r2);border-left:3px solid var(--amber)"></div><div id="scn-q" class="mat-ex-q"></div><div id="scn-opts" class="sc-opts"></div><div id="scn-fb" class="sc-fb"></div><div style="text-align:center;margin-top:14px"><button id="scn-next" onclick="scnNext()" class="mat-ex-reveal" style="display:none">Sljedeći →</button></div><div id="scn-score" style="display:none"></div></div></div>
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
      <div class="drill-hd"><div class="drill-lvl">⚡ RAD DRILL</div><div style="display:flex;gap:8px;align-items:center"><div class="drill-timer" id="drill-timer">0:00</div><span class="drill-wrong-badge" id="drill-wrong-badge" style="display:none">0 ✗</span><div id="drill-prog">1 / 18</div></div></div>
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
    <div class="slbl">Provjera znanja — 18 pitanja</div>
    <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap"><button class="fc-btn" onclick="shuffleQuiz()">🔀 Promiješaj</button><button class="fc-btn" onclick="restartQuiz()">🔄 Resetiraj</button></div>
    <div style="background:var(--card);border:1px solid var(--bdm);border-radius:var(--r3);padding:14px 18px;margin-bottom:16px"><div style="font-family:var(--display);font-size:9px;font-weight:600;letter-spacing:2px;color:var(--amber);text-transform:uppercase;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center"><span>📈 Povijest rezultata</span><span onclick="clearHistory()" style="font-family:var(--mono);font-size:9px;color:var(--t3);cursor:pointer;padding:2px 8px;border:1px solid var(--bd);border-radius:3px">Obriši</span></div><div id="qh-body"><div style="font-family:var(--serif);font-size:12px;color:var(--t3);font-style:italic" id="qh-empty">Još nema rezultata.</div></div></div>
    <div class="quiz-prog-label"><span id="quiz-prog-txt">0 / 18 odgovoreno</span></div>
    <div class="quiz-prog-bar"><div class="quiz-prog-fill" id="quiz-prog-fill" style="width:0%"></div></div>
    <div id="quiz-container"></div>
    <div class="score-box" id="score"><div class="score-num" id="snum">0/0</div><div class="score-lbl" id="slbl2">Rezultat</div><div class="score-btns"><button class="nb primary" onclick="restartQuiz()">🔄 Ponovi</button><button class="nb" id="retry-btn" onclick="startRetry()" style="display:none">🎯 Ponovi pogrešne</button></div></div>
    <div class="discere-mini"><div style="width:24px;height:24px;border-radius:6px;background:linear-gradient(135deg,#DAA520,#f5d170);display:flex;align-items:center;justify-content:center;font-family:var(--display);font-size:12px;font-weight:900;color:#120900;flex-shrink:0">D</div><span>Više zadataka? <strong>Discere</strong> ima sve o radu i ekonomiji.</span><a href="/discere/sociologija" target="_blank" rel="noopener">Otvori →</a></div>
    <div class="nav-row"><button class="nb" onclick="sw(5)">← Poveži</button><button class="nb primary" onclick="sw(7)">Checkpoint →</button></div>
  </div>

  <!-- TAB 6 · CHECKPOINT -->
  <div class="layer" id="l7">
    <div class="slbl">Checkpoint — označi što si svladao/la</div>
    <div class="cp-wrap">
      <div class="cp-hd"><div class="cp-title">✅ Kontrolna lista — S11</div><div style="display:flex;gap:8px;align-items:center"><button class="cp-reset" onclick="cpResetAll()">Resetiraj</button><div class="cp-pct" id="cp-pct">0%</div></div></div>
      <div class="cp-body">
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem industrijsku revoluciju (1760, Engleska) i industrijalizam</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam 2 vrste podjele rada (društvena vs tehnička)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem Marxovu analizu kapitalizma (kapital + najamni rad → klasni tip)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam 3 faze razvoja kapitalizma (obiteljski, menadžerski, institucionalni)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razlikujem industrijsko, postindustrijsko (Bell) i informacijsko (Castells) društvo</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam Castellsov generički vs samoprogramirajući rad</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem tejlorizam, fordizam, postfordizam</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam 4 Marxove i 4 Blaunerove dimenzije otuđenosti</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem 3 orijentacije prema radu (instrumentalna, birokratska, solidaristička)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Znam Beckovo društvo rizika (demokratski rizici, bumerang, brazilizacija)</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Razumijem globalizaciju i transnacionalne korporacije</div></div>
        <div class="cp-item" onclick="cpToggle(this)"><div class="cp-check">✓</div><div class="cp-label">Riješio/la kviz s 80%+ točnosti</div></div>
      </div>
      <div class="cp-footer"><span class="cp-footer-txt" id="cp-footer-txt">0 / 12 završeno</span><div class="cp-bar"><div class="cp-bar-fill" id="cp-bar-fill" style="width:0%"></div></div></div>
    </div>
    <div class="nav-row"><button class="nb" onclick="sw(6)">← Kviz</button><button class="nb primary" onclick="parent.postMessage({tip:'soc-poglavlje',id:'poglavlje-01',tab:8},'*')">Pojmovnik u S01 →</button></div>
  </div>

  </div></main></div>
<div class="session-summary" id="session-summary"><div class="ss-title">🎉 Poglavlje završeno!</div><div class="ss-grid" id="ss-grid"></div><button class="nb primary" onclick="document.getElementById('session-summary').classList.remove('show')">Nastavi →</button></div>
<button class="scroll-top" id="scroll-top" onclick="window.scrollTo({top:0,behavior:'smooth'})">↑</button>
<script>
var LS_PREFIX='soc_s11_';
function lsSave(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function lsLoad(k,d){try{var v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t}}
function beep(f,d,v,t){try{var c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=f;o.type=t||'sine';g.gain.setValueAtTime(v||0.08,c.currentTime);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+d);o.start(c.currentTime);o.stop(c.currentTime+d)}catch(e){}}
function soundOk(){beep(660,.1,.08);setTimeout(function(){beep(880,.14,.07)},110)}
function soundNg(){beep(200,.18,.08,'sawtooth')}
function soundDone(){[440,550,660,880].forEach(function(f,i){setTimeout(function(){beep(f,.18,.07)},i*90)})}
function toggleSidebar(){document.getElementById('sidebar').classList.toggle('mobile-open');document.getElementById('overlay').classList.toggle('show')}
function closeSidebar(){document.getElementById('sidebar').classList.remove('mobile-open');document.getElementById('overlay').classList.remove('show')}
function confetti(){for(var i=0;i<40;i++){var el=document.createElement('div');el.className='confetti-piece';el.style.left=Math.random()*100+'vw';el.style.background=['#DAA520','#F0C040','#27AE60','#9B59B6','#E74C3C','#2980B9'][Math.floor(Math.random()*6)];el.style.width=el.style.height=Math.random()*8+4+'px';el.style.borderRadius=Math.random()>.5?'50%':'2px';el.style.animationDuration=Math.random()*2+2+'s';el.style.animationDelay=Math.random()*.5+'s';document.body.appendChild(el);setTimeout(function(){el.remove()},4500)}}
function sw(n){document.querySelectorAll('.tab').forEach(function(t,i){t.classList.toggle('on',i===n)});document.querySelectorAll('.layer').forEach(function(l,i){l.classList.toggle('on',i===n)});window.scrollTo({top:0,behavior:'smooth'});scrollTabIntoView(n);if(n===2&&!scnInit)initScenarios();if(n===3&&!fcInitDone){fcRender();fcInitDone=true;}if(n===4)drillInit();if(n===5)matchInit();if(n===6&&!quizRendered){renderQuiz();quizRendered=true;loadHistory();}if(n===7)loadCheckpoints();}
function showSvgTt(e,title,body){var tt=document.getElementById('svg-tooltip');if(!tt)return;document.getElementById('svg-tt-title').textContent=title;document.getElementById('svg-tt-body').innerHTML=body;tt.classList.add('show');var x=e.clientX+12,y=e.clientY+12;if(x+290>window.innerWidth)x=e.clientX-300;if(y+160>window.innerHeight)y=e.clientY-160;tt.style.left=x+'px';tt.style.top=y+'px';}
function hideSvgTt(){var tt=document.getElementById('svg-tooltip');if(tt)tt.classList.remove('show');}
function fcFlipBack(){document.querySelectorAll('.fc').forEach(function(f){f.classList.remove('flipped')});}
function updateScnProg(idx,total){var el=document.getElementById('scn-prog-fill');if(el)el.style.width=Math.round((idx/total)*100)+'%';}
var matchTimerInt=null,matchSeconds=0;
function matchTimerStart(){clearInterval(matchTimerInt);matchSeconds=0;var el=document.getElementById('match-timer');if(el)el.textContent='0:00';matchTimerInt=setInterval(function(){matchSeconds++;var m=Math.floor(matchSeconds/60),s=matchSeconds%60;var el=document.getElementById('match-timer');if(el)el.textContent=m+':'+(s<10?'0':'')+s;},1000);}
function matchTimerStop(){clearInterval(matchTimerInt);}
function updateDrillWrongBadge(){var el=document.getElementById('drill-wrong-badge');if(!el)return;if(drillWrongQ.length>0){el.style.display='inline-flex';el.textContent=drillWrongQ.length+' \\u2717';}else el.style.display='none';}
function checkSessionComplete(){var done=Object.keys(tabCompleted).filter(function(k){return tabCompleted[k];}).length;if(done<6)return;var ss=document.getElementById('session-summary');if(!ss||ss.classList.contains('show'))return;var quizH=lsLoad(LS_PREFIX+'history',[]);var bestQuiz=quizH.length?quizH.reduce(function(a,b){return b.pct>a.pct?b:a},quizH[0]):null;var drillB=lsLoad(LS_PREFIX+'drill_best',null);var cpDone=document.querySelectorAll('.cp-item.done').length,cpTotal=document.querySelectorAll('.cp-item').length;var grid=document.getElementById('ss-grid');if(grid)grid.innerHTML='<div class="ss-stat"><div class="ss-num">'+(bestQuiz?bestQuiz.score+'/'+bestQuiz.total:'--')+'</div><div class="ss-lbl">Kviz (best)</div></div><div class="ss-stat"><div class="ss-num">'+(drillB?drillB.time:'--')+'</div><div class="ss-lbl">Drill (best)</div></div><div class="ss-stat"><div class="ss-num">'+cpDone+'/'+cpTotal+'</div><div class="ss-lbl">Checkpoint</div></div>';ss.classList.add('show');confetti();soundDone();}

var SCENARIOS=[
  {text:'Uoci 2. svjetskog rata, Ford automobil kompanija je vodjena od strane Henryja Forda i njegovog sina. Sva kljucna odluka prolazi kroz obitelj. Ford licno posjecuje tvornice, razgovara s radnicima i financira zdravstvenu skrb za njihove obitelji.',q:'Koju fazu razvoja kapitalizma opisuje ovaj primjer?',opts:['Obiteljski kapitalizam','Menadzerski kapitalizam','Institucionalni kapitalizam','Postfordizam'],ok:0,fb:'Obiteljski kapitalizam (19. i pocetak 20. st.): najvece tvrtke vode clanovi jedne obitelji (Ford, Rockefeller, Agnelli-FIAT). Paternalisticki odnos \\u2014 vlasnici skrbe za zaposlene.'},
  {text:'U tvornici automobila, svaki radnik cijeli dan obavlja jedan jedini zadatak \\u2014 npr. samo stavlja vijke. Rad je precizno izmjeren u vremenu, radnici se nagradjuju po kolicini rada, a komunikacija medu njima je minimalizirana.',q:'Koji model organizacije rada opisuje ovaj primjer?',opts:['Humani odnosi','Postfordizam','Tejlorizam','Solidaristicka orijentacija'],ok:2,fb:'Tejlorizam (F. Taylor): znanstveno upravljanje. Detaljna podjela rada na minimalne zadatke, mjerenje izvedbe, motivacija placom, individualizam. Temelj fordisticke proizvodnje.'},
  {text:'Marko radi na tekucoj vrpci u tvornici. Radi isti pokret 1000 puta dnevno. Ne zna ni sto se dogadja prije ni poslije u procesu. Nema kontakta s kolegama. Kad dodje kuci, samo gleda TV \\u2014 iscrpljen je i nema energije.',q:'Koji Marxov pojam najbolje opisuje Markovo stanje?',opts:['Klasna borba','Otudjenost','Samoprogramirajuci rad','Birokratska orijentacija'],ok:1,fb:'Marxova otudjenost: radnik u kapitalizmu otudjen je od (1) procesa rada, (2) proizvoda, (3) drugih radnika, (4) sebe samoga. Rezultat: dosada, apatija, frustracija.'},
  {text:'Nakon 1970-ih tvornica Toyota razvija nov model: radnici rotiraju zadatke, daju prijedloge za poboljsanja, fleksibilnost proizvodnje za razlicite modele automobila. Ne prave samo jednu stvar nego raznolike varijante.',q:'Koji model organizacije rada opisuje Toyotin pristup?',opts:['Fordizam','Tejlorizam','Postfordizam','Obiteljski kapitalizam'],ok:2,fb:'Postfordizam: nakon 1970-ih. Usmjeren na kvalitetu, raznolikost, inovativnost. Veca fleksibilnost radnika, decentraliziran menadzment, kooperativni sindikati.'},
  {text:'Danielov posao je software engineer. Konstantno mora uciti nove tehnologije, jer ono sto je znao prije 3 godine vise nije relevantno. Ulaze u online tecajeve i certifikate. Njegove vjestine stalno evoluiraju.',q:'Koji Castellsov pojam opisuje Danielov rad?',opts:['Genericki rad','Samoprogramirajuci rad','Instrumentalna orijentacija','Tejlorizam'],ok:1,fb:'Samoprogramirajuci rad (Castells): radnik je obrazovan i sposoban sam postici jos visu razinu obrazovanja. Vjestine zastarijevaju brzo, pa radnik mora sam odrzavati korak s vremenom.'},
  {text:'Marija radi u tvornici kao blagajnica. Njen rad je lako zamijeniti samoposluznim kasa-automatom. Ne treba veliko obrazovanje, samo prihvaca zadane smjernice.',q:'Koji tip rada (Castells) obavlja Marija?',opts:['Samoprogramirajuci','Genericki','Solidaristicki','Birokratski'],ok:1,fb:'Genericki rad (Castells): lako ga je zamijeniti strojevima. Radnik samo prihvaca zadane smjernice i stoga je zamjenjiv. Najugrozeniji na trzistu rada u informacijskoj ekonomiji.'},
  {text:'Klima se mijenja. Temperature rastu i u bogatim i u siromasnim zemljama. Paris je u 2019. imao 46°C. Poplave u Njemackoj. Svi su pogodjeni \\u2014 i milijarderi u Kaliforniji gore i siromasni u Bangladesu.',q:'Koji je Beckov pojam koji opisuje ovaj fenomen?',opts:['Sekularizacija','Demokratski rizici','Fordizam','Gentrifikacija'],ok:1,fb:'Beck \\u2014 demokratski rizici: u drustvu rizika, rizici (klimatske promjene, radijacija, pandemije) prijete jednako bogatima i siromasnima. Rizik se kao bumerang vraca i onima koji su pokusali profitirati.'},
  {text:'Ivana radi u banci. Ima karijeru, napreduje, osjeca moralnu obavezu prema poslodavcu. Njezin posao joj je centar zivota, a drustveni status dolazi iz zvanja.',q:'Koju orijentaciju prema radu (Goldthorpe/Lockwood) Ivana ima?',opts:['Instrumentalna','Birokratska','Solidaristicka','Genericka'],ok:1,fb:'Birokratska orijentacija: radnik pruza usluge u zamjenu za karijeru, osjeca moralnu obavezu prema organizaciji, karijera = sredisnji zivotni interes. Tipicno za bijele ovratnike (uredski radnici, menadzeri, sluzbenici).'},
  {text:'Luka radi u tvornici 8 sati dnevno. Posao ga zamara ali prihvaca ga jer mu treba novac. Cim izadje iz tvornice, zaboravlja na rad. Slobodno vrijeme i rad drzi strogo odvojenima \\u2014 za njega je rad samo nacin da zaradi za zivot.',q:'Koju orijentaciju prema radu opisuje ovaj primjer?',opts:['Solidaristicka','Instrumentalna','Birokratska','Samoprogramirajuca'],ok:1,fb:'Instrumentalna orijentacija: rad = izvor prihoda. Proracunato ukljucen u organizaciju. Rad NIJE sredisnji zivotni interes. Slobodno i radno vrijeme strogo odvojeni. \\"Radim da bih zivio.\\"'},
  {text:'Apple dizajnira iPhone u Kaliforniji, ali ga sastavlja u Kini gdje je radna snaga jeftinija. Prihodi su u Irskoj (porezne povlastice), dok se marketing radi u New Yorku.',q:'Koji sociolo\\u0161ki pojam opisuje Appleovu organizaciju?',opts:['Obiteljski kapitalizam','Menadzerski kapitalizam','Transnacionalna korporacija','Tejlorizam'],ok:2,fb:'Transnacionalna korporacija (TNK): djeluje u 2+ zemalja, iskori\\u0161tava komparativne prednosti (troskovi, porezi, plate). Uzrokuje novu medjunarodnu podjelu rada \\u2014 kapital na Sjeveru, rad na Jugu.'}
];
var scnIdx=0,scnInit=false,scnScore=0;
function initScenarios(){scnInit=true;scnIdx=0;scnScore=0;shuffle(SCENARIOS);showScenario();}
function showScenario(){if(scnIdx>=SCENARIOS.length){document.getElementById('scn-text').innerHTML='';document.getElementById('scn-q').textContent='';document.getElementById('scn-opts').innerHTML='';var fb=document.getElementById('scn-fb');fb.className='sc-fb';fb.style.display='none';document.getElementById('scn-next').style.display='none';document.getElementById('scn-counter').textContent='Gotovo';var pct=Math.round(scnScore/SCENARIOS.length*100);var el=document.getElementById('scn-score');el.style.display='block';el.innerHTML='<div style="background:var(--dim-am);border:1px solid var(--bd-am);border-radius:var(--r3);padding:20px;text-align:center"><div style="font-family:var(--display);font-size:40px;font-weight:900;background:linear-gradient(135deg,var(--amber-l),var(--honey));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">'+scnScore+'/'+SCENARIOS.length+'</div><div style="font-family:var(--serif);font-size:14px;color:var(--t2);margin-top:8px">'+(pct>=80?'Odlicno!':pct>=50?'Dobro \\u2014 ponovi.':'Vrati se na Gradivo.')+'</div><button class="fc-btn" onclick="scnScore=0;scnIdx=0;document.getElementById(\\'scn-score\\').style.display=\\'none\\';initScenarios()" style="margin-top:12px;padding:8px 20px">Ponovi</button></div>';if(pct===100)confetti();soundDone();markTab(2);return;}
var s=SCENARIOS[scnIdx];document.getElementById('scn-text').textContent=s.text;document.getElementById('scn-q').textContent=s.q;var fb=document.getElementById('scn-fb');fb.className='sc-fb';fb.style.display='none';fb.textContent='';document.getElementById('scn-next').style.display='none';document.getElementById('scn-counter').textContent=(scnIdx+1)+' / '+SCENARIOS.length;updateScnProg(scnIdx,SCENARIOS.length);var el=document.getElementById('scn-score');if(el)el.style.display='none';var h='';s.opts.forEach(function(o,i){h+='<button class="sc-opt" onclick="scnAns('+i+','+s.ok+')">'+o+'</button>';});document.getElementById('scn-opts').innerHTML=h;}
function scnAns(pick,ok){document.querySelectorAll('.sc-opt').forEach(function(b,i){b.classList.add('dis');if(i===ok)b.classList.add('ok');if(i===pick&&i!==ok)b.classList.add('ng');});var fb=document.getElementById('scn-fb');if(pick===ok){fb.className='sc-fb ok';fb.textContent='Tocno! '+SCENARIOS[scnIdx].fb;scnScore++;soundOk();}else{fb.className='sc-fb ng';fb.textContent='Netocno. '+SCENARIOS[scnIdx].fb;soundNg();}document.getElementById('scn-next').style.display='inline-block';}
function scnNext(){scnIdx++;showScenario();}

var FC_DATA=[
  {e:'🏭',term:'Industrijska revolucija',def:'Engleska 1760. do polovice 19. st. Zamjena ljudskog rada strojem, masovna proizvodnja, prijelaz iz poljoprivrede u industriju.',author:'Historija'},
  {e:'⚙',term:'Industrijalizam',def:'Nove metode organizacije proizvodnje (19. st.): podjela rada na specijalizirane zadatke, koncentracija u velikim tvornicama, menadzeri.',author:'Sociologija rada'},
  {e:'✂',term:'Podjela rada (2 vrste)',def:'Drustvena (podjela na sektore: poljoprivreda, industrija, usluge) \\u2022 Tehnicka/industrijska (konkretna podjela zadataka u proizvodnji).',author:'Durkheim/Marx'},
  {e:'💰',term:'Kapitalizam',def:'Ekonomski poredak temeljen na slobodnom trzistu i privatnom vlasnistvu. Marx: kapital + najamni rad \\u2192 klasni tip drustva.',author:'Marx'},
  {e:'👨‍👩‍👧',term:'Obiteljski kapitalizam',def:'19. i pocetak 20. st. Tvrtke vode clanovi jedne obitelji (Rockefeller, Ford, Agnelli). Paternalisticki odnos.',author:'Faze kapitalizma'},
  {e:'📊',term:'Menadzerski kapitalizam',def:'Menadzeri upravljaju tvrtkama i potiskuju vlasnike. Interes tvrtke vazniji od interesa obitelji. 20. st.',author:'Faze kapitalizma'},
  {e:'🏢',term:'Institucionalni kapitalizam',def:'Korporacije (ne pojedinci) vlasnici su dionica u drugim tvrtkama. Danas sve cesce. Mreza medjukorporacijskih veza.',author:'Faze kapitalizma'},
  {e:'🧠',term:'Postindustrijsko drustvo',def:'Daniel Bell (1970-e): prijelaz s proizvodnje dobara na uslugnu ekonomiju. Teorijsko znanje = resurs. Strucnjaci.',author:'Daniel Bell'},
  {e:'💻',term:'Informacijsko drustvo',def:'Manuel Castells: zamjena za postindustrijsko. Informacija = resurs. Mreze = struktura. Informacijski kapitalizam.',author:'Manuel Castells'},
  {e:'🔁',term:'Genericki rad',def:'Castells: rad koji je lako zamijeniti strojevima. Radnik samo prihvaca zadane smjernice. Zamjenjiv.',author:'Manuel Castells'},
  {e:'🎓',term:'Samoprogramirajuci rad',def:'Castells: radnik je obrazovan i sposoban sam postici jos visu razinu obrazovanja. Vjestine brzo zastarijevaju.',author:'Manuel Castells'},
  {e:'⚡',term:'Tejlorizam',def:'F. Taylor: znanstveno upravljanje. Detaljna podjela rada, mjerenje izvedbe, motivacija placom, individualizam.',author:'F. Taylor'},
  {e:'🚗',term:'Fordizam',def:'H. Ford: masovna proizvodnja standardiziranih proizvoda. Tekuca vrpca. Visoke place radnicima.',author:'Henry Ford'},
  {e:'🌀',term:'Postfordizam',def:'Nakon 1970-ih. Kvaliteta, raznolikost, inovativnost. Fleksibilnost radnika, decentralizirani menadzment.',author:'Organizacija rada'},
  {e:'💔',term:'Marxova otudjenost',def:'Radnik otudjen od: (1) procesa rada, (2) proizvoda, (3) drugih radnika, (4) sebe samoga. Dosada, apatija, frustracija.',author:'Karl Marx'},
  {e:'📉',term:'Blauner — 4 dimenzije otudjenosti',def:'Bespomocnost \\u2022 besmislenost \\u2022 izolacija \\u2022 samootudjenje. Najvisa otudjenost na tekucoj vrpci (U-krivulja).',author:'Robert Blauner'},
  {e:'⚠',term:'Drustvo rizika',def:'Ulrich Beck: suvremeno drustvo. Demokratski rizici (bumerang), brazilizacija Zapada, politicka ekonomija nesigurnosti.',author:'Ulrich Beck'},
  {e:'🌍',term:'Globalizacija + TNK',def:'Globalizacija: svijet postaje jedan sustav. TNK djeluju u 2+ zemalja. Nova medjunarodna podjela rada.',author:'Sociologija ekonomije'}
];
var fcKnew=0,fcDidnt=0,fcRated={},fcPool=[],fcInitDone=false;
function fcRender(pool){var p=pool||FC_DATA;fcPool=p;fcRated={};fcKnew=0;fcDidnt=0;document.getElementById('fc-knew-n').textContent='0';document.getElementById('fc-didnt-n').textContent='0';document.getElementById('fc-remaining').textContent='/ '+p.length;document.getElementById('fc-done').classList.remove('show');var c=document.getElementById('fc-container');c.innerHTML='';p.forEach(function(f,i){c.innerHTML+='<div class="fc" id="fc-'+i+'" onclick="this.classList.toggle(\\'flipped\\')"><div class="fc-inner"><div class="fc-front"><div class="fc-emoji">'+f.e+'</div><div class="fc-term">'+f.term+'</div><div class="fc-hint">Klikni za odgovor</div></div><div class="fc-back"><div class="fc-def">'+f.def+'</div><div class="fc-author">'+f.author+'</div><div class="fc-rate-row"><button class="fc-rate knew" onclick="event.stopPropagation();fcRate('+i+',true)">Znao/la</button><button class="fc-rate didnt" onclick="event.stopPropagation();fcRate('+i+',false)">Ne znam</button></div></div></div></div>';});}
function fcRate(idx,knew){if(fcRated[idx]!==undefined)return;fcRated[idx]=knew;if(knew)fcKnew++;else fcDidnt++;document.getElementById('fc-knew-n').textContent=fcKnew;document.getElementById('fc-didnt-n').textContent=fcDidnt;document.querySelectorAll('#fc-'+idx+' .fc-rate').forEach(function(b){b.classList.add('rated')});if(knew){document.getElementById('fc-'+idx).style.borderColor='rgba(39,174,96,.3)';soundOk();}else{document.getElementById('fc-'+idx).style.borderColor='rgba(192,57,43,.3)';soundNg();}if(fcKnew+fcDidnt>=fcPool.length){var pct=Math.round(fcKnew/fcPool.length*100);document.getElementById('fc-done-num').textContent=fcKnew+'/'+fcPool.length;document.getElementById('fc-done-txt').textContent=pct>=80?'Odlicno!':pct>=50?'Ponovi neznane.':'Vrati se na gradivo.';document.getElementById('fc-done').classList.add('show');if(pct===100)confetti();soundDone();markTab(3);}}
function fcShuffle(){var p=FC_DATA.slice();shuffle(p);fcRender(p);}
function fcReset(){var u=[];fcPool.forEach(function(f,i){if(fcRated[i]===false)u.push(f)});if(u.length>0){shuffle(u);fcRender(u);}else fcRender(fcPool);}
function fcShowAll(){document.querySelectorAll('.fc').forEach(function(f){f.classList.add('flipped')});}

var DRILL=[
  {q:"Industrijska revolucija zapocela =",opts:["Njemacka 1800","Engleska 1760","Francuska 1789","SAD 1850"],ok:1,fb:"Engleska, oko 1760. Trajala do polovice 19. st. Prijelaz iz poljoprivrede u industriju, zamjena ljudskog rada strojem."},
  {q:"Marx \\u2014 2 komponente kapitalizma =",opts:["Tvornice i banke","Kapital + najamni rad","Inovacija i poduzetnistvo","Drzava i trziste"],ok:1,fb:"Kapital (sredstva za proizvodnju, vlasnici = burzoazija) + najamni rad (radnici prodaju radnu snagu). Rezultat: klasni tip drustva."},
  {q:"Obiteljski kapitalizam =",opts:["Mala obrt","Tvrtke vode clanovi jedne obitelji (Rockefeller, Ford)","Korporacije vlasnici","Drustveno vlasnistvo"],ok:1,fb:"Obiteljski kapitalizam (19. i poc. 20. st.): najvece tvrtke vode clanovi jedne obitelji. Paternalisticki odnos."},
  {q:"Menadzerski kapitalizam =",opts:["Obiteljski",">Menadzeri upravljaju i potiskuju vlasnike","Socialisticko planiranje","Transnacionalna korporacija"],ok:1,fb:"Menadzerski kapitalizam (20. st.): profesionalni menadzeri donose odluke umjesto nasljednika osnivaca. Interes tvrtke > interes obitelji."},
  {q:"Institucionalni kapitalizam =",opts:["Drzavna poduzeca","Korporacije vlasnici dionica u drugim tvrtkama","Obiteljski posao","Zadruga"],ok:1,fb:"Institucionalni kapitalizam (danas): korporacije (mirovinski fondovi, investicijske grupe) vlasnici su dionica u drugim tvrtkama. Mreza medjukorporacijskih veza."},
  {q:"Bell \\u2014 postindustrijsko drustvo =",opts:["Informacijsko drustvo","Proizvodnja znanja, uslugna ekonomija, strucnjaci","Kapitalizam + socijalizam","Drustvo rizika"],ok:1,fb:"Bell (1970-e): prijelaz s proizvodnje DOBARA na proizvodnju ZNANJA. Uslugna ekonomija, strucnjaci, teorijsko znanje = izvor inovacija."},
  {q:"Castells \\u2014 informacijsko drustvo =",opts:["Industrijsko drustvo","Postindustrijsko, ali s informacijom kao resursom","Opijum za mase","Gemeinschaft"],ok:1,fb:"Castells predlaze zamjenu za 'postindustrijsko'. Informacija = glavni resurs. Mreze = struktura. SVA informacijska drustva danas su kapitalisticka \\u2192 informacijski kapitalizam."},
  {q:"Castells \\u2014 genericki vs samoprogramirajuci =",opts:["Staro vs novo","Zamjenjiv vs obrazovan-ucljenik","Top-down vs bottom-up","Manualni vs intelektualni"],ok:1,fb:"Genericki rad: lako zamijenjiv strojevima, prihvaca smjernice. Samoprogramirajuci: obrazovan, sposoban sam postici visu razinu znanja. Vjestine brzo zastarijevaju."},
  {q:"Tejlorizam =",opts:["Humani odnosi","Znanstveno upravljanje, podjela rada, individualizam","Masovna proizvodnja","Fleksibilnost"],ok:1,fb:"Tejlorizam (F. Taylor): detaljna podjela rada, mjerenje izvedbe, motivacija placom, individualizam. Predstavlja temelj fordizma."},
  {q:"Fordizam =",opts:["Individualna proizvodnja","Tekuca vrpca + masovna standardizirana proizvodnja","Postfordizam","Genericki rad"],ok:1,fb:"Fordizam (Henry Ford): tekuca vrpca, masovna proizvodnja standardiziranih proizvoda za masovno trziste. Visoke place radnicima."},
  {q:"Postfordizam =",opts:["Fordizam u 1960-ima","Kvaliteta, raznolikost, fleksibilnost (nakon 1970-ih)","Masovna proizvodnja","Tejlorizam"],ok:1,fb:"Postfordizam (nakon 1970-ih): kvaliteta > kvantiteta, raznolikost > standardizacija, fleksibilnost. Funkcionalna + numericka fleksibilnost."},
  {q:"Humani odnosi \\u2014 otkriveno =",opts:["Hawthorne efekt + utjecaj grupe","Tejlorizam","Tekuca vrpca","Samoprogramirajuci rad"],ok:0,fb:"Humani odnosi: Hawthorne efekt (ponasanje se mijenja kad se promatraju) + utjecaj grupe na pojedinca (grupa spontano odredjuje razinu proizvodnosti)."},
  {q:"Marx \\u2014 otudjenost =",opts:["Radnik otudjen od procesa, proizvoda, drugih radnika, sebe","Ekonomska nejednakost","Sekularizacija","Anomija"],ok:0,fb:"Marx: radnik u kapitalizmu otudjen od 4 stvari \\u2014 procesa rada, proizvoda svog rada, drugih radnika, sebe samoga (svojih sposobnosti)."},
  {q:"Blauner \\u2014 najvisa otudjenost na =",opts:["Zanatskoj razini","Strojnoj industrijskoj","Mehaniziranoj (tekuca vrpca)","Automatici"],ok:2,fb:"Blauner (U-krivulja): zanatska \\u2192 niska otudjenost, strojna \\u2192 srednja, mehanizirana (tekuca vrpca) \\u2192 NAJVISA, automatika \\u2192 niska. Paradoks: otudjenost ne raste linearno s tehnologijom."},
  {q:"Goldthorpe/Lockwood \\u2014 3 orijentacije =",opts:["Industrijska, agrarna, usluzna","Instrumentalna, birokratska, solidaristicka","Manualna, intelektualna, mjesovita","Staro, novo, buduce"],ok:1,fb:"Goldthorpe/Lockwood \\u2014 3 orijentacije prema radu: (1) instrumentalna (novac, rad nije sredisnji), (2) birokratska (karijera, bijeli ovratnici), (3) solidaristicka (grupa, rudari/ribari)."},
  {q:"Beck \\u2014 drustvo rizika =",opts:["Industrijsko drustvo","Postmoderno drustvo s globalnim demokratskim rizicima","Kapitalisticko drustvo","Socialisticko drustvo"],ok:1,fb:"Ulrich Beck: drustvo rizika, brazilizacija Zapada. Rizici su globalni, apstraktni, DEMOKRATSKI (pogadjaju sve, bumerang efekt). Politicka ekonomija nesigurnosti."},
  {q:"Transnacionalne korporacije (TNK) =",opts:["Obiteljske tvrtke","Djeluju u 2+ zemalja, maksimiziraju komparativne prednosti","Drzavna poduzeca","Zanatske radnje"],ok:1,fb:"TNK: djeluju u 2+ zemalja. Iskori\\u0161tavaju komparativne prednosti (troskovi, plate, porezi). Geografski fleksibilne. Nova medjunarodna podjela rada."},
  {q:"Bumerang efekt (Beck) =",opts:["Azijski alat","Rizici se vracaju i onima koji su pokusali profitirati","Trgovinski deficit","Hawthorne efekt"],ok:1,fb:"Bumerang efekt: Beckov pojam za demokratske rizike. Bogati ne mogu se zastititi od globalnih rizika \\u2014 njihovo zagadjenje i eksploatacija vraca im se."}
];
var DRILL_MASTER=DRILL.slice();var di=0,dScore=0,dTotal=DRILL.length,dTimerInt=null,dSeconds=0,drillWrongQ=[];
function drillInit(){di=0;dScore=0;dSeconds=0;drillWrongQ=[];DRILL=DRILL_MASTER.slice();dTotal=DRILL.length;document.getElementById('drill-retry-wrong').style.display='none';updateDrillWrongBadge();shuffle(DRILL);clearInterval(dTimerInt);dTimerInt=setInterval(function(){dSeconds++;var m=Math.floor(dSeconds/60),s=dSeconds%60;document.getElementById('drill-timer').textContent=m+':'+(s<10?'0':'')+s},1000);loadDrillBest();drillShow();}
function drillShow(){if(di>=dTotal){clearInterval(dTimerInt);document.getElementById('drill-q').innerHTML='<span style="color:var(--amber-l)">Zavrseno! '+dScore+'/'+dTotal+' za '+document.getElementById('drill-timer').textContent+'</span>';document.getElementById('drill-opts').innerHTML='';document.getElementById('drill-fb').textContent='';document.getElementById('drill-next').style.display='none';saveDrillBest();markTab(4);if(drillWrongQ.length>0)document.getElementById('drill-retry-wrong').style.display='block';soundDone();return;}var d=DRILL[di];document.getElementById('drill-q').textContent=d.q;document.getElementById('drill-fb').textContent='';document.getElementById('drill-fb').className='drill-fb';document.getElementById('drill-next').style.display='none';document.getElementById('drill-prog').textContent=(di+1)+'/'+dTotal;document.getElementById('drill-fill').style.width=Math.round(di/dTotal*100)+'%';var h='';d.opts.forEach(function(o,i){h+='<button class="drill-opt" onclick="drillAns('+i+','+d.ok+')">'+o+'</button>';});document.getElementById('drill-opts').innerHTML=h;}
function drillAns(pick,ok){document.querySelectorAll('.drill-opt').forEach(function(b,i){b.classList.add('dis');if(i===ok)b.classList.add('ok');if(i===pick&&i!==ok)b.classList.add('ng');});var fb=document.getElementById('drill-fb');if(pick===ok){dScore++;fb.textContent=DRILL[di].fb;fb.className='drill-fb ok';soundOk();}else{fb.textContent=DRILL[di].fb;fb.className='drill-fb ng';soundNg();drillWrongQ.push(DRILL[di]);updateDrillWrongBadge();}document.getElementById('drill-next').style.display='inline-block';}
function drillNext(){di++;drillShow();}
function drillRetryWrong(){if(!drillWrongQ.length)return;var wc=drillWrongQ.slice();DRILL_MASTER=wc;DRILL=wc.slice();dTotal=DRILL.length;drillWrongQ=[];di=0;dScore=0;dSeconds=0;document.getElementById('drill-retry-wrong').style.display='none';updateDrillWrongBadge();clearInterval(dTimerInt);dTimerInt=setInterval(function(){dSeconds++;var m=Math.floor(dSeconds/60),s=dSeconds%60;document.getElementById('drill-timer').textContent=m+':'+(s<10?'0':'')+s;},1000);drillShow();}
function loadDrillBest(){var b=lsLoad(LS_PREFIX+'drill_best',null),el=document.getElementById('drill-best');if(b){el.innerHTML='Najbolje: <span>'+b.time+'</span> ('+b.score+'/'+b.total+')';el.style.display='block';}else el.style.display='none';}
function saveDrillBest(){var t=document.getElementById('drill-timer').textContent,b=lsLoad(LS_PREFIX+'drill_best',null);if(!b||dScore>b.score||(dScore===b.score&&dSeconds<b.seconds))lsSave(LS_PREFIX+'drill_best',{time:t,score:dScore,total:dTotal,seconds:dSeconds});loadDrillBest();}

var PAIRS=[
  {id:'m1',left:'Marx \\u2014 kapitalizam',right:'Kapital + najamni rad \\u2192 klasni tip drustva'},
  {id:'m2',left:'Bell',right:'Postindustrijsko drustvo (usluge + znanje)'},
  {id:'m3',left:'Castells',right:'Informacijsko drustvo (info = resurs)'},
  {id:'m4',left:'Tejlorizam',right:'Znanstveno upravljanje, podjela rada, individualizam'},
  {id:'m5',left:'Fordizam',right:'Masovna proizvodnja + tekuca vrpca'},
  {id:'m6',left:'Postfordizam',right:'Kvaliteta, raznolikost, fleksibilnost'},
  {id:'m7',left:'Marxova otudjenost',right:'Radnik otudjen od procesa, proizvoda, drugih, sebe'},
  {id:'m8',left:'Blauner',right:'4 dimenzije otudjenosti + U-krivulja'},
  {id:'m9',left:'Beck',right:'Drustvo rizika, demokratski rizici, bumerang'},
  {id:'m10',left:'Transnacionalne korporacije',right:'Djeluju u 2+ zemalja, komparativne prednosti'}
];
var mSel=null,mMatched=0,mTotal=6,matchDiff=6;
function matchInit(){mSel=null;mMatched=0;var usePairs=PAIRS.slice(0,matchDiff);mTotal=usePairs.length;document.getElementById('mg-sc').textContent='0 / '+mTotal;var cnt=document.getElementById('mg-count');if(cnt)cnt.textContent=mTotal;document.getElementById('mg-fb').textContent='Klikni pojam, pa definiciju.';document.getElementById('mg-reset').style.display='none';var left=usePairs.map(function(p){return{id:p.id,text:p.left}});var right=usePairs.map(function(p){return{id:p.id,text:p.right}});shuffle(left);shuffle(right);var lh='',rh='';left.forEach(function(l){lh+='<button class="match-btn" data-pair="'+l.id+'" data-side="L" onclick="matchClick(this)">'+l.text+'</button>';});right.forEach(function(r){rh+='<button class="match-btn" data-pair="'+r.id+'" data-side="R" onclick="matchClick(this)">'+r.text+'</button>';});document.getElementById('mg-left').innerHTML=lh;document.getElementById('mg-right').innerHTML=rh;matchTimerStart();}
function matchClick(el){if(el.classList.contains('matched'))return;if(!mSel){el.classList.add('sel');mSel=el;return;}if(el.dataset.side===mSel.dataset.side){mSel.classList.remove('sel');el.classList.add('sel');mSel=el;return;}if(el.dataset.pair===mSel.dataset.pair){el.classList.add('matched');mSel.classList.remove('sel');mSel.classList.add('matched');mMatched++;soundOk();document.getElementById('mg-sc').textContent=mMatched+' / '+mTotal;document.getElementById('mg-fb').textContent=mMatched+'/'+mTotal+' spojeno';if(mMatched===mTotal){document.getElementById('mg-fb').textContent='Sve spojeno!';document.getElementById('mg-reset').style.display='block';matchTimerStop();markTab(5);soundDone();confetti();}mSel=null;}else{el.classList.add('wrong');mSel.classList.add('wrong');soundNg();document.getElementById('mg-fb').textContent='Pokusaj ponovo';var a=el,b=mSel;setTimeout(function(){a.classList.remove('wrong');b.classList.remove('sel','wrong');},600);mSel=null;}}
function matchReset(){matchInit();}
function setMatchDiff(n){matchDiff=n;document.querySelectorAll('.mg-diff-btn').forEach(function(b){b.classList.remove('active')});var btn=document.getElementById('md-'+n);if(btn)btn.classList.add('active');matchInit();}

var ALL_Q=[
  {id:'q1',meta:'Marx · Kapitalizam',text:'Prema Marxu, od kojih se DVIJE komponente sastoji kapitalizam kao ekonomski poredak?',opts:[{t:'Poduzetnistvo i inovacija',ok:false},{t:'Kapital i najamni rad',ok:true},{t:'Trziste i drzava',ok:false},{t:'Proizvodnja i potrosnja',ok:false}],c:'Marx: kapital (sredstva za proizvodnju u vlasnistvu burzoazije) + najamni rad (radnici prodaju radnu snagu) \\u2192 klasni tip drustva (burzoazija vs proletarijat).',w:'Kapital + najamni rad = fundamentalna Marxova analiza. Ne poduzetnistvo, ne trziste/drzava.'},
  {id:'q2',meta:'Faze kapitalizma',text:'Koja je znacajka INSTITUCIONALNOG kapitalizma?',opts:[{t:'Tvrtke vode clanovi jedne obitelji',ok:false},{t:'Menadzeri dominiraju odlucivanjem',ok:false},{t:'Korporacije su vlasnici dionica u drugim tvrtkama',ok:true},{t:'Drzavno planiranje',ok:false}],c:'Institucionalni kapitalizam (danas): korporacije (mirovinski fondovi, investicijske grupe, banke) vlasnici su dionica u drugim tvrtkama. Mreza medjukorporacijskih veza presijeca cijele industrije.',w:'Institucionalni = KORPORACIJE vlasnici. Obiteljski = jedna obitelj. Menadzerski = menadzeri dominiraju.'},
  {id:'q3',meta:'Bell',text:'Sto je Bell nazvao &quot;postindustrijskim drustvom&quot;?',opts:[{t:'Drustvo bez industrije',ok:false},{t:'Prijelaz s proizvodnje dobara na uslugnu ekonomiju, teorijsko znanje kao resurs',ok:true},{t:'Informacijsko drustvo',ok:false},{t:'Drustvo rizika',ok:false}],c:'Bell (1970-e): postindustrijsko drustvo = prijelaz s proizvodnje DOBARA na proizvodnju ZNANJA. Uslugna ekonomija, teorijsko znanje, strucnjaci, orijentacija prema buducnosti.',w:'Bell = postindustrijsko (usluge + znanje). Castells je pojam zamijenio informacijskim drustvom.'},
  {id:'q4',meta:'Castells',text:'Castells predlaze zamjenu za &quot;postindustrijsko drustvo&quot;. Koju?',opts:[{t:'Industrijsko drustvo',ok:false},{t:'Informacijsko drustvo',ok:true},{t:'Moderno drustvo',ok:false},{t:'Drustvo rizika',ok:false}],c:'Castells: informacijsko drustvo. Informacija = glavni resurs. Mreze = struktura. &quot;Sva informacijska drustva danas su kapitalisticka&quot; \\u2192 informacijski kapitalizam.',w:'Castells = INFORMACIJSKO drustvo. Nije industrijsko, moderno, rizicno \\u2014 to su drugi pojmovi.'},
  {id:'q5',meta:'Castells · Genericki/Samoprogramirajuci',text:'Sto karakterizira SAMOPROGRAMIRAJUCI rad (Castells)?',opts:[{t:'Lako ga je zamijeniti strojevima',ok:false},{t:'Radnik prihvaca zadane smjernice bez pitanja',ok:false},{t:'Radnik je obrazovan i sposoban sam postici jos visu razinu obrazovanja',ok:true},{t:'Rad u tvornicama',ok:false}],c:'Samoprogramirajuci rad (Castells): radnik je obrazovan i sposoban sam postici jos visu razinu. Vjestine brzo zastarijevaju, pa radnik mora sam odrzavati korak s vremenom. Budu\\u0107nost trzista rada.',w:'Samoprogramirajuci = SAMOUCOV, obrazovan, ažuran. Genericki = zamjenjiv strojevima.'},
  {id:'q6',meta:'Tejlorizam',text:'Sto karakterizira tejlorizam?',opts:[{t:'Masovna proizvodnja na tekucoj vrpci',ok:false},{t:'Detaljna podjela rada, mjerenje izvedbe, motivacija placom, individualizam',ok:true},{t:'Fleksibilnost i kvaliteta',ok:false},{t:'Humani odnosi',ok:false}],c:'Tejlorizam (F. Taylor, znanstveno upravljanje): detaljna podjela rada na minimalne zadatke, mjerenje izvedbe za nalaz najboljeg nacina, motivacija placom po kolicini rada, individualizam (smanjivanje kontakta medju radnicima).',w:'Tejlorizam = znanstveno upravljanje + individualizam. Masovna proizvodnja je fordizam. Fleksibilnost je postfordizam.'},
  {id:'q7',meta:'Fordizam',text:'Koja je glavna karakteristika fordizma?',opts:[{t:'Detaljna podjela rada i mjerenje',ok:false},{t:'Masovna proizvodnja standardiziranih proizvoda + tekuca vrpca',ok:true},{t:'Kvaliteta i raznolikost',ok:false},{t:'Samoprogramirajuci rad',ok:false}],c:'Fordizam (Henry Ford): masovna proizvodnja standardiziranih proizvoda za masovno trziste. Tekuca vrpca na kojoj svaki radnik obavlja svoj djelic rada. Visoke place (da radnici mogu kupiti ono sto prave). Fordizam + tejlorizam = klasicni model do 1970-ih.',w:'Fordizam = masovnost + tekuca vrpca. Detaljna podjela je tejlorizam. Kvaliteta = postfordizam.'},
  {id:'q8',meta:'Postfordizam',text:'Nakon 1970-ih javio se nov model organizacije rada usmjeren na kvalitetu, raznolikost i fleksibilnost. Koji?',opts:[{t:'Tejlorizam',ok:false},{t:'Fordizam',ok:false},{t:'Postfordizam',ok:true},{t:'Humani odnosi',ok:false}],c:'Postfordizam (nakon 1970-ih): kvaliteta > kvantiteta, raznolikost > standardizacija, inovativnost > rutina. Veca fleksibilnost radnika (funkcionalna + numericka). Decentraliziran menadzment, kooperativni sindikati.',w:'Postfordizam = nakon 1970-ih, fleksibilnost. Fordizam/tejlorizam = klasicni model prije. Humani odnosi = prijelazna forma.'},
  {id:'q9',meta:'Marxova otudjenost',text:'Marx tvrdi da je radnik u kapitalizmu otudjen od 4 stvari. Sto NIJE medju njima?',opts:[{t:'Procesa rada',ok:false},{t:'Proizvoda svog rada',ok:false},{t:'Drzave',ok:true},{t:'Drugih radnika',ok:false}],c:'Marxova otudjenost \\u2014 4 dimenzije: (1) procesa rada, (2) proizvoda, (3) drugih radnika, (4) sebe samoga (svojih sposobnosti kao produktivnog bica). Drzava NIJE medju njima.',w:'4 Marxove dimenzije = proces, proizvod, drugi radnici, sebe. Drzava nije medju njima.'},
  {id:'q10',meta:'Blauner',text:'Blauner je otkrio paradoks: otudjenost NE raste linearno s tehnologijom. Gdje je NAJVISA?',opts:[{t:'Zanatska razina',ok:false},{t:'Strojna industrijska',ok:false},{t:'Mehanizirana (tekuca vrpca)',ok:true},{t:'Automatika',ok:false}],c:'Blauner (U-krivulja): zanatska \\u2192 niska otudjenost, strojna \\u2192 srednja, mehanizirana (tekuca vrpca) \\u2192 NAJVISA, automatika \\u2192 niska. Paradoks: automatizacija smanjuje otudjenost jer daje radniku odgovornost i sigurnost.',w:'Najvisa otudjenost = tekuca vrpca (fordizam). Automatika je manje otudjena zbog odgovornosti.'},
  {id:'q11',meta:'Goldthorpe/Lockwood',text:'Ivana radi u banci, karijera joj je centar zivota, osjeca moralnu obavezu prema poslodavcu. Koju orijentaciju prema radu ima?',opts:[{t:'Instrumentalna',ok:false},{t:'Birokratska',ok:true},{t:'Solidaristicka',ok:false},{t:'Genericka',ok:false}],c:'Birokratska orijentacija (Goldthorpe/Lockwood): radnik pruza usluge organizaciji u zamjenu za karijeru. Moralna obaveza prema organizaciji. Karijera = sredisnji zivotni interes. &quot;Bijeli ovratnici&quot; \\u2014 uredski radnici, menadzeri, sluzbenici.',w:'Birokratska = karijera + moralna obaveza (bijeli ovratnici). Instrumentalna = novac. Solidaristicka = grupa.'},
  {id:'q12',meta:'Goldthorpe/Lockwood',text:'Marko radi u tvornici \\u2014 posao ga zamara ali treba mu novac. Slobodno vrijeme strogo odvaja od rada. Koju orijentaciju ima?',opts:[{t:'Instrumentalna',ok:true},{t:'Birokratska',ok:false},{t:'Solidaristicka',ok:false},{t:'Samoprogramirajuca',ok:false}],c:'Instrumentalna orijentacija: rad = izvor prihoda. Proracunato ukljucen u organizaciju. Rad NIJE sredisnji zivotni interes. Slobodno i radno vrijeme strogo odvojeni. &quot;Radim da bih zivio.&quot;',w:'Instrumentalna = rad samo za novac, odvojeno od zivota. Nije karijera ni grupna aktivnost.'},
  {id:'q13',meta:'Beck · Drustvo rizika',text:'Ulrich Beck tvrdi da su rizici u suvremenom drustvu &quot;DEMOKRATSKI&quot;. Sto to znaci?',opts:[{t:'Ljudi mogu glasati protiv njih',ok:false},{t:'Prijete jednako bogatima i siromasnima \\u2014 vracaju se kao bumerang',ok:true},{t:'Demokratske drzave ih sprecavaju',ok:false},{t:'Samo se tiču europskih drustava',ok:false}],c:'Beck: rizici u drustvu rizika su DEMOKRATSKI jer prijete jednako bogatima i siromasnima (klimatske promjene, radijacija, pandemije). Prije ili kasnije, rizik se kao BUMERANG vrati onima koji su pokusali od njega profitirati. Nitko nije imun.',w:'Demokratski = pogadjaju SVE. Nije o glasanju ni politickim sistemima.'},
  {id:'q14',meta:'Beck · Brazilizacija',text:'Sto Beck naziva &quot;brazilizacijom Zapada&quot;?',opts:[{t:'Uvoz brazilske kulture u Europu',ok:false},{t:'Uvjeti rada u zapadnim zemljama postaju neformalni, prekarni, nestabilni',ok:true},{t:'Sezonski poslovi u karnevalima',ok:false},{t:'Rast turizma u Brazilu',ok:false}],c:'Brazilizacija Zapada (Beck): uvjeti rada u razvijenim zapadnim zemljama postaju sve nalik brazilskima \\u2014 nestabilnost, neformalna ekonomija, prekarni rad, fleksibilnost trzista rada. Politicka ekonomija nesigurnosti.',w:'Brazilizacija = prekarizacija rada na Zapadu (sirenje nesigurnosti). Nije o kulturi ni turizmu.'},
  {id:'q15',meta:'Globalizacija · TNK',text:'Transnacionalne korporacije (TNK) iskori\\u0161tavaju &quot;komparativne prednosti&quot; zemalja. Sto to znaci?',opts:[{t:'Vojnu snagu',ok:false},{t:'Kulturne prednosti',ok:false},{t:'Razlike u troskovima proizvodnje, platama, poreznim politikama',ok:true},{t:'Klimatske uvjete',ok:false}],c:'Komparativne prednosti (TNK): razlike u troskovima proizvodnje, platama radnika, trzisnim uvjetima i poreznoj politici. TNK prebacuje proizvodnju u zemlje gdje je jeftinija (Kina, Bangladez), a kapital drzi u razvijenim zemljama.',w:'Komparativne prednosti = EKONOMSKE razlike medju zemljama. Ne vojne, kulturne, klimatske.'},
  {id:'q16',meta:'Nova medjunarodna podjela rada',text:'Sto znaci &quot;nova medjunarodna podjela rada&quot;?',opts:[{t:'Povratak poljoprivrede',ok:false},{t:'Razvijene zemlje daju kapital i strucno znanje, siromasne daju jeftinu radnu snagu',ok:true},{t:'Razvijene zemlje proizvode sve',ok:false},{t:'Siromasne zemlje su samostalne',ok:false}],c:'Nova medjunarodna podjela rada (uzrokovana TNK-ovima): u razvijenim zemljama se koncentriraju KAPITAL i STRUCNO ZNANJE, siromasne zemlje daju JEFTINU RADNU SNAGU. Primjer: dizajn iPhonea u Kaliforniji, proizvodnja u Kini.',w:'Razvijeni Sjever = kapital + znanje. Siromasni Jug = radna snaga. Ovo je jezgra globalizacijskog procesa.'},
  {id:'q17',meta:'Industrijska revolucija',text:'Kada i gdje je zapocela industrijska revolucija?',opts:[{t:'Francuska, 1789',ok:false},{t:'Engleska, oko 1760',ok:true},{t:'Njemacka, 1870',ok:false},{t:'SAD, 1870',ok:false}],c:'Industrijska revolucija: zapocela u ENGLESKOJ oko 1760. i trajala do polovice 19. st. Kljucna invencija: parni stroj. Rezultat: masovna proizvodnja, razvoj prometa, prijelaz stanovnistva iz poljoprivrede u industriju.',w:'Engleska 1760. Ne Francuska (ona je politicka revolucija 1789), ne Njemacka/SAD (kasnije industrijalizirale).'},
  {id:'q18',meta:'Marx · 2 revolucije',text:'Za Marxa je modernost obiljezena DVJEMA revolucijama. Koje su to?',opts:[{t:'Industrijska i francuska',ok:true},{t:'Francuska i ruska',ok:false},{t:'Ruska i kineska',ok:false},{t:'Industrijska i digitalna',ok:false}],c:'Marx: nastanak modernosti obiljezen s dvije revolucije. (1) INDUSTRIJSKA revolucija (1760-ih) \\u2014 dominacija kapitalisticke proizvodnje, unutarnja nu\\u017enost za ekspanzijom. (2) FRANCUSKA revolucija (1789) \\u2014 burzoaska revolucija, uspon kapitalisticke klase na vlast.',w:'Marx = industrijska + francuska. Ne ruska ni kineska (kasnije, socijalisticke). Digitalna je suvremena.'}
];
var answered={},correct=0,total=ALL_Q.length,quizRendered=false,wrongIds=[],retryMode=false,retryPool=[];
function renderQuiz(pool){var qs=pool||ALL_Q;if(!pool){answered={};correct=0;wrongIds=[];}var c=document.getElementById('quiz-container');c.innerHTML='';qs.forEach(function(q){var oh=q.opts.map(function(o,oi){return'<button class="qo" onclick="qa(\\''+q.id+'\\','+oi+','+o.ok+',\\''+q.id+'e\\')"><span class="qo-num">'+['A','B','C','D'][oi]+'</span>'+o.t+'</button>';}).join('');c.innerHTML+='<div class="qb" id="qb-'+q.id+'"><div class="qm">'+q.meta+'</div><div class="qq">'+q.text+'</div><div class="qb-opts">'+oh+'</div><div class="qe" id="'+q.id+'e"></div></div>';});}
function qa(qid,idx,ok,eid){if(answered[qid]!==undefined)return;var pool=retryMode?retryPool:ALL_Q;answered[qid]=ok;if(ok){correct++;soundOk();}else{soundNg();wrongIds.push(qid);}var qd=pool.find(function(q){return q.id===qid});document.querySelectorAll('#qb-'+qid+' .qo').forEach(function(o,i){o.classList.add('dis');if(i===idx)o.classList.add(ok?'ok':'ng');if(!ok&&qd.opts[i].ok)o.classList.add('ok');});var e=document.getElementById(eid);e.innerHTML='<div class="'+(ok?'qe-ok':'qe-no')+'">'+(ok?qd.c:qd.w)+'</div>';e.classList.add('show');var done=Object.keys(answered).length,curTotal=pool.length,pct=Math.round(done/curTotal*100);document.getElementById('quiz-prog-fill').style.width=pct+'%';document.getElementById('quiz-prog-txt').textContent=done+' / '+curTotal+' odgovoreno';var next=pool.slice(pool.indexOf(qd)+1).find(function(q){return answered[q.id]===undefined});if(next)setTimeout(function(){document.getElementById('qb-'+next.id).scrollIntoView({behavior:'smooth',block:'center'});},300);if(done===curTotal){var p=Math.round(correct/curTotal*100);document.getElementById('snum').textContent=correct+'/'+curTotal;document.getElementById('slbl2').textContent=p>=80?'Odlicno! Rad i ekonomija su ti jasni!':p>=60?'Dobro \\u2014 ponovi slabije.':'Vrati se na Gradivo.';document.getElementById('score').classList.add('show');if(p===100)confetti();soundDone();markTab(6);saveHistory(correct,curTotal);loadHistory();if(!retryMode&&wrongIds.length>0)document.getElementById('retry-btn').style.display='inline-flex';if(retryMode)retryMode=false;}}
function restartQuiz(){answered={};correct=0;wrongIds=[];retryMode=false;retryPool=[];document.getElementById('score').classList.remove('show');document.getElementById('retry-btn').style.display='none';document.getElementById('quiz-prog-fill').style.width='0%';document.getElementById('quiz-prog-txt').textContent='0 / '+total+' odgovoreno';renderQuiz();window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});}
function startRetry(){retryPool=ALL_Q.filter(function(q){return wrongIds.indexOf(q.id)>=0});if(!retryPool.length)return;retryMode=true;answered={};correct=0;wrongIds=[];document.getElementById('score').classList.remove('show');document.getElementById('retry-btn').style.display='none';document.getElementById('quiz-prog-fill').style.width='0%';document.getElementById('quiz-prog-txt').textContent='0 / '+retryPool.length+' odgovoreno';renderQuiz(retryPool);window.scrollTo({top:document.getElementById('quiz-container').offsetTop-80,behavior:'smooth'});}
function shuffleQuiz(){shuffle(ALL_Q);restartQuiz();}
function saveHistory(c,t){var h=lsLoad(LS_PREFIX+'history',[]);var now=new Date();h.unshift({date:now.getDate()+'.'+(now.getMonth()+1)+'. '+now.getHours()+':'+String(now.getMinutes()).padStart(2,'0'),score:c,total:t,pct:Math.round(c/t*100)});if(h.length>5)h=h.slice(0,5);lsSave(LS_PREFIX+'history',h);}
function loadHistory(){var h=lsLoad(LS_PREFIX+'history',[]);var body=document.getElementById('qh-body'),empty=document.getElementById('qh-empty');if(!h||!h.length){if(empty)empty.style.display='block';return;}if(empty)empty.style.display='none';var html='';h.forEach(function(r){var cls=r.pct>=80?'great':r.pct>=60?'good':'poor';html+='<div class="qh-row"><span class="qh-date">'+r.date+'</span><div class="qh-bar-wrap"><div class="qh-bar '+cls+'" style="width:'+r.pct+'%"></div></div><span class="qh-pct '+cls+'">'+r.score+'/'+r.total+'</span></div>';});body.innerHTML=html;}
function clearHistory(){try{localStorage.removeItem(LS_PREFIX+'history')}catch(e){}document.getElementById('qh-body').innerHTML='<div style="font-family:var(--serif);font-size:12px;color:var(--t3);font-style:italic" id="qh-empty">Jos nema rezultata.</div>';}
function cpToggle(el){el.classList.toggle('done');saveCheckpoints();updateCpUI();}
function updateCpUI(){var done=document.querySelectorAll('.cp-item.done').length,tot=document.querySelectorAll('.cp-item').length,pct=Math.round(done/tot*100);document.getElementById('cp-pct').textContent=pct+'%';document.getElementById('cp-footer-txt').textContent=done+' / '+tot+' zavrseno';document.getElementById('cp-bar-fill').style.width=pct+'%';if(pct>=100)markTab(7);updateCombinedProgress();}
function saveCheckpoints(){var states=[];document.querySelectorAll('.cp-item').forEach(function(el){states.push(el.classList.contains('done'));});lsSave(LS_PREFIX+'cp',states);}
function loadCheckpoints(){var states=lsLoad(LS_PREFIX+'cp',[]);if(!states.length)return;document.querySelectorAll('.cp-item').forEach(function(el,i){if(states[i])el.classList.add('done');else el.classList.remove('done');});updateCpUI();}
function cpResetAll(){document.querySelectorAll('.cp-item').forEach(function(el){el.classList.remove('done');});saveCheckpoints();updateCpUI();}
function printZapamti(){document.getElementById('l0').classList.add('print-target');window.print();setTimeout(function(){document.getElementById('l0').classList.remove('print-target');},500);}
function updateCombinedProgress(){var completed=Object.keys(tabCompleted).filter(function(k){return tabCompleted[k];}).length,t=7,pct=Math.round(completed/t*100);var circle=document.getElementById('hero-ring-circle');if(circle){var circ=138.23;circle.setAttribute('stroke-dashoffset',String(circ-(pct/100*circ)));}var rt=document.getElementById('hero-ring-text');if(rt)rt.textContent=pct+'%';var hpb=document.getElementById('hero-pb');if(hpb)hpb.style.width=pct+'%';var hpl=document.getElementById('hero-prog-lbl');if(hpl)hpl.textContent=completed+' / '+t+' tabova zavrseno';var pp=document.getElementById('prog-pct');if(pp)pp.textContent=pct+'%';var pb=document.getElementById('prog-bar');if(pb)pb.style.width=pct+'%';}
window.addEventListener('scroll',function(){var btn=document.getElementById('scroll-top');if(window.scrollY>400)btn.classList.add('show');else btn.classList.remove('show');});
var tabCompleted=lsLoad(LS_PREFIX+'tabs',{});
function markTab(n){tabCompleted[n]=true;lsSave(LS_PREFIX+'tabs',tabCompleted);renderBadges();updateCombinedProgress();checkSessionComplete();}
function renderBadges(){Object.keys(tabCompleted).forEach(function(k){var t=document.getElementById('tab-'+k);if(t&&tabCompleted[k])t.classList.add('completed');});}
function updateTabScroll(){var tb=document.getElementById('tabbar'),wrap=document.getElementById('tabs-wrap');if(!tb||!wrap)return;var sl=tb.scrollLeft,sw2=tb.scrollWidth,cw=tb.clientWidth;wrap.classList.toggle('can-scroll-right',sl+cw<sw2-4);wrap.classList.toggle('can-scroll-left',sl>4);}
function scrollTabIntoView(n){var tab=document.getElementById('tab-'+n),tb=document.getElementById('tabbar');if(!tab||!tb)return;var tl=tab.offsetLeft,tw=tab.offsetWidth,cl=tb.scrollLeft,cw=tb.clientWidth;if(tl<cl)tb.scrollTo({left:tl-8,behavior:'smooth'});else if(tl+tw>cl+cw)tb.scrollTo({left:tl+tw-cw+8,behavior:'smooth'});setTimeout(updateTabScroll,350);}
document.addEventListener('keydown',function(e){if(e.key==='Escape'){hideSvgTt();closeSidebar();return;}var map={'a':0,'b':1,'c':2,'d':3};var k=e.key.toLowerCase();if(!(k in map))return;var idx=map[k];var active=document.querySelector('.layer.on');if(active&&active.id==='l5'){var pool=retryMode?retryPool:ALL_Q;var uq=pool.find(function(q){return answered[q.id]===undefined;});if(uq){var opts=document.querySelectorAll('#qb-'+uq.id+' .qo:not(.dis)');if(opts[idx])opts[idx].click();}}if(active&&active.id==='l3'){var dos=document.querySelectorAll('#drill-opts .drill-opt:not(.dis)');if(dos[idx])dos[idx].click();}});
(function(){
  loadCheckpoints();renderBadges();updateCombinedProgress();loadHistory();
  try{var params=new URLSearchParams(window.location.search);if(params.get('from')==='S10'){var b=document.getElementById('from-banner');if(b)b.style.display='flex';}}catch(e){}
  var tb=document.getElementById('tabbar');if(tb){tb.addEventListener('scroll',updateTabScroll);setTimeout(updateTabScroll,100);}
  window.addEventListener('resize',updateTabScroll);
})();

// ══ TRACKING + FEEDBACK (v1) ══
var CURRENT_CHAPTER={subject:'sociologija',code:'s11'};
var TRACK_SESSION_ID=null,TRACK_ANON_ID=null;
function _uuid(){return'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,function(c){var r=Math.random()*16|0,v=c==='x'?r:(r&0x3|0x8);return v.toString(16);});}
function _initTracking(){TRACK_SESSION_ID=sessionStorage.getItem('mt.session_id');if(!TRACK_SESSION_ID){TRACK_SESSION_ID=_uuid();try{sessionStorage.setItem('mt.session_id',TRACK_SESSION_ID);}catch(e){}}TRACK_ANON_ID=lsLoad('mt.anon_id',null);if(!TRACK_ANON_ID){TRACK_ANON_ID=_uuid();lsSave('mt.anon_id',TRACK_ANON_ID);}}
function track(){}
function openFeedbackModal(){var bd=document.getElementById('fb-modal-backdrop');if(!bd)return;var form=document.getElementById('fb-form');if(form){form.reset();form.style.display='flex';}var def=document.querySelector('input[name="fb-type"][value="content_error"]');if(def)def.checked=true;var msg=document.getElementById('fb-msg');if(msg){msg.className='modal-msg';msg.textContent='';}var c=document.getElementById('fb-char-count');if(c)c.textContent='0';var btn=document.getElementById('fb-submit');if(btn){btn.disabled=false;btn.textContent='Pošalji →';}bd.classList.add('show');setTimeout(function(){var ta=document.getElementById('fb-message');if(ta)ta.focus();},100);track('feedback_modal_open',{},'engagement');}
function closeFeedbackModal(){var bd=document.getElementById('fb-modal-backdrop');if(bd)bd.classList.remove('show');}
function submitFeedback(ev){ev.preventDefault();var g=function(i){return document.getElementById(i)},m=g('fb-msg'),t=(g('fb-message')&&g('fb-message').value||'').trim(),e=(g('fb-email')&&g('fb-email').value||'').trim(),k=document.querySelector('input[name="fb-type"]:checked');function p(c,x){if(m){m.className='modal-msg show '+c;m.textContent=x;}}if(t.length<3){p('error','✗ Poruka mora imati barem 3 znaka.');return false;}if(t.length>1500){p('error','✗ Poruka ne smije biti dulja od 1500 znakova.');return false;}window.location.href='mailto:maturirajgreske@gmail.com?subject='+encodeURIComponent('Skripta SOC S11 ('+(k&&k.value||'general')+')')+'&body='+encodeURIComponent(t+(e?'\\r\\n\\r\\nE-mail za odgovor: '+e:''));p('success','Pošalji poruku iz programa za e-poštu. Ako se nije otvorio, piši na maturirajgreske@gmail.com.');return false;}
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
