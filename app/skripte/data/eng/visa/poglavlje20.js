import { getPrice } from '@/lib/billing/plans'
// Maturiraj.hr — Engleski viša razina
// Poglavlje 20: Završna priprema
// Auto-generirano — ne editirati ručno

export const meta = {
  id: 20,
  slug: "poglavlje20",
  title: "Završna priprema",
  subtitle: "",
  blok: 6,
  blokNaziv: "Finalni prep",
  prev: 19,
  next: null,
};

export const html = `<!DOCTYPE html>
<html lang="hr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Maturiraj.hr — Engleski viša razina · Poglavlje 20</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=DM+Mono:ital,wght@0,400;0,500;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&display=swap" rel="stylesheet">
<style>
:root{
  --bg-base:#060810;--bg-surface:#0A0D18;--bg-card:#131929;--bg-hover:#192035;--bg-input:#0D1120;
  --bd:rgba(255,255,255,0.06);--bd-mid:rgba(255,255,255,0.10);--bd-light:rgba(255,255,255,0.18);
  --t1:#EEF0F8;--t2:#8A95B8;--t3:#4A5580;
  --union-red:#CF142B;--union-red-dim:rgba(207,20,43,0.12);--union-red-bd:rgba(207,20,43,0.28);
  --gold:#C9A227;--gold-dim:rgba(201,162,39,0.12);--gold-bd:rgba(201,162,39,0.28);
  --cream:#B8B9E2;--cream-dim:rgba(184,185,226,0.10);--cream-bd:rgba(184,185,226,0.22);
  --blue:#4F7BE8;--blue-dim:rgba(79,123,232,0.12);--blue-border:rgba(79,123,232,0.28);--blue-glow:rgba(79,123,232,0.05);
  --brit-green:#4CAF7D;--brit-green-dim:rgba(76,175,125,0.12);--brit-green-bd:rgba(76,175,125,0.28);
  --amber:#E8A838;--amber-dim:rgba(232,168,56,0.12);--amber-border:rgba(232,168,56,0.28);
  --red:#E86060;--red-dim:rgba(232,96,96,0.12);--red-border:rgba(232,96,96,0.28);
  --green:#52D688;--green-dim:rgba(82,214,136,0.12);--green-border:rgba(82,214,136,0.28);
  --violet:#A78BFA;--violet-dim:rgba(167,139,250,0.12);--violet-border:rgba(167,139,250,0.28);
  --font:'DM Sans',system-ui,sans-serif;--serif:'Playfair Display',Georgia,serif;--mono:'DM Mono','Fira Code',monospace;
  --r1:4px;--r2:8px;--r3:12px;--r4:18px;--sidebar:248px;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{font-size:16px;scroll-behavior:smooth}
body{font-family:var(--font);background:var(--bg-base);color:var(--t1);min-height:100vh;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
.union-bar{height:3px;background:linear-gradient(90deg,var(--union-red) 0%,var(--union-red) 30%,#fff 30%,#fff 34%,var(--blue) 34%,var(--blue) 66%,#fff 66%,#fff 70%,var(--union-red) 70%,var(--union-red) 100%);position:fixed;top:0;left:0;right:0;z-index:999}
.sidebar{width:var(--sidebar);background:var(--bg-surface);border-right:1px solid var(--bd);position:fixed;top:3px;left:0;height:calc(100vh - 3px);overflow-y:auto;display:flex;flex-direction:column;scrollbar-width:thin;scrollbar-color:var(--bd-mid) transparent;z-index:100}
.sidebar::-webkit-scrollbar{width:3px}.sidebar::-webkit-scrollbar-thumb{background:var(--bd-mid);border-radius:2px}
.sb-brand{padding:22px 18px 16px;border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:10px}
.sb-logo{width:30px;height:30px;background:linear-gradient(135deg,var(--union-red),var(--blue));border-radius:var(--r1);position:relative;overflow:hidden;flex-shrink:0}
.sb-logo::before{content:'';position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 13h30M13 0v30M0 0l30 30M30 0L0 30' stroke='rgba(255,255,255,0.4)' stroke-width='2'/%3E%3C/path%3E%3C/svg%3E") center/cover}
.sb-name{font-family:var(--serif);font-size:14px;font-weight:700;color:var(--t1)}
.sb-sub{font-size:10px;color:var(--blue);margin-top:1px;font-family:var(--mono);letter-spacing:.5px}
.sb-label{font-family:var(--mono);font-size:9px;font-weight:500;letter-spacing:2px;color:var(--t3);text-transform:uppercase;padding:16px 18px 5px}
.sb-item{display:flex;align-items:center;gap:9px;padding:7px 18px;font-size:12.5px;color:var(--t2);cursor:pointer;border-left:2px solid transparent;transition:all .12s;line-height:1.3}
.sb-item:hover{color:var(--t1);background:var(--bg-hover)}.sb-item.active{color:var(--blue);background:var(--blue-glow);border-left-color:var(--blue)}
.sb-item.done-ch{color:var(--brit-green)}.sb-item.done-ch .sb-dot{background:var(--brit-green);opacity:1}
.sb-dot{width:4px;height:4px;border-radius:50%;background:currentColor;flex-shrink:0;opacity:.5}
.sb-footer{margin-top:auto;padding:12px 18px;border-top:1px solid var(--bd);font-size:10px;color:var(--t3);line-height:1.6;font-family:var(--mono)}
.main{margin-left:var(--sidebar);padding-top:3px}
.content-wrap{max-width:820px;margin:0 auto;padding:36px 48px 100px}
.breadcrumb{display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--t3);margin-bottom:28px;font-family:var(--mono)}
.bc-sep{opacity:.3}.bc-active{color:var(--blue)}
.tabs-wrap{display:flex;margin-bottom:6px;background:var(--bg-surface);border:1px solid var(--bd-mid);border-radius:var(--r2);padding:4px;width:fit-content}
.tab{display:flex;align-items:center;gap:6px;padding:8px 20px;font-size:12.5px;font-weight:500;color:var(--t2);cursor:pointer;border-radius:var(--r1);transition:all .15s;white-space:nowrap;font-family:var(--mono)}
.tab:hover{color:var(--t1)}.tab.active{background:var(--blue);color:#fff;font-weight:700}
.tab-check{width:14px;height:14px;border-radius:50%;background:var(--green);display:none;align-items:center;justify-content:center;font-size:8px;color:#060810;font-weight:700;flex-shrink:0}
.tab.done-tab .tab-check{display:inline-flex}
.layer{display:none}.layer.active{display:block;animation:fadeLayer .18s ease}
@keyframes fadeLayer{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
.tab-progress-row{display:flex;align-items:center;gap:6px;margin-bottom:28px;flex-wrap:wrap}
.tab-prog-item{display:flex;align-items:center;gap:6px;font-family:var(--mono);font-size:11px;color:var(--t3);cursor:pointer;padding:5px 10px;border-radius:var(--r2);border:1px solid transparent;transition:all .15s}
.tab-prog-item:hover{color:var(--t2);background:var(--bg-card)}.tab-prog-item.active{color:var(--blue);background:var(--blue-dim);border-color:var(--blue-border)}.tab-prog-item.done{color:var(--green)}
.tp-dot{width:6px;height:6px;border-radius:50%;background:currentColor;flex-shrink:0}
.tp-arrow{font-size:10px;color:var(--t3);opacity:.35}
.time-est{font-family:var(--mono);font-size:11px;color:var(--t3);margin-left:auto;display:flex;align-items:center;gap:5px}
.sec-label{font-family:var(--mono);font-size:9.5px;font-weight:500;letter-spacing:2px;color:var(--t3);text-transform:uppercase;margin-bottom:14px;padding-bottom:8px;border-bottom:1px solid var(--bd)}
.prose{font-size:14.5px;line-height:1.85;color:rgba(238,240,248,.82);margin-bottom:16px}
.prose b{color:var(--t1)}.prose em{color:var(--blue);font-style:normal}
/* HERO — special final chapter */
.hero-final{margin-bottom:36px;padding:48px 40px;background:var(--bg-card);border:1px solid var(--bd-mid);border-radius:var(--r4);position:relative;overflow:hidden;text-align:center}
.hero-final::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,var(--union-red),var(--blue),var(--brit-green),var(--gold))}
.hero-final::after{content:'20';position:absolute;right:36px;top:50%;transform:translateY(-50%);font-size:140px;font-weight:900;font-family:var(--serif);color:rgba(255,255,255,.02);pointer-events:none;user-select:none;line-height:1}
.hf-eyebrow{font-family:var(--mono);font-size:10px;color:var(--gold);letter-spacing:3px;margin-bottom:16px;text-transform:uppercase}
.hf-title{font-size:40px;font-weight:900;font-family:var(--serif);line-height:1.1;margin-bottom:14px}
.hf-title .g1{background:linear-gradient(135deg,var(--blue),var(--cream));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hf-title .g2{background:linear-gradient(135deg,var(--gold),var(--union-red));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.hf-sub{font-size:14px;color:var(--t2);font-family:var(--mono);margin-bottom:24px;max-width:520px;margin-left:auto;margin-right:auto;line-height:1.6}
.hf-badges{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-bottom:24px}
.hf-badge{font-family:var(--mono);font-size:11px;font-weight:700;padding:6px 16px;border-radius:var(--r2);border:1px solid}
.hf-badge.gold{background:var(--gold-dim);color:var(--gold);border-color:var(--gold-bd)}
.hf-badge.blue{background:var(--blue-dim);color:var(--blue);border-color:var(--blue-border)}
.hf-badge.green{background:var(--brit-green-dim);color:var(--brit-green);border-color:var(--brit-green-bd)}
/* PANIC CARDS */
.panic-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0 28px}
.panic-card{background:var(--bg-card);border:1px solid var(--bd-mid);border-radius:var(--r4);overflow:hidden;transition:border-color .15s,transform .15s}
.panic-card:hover{border-color:var(--bd-light);transform:translateY(-2px)}
.pc-head{padding:12px 16px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--bd)}
.pc-emoji{font-size:18px;flex-shrink:0}
.pc-title{font-family:var(--serif);font-size:14px;font-weight:700;color:var(--t1)}
.pc-badge{font-family:var(--mono);font-size:9.5px;font-weight:700;padding:2px 8px;border-radius:var(--r1);border:1px solid;margin-left:auto;flex-shrink:0}
.pc-body{padding:14px 16px;display:flex;flex-direction:column;gap:5px}
.pc-rule{display:flex;align-items:flex-start;gap:8px;font-size:12.5px;color:var(--t2);line-height:1.5;font-family:var(--mono)}
.pc-icon{flex-shrink:0;font-size:11px;margin-top:2px}
.pc-rule b{color:var(--t1)}
/* TIMELINE */
.exam-timeline{background:var(--bg-card);border:1px solid var(--bd-mid);border-radius:var(--r4);overflow:hidden;margin:14px 0 28px}
.et-head{padding:12px 20px;background:var(--bg-surface);border-bottom:1px solid var(--bd);font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:2px;color:var(--t3);text-transform:uppercase}
.et-row{display:grid;grid-template-columns:100px 1fr;border-bottom:1px solid var(--bd)}
.et-row:last-child{border-bottom:none}
.et-time{padding:12px 14px;font-family:var(--mono);font-size:11.5px;font-weight:700;color:var(--blue);border-right:1px solid var(--bd);background:var(--blue-glow);line-height:1.4}
.et-desc{padding:12px 16px;font-size:13px;color:var(--t2);line-height:1.6;min-width:0;overflow-wrap:break-word}
.et-desc b{color:var(--t1)}
/* CHECKLIST final */
.final-checklist{background:var(--bg-card);border:1px solid var(--bd-mid);border-radius:var(--r3);padding:18px 22px;margin:14px 0 28px}
.fcl-item{display:flex;align-items:flex-start;gap:12px;padding:8px 0;border-bottom:1px solid var(--bd);cursor:pointer;user-select:none}
.fcl-item:last-child{border-bottom:none}
.fcl-box{width:20px;height:20px;border-radius:4px;border:1px solid var(--bd-light);flex-shrink:0;margin-top:1px;display:flex;align-items:center;justify-content:center;font-size:12px;transition:all .15s;color:transparent}
.fcl-item.checked .fcl-box{background:var(--brit-green);border-color:var(--brit-green);color:#060810}
.fcl-text{font-size:13.5px;color:var(--t2);line-height:1.55}
.fcl-item.checked .fcl-text{color:var(--t3);text-decoration:line-through}
.fcl-text b{color:var(--t1)}
/* CHAPTER MAP */
.chapter-map{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0 28px}
.cm-item{background:var(--bg-card);border:1px solid var(--bd-mid);border-radius:var(--r3);padding:12px 14px;display:flex;align-items:center;gap:10px;cursor:pointer;transition:all .15s;text-decoration:none}
.cm-item:hover{border-color:var(--bd-light);background:var(--bg-hover)}
.cm-num{font-family:var(--mono);font-size:11px;font-weight:700;width:28px;height:28px;border-radius:50%;background:var(--blue-dim);color:var(--blue);border:1px solid var(--blue-border);display:flex;align-items:center;justify-content:center;flex-shrink:0}
.cm-num.done{background:var(--brit-green-dim);color:var(--brit-green);border-color:var(--brit-green-bd)}
.cm-title{font-size:12.5px;font-weight:600;color:var(--t1);line-height:1.3}
.cm-sub{font-size:11px;color:var(--t3);font-family:var(--mono);margin-top:2px}
/* CALLOUT */
.callout{display:flex;gap:12px;padding:14px 16px;border-radius:var(--r3);margin:14px 0;border:1px solid}
.callout-warn{background:var(--red-dim);border-color:var(--red-border)}.callout-tip{background:var(--amber-dim);border-color:var(--amber-border)}.callout-info{background:var(--blue-dim);border-color:var(--blue-border)}.callout-green{background:var(--brit-green-dim);border-color:var(--brit-green-bd)}
.callout-icon{font-size:15px;flex-shrink:0;margin-top:1px}.callout-body{flex:1}
.callout-title{font-family:var(--mono);font-size:10.5px;font-weight:500;letter-spacing:1.2px;text-transform:uppercase;margin-bottom:5px}
.callout-warn .callout-title{color:var(--red)}.callout-tip .callout-title{color:var(--amber)}.callout-info .callout-title{color:var(--blue)}.callout-green .callout-title{color:var(--brit-green)}
.callout-text{font-size:13px;line-height:1.7;color:var(--t2)}.callout-text b{color:var(--t1)}
/* FINAL CTA */
.final-cta{background:linear-gradient(135deg,rgba(79,123,232,.10),rgba(76,175,125,.06),rgba(201,162,39,.06));border:1px solid var(--blue-border);border-radius:var(--r4);padding:40px 36px;text-align:center;margin:28px 0}
.cta-title{font-family:var(--serif);font-size:26px;font-weight:700;color:var(--t1);margin-bottom:12px;line-height:1.2}
.cta-sub{font-size:14px;color:var(--t2);font-family:var(--mono);margin-bottom:24px;line-height:1.65;max-width:480px;margin-left:auto;margin-right:auto}
.cta-btn{display:inline-flex;align-items:center;gap:8px;font-family:var(--mono);font-size:13px;font-weight:700;padding:14px 32px;border-radius:var(--r2);background:linear-gradient(135deg,var(--blue),var(--brit-green));color:#fff;border:none;cursor:pointer;transition:opacity .15s;text-decoration:none}
.cta-btn:hover{opacity:.88}
/* MISC */
.nav-row{display:flex;justify-content:space-between;align-items:center;padding:24px 0 0;border-top:1px solid var(--bd);margin-top:28px;flex-wrap:wrap;gap:10px}
.nav-btn{font-family:var(--mono);font-size:12px;font-weight:600;color:var(--t2);padding:9px 18px;border-radius:var(--r2);border:1px solid var(--bd-mid);cursor:pointer;transition:all .15s;background:var(--bg-card);text-decoration:none;display:inline-block}
.nav-btn:hover{color:var(--t1);border-color:var(--bd-light)}.nav-btn.primary{background:var(--blue);color:#fff;border-color:var(--blue)}.nav-btn.primary:hover{opacity:.88}
@keyframes confettiFall{0%{transform:translateY(-10px) rotate(0deg);opacity:1}100%{transform:translateY(110vh) rotate(720deg);opacity:0}}
.confetti-piece{position:fixed;top:-10px;pointer-events:none;z-index:9999;animation:confettiFall linear forwards}
.back-top{position:fixed;bottom:86px;right:24px;z-index:200;width:38px;height:38px;border-radius:50%;background:var(--bg-card);border:1px solid var(--bd-mid);color:var(--t3);font-size:14px;display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;box-shadow:0 2px 12px rgba(0,0,0,.3)}
.back-top.show{opacity:1;pointer-events:auto}.back-top:hover{color:var(--blue);border-color:var(--blue-border);transform:translateY(-2px)}
@media(min-width:721px){.back-top{right:32px;bottom:32px}}
.hamburger{display:none;position:fixed;bottom:22px;right:22px;z-index:300;width:50px;height:50px;background:var(--blue);border-radius:50%;border:none;cursor:pointer;align-items:center;justify-content:center;box-shadow:0 4px 24px rgba(79,123,232,.4);transition:transform .15s}
.hamburger:hover{transform:scale(1.08)}.hamburger svg{width:20px;height:20px}
.mob-drawer{display:none;position:fixed;inset:0;z-index:250;background:rgba(6,8,16,.95);backdrop-filter:blur(8px);flex-direction:column;padding:28px 24px;overflow-y:auto}
.mob-drawer.open{display:flex}
.mob-drawer-close{align-self:flex-end;background:var(--bg-card);border:1px solid var(--bd-mid);border-radius:var(--r2);padding:8px 18px;font-family:var(--mono);font-size:12px;color:var(--t2);cursor:pointer;margin-bottom:20px}
.mob-drawer .sb-label{padding:14px 0 5px}.mob-drawer .sb-item{padding:10px 0;border-left:none;border-bottom:1px solid var(--bd)}
@media(max-width:720px){.hamburger{display:flex}.sidebar{display:none}.main{margin-left:0}.panic-grid{grid-template-columns:1fr}.chapter-map{grid-template-columns:1fr}}
@media(max-width:520px){.content-wrap{padding:24px 20px 80px}.hf-title{font-size:30px}}
@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}
.discere-box{background:linear-gradient(135deg,rgba(79,123,232,.08),rgba(207,20,43,.05));border:1px solid var(--blue-border);border-radius:var(--r4);overflow:hidden;margin:28px 0 0}
.discere-hd{background:var(--blue-dim);border-bottom:1px solid var(--blue-border);padding:11px 20px;display:flex;align-items:center;gap:10px}
.discere-hd-icon{font-size:16px}
.discere-hd-text{font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:2px;color:var(--blue);text-transform:uppercase}
.discere-body{padding:18px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.discere-desc{font-size:13px;color:var(--t2);line-height:1.6;flex:1;min-width:180px}
.discere-desc b{color:var(--t1)}
.discere-btn{font-family:var(--mono);font-size:12px;font-weight:700;padding:10px 20px;border-radius:var(--r2);background:var(--blue);color:#fff;border:none;cursor:pointer;white-space:nowrap;transition:opacity .15s;text-decoration:none;display:inline-block}
.discere-btn:hover{opacity:.85}

/* ══════ PREMIUM GATES ══════ */
.pg-ai{position:relative;margin:24px 0;padding:22px 22px 20px;background:linear-gradient(135deg,rgba(79,123,232,0.06),rgba(167,139,250,0.06));border:1px solid transparent;border-radius:16px;overflow:hidden;isolation:isolate}
.pg-ai::before{content:"";position:absolute;inset:0;border-radius:16px;padding:1px;background:linear-gradient(135deg,#4F7BE8,#A78BFA,#4F7BE8);-webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);-webkit-mask-composite:xor;mask-composite:exclude;background-size:200% 200%;animation:pg-border 4s linear infinite;z-index:-1}
@keyframes pg-border{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
.pg-ai-hd{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.pg-ai-ico{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#4F7BE8,#A78BFA);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;box-shadow:0 0 0 0 rgba(167,139,250,0.5);animation:pg-pulse 2s ease-in-out infinite}
@keyframes pg-pulse{0%{box-shadow:0 0 0 0 rgba(167,139,250,0.5)}70%{box-shadow:0 0 0 14px rgba(167,139,250,0)}100%{box-shadow:0 0 0 0 rgba(167,139,250,0)}}
.pg-ai-ttl{font-family:var(--mono);font-size:12px;font-weight:700;color:#A78BFA;letter-spacing:2px;text-transform:uppercase;line-height:1.2}
.pg-ai-sub{font-size:13px;color:var(--t2);line-height:1.5;margin-top:4px}
.pg-ai-chips{display:flex;flex-wrap:wrap;gap:6px;margin:14px 0 12px}
.pg-ai-chip{font-family:var(--mono);font-size:10.5px;padding:6px 10px;background:rgba(79,123,232,0.08);border:1px solid rgba(79,123,232,0.25);border-radius:999px;color:#4F7BE8;cursor:pointer;transition:all .15s}
.pg-ai-chip:hover{background:rgba(79,123,232,0.15);transform:translateY(-1px)}
.pg-ai-bubble{background:rgba(6,8,16,0.6);border:1px solid rgba(167,139,250,0.2);border-radius:12px;padding:12px 14px;margin-bottom:14px;position:relative;font-size:12.5px;color:var(--t2);line-height:1.55}
.pg-ai-bubble::before{content:"AI";position:absolute;top:-10px;left:12px;background:linear-gradient(135deg,#4F7BE8,#A78BFA);color:#fff;font-family:var(--mono);font-size:9px;font-weight:700;padding:2px 7px;border-radius:4px;letter-spacing:1px}
.pg-ai-typing{display:inline-flex;gap:3px;margin-left:4px;vertical-align:middle}
.pg-ai-typing span{width:5px;height:5px;border-radius:50%;background:#A78BFA;animation:pg-typing 1.4s ease-in-out infinite}
.pg-ai-typing span:nth-child(2){animation-delay:0.2s}
.pg-ai-typing span:nth-child(3){animation-delay:0.4s}
@keyframes pg-typing{0%,60%,100%{opacity:0.3;transform:translateY(0)}30%{opacity:1;transform:translateY(-3px)}}
.pg-ai-cta{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;background:linear-gradient(135deg,#4F7BE8,#A78BFA);color:#fff;border:none;border-radius:10px;font-family:var(--mono);font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;cursor:pointer;transition:all .2s;box-shadow:0 4px 18px rgba(79,123,232,0.3)}
.pg-ai-cta:hover{transform:translateY(-2px);box-shadow:0 6px 24px rgba(79,123,232,0.4)}
.pg-ai-badge{font-family:var(--mono);font-size:9px;color:#A78BFA;padding:3px 8px;background:rgba(167,139,250,0.1);border:1px solid rgba(167,139,250,0.3);border-radius:999px;letter-spacing:1.5px;margin-left:10px}
.pg-disc{position:relative;margin:24px 0;padding:22px;background:linear-gradient(135deg,rgba(76,175,125,0.05),rgba(52,211,153,0.05));border:1px solid rgba(76,175,125,0.25);border-radius:16px;overflow:hidden}
.pg-disc::before{content:"";position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,#4CAF7D,#34D399,#4CAF7D);background-size:200% 100%;animation:pg-slide 3s linear infinite}
@keyframes pg-slide{0%{background-position:0% 0}100%{background-position:200% 0}}
.pg-disc-hd{display:flex;align-items:center;gap:12px;margin-bottom:14px}
.pg-disc-ico{width:42px;height:42px;border-radius:12px;background:linear-gradient(135deg,#4CAF7D,#34D399);display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;position:relative}
.pg-disc-ico::after{content:"";position:absolute;inset:-3px;border:2px solid rgba(76,175,125,0.4);border-radius:14px;animation:pg-ring 2s ease-in-out infinite}
@keyframes pg-ring{0%,100%{transform:scale(1);opacity:0.6}50%{transform:scale(1.1);opacity:0}}
.pg-disc-ttl{font-family:var(--mono);font-size:12px;font-weight:700;color:#4CAF7D;letter-spacing:2px;text-transform:uppercase}
.pg-disc-sub{font-size:13px;color:var(--t2);line-height:1.5;margin-top:4px}
.pg-disc-split{display:grid;grid-template-columns:1fr auto 1fr;gap:12px;align-items:center;margin:16px 0;padding:12px;background:rgba(6,8,16,0.5);border:1px solid rgba(76,175,125,0.15);border-radius:12px}
.pg-disc-col{text-align:center}
.pg-disc-col-ttl{font-family:var(--mono);font-size:8.5px;color:var(--t3);text-transform:uppercase;letter-spacing:1.5px;margin-bottom:6px}
.pg-disc-col-val{font-size:22px;font-weight:700;color:var(--t2);line-height:1}
.pg-disc-col.on .pg-disc-col-val{background:linear-gradient(135deg,#4CAF7D,#34D399);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.pg-disc-col-sub{font-size:10px;color:var(--t3);margin-top:3px}
.pg-disc-arrow{font-size:16px;color:#4CAF7D;font-weight:700}
.pg-disc-stats{display:flex;gap:16px;margin:12px 0 16px;flex-wrap:wrap}
.pg-disc-stat{display:flex;align-items:baseline;gap:6px}
.pg-disc-stat-n{font-size:19px;font-weight:700;color:#4CAF7D}
.pg-disc-stat-l{font-size:10.5px;color:var(--t3);font-family:var(--mono);text-transform:uppercase;letter-spacing:1px}
.pg-disc-cta{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;background:linear-gradient(135deg,#4CAF7D,#34D399);color:#060810;border:none;border-radius:10px;font-family:var(--mono);font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;cursor:pointer;transition:all .2s;box-shadow:0 4px 18px rgba(76,175,125,0.3)}
.pg-disc-cta:hover{transform:translateY(-2px);box-shadow:0 6px 24px rgba(76,175,125,0.4)}
.pg-disc-badge{font-family:var(--mono);font-size:9px;color:#4CAF7D;padding:3px 8px;background:rgba(76,175,125,0.12);border:1px solid rgba(76,175,125,0.3);border-radius:999px;letter-spacing:1.5px;margin-left:10px}
.paywall-modal{position:fixed;inset:0;z-index:9999;background:rgba(6,8,16,0.88);backdrop-filter:blur(8px);display:none;align-items:center;justify-content:center;padding:20px}
.paywall-modal.show{display:flex}
.paywall-card{background:var(--bg-surface);border:1px solid rgba(201,162,39,0.3);border-radius:16px;max-width:440px;width:100%;padding:28px 24px;position:relative;animation:pwSlide 0.25s ease-out}
@keyframes pwSlide{from{transform:translateY(16px);opacity:0}to{transform:translateY(0);opacity:1}}
.paywall-close{position:absolute;top:12px;right:12px;background:transparent;border:none;color:var(--t2);font-size:20px;cursor:pointer;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center}
.paywall-close:hover{background:var(--bg-elevated);color:var(--t1)}
.paywall-h{font-size:20px;font-weight:800;color:var(--t1);margin-bottom:6px;padding-right:32px}
.paywall-sub{color:var(--t2);font-size:13px;line-height:1.55;margin-bottom:18px}
.paywall-tiers{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:18px}
.paywall-tier{padding:14px 12px;background:var(--bg-input);border:1px solid var(--bd-mid);border-radius:var(--r3);position:relative;cursor:pointer;transition:all 0.15s}
.paywall-tier.pro{border-color:rgba(201,162,39,0.4);background:linear-gradient(135deg,rgba(201,162,39,0.05),rgba(207,20,43,0.05))}
.paywall-tier.pro::before{content:"POPULAR";position:absolute;top:-8px;right:10px;background:linear-gradient(135deg,#C9A227,#CF142B);color:#fff;font-family:var(--mono);font-size:8px;font-weight:800;padding:2px 8px;border-radius:999px;letter-spacing:0.1em}
.paywall-tier-lbl{font-family:var(--mono);font-size:9px;color:var(--t3);text-transform:uppercase;letter-spacing:0.1em;margin-bottom:4px}
.paywall-tier-name{font-size:14px;font-weight:700;color:var(--t1);margin-bottom:2px}
.paywall-tier-price{font-family:var(--mono);font-size:16px;font-weight:800;color:var(--gold)}
.paywall-tier-price .per{font-size:10px;color:var(--t3);font-weight:400}
.paywall-tier-feat{font-size:10.5px;color:var(--t2);margin-top:8px;line-height:1.5}
.paywall-cta{width:100%;padding:12px 18px;background:linear-gradient(135deg,#C9A227,#CF142B);color:#fff;border:none;border-radius:var(--r3);font-family:var(--mono);font-size:13px;font-weight:800;letter-spacing:0.03em;text-transform:uppercase;cursor:pointer;transition:all 0.2s}
.paywall-cta:hover{transform:translateY(-1px);box-shadow:0 4px 18px rgba(201,162,39,0.4)}
.paywall-note{text-align:center;font-family:var(--mono);font-size:10px;color:var(--t3);margin-top:10px}
.paywall-note strong{color:#4CAF7D}

/* Uski zasloni: kartice i tablice klize unutar sebe, stranica se ne širi. */
@media(max-width:640px){.tabs-wrap{max-width:100%;overflow-x:auto}.layer table{display:block;max-width:100%;overflow-x:auto}.layer>div{max-width:100%;overflow-x:auto}}
</style>
</head>
<body>
<div class="union-bar"></div>
<button class="hamburger" onclick="openMobDrawer()" aria-label="Otvori navigaciju">
  <svg viewBox="0 0 20 20" fill="none"><path d="M3 5h14M3 10h14M3 15h14" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>
</button>
<div class="mob-drawer" id="mobDrawer" role="dialog" aria-modal="true">
  <button class="mob-drawer-close" onclick="closeMobDrawer()">✕ Zatvori</button>
  <div onclick="closeMobDrawer();backToList()" style="display:flex;align-items:center;gap:8px;padding:10px 0;font-size:12px;font-family:var(--mono);color:var(--t3);cursor:pointer;border-bottom:1px solid var(--bd);margin-bottom:8px">
    <span>←</span> Sva poglavlja
  </div>
  <div class="sb-label">// Blok 1 — Start + Ispit</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(1)" style="cursor:pointer"><span class="sb-dot"></span> 01 · Engleski na državnoj maturi</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(2)" style="cursor:pointer"><span class="sb-dot"></span> 02 · Kako koristiti skriptu</div>
  <div class="sb-label">// Blok 2 — Grammar Core</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(3)" style="cursor:pointer"><span class="sb-dot"></span> 03 · Vremena koja se miješaju</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(4)" style="cursor:pointer"><span class="sb-dot"></span> 04 · Perfect vremena</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(5)" style="cursor:pointer"><span class="sb-dot"></span> 05 · Conditionals</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(6)" style="cursor:pointer"><span class="sb-dot"></span> 06 · Passive i Reported Speech</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(7)" style="cursor:pointer"><span class="sb-dot"></span> 07 · Modali, članovi, kvantifikatori</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(8)" style="cursor:pointer"><span class="sb-dot"></span> 08 · Prijedlozi, linkeri, relative clauses</div>
  <div class="sb-label">// Blok 3 — Use of English</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(9)" style="cursor:pointer"><span class="sb-dot"></span> 09 · Word formation</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(10)" style="cursor:pointer"><span class="sb-dot"></span> 10 · Dopunjavanje ponuđenim riječima</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(11)" style="cursor:pointer"><span class="sb-dot"></span> 11 · Key word transformation</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(12)" style="cursor:pointer"><span class="sb-dot"></span> 12 · Multiple choice cloze</div>
  <div class="sb-label">// Blok 4 — Writing</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(13)" style="cursor:pointer"><span class="sb-dot"></span> 13 · Esej — argumentacija</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(14)" style="cursor:pointer"><span class="sb-dot"></span> 14 · Esej — bodovanje i greške</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(15)" style="cursor:pointer"><span class="sb-dot"></span> 15 · E-mail i formalno pismo</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(16)" style="cursor:pointer"><span class="sb-dot"></span> 16 · Članak i recenzija</div>
  <div class="sb-label">// Blok 5 — Reading + Listening</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(17)" style="cursor:pointer"><span class="sb-dot"></span> 17 · Reading i listening — strategija</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(18)" style="cursor:pointer"><span class="sb-dot"></span> 18 · Reading — tipovi pitanja</div>
  <div class="sb-label">// Blok 6 — Vocab + Exam</div>
  <div class="sb-item done-ch" onclick="closeMobDrawer();navigateChapter(19)" style="cursor:pointer"><span class="sb-dot"></span> 19 · Vokabular i frazalni glagoli</div>
  <div class="sb-item active" onclick="closeMobDrawer();navigateChapter(20)" style="cursor:pointer"><span class="sb-dot"></span> 20 · Završna priprema</div>
</div>




<nav class="sidebar" aria-label="Navigacija poglavljima">
  <div class="sb-brand">
    <div class="sb-logo" aria-hidden="true">
      <svg viewBox="0 0 14 14" fill="none"><path d="M2 3h10M2 7h7M2 11h5" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>
    </div>
  </div>
  <div class="sb-back-btn" onclick="backToList()" style="display:flex;align-items:center;gap:8px;padding:9px 18px;font-size:11.5px;font-family:var(--mono);color:var(--t3);cursor:pointer;border-bottom:1px solid var(--bd);transition:color .12s" onmouseover="this.style.color='var(--t1)'" onmouseout="this.style.color='var(--t3)'">
    <span style="font-size:10px">←</span> Sva poglavlja
  </div>
  <div class="sb-label">// Blok 1 — Start + Ispit</div>
  <div class="sb-item done-ch" onclick="navigateChapter(1)" style="cursor:pointer"><span class="sb-dot"></span>01 · Engleski na državnoj maturi</div>
  <div class="sb-item done-ch" onclick="navigateChapter(2)" style="cursor:pointer"><span class="sb-dot"></span>02 · Kako koristiti skriptu</div>
  <div class="sb-label">// Blok 2 — Grammar Core</div>
  <div class="sb-item done-ch" onclick="navigateChapter(3)" style="cursor:pointer"><span class="sb-dot"></span>03 · Vremena koja se miješaju</div>
  <div class="sb-item done-ch" onclick="navigateChapter(4)" style="cursor:pointer"><span class="sb-dot"></span>04 · Perfect vremena</div>
  <div class="sb-item done-ch" onclick="navigateChapter(5)" style="cursor:pointer"><span class="sb-dot"></span>05 · Conditionals</div>
  <div class="sb-item done-ch" onclick="navigateChapter(6)" style="cursor:pointer"><span class="sb-dot"></span>06 · Passive i Reported Speech</div>
  <div class="sb-item done-ch" onclick="navigateChapter(7)" style="cursor:pointer"><span class="sb-dot"></span>07 · Modali, članovi, kvantifikatori</div>
  <div class="sb-item done-ch" onclick="navigateChapter(8)" style="cursor:pointer"><span class="sb-dot"></span>08 · Prijedlozi, linkeri, relative clauses</div>
  <div class="sb-label">// Blok 3 — Use of English</div>
  <div class="sb-item done-ch" onclick="navigateChapter(9)" style="cursor:pointer"><span class="sb-dot"></span>09 · Word formation</div>
  <div class="sb-item done-ch" onclick="navigateChapter(10)" style="cursor:pointer"><span class="sb-dot"></span>10 · Dopunjavanje ponuđenim riječima</div>
  <div class="sb-item done-ch" onclick="navigateChapter(11)" style="cursor:pointer"><span class="sb-dot"></span>11 · Key word transformation</div>
  <div class="sb-item done-ch" onclick="navigateChapter(12)" style="cursor:pointer"><span class="sb-dot"></span>12 · Multiple choice cloze</div>
  <div class="sb-label">// Blok 4 — Writing</div>
  <div class="sb-item done-ch" onclick="navigateChapter(13)" style="cursor:pointer"><span class="sb-dot"></span>13 · Esej — argumentacija</div>
  <div class="sb-item done-ch" onclick="navigateChapter(14)" style="cursor:pointer"><span class="sb-dot"></span>14 · Esej — bodovanje i greške</div>
  <div class="sb-item done-ch" onclick="navigateChapter(15)" style="cursor:pointer"><span class="sb-dot"></span>15 · E-mail i formalno pismo</div>
  <div class="sb-item done-ch" onclick="navigateChapter(16)" style="cursor:pointer"><span class="sb-dot"></span>16 · Članak i recenzija</div>
  <div class="sb-label">// Blok 5 — Reading + Listening</div>
  <div class="sb-item done-ch" onclick="navigateChapter(17)" style="cursor:pointer"><span class="sb-dot"></span>17 · Reading i listening — strategija</div>
  <div class="sb-item done-ch" onclick="navigateChapter(18)" style="cursor:pointer"><span class="sb-dot"></span>18 · Reading — tipovi pitanja</div>
  <div class="sb-label">// Blok 6 — Vocab + Exam</div>
  <div class="sb-item done-ch" onclick="navigateChapter(19)" style="cursor:pointer"><span class="sb-dot"></span>19 · Vokabular i frazalni glagoli</div>
  <div class="sb-item active" onclick="navigateChapter(20)" style="cursor:pointer"><span class="sb-dot"></span>20 · Završna priprema</div>
<div class="sb-footer">20 / 20 · završna priprema<br>maturiraj.hr</div>
</nav>


<button class="back-top" id="backTop" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="Natrag na vrh">↑</button>
<main class="main">
<div class="content-wrap">
  <div class="breadcrumb">
    <span style="cursor:pointer" onclick="backToList()">← chapters</span>
    <span class="bc-sep">/</span><span>blok-6</span>
    <span class="bc-sep">/</span><span class="bc-active">zavrsna-priprema</span>
  </div>
  <div class="tabs-wrap" role="tablist">
    <div class="tab active" role="tab" aria-selected="true" onclick="switchTab(0)" onkeydown="tabKey(event,0)" tabindex="0">🏁 Finalni savjeti<span class="tab-check">✓</span></div>
    <div class="tab" role="tab" aria-selected="false" onclick="switchTab(1)" onkeydown="tabKey(event,1)" tabindex="-1">📋 Panic kartice<span class="tab-check">✓</span></div>
    <div class="tab" role="tab" aria-selected="false" onclick="switchTab(2)" onkeydown="tabKey(event,2)" tabindex="-1">✅ Checklist<span class="tab-check">✓</span></div>
  </div>
  <div class="tab-progress-row">
    <div class="tab-prog-item active" id="tp0" onclick="switchTab(0)"><span class="tp-dot"></span>Finalni savjeti</div>
    <span class="tp-arrow">→</span>
    <div class="tab-prog-item" id="tp1" onclick="switchTab(1)"><span class="tp-dot"></span>Panic kartice</div>
    <span class="tp-arrow">→</span>
    <div class="tab-prog-item" id="tp2" onclick="switchTab(2)"><span class="tp-dot"></span>Master checklist</div>
    <div class="time-est">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style="opacity:.5"><circle cx="6" cy="6" r="5" stroke="currentColor" stroke-width="1.2"/><path d="M6 3v3l2 1" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>
      ~30 min
    </div>
  </div>

  <!-- ═══ LAYER 0 — FINALNI SAVJETI ═══ -->
  <div class="layer active" id="l0">
    <div class="hero-final">
      <div class="hf-eyebrow">chapter 20 of 20 · završno poglavlje · blok 6</div>
      <h1 class="hf-title"><span class="g1">Spreman/na</span> si.<br><span class="g2">Pokaži što znaš.</span></h1>
      <p class="hf-sub">Prošao/la si svih 20 poglavlja. Gramatika, writing, reading, listening, vokabular — sve je tu. Ovo su zadnji savjeti koji ostaju s tobom na ispitu.</p>
      <div class="hf-badges">
        <span class="hf-badge gold">🏆 20 / 20 poglavlja</span>
        <span class="hf-badge blue">📖 Viša razina</span>
        <span class="hf-badge green">✓ Spreman/na za maturu</span>
      </div>
    </div>

    <div class="sec-label">// dan ispita — što raditi</div>
    <div class="exam-timeline">
      <div class="et-head">VREMENSKI PLAN — DAN MATURE</div>
      <div class="et-row">
        <div class="et-time">Navečer prije</div>
        <div class="et-desc">Pripremi pribor, ispiši panic kartice za ponavljanje kod kuće. <b>Ne uči novu gramatiku.</b> Ponovi 5–10 ključnih strukturnih formula. Spavaj dovoljno — umor ubija koncentraciju.</div>
      </div>
      <div class="et-row">
        <div class="et-time">Jutro</div>
        <div class="et-desc">Lagani doručak. Ponovi panic kartice, ne cijele skripte. <b>Dođi 15 min ranije</b> da se smiriš i smjestiš.</div>
      </div>
      <div class="et-row">
        <div class="et-time">Čitanje</div>
        <div class="et-desc"><b>70 min · 40 bodova.</b> Čitaj pitanja prije teksta. Skim (~90 sek), pa scan za odgovore. Označi teška pitanja i vrati im se. Ostavi nekoliko minuta za prijenos odgovora na list.</div>
      </div>
      <div class="et-row">
        <div class="et-time">Slušanje</div>
        <div class="et-desc"><b>Oko 35 min · 25 bodova.</b> Svaki tekst slušaš dvaput. U stankama čitaj pitanja. Na kraju imaš 5 minuta za označavanje odgovora na listu.</div>
      </div>
      <div class="et-row">
        <div class="et-time">Pisanje</div>
        <div class="et-desc"><b>75 min · 20 bodova.</b> Jedan raspravljački esej od 200 do 250 riječi. Oko 10 min plan, oko 50 min pisanje, 15 min provjera i čistopis. Boduje se samo list za čistopis.</div>
      </div>
    </div>

    <div class="sec-label">// 10 zlatnih pravila za dan ispita</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0 28px">
      <div style="background:var(--bg-card);border:1px solid var(--brit-green-bd);border-radius:var(--r3);padding:14px 16px;display:flex;gap:12px;align-items:flex-start">
        <div style="width:28px;height:28px;border-radius:50%;background:var(--brit-green);color:#060810;font-family:var(--mono);font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">1</div>
        <div style="font-size:13px;color:var(--t2);font-family:var(--mono);line-height:1.55"><b style="color:var(--t1)">Nikad prazno.</b> Nema negativnih bodova. Uvijek zaokruži nešto.</div>
      </div>
      <div style="background:var(--bg-card);border:1px solid var(--brit-green-bd);border-radius:var(--r3);padding:14px 16px;display:flex;gap:12px;align-items:flex-start">
        <div style="width:28px;height:28px;border-radius:50%;background:var(--brit-green);color:#060810;font-family:var(--mono);font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">2</div>
        <div style="font-size:13px;color:var(--t2);font-family:var(--mono);line-height:1.55"><b style="color:var(--t1)">Reading: pitanja PRVO.</b> Uvijek čitaj pitanja prije teksta.</div>
      </div>
      <div style="background:var(--bg-card);border:1px solid var(--brit-green-bd);border-radius:var(--r3);padding:14px 16px;display:flex;gap:12px;align-items:flex-start">
        <div style="width:28px;height:28px;border-radius:50%;background:var(--brit-green);color:#060810;font-family:var(--mono);font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">3</div>
        <div style="font-size:13px;color:var(--t2);font-family:var(--mono);line-height:1.55"><b style="color:var(--t1)">Esej: 200–250 riječi. Ispod 200 gubiš bodove, iznad 250 nema dodatnih.</b></div>
      </div>
      <div style="background:var(--bg-card);border:1px solid var(--brit-green-bd);border-radius:var(--r3);padding:14px 16px;display:flex;gap:12px;align-items:flex-start">
        <div style="width:28px;height:28px;border-radius:50%;background:var(--brit-green);color:#060810;font-family:var(--mono);font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">4</div>
        <div style="font-size:13px;color:var(--t2);font-family:var(--mono);line-height:1.55"><b style="color:var(--t1)">Listening: čitaj u stanci. Svaki tekst čuješ dvaput — u drugom slušanju provjeri nejasno.</b></div>
      </div>
      <div style="background:var(--bg-card);border:1px solid var(--brit-green-bd);border-radius:var(--r3);padding:14px 16px;display:flex;gap:12px;align-items:flex-start">
        <div style="width:28px;height:28px;border-radius:50%;background:var(--brit-green);color:#060810;font-family:var(--mono);font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">5</div>
        <div style="font-size:13px;color:var(--t2);font-family:var(--mono);line-height:1.55"><b style="color:var(--t1)">Umetanje rečenica: prati zamjenice. This, they, such i linkeri otkrivaju što dolazi prije praznine.</b></div>
      </div>
      <div style="background:var(--bg-card);border:1px solid var(--brit-green-bd);border-radius:var(--r3);padding:14px 16px;display:flex;gap:12px;align-items:flex-start">
        <div style="width:28px;height:28px;border-radius:50%;background:var(--brit-green);color:#060810;font-family:var(--mono);font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">6</div>
        <div style="font-size:13px;color:var(--t2);font-family:var(--mono);line-height:1.55"><b style="color:var(--t1)">Esej: 4 odlomka, obje strane i vlastito mišljenje. Bez jedne strane najviše 3/5, bez mišljenja najviše 4/5 za Izvršenje zadatka.</b></div>
      </div>
      <div style="background:var(--bg-card);border:1px solid var(--brit-green-bd);border-radius:var(--r3);padding:14px 16px;display:flex;gap:12px;align-items:flex-start">
        <div style="width:28px;height:28px;border-radius:50%;background:var(--brit-green);color:#060810;font-family:var(--mono);font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">7</div>
        <div style="font-size:13px;color:var(--t2);font-family:var(--mono);line-height:1.55"><b style="color:var(--t1)">Formalni ton.</b> Bez kontrakcija u formalnom pisanju. Bez slenga.</div>
      </div>
      <div style="background:var(--bg-card);border:1px solid var(--brit-green-bd);border-radius:var(--r3);padding:14px 16px;display:flex;gap:12px;align-items:flex-start">
        <div style="width:28px;height:28px;border-radius:50%;background:var(--brit-green);color:#060810;font-family:var(--mono);font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">8</div>
        <div style="font-size:13px;color:var(--t2);font-family:var(--mono);line-height:1.55"><b style="color:var(--t1)">List za odgovore: jedan odgovor po zadatku. Dva označena odgovora = 0 bodova.</b></div>
      </div>
      <div style="background:var(--bg-card);border:1px solid var(--brit-green-bd);border-radius:var(--r3);padding:14px 16px;display:flex;gap:12px;align-items:flex-start">
        <div style="width:28px;height:28px;border-radius:50%;background:var(--brit-green);color:#060810;font-family:var(--mono);font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">9</div>
        <div style="font-size:13px;color:var(--t2);font-family:var(--mono);line-height:1.55"><b style="color:var(--t1)">Parafraz je ključ.</b> Točan odgovor najčešće je izrečen drugim riječima. Uspoređuj smisao, a ne riječi.</div>
      </div>
      <div style="background:var(--bg-card);border:1px solid var(--brit-green-bd);border-radius:var(--r3);padding:14px 16px;display:flex;gap:12px;align-items:flex-start">
        <div style="width:28px;height:28px;border-radius:50%;background:var(--brit-green);color:#060810;font-family:var(--mono);font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0">10</div>
        <div style="font-size:13px;color:var(--t2);font-family:var(--mono);line-height:1.55"><b style="color:var(--t1)">Upravljaj vremenom.</b> Za 40 zadataka čitanja imaš 70 minuta. Zaokruži i nastavi. Vrati se.</div>
      </div>
    </div>

    <!-- AKO IMAŠ SAMO 2 SATA -->
    <div class="sec-label">// ako imaš samo 2 sata — prioritetni plan</div>
    <p style="font-size:13px;color:var(--t2);font-family:var(--mono);margin-bottom:16px">Ne možeš ponoviti sve. Ovo je redoslijed koji daje najveći povrat na uloženo vrijeme. Radi od 1 prema 5 — zaustavi se gdje te stigne sat.</p>

    <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:8px">

      <!-- Prioritet 1 -->
      <div style="background:var(--bg-card);border:1px solid var(--union-red-bd);border-radius:var(--r3);overflow:hidden">
        <div style="padding:10px 16px;background:var(--union-red-dim);border-bottom:1px solid var(--union-red-bd);display:flex;align-items:center;gap:12px">
          <span style="font-family:var(--serif);font-size:22px;font-weight:900;color:var(--union-red);line-height:1">1</span>
          <div>
            <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:var(--t1)">Esej struktura — 4 odlomka, obje strane, zaključak</div>
            <div style="font-family:var(--mono);font-size:10px;color:var(--t3);margin-top:2px">Pisanje nosi trećinu rezultata · nizak bod za Izvršenje zadatka ograničava ostale kriterije</div>
          </div>
          <span style="font-family:var(--mono);font-size:10px;color:var(--union-red);margin-left:auto;white-space:nowrap">~25 min</span>
        </div>
        <div style="padding:10px 16px;font-size:12.5px;color:var(--t2);font-family:var(--mono);line-height:1.7">
          Ponovi: uvod (parafraz + najava obje strane) · za-odlomak (topic sentence + elaboracija + primjer) · kontra-odlomak (On the other hand...) · zaključak (In conclusion... In my opinion...). Provjeri: bez kontrakcija, 200–250 riječi, formalni linkeri.
        </div>
      </div>

      <!-- Prioritet 2 -->
      <div style="background:var(--bg-card);border:1px solid var(--bd-mid);border-radius:var(--r3);overflow:hidden">
        <div style="padding:10px 16px;background:var(--bg-surface);border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:12px">
          <span style="font-family:var(--serif);font-size:22px;font-weight:900;color:var(--blue);line-height:1">2</span>
          <div>
            <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:var(--t1)">Umetanje rečenica i povezivanje</div>
            <div style="font-family:var(--mono);font-size:10px;color:var(--t3);margin-top:2px">Skupine 1 i 3 čitanja · 18 od 40 bodova</div>
          </div>
          <span style="font-family:var(--mono);font-size:10px;color:var(--blue);margin-left:auto;white-space:nowrap">~20 min</span>
        </div>
        <div style="padding:10px 16px;font-size:12.5px;color:var(--t2);font-family:var(--mono);line-height:1.7">
          Riješi vježbu povezivanja i umetanja u P17. Pravila: podvuci ključne pojmove, traži parafrazu, prati zamjenice i linkere oko praznine, na kraju provjeri rečenice koje su ostale viška.
        </div>
      </div>

      <!-- Prioritet 3 -->
      <div style="background:var(--bg-card);border:1px solid var(--bd-mid);border-radius:var(--r3);overflow:hidden">
        <div style="padding:10px 16px;background:var(--bg-surface);border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:12px">
          <span style="font-family:var(--serif);font-size:22px;font-weight:900;color:var(--amber);line-height:1">3</span>
          <div>
            <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:var(--t1)">Višestruki izbor — eliminacija</div>
            <div style="font-family:var(--mono);font-size:10px;color:var(--t3);margin-top:2px">Čitanje i slušanje · 20 zadataka</div>
          </div>
          <span style="font-family:var(--mono);font-size:10px;color:var(--amber);margin-left:auto;white-space:nowrap">~15 min</span>
        </div>
        <div style="padding:10px 16px;font-size:12.5px;color:var(--t2);font-family:var(--mono);line-height:1.7">
          Ukloni opcije koje pretjeruju (all, never), govore suprotno ili odgovaraju na drugo pitanje. Za preostale nađi dokaz u tekstu. Ne koristi vlastito znanje.
        </div>
      </div>

      <!-- Prioritet 4 -->
      <div style="background:var(--bg-card);border:1px solid var(--bd-mid);border-radius:var(--r3);overflow:hidden">
        <div style="padding:10px 16px;background:var(--bg-surface);border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:12px">
          <span style="font-family:var(--serif);font-size:22px;font-weight:900;color:var(--brit-green);line-height:1">4</span>
          <div>
            <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:var(--t1)">Collocations — top 8 koje se stalno testiraju</div>
            <div style="font-family:var(--mono);font-size:10px;color:var(--t3);margin-top:2px">Skupine 4 i 5 čitanja · 16 bodova</div>
          </div>
          <span style="font-family:var(--mono);font-size:10px;color:var(--brit-green);margin-left:auto;white-space:nowrap">~15 min</span>
        </div>
        <div style="padding:10px 16px;font-size:12.5px;color:var(--t2);font-family:var(--mono);line-height:1.7">
          Nauči napamet: <b style="color:var(--t1)">take</b> advantage · <b style="color:var(--t1)">keep</b> track · <b style="color:var(--t1)">carry out</b> research · <b style="color:var(--t1)">make</b> a decision · <b style="color:var(--t1)">raise</b> awareness · <b style="color:var(--t1)">result in</b> (ne "result to") · <b style="color:var(--t1)">shed</b> light on · <b style="color:var(--t1)">take into</b> account (ne "take in account").
        </div>
      </div>

      <!-- Prioritet 5 -->
      <div style="background:var(--bg-card);border:1px solid var(--bd-mid);border-radius:var(--r3);overflow:hidden">
        <div style="padding:10px 16px;background:var(--bg-surface);border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:12px">
          <span style="font-family:var(--serif);font-size:22px;font-weight:900;color:var(--gold);line-height:1">5</span>
          <div>
            <div style="font-family:var(--mono);font-size:12px;font-weight:700;color:var(--t1)">for / since + Present Perfect — jedna greška, puno bodova</div>
            <div style="font-family:var(--mono);font-size:10px;color:var(--t3);margin-top:2px">Dopunjavanje teksta + gramatika u eseju</div>
          </div>
          <span style="font-family:var(--mono);font-size:10px;color:var(--gold);margin-left:auto;white-space:nowrap">~5 min</span>
        </div>
        <div style="padding:10px 16px;font-size:12.5px;color:var(--t2);font-family:var(--mono);line-height:1.7">
          <b style="color:var(--t1)">for</b> + trajanje (for three years · for a week) · <b style="color:var(--t1)">since</b> + trenutak (since 2019 · since Monday · since I was young). Since ide uz Present Perfect ili Past Perfect. For može i uz Past Simple, ali za završeno razdoblje: "I lived there for ten years" znači da više ne živiš tamo.
        </div>
      </div>

    </div>

    <div style="background:var(--blue-dim);border:1px solid var(--blue-border);border-radius:var(--r2);padding:10px 14px;font-family:var(--mono);font-size:11.5px;color:var(--t2);margin-bottom:28px;line-height:1.7">
      ⏱ Ako imaš samo <b style="color:var(--t1)">1 sat</b>: napravi samo 1 i 2. · Ako imaš <b style="color:var(--t1)">30 minuta</b>: pročitaj panic kartice za esej i čitanje. · Ako imaš <b style="color:var(--t1)">5 minuta</b>: pročitaj jednu panic karticu, duboko diši.
    </div>

    <div class="sec-label">// mapa poglavlja — brzi pregled cijele skripte</div>
    <div class="chapter-map">
      <button class="cm-item" onclick="navigateChapter(1)"><div class="cm-num done">1</div><div><div class="cm-title">Engleski na državnoj maturi</div><div class="cm-sub">struktura · bodovanje</div></div></button>
      <button class="cm-item" onclick="navigateChapter(2)"><div class="cm-num done">2</div><div><div class="cm-title">Kako koristiti skriptu</div><div class="cm-sub">redoslijed · navike</div></div></button>
      <button class="cm-item" onclick="navigateChapter(3)"><div class="cm-num done">3</div><div><div class="cm-title">Vremena koja se miješaju</div><div class="cm-sub">Simple · Continuous · budućnost</div></div></button>
      <button class="cm-item" onclick="navigateChapter(4)"><div class="cm-num done">4</div><div><div class="cm-title">Perfect vremena</div><div class="cm-sub">have/has + P.P. · for/since</div></div></button>
      <button class="cm-item" onclick="navigateChapter(5)"><div class="cm-num done">5</div><div><div class="cm-title">Conditionals</div><div class="cm-sub">0/1/2/3 · mixed</div></div></button>
      <button class="cm-item" onclick="navigateChapter(6)"><div class="cm-num done">6</div><div><div class="cm-title">Passive i Reported Speech</div><div class="cm-sub">pasiv · backshift · say/tell</div></div></button>
      <button class="cm-item" onclick="navigateChapter(7)"><div class="cm-num done">7</div><div><div class="cm-title">Modali, članovi, kvantifikatori</div><div class="cm-sub">must/can/should · a/an/the</div></div></button>
      <button class="cm-item" onclick="navigateChapter(8)"><div class="cm-num done">8</div><div><div class="cm-title">Prijedlozi, linkeri, relative clauses</div><div class="cm-sub">at/in/on · linkeri · who/which</div></div></button>
      <button class="cm-item" onclick="navigateChapter(9)"><div class="cm-num done">9</div><div><div class="cm-title">Word formation</div><div class="cm-sub">sufiksi · prefiksi</div></div></button>
      <button class="cm-item" onclick="navigateChapter(10)"><div class="cm-num done">10</div><div><div class="cm-title">Dopunjavanje ponuđenim riječima</div><div class="cm-sub">riječ u kontekstu</div></div></button>
      <button class="cm-item" onclick="navigateChapter(11)"><div class="cm-num done">11</div><div><div class="cm-title">Key word transformation</div><div class="cm-sub">dodatna vježba</div></div></button>
      <button class="cm-item" onclick="navigateChapter(12)"><div class="cm-num done">12</div><div><div class="cm-title">Multiple choice cloze</div><div class="cm-sub">kolokacije · distraktori</div></div></button>
      <button class="cm-item" onclick="navigateChapter(13)"><div class="cm-num done">13</div><div><div class="cm-title">Esej — argumentacija</div><div class="cm-sub">raspravljački esej · linkeri</div></div></button>
      <button class="cm-item" onclick="navigateChapter(14)"><div class="cm-num done">14</div><div><div class="cm-title">Esej — bodovanje i greške</div><div class="cm-sub">ljestvica 4×5 · broj riječi</div></div></button>
      <button class="cm-item" onclick="navigateChapter(15)"><div class="cm-num done">15</div><div><div class="cm-title">E-mail i formalno pismo</div><div class="cm-sub">dodatna vježba</div></div></button>
      <button class="cm-item" onclick="navigateChapter(16)"><div class="cm-num done">16</div><div><div class="cm-title">Članak i recenzija</div><div class="cm-sub">dodatna vježba</div></div></button>
      <button class="cm-item" onclick="navigateChapter(17)"><div class="cm-num done">17</div><div><div class="cm-title">Reading i listening — strategija</div><div class="cm-sub">povezivanje · umetanje · slušanje</div></div></button>
      <button class="cm-item" onclick="navigateChapter(18)"><div class="cm-num done">18</div><div><div class="cm-title">Reading — tipovi pitanja</div><div class="cm-sub">višestruki izbor · parafraza</div></div></button>
      <button class="cm-item" onclick="navigateChapter(19)"><div class="cm-num done">19</div><div><div class="cm-title">Vokabular i frazalni glagoli</div><div class="cm-sub">frazalni glagoli · kolokacije</div></div></button>
      <button class="cm-item" style="border-color:var(--gold-bd);background:var(--gold-dim)" onclick="navigateChapter(20)"><div class="cm-num" style="background:var(--gold-dim);color:var(--gold);border-color:var(--gold-bd)">20</div><div><div class="cm-title" style="color:var(--gold)">Završna priprema</div><div class="cm-sub">kartice · checklist</div></div></button>
    </div>

    <div class="nav-row">
      <button class="nav-btn" onclick="navigateChapter(19)">← Poglavlje 19</button>
      <span class="nav-btn primary" onclick="switchTab(1)">Panic kartice →</span>
    </div>
  </div><!-- /l0 -->

  <!-- ═══ LAYER 1 — PANIC KARTICE ═══ -->
  <div class="layer" id="l1">
    <div class="sec-label">// panic kartice — sve što trebaš znati, na jednom mjestu</div>
    <p style="font-size:13px;color:var(--t2);font-family:var(--mono);margin-bottom:20px">Kartice su za ponavljanje prije ispita. U ispitnu prostoriju ne nosiš bilješke: dopuštena je samo kemijska olovka plave ili crne boje.</p>

    <div class="panic-grid">
      <div class="panic-card">
        <div class="pc-head">
          <span class="pc-emoji">✍️</span>
          <span class="pc-title">Key Word Transformation</span>
          <span class="pc-badge" style="background:var(--blue-dim);color:var(--blue);border-color:var(--blue-border)">KWT</span>
        </div>
        <div class="pc-body">
          <div class="pc-rule"><span class="pc-icon">→</span><div><b>Key word ostaje isti</b> — samo mijenjaj formu, ne i samu ključnu riječ</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div><b>2–5 riječi — stegnuti oblik broji se kao 2 riječi</b></div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>WISH + <b>Past Perfect</b> = žaljenje za prošlošću</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>TOO + adj / adj + ENOUGH</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>DESPITE + gerund (bez although)</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Pasiv: have/has/had + something + done</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>FOR + period, SINCE + point in time</div></div>
        </div>
      </div>

      <div class="panic-card">
        <div class="pc-head">
          <span class="pc-emoji">📝</span>
          <span class="pc-title">Multiple Choice Cloze</span>
          <span class="pc-badge" style="background:var(--gold-dim);color:var(--gold);border-color:var(--gold-bd)">MCC</span>
        </div>
        <div class="pc-body">
          <div class="pc-rule"><span class="pc-icon">→</span><div><b>Collocation, ne gramatika</b> — ali provjeri i gramatiku</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>do damage/research/homework</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>make a decision/mistake/progress</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>take a photo/risk/part in</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Čitaj cijelu rečenicu, ne samo prazninu</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Ukloni opcije koje ne idu uz prijedlog iza</div></div>
        </div>
      </div>

      <div class="panic-card">
        <div class="pc-head">
          <span class="pc-emoji">📄</span>
          <span class="pc-title">Esej (for-and-against)</span>
          <span class="pc-badge" style="background:var(--brit-green-dim);color:var(--brit-green);border-color:var(--brit-green-bd)">WRITING</span>
        </div>
        <div class="pc-body">
          <div class="pc-rule"><span class="pc-icon">→</span><div><b>4 odlomka:</b> Uvod → Za → Kontra → Zaključak</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div><b>200–250 riječi — prebrojano</b></div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Bez kontrakcija · obje strane obrađene</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Uvod = parafraz (ne kopija) pitanja</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Zaključak = sažetak + "In my opinion..."</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Linkers: Furthermore / However / On the other hand</div></div>
        </div>
      </div>

      <div class="panic-card">
        <div class="pc-head">
          <span class="pc-emoji">✉️</span>
          <span class="pc-title">E-mail i formalno pismo</span>
          <span class="pc-badge" style="background:var(--brit-green-dim);color:var(--brit-green);border-color:var(--brit-green-bd)">WRITING</span>
        </div>
        <div class="pc-body">
          <div class="pc-rule"><span class="pc-icon">→</span><div>Sir/Madam → <b>Yours faithfully</b></div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Mr/Ms Smith → <b>Yours sincerely</b></div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Prva rečenica: "I am writing to..."</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Žalba: problem → detalji → zahtjev</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>"I would be grateful if you could..."</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Neformalni: Best wishes / kontrakcije OK</div></div>
        </div>
      </div>

      <div class="panic-card">
        <div class="pc-head">
          <span class="pc-emoji">📰</span>
          <span class="pc-title">Članak i recenzija</span>
          <span class="pc-badge" style="background:var(--brit-green-dim);color:var(--brit-green);border-color:var(--brit-green-bd)">WRITING</span>
        </div>
        <div class="pc-body">
          <div class="pc-rule"><span class="pc-icon">→</span><div><b>Naslov je obavezan</b></div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Hook u prvoj rečenici: pitanje, imaginacija, stat</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Smije: "you", upitne rečenice, živopisan ton</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Recenzija mora imati: opis + evaluacija + preporuka</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>"I would wholeheartedly recommend..."</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Nije for-and-against — iznosi jednu perspektivu</div></div>
        </div>
      </div>

      <div class="panic-card">
        <div class="pc-head">
          <span class="pc-emoji">📖</span>
          <span class="pc-title">Reading strategija</span>
          <span class="pc-badge" style="background:var(--amber-dim);color:var(--amber);border-color:var(--amber-border)">READING</span>
        </div>
        <div class="pc-body">
          <div class="pc-rule"><span class="pc-icon">→</span><div><b>Pitanja PRVO,</b> pa skim, pa scan</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Povezivanje: traži parafrazu, ne iste riječi</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Umetanje: zamjenice i linkeri oko praznine</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Dopunjavanje: vrsta riječi, pa kolokacija</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Provjeri smisao, ne samo iste riječi</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Zapneš li, označi pitanje i nastavi</div></div>
        </div>
      </div>

      <div class="panic-card">
        <div class="pc-head">
          <span class="pc-emoji">🎧</span>
          <span class="pc-title">Listening strategija</span>
          <span class="pc-badge" style="background:var(--violet-dim);color:var(--violet);border-color:var(--violet-border)">LISTENING</span>
        </div>
        <div class="pc-body">
          <div class="pc-rule"><span class="pc-icon">→</span><div><b>Čitaj pitanja u pauzi UVIJEK</b> — svake sekunde</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Piši odmah kad čuješ odgovor</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Govore A pa ispravljaju na B → točno je B</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Propustio pitanje? Zaokruži nešto i nastavi</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Drugo slušanje: provjeri označena pitanja</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Nikad prazno — nema negativnih bodova</div></div>
        </div>
      </div>

      <div class="panic-card">
        <div class="pc-head">
          <span class="pc-emoji">📚</span>
          <span class="pc-title">Gramatika — top zamke</span>
          <span class="pc-badge" style="background:var(--union-red-dim);color:var(--union-red);border-color:var(--union-red-bd)">GRAM</span>
        </div>
        <div class="pc-body">
          <div class="pc-rule"><span class="pc-icon">→</span><div>Wish + <b>Past Simple</b> (sadašnja situacija)</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Wish + <b>Past Perfect</b> (prošlost)</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>If only = wish (intenzivnije)</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Used to / would = prošle navike</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Unless = if not (ne duplira negaciju)</div></div>
          <div class="pc-rule"><span class="pc-icon">→</span><div>Despite/In spite of + gerund/noun (ne clause)</div></div>
        </div>
      </div>
    </div>

    <div class="callout callout-tip">
      <div class="callout-icon">💡</div>
      <div class="callout-body">
        <div class="callout-title">Ispiši panic kartice</div>
        <div class="callout-text">Ponovi ih večer prije ispita. Na sam ispit bilješke, rječnik i korektor nisu dopušteni.</div>
      </div>
    </div>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:16px 0 28px">
      <a href="data:application/pdf;base64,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NzcgNjAwLjA5NzcgNjAwLjA5NzcgNjAwLjA5NzcgNjAwLjA5NzcgCiAgNjAwLjA5NzcgNjAwLjA5NzcgMzQ4LjE0NDUgNDU2LjA1NDcgNTIwLjk5NjEgODM3Ljg5MDYgNjk1LjgwMDggMTAwMS45NTMgODcyLjA3MDMgMzA2LjE1MjMgCiAgNDU3LjAzMTIgNDU3LjAzMTIgNTIyLjk0OTIgODM3Ljg5MDYgMzc5Ljg4MjggNDE1LjAzOTEgMzc5Ljg4MjggMzY1LjIzNDQgNjk1LjgwMDggNjk1LjgwMDggCiAgNjk1LjgwMDggNjk1LjgwMDggNjk1LjgwMDggNjk1LjgwMDggNjk1LjgwMDggNjk1LjgwMDggNjk1LjgwMDggNjk1LjgwMDggMzk5LjkwMjMgMzk5LjkwMjMgCiAgODM3Ljg5MDYgODM3Ljg5MDYgODM3Ljg5MDYgNTgwLjA3ODEgMTAwMCA3NzMuOTI1OCA3NjIuMjA3IDczMy44ODY3IDgzMC4wNzgxIDY4My4xMDU1IAogIDY4My4xMDU1IDgyMC44MDA4IDgzNi45MTQxIDM3Mi4wNzAzIDM3Mi4wNzAzIDc3NC45MDIzIDYzNy4yMDcgOTk1LjExNzIgODM2LjkxNDEgODUwLjA5NzcgCiAgNzMyLjkxMDIgODUwLjA5NzcgNzcwLjAxOTUgNzIwLjIxNDggNjgyLjEyODkgODEyLjAxMTcgNzczLjkyNTggMTEwMy4wMjcgNzcwLjk5NjEgNzI0LjEyMTEgCiAgNzI1LjA5NzcgNDU3LjAzMTIgMzY1LjIzNDQgNDU3LjAzMTIgODM3Ljg5MDYgNTAwIDUwMCA2NzQuODA0NyA3MTUuODIwMyA1OTIuNzczNCAKICA3MTUuODIwMyA2NzguMjIyNyA0MzUuMDU4NiA3MTUuODIwMyA3MTEuOTE0MSAzNDIuNzczNCAzNDIuNzczNCA2NjUuMDM5MSAzNDIuNzczNCAxMDQxLjk5MiAKICA3MTEuOTE0MSA2ODcuMDExNyA3MTUuODIwMyA3MTUuODIwMyA0OTMuMTY0MSA1OTUuMjE0OCA0NzguMDI3MyA3MTEuOTE0MSA2NTEuODU1NSA5MjMuODI4MSAKICA2NDUuMDE5NSA2NTEuODU1NSA1ODIuMDMxMiA3MTEuOTE0MSAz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dERlc2NyaXB0b3IgMTEgMCBSIC9MYXN0Q2hhciAxMjcgL05hbWUgL0YzKzAgL1N1YnR5cGUgL1RydWVUeXBlIAogIC9Ub1VuaWNvZGUgOSAwIFIgL1R5cGUgL0ZvbnQgL1dpZHRocyBbIDYwMC4wOTc3IDMxNy44NzExIDgzNy44OTA2IDU0OS44MDQ3IDUwMCA4MzcuODkwNiA1MjAuOTk2MSA1MjQuOTAyMyA1MTguMDY2NCA1MTguMDY2NCAKICAxMDAwIDYzNC43NjU2IDY5OC4yNDIyIDMxNy44NzExIDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IAogIDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IDYwMC4wOTc3IAogIDYwMC4wOTc3IDYwMC4wOTc3IDMxNy44NzExIDQwMC44Nzg5IDQ1OS45NjA5IDgzNy44OTA2IDYzNi4yMzA1IDk1MC4xOTUzIDc3OS43ODUyIDI3NC45MDIzIAogIDM5MC4xMzY3IDM5MC4xMzY3IDUwMCA4MzcuODkwNiAzMTcuODcxMSAzNjAuODM5OCAzMTcuODcxMSAzMzYuOTE0MSA2MzYuMjMwNSA2MzYuMjMwNSAKICA2MzYuMjMwNSA2MzYuMjMwNSA2MzYuMjMwNSA2MzYuMjMwNSA2MzYuMjMwNSA2MzYuMjMwNSA2MzYuMjMwNSA2MzYuMjMwNSAzMzYuOTE0MSAzMzYuOTE0MSAKICA4MzcuODkwNiA4MzcuODkwNiA4MzcuODkwNiA1MzAuNzYxNyAxMDAwIDY4NC4wODIgNjg2LjAzNTIgNjk4LjI0MjIgNzcwLjAxOTUgNjMxLjgzNTkgCiAgNTc1LjE5NTMgNzc0LjkwMjMgNzUxLjk1MzEgMjk0LjkyMTkgMjk0LjkyMTkgNjU1Ljc2MTcgNTU3LjEyODkgODYyLjc5MyA3NDguMDQ2OSA3ODcuMTA5NCAKICA2MDMuMDI3MyA3ODcuMTA5NCA2OTQuODI0MiA2MzQuNzY1NiA2MTAuODM5OCA3MzEuOTMzNiA2ODQuMDgyIDk4OC43Njk1IDY4NS4wNTg2IDYxMC44Mzk4IAogIDY4NS4wNTg2IDM5MC4xMzY3IDMzNi45MTQxIDM5MC4xMzY3IDgzNy44OTA2IDUwMCA1MDAgNjEyLjc5MyA2MzQuNzY1NiA1NDkuODA0NyAKICA2MzQuNzY1NiA2MTUuMjM0NCAzNTIuMDUwOCA2MzQuNzY1NiA2MzMuNzg5MSAyNzcuODMyIDI3Ny44MzIgNTc5LjEwMTYgMjc3LjgzMiA5NzQuMTIxMSAKICA2MzMuNzg5MSA2MTEuODE2NCA2MzQuNzY1NiA2MzQuNzY1NiA0MTEuMTMyOCA1MjAuOTk2MSAzOTIuMDg5OCA2MzMuNzg5MSA1OTEuNzk2OSA4MTcuODcxMSAKICA1OTEuNzk2OSA1OTEuNzk2OSA1MjQuOTAyMyA2MzYuMjMwNSAzMzYuOTE0MSA2MzYuMjMwNSA4MzcuODkwNiA2MDAuMDk3NyBdCj4+CmVuZG9iagoxMyAwIG9iago8PAovUGFnZU1vZGUgL1VzZU5vbmUgL1BhZ2VzIDE1IDAgUiAvVHlwZSAvQ2F0YWxvZwo+PgplbmRvYmoKMTQgMCBvYmoKPDwKL0F1dGhvciAoTWF0dXJpcmFqLmhyKSAvQ3JlYXRpb25EYXRlIChEOjIwMjYxMjI1MjI1ODQyKzAwJzAwJykgL0NyZWF0b3IgKGFub255bW91cykgL0tleXdvcmRzICgpIC9Nb2REYXRlIChEOjIwMjYxMjI1MjI1ODQyKzAwJzAwJykgL1Byb2R1Y2VyIChSZXBvcnRMYWIgUERGIExpYnJhcnkgLSBcKG9wZW5zb3VyY2VcKSkgCiAgL1N1YmplY3QgKHVuc3BlY2lmaWVkKSAvVGl0bGUgKE1hdHVyaXJhai5ociBcMjA0IEVuZ2xlc2tpIHZpXDIzNWEgcmF6aW5hOiBrYXJ0aWNlIHphIHBvbmF2bGphbmplKSAvVHJhcHBlZCAvRmFsc2UKPj4KZW5kb2JqCjE1IDAgb2JqCjw8Ci9Db3VudCAyIC9LaWRzIFsgMyAwIFIgNCAwIFIgXSAvVHlwZSAvUGFnZXMKPj4KZW5kb2JqCjE2IDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDIyODQKPj4Kc3RyZWFtCkdhdTBGOTlcKmcnIypbNW9bLmhvQDAtVCxFKShFNFVuJDddVlVlP0wuOjZKPlNxLzomLlIoNSlxPVdKQjhXX0ZtLUwhM0E7XTY5OUlKbEYrXltAQzlHa2FZbmxSaTlhXTduaiQ7a09RLT9cITE2QEpfLWtcKHFUZkpNODElaSh1T1BFZFUhLiJjOHM1IWVELj0nRVJcJ00/TForZylwQ3BpLF0vbz43IUtLTHBILmBnQzBwX21yNFwhMzw9dHFTLzpZYkxMWDVaJDlpX1ZLc1NXXDlMOW5wPCVfT3BwJk5pSzdbWUU3KF9ZMFQnWEBUO1taQihHTCVcXjY5Tkg7MCRAKmJUNzBCMSlVL0pUK1NnOWhKMCRoUmpiUls7OjVQZ2ZYakgxIUVhRlFgQ3I6Y05lTSpoOkgtJzovJmVlb0ZQSjI5WihjPT1wUi83S21vX2wtcChpWXEpIkdfPjBdbHVjKS02bmZxbC8mJ1V0WmVOIXQwU2dcRk5lPWEkJzslI2ElUiE0KGZWYjVMREltSWZGRWJjYip0ZjA/NiwvJ2xqOGRHSS1aSFEyNC9eTlNoSzo7bCtPNyFcLVspISJjLmM7PSZuMSFLa1VtYzNUanRuOjxbXkk0Z1JyOFAwayM1OzM/NS40ciVgOjAmVSZkcScwMFdFQlhZKCpqZixKck03N3I2TEFVMnBgbzArPUNEKy4kJk8yRC9PJUVhTG4pJldtaVBWa2YpQTBMWlJFRCI3ay50XURmQjZSaT82Izc9NidQXUU2PGRDZDJIQ0VXTzVTQTxMck0ndChAX1FzSWdxQmloQi1tK2F1PC5ocCJsWGxpL207SCQiWystcipyZDErInJpaUZOPTxmS1JIXV5ONTRwVlY4a3I/MkYrLVwqPj0rX01OL1JMPnVkQT5TY05CPUswZ1JrVUZnKUwoR3JNQjFsZ0gxQGciWS5JIT09MFVYNlknTSIxYSlCRyZwcVFhPDciaVxkOF42Ryc4YG1oZDZlaSlDdXVvMjJAVyFOSUVHNXNbKzZudVAqK142KzNccVFnbjYkbSFnb2hJUTtQUlhKTDEnV3BTTTEib1ZKNUZzL1ZPPVZJPC9CS0VMKSM8P247K0BNMiVqdFlaLTxhMTBWQjg0SVZJWjIoUG9aI1NCPSM6ZV9fbytdNkcnOFZUN1tnVCMiayhRX2tgR0VJInJrPV4lWE50SXQ5ZV8+ajsxW2k9USEhSDZTImIrTjh0Z1ojcmc1RV1zR0UjVlQ8Ly5qTUYlYi5eVEEwW0QkVUghUkM+WVhcaUZXaUE9TEdIZlxcbGZ0bzdHV19DV0Z0dVJEXGBXS0tYRCVTTW1DTis+P1hucGxpaWdRXyoqJC4wbyNZTGhaR0w5PzA6X0QpXjNyJkgxNy9cYW5aI1BBLkRgNilcTD4lcE49XlBDUi5jNiQmMFZBPl8uK1teaCpaJFZlJCZDZFFzMU5aQEpzQTIyS2RyXFZLKlJgYXRUYVhZU2NzVV9QbENGQzxZXVM3OipfYVc2RGlcQD1AOmg+YTxtNjQvOEVwbFhtRWFVYjQrTEhsQkVdUk9bKSQrMCpJX2hLJyUzKnIjIV4+M1BWbylJSEk7b2IsaVZkc1J0SS8iInEoImJJR0BCaShBVEQ/Ty91QydwdVNgOWIrX0wqMFlPNTw5YidSK0RdcmRlJUVDSmktdHJBPyk0YkNbQVc9cipaPyFvXV1wczxqOXI8QC9VTlBAcFYlNC1cLW8kTkRQUltQRkBZPm1HdGFFaTtXb1ZpRDhrSC1jZiNbM2xfVFFRdVFkOD8pMlhZL0FeSyw2KGA6PixAVT1VZkhiYEZPJHEvUiwzJS0kYmMqKGgzdTJoaixLWy8tcF9KZT1DTF9bS1ZPTyEjUm1cUSdtVXRBSj90SEBEcCdUISNLZ3RRXT9zRUVlW2VzMCxWVENmZSpRW1NYVkNPQ1QtciQibCI8N2A5JipHWmwyamhQQVNYWkYyRylrTXMhXUQlNEU2a2ZUP3FoMXMjbFQ1SV9OQUgiZD5mLkdGWHFZMWlwUVslTWQlcihQbikvSV0/MTZFOmAyPzxsKlRnNkQmTTBCSVYkc2UjSGBaSVA4NkBxYzFBQ01xcj1yaUElQSJkRCcyMixKOixBZTNuPC4hLVJyVGE3KWU/VTtXWVlqIyo3L0RGMG8lPWQ3LnNrWSxWKyNEJkZyJmg9NlhLMjonSGtCRVg3Rm9fZldvKCoqcEZkKkhvRipbX29fSy9HU3FOLTosN2tBSihfLD8+OCYyQkRfP0diZHIwOVsnP1giYkBPJCJMKCw2O2ElYTpBWko5YlJ1W0pUTi41bzZSZE8yLyZbPyonZEJfIydSSWNtaURZTDlXXT9GYTFWYE5PREpAUjsqQEJjSTZgYjhISHFdSSU2aklsZElEPGpnbj8mIUs9VXViYjJscnAiSkg9PUkrTkguTnNEU2FiO2hmJjZHNCc2OSRkNUM+NEFiT3IuY2EldCs0NWE7b3JBcTYsKk87SHFJXGVGS0RRVFZpbWBwcjYjRS0+YTU+M3VgTVx0LElBPFhaUjVLSksiWzRJNilsM1gzKWA1TFBPcWk9JFZvTSg+PE1LSjYjYjhJKyhZUDc0K1ZrPXVFQFxKOyJMQ0NqIzI0U0xVPlZAcEVdYkskOjE3Y0xwS2t1TGstWCJNREttXW9oKz8pPF8pUk0tPy82UytTU0wkKSVyOmAqP2MwI1BBNjtpKGMiMnNJWnE8Sk81SE07WW9QaE0lXzozaG9zSiZzXSIoOmxsW3AiXmM8bC9UTSljL19lRSMqVDYiOjolInBVUEpFPTdTITxUK0NAaDUnRiU6N25tbkZxVzQwS0I3W1JPMVhdKHE+TFNSYEtoXiEmJTIobEhwYSlSPStgOkltaVRJKkUzZkVkQD1oXj1nS0ZiLVE1U08mLHFJYWVsY0kvKjVtNUNXS3JDbz8mU1dmTF5wX2g2ZWpJcHUhYiFxSTc6Nk5bOipeSi5QVShMSlRjKnFDKiE8JCQ5XEYnVSwnVEooLVwmLDM1YT42fj5lbmRzdHJlYW0KZW5kb2JqCjE3IDAgb2JqCjw8Ci9GaWx0ZXIgWyAvQVNDSUk4NURlY29kZSAvRmxhdGVEZWNvZGUgXSAvTGVuZ3RoIDIyNTYKPj4Kc3RyZWFtCkdhdTBFPkI/OHAmOlhBV2ZaM1c9NXAuayZWQFcqL2c9KW9uM2l1Myc5M3I9NmZXa08nXDJbRmVxUW5yWzMmb2gmU1JgQEtOQmNmWlA0bVhxJUZGWGNhVCRQZV5rVyhlNThkaT89P00rQkJiaTg2XzwjLiMpJFhjbSJIP1JyWFg1MlRtXlE1Y2MuajE1SHBKYGVLNFJFZ2lTakc0IVVwPmQ2VENqMl82ZFReT1EkcTMhLCFIbmN0cWg4ZlwubUdrTWU3JXEpbUxAXEM1UiZwJmI3KyJxYHFRT00tN2Iicj1CdUI6PmNaVVpvQCQrTF10PTJBK11nVSVLJFo/cUQ4bkxpJ01BPDU8RVRQUio+ZkpcYio5RCF1OkVcRGJEUkE0ZGQzQmIiZzoia3ExUlQ6W0wibFZQckktSSRbSTo8KDNyP2tLLURRSzpGZStaI2tHVkRHOGk1MitAWj5BbFZvPmVQSStlZ01dS0A1N0g3KS9sNmNOcFJWUHEkaWcnQnI0MCUuISxeWWFJYz9vLiNYRjtXQ0htKkY+VzhCRyY+KSI7TG1IZEMtbGlqLE5ZKVxPIi1KSCYvQTMvJCNkLEBJIUBnJUIiMnUqVXMhXzdYY249KmplTlo8PiZLZWdSO0E/NW0yUU0vVFtyWVkrV0FUQVItKVM9LSUzPThUJU5QcFxzXicpXDhKWV1kRisqTGI6SjllMio4a1VHazl0UWxgXXA3cT1XPzQ9Qm8yMj4wTkpPbUYtJC1DYCg0LClQc1dMXEpdQ0o9WTJUQSo3O2o0VEA/ImoxVjshdGhTPDshcikjcGZRbS5xUUI5QltDUVYvKnUnby1NdGQ2VmBgM2w3ZjJKJzBbI0hRRlAlX21eWTdgOjJNcFNLPDZQP1gzX2MtMjBlWUE7RzQxLCM2YysiLEMvLT0lR2wwUlhzJjBsR1Q6cklzQCgmRHV0aFctMzVeKjonVlI9IVA+YTUsZlljTDtvST9hZk85QDZPVitualJFI1IwWTxQJF8wQ2BFPC0yPSwuRDxBU1xfYGEmaVE1Izd1Nj1BMWolPSI3JlpcLkxZZWQlNyQsMW5WJyE+dUMvSkQwLkEqNDQqU1NdIjZrcT9fUFswKGBldUc8Qi1JOWZeLjk7NS5OPm4rNSIlPUFJYSFUNUspZi1AZTRAbEJgKC82TDQ6MjdqSlxuJ0ZFTVpRSCZrO1VXdERRJ09MVk82NFBeWGpRWi9WXTVOUUkoKSE7SGRyVWBvZWFRLFFLKmVBZD1tc2w6Ojh0I0FEVzxIZClxQDxQPG48Uj9oTmIyZG4kVDhxaXNLJF9bSVR1YW1gTyJVYHA1Rj8odDw7VjQ8RE9kbTguIipKbVszIlpFSig6ciR1ayhvTWAxbmVjOUk5RiIuND5SJEY8L1dzPE1lTmdZTk5KOThRYjhOPFkiVzhYQCUlUjBvX0oiSkMuPlJgMWlDPU1iXCF1IlwuIjEpNEo7N3ExXUFBPklIXSNrXWcyMWFzWmNaMERFKzA7PSs/Jz5bRic3T0FJb25RK3RpYV1vIVRtIWlZPzlnKXQyaXFEdDp0UFRMI2RHJWZLOGktZkVqMGpMMURHYi0rLFxVbHFPMCFFLjU8XW9hJT9UIy03a28rJGJmbzw5NVU7MmxhLidaazpSLzwiM1gjV1FmWkNYYGRfJSZVPlkycm8yNTteSCoxKGlyKzJRIlMlaW5fY1Zgcjk5YD0oQE5yT1sqNWw2VS9tXlV0PVtJXChkb0EiUyYoazpIXGQvSVBFKylWZTpvUylUSkxmZ085SnA7T0xvaVpUM3JOZDFbNCcyb3FkRGIuRWREK140cCMhLkNJWy5fcmMnSTI2USQ+Myc8JjhDM1hCVGlVPE9CN0k6dEdvOi0jX0plVyxDOlIuO1FtUV8jMVNpLzkkOWZqTlcjNEFiRzptWWQ7KmpvXU4pV2M3bEllMmVUTEJyZmVKXT9xNXRJLXItTFlTIyJIWTAmOlcuIzQ7a1EzNWApRFooRVp0Q1lOT1lBTSZoWipuMF5EWT5XOmteTkw1V2VNOzQiRTVtIjJMIj4oQUVGQT0mMEIkb3FFVUNNazBEN0I6XT1AIy8vMDsjZzQudDZdXWMlZGhFUTtWJ05SZXQ0YmV0LE45ZTQuRk9kSG1jU2YlYFpDbF8vNSltLlRMK046SVZaN2FeQSpYaEZZSy9TX1g6R3RGaipacFJuJy0sWlVoa1hDdDFVKz0wPU1ST1k2bCZzPmg8VkxlV3QtOEFEJ1RiIUFWNDo+TkE0X2lIWzEjUm5bXmQ4O15iLyRVXm0oT0U1ajA3TlJtPzopWXVSVk9eQFBYVGhOYlo4KEhZXS5dR0pWPlU/Rj8nYUxhc1hsTXRpRWZtR21pRUBLR1tTa1JSPSdaLD1oMFJaaz1aO2xcVixYUnJQIk85PS5gJjI8Wzs4bVA2OU08MlAwYU9PSiImUm1HLkQ4TVdARmZsPFY7Z2VbbGI6KnFvRT1zQGx1STxTXVEtdG1uZl1IMHRALihxPVZEK0UoJjVWQWAzWFZBVV03LEE8ZTFWUk1KcTBZZi9cZFRJQlFBXjFNbEMmal8oMUttK19HU11UKiNsKUpwOzVBQXFwTy80VCIsLFRaWjU0aWtfPjIvWC9EVSdKXGZfWGctWm5dMW4qcjNtXlshQFE7cS0/SHBRRVRJa0csKFg5Y2I6RSk2SWA5LTpRRnFmQGtpPVVJcD5WdGY0NkgkWXRRWWBwMk1bczImYkxjY1FaNGpBVU5LNFxYcSxkcXJZTiZhPWhIakBVTiczcGI/I2hGRk1yMi1odGRqZ1VpQU9fckYtY0E7Qz4/IixmLzwkYUpocjZGKDJURDhbLSdBU0lBbXJHRVMxOzpAUEVDaTRPJ2JsXC5vOS9pT1FAKj5iZFAsZjsiczFaMVtIJ182bTlsPW1HKyliKFthZV05bG0hP3QuVllKY2ppMlpeSDNfa2FNV3I8Q0MmZkMsUkBlKiJxaTZEMyxQUShZL0MpXCZ+PmVuZHN0cmVhbQplbmRvYmoKeHJlZgowIDE4CjAwMDAwMDAwMDAgNjU1MzUgZiAKMDAwMDAwMDA2MSAwMDAwMCBuIAowMDAwMDAwMTE3IDAwMDAwIG4gCjAwMDAwMDAyMjQgMDAwMDAgbiAKMDAwMDAwMDQyOSAwMDAwMCBuIAowMDAwMDAwNjM0IDAwMDAwIG4gCjAwMDAwMDE0MDggMDAwMDAgbiAKMDAwMDAyMDAzMiAwMDAwMCBuIAowMDAwMDIwMzAwIDAwMDAwIG4gCjAwMDAwMjE2NDcgMDAwMDAgbiAKMDAwMDAyMjQzNiAwMDAwMCBuIAowMDAwMDQxOTgzIDAwMDAwIG4gCjAwMDAwNDIyNDIgMDAwMDAgbiAKMDAwMDA0MzU3MSAwMDAwMCBuIAowMDAwMDQzNjQxIDAwMDAwIG4gCjAwMDAwNDM5NjMgMDAwMDAgbiAKMDAwMDA0NDAyOSAwMDAwMCBuIAowMDAwMDQ2NDA1IDAwMDAwIG4gCnRyYWlsZXIKPDwKL0lEIApbPDJhMjRlNTcyMDMxZTQzYjBhZmVhOGY4YTc2MjI1ZTIxPjwyYTI0ZTU3MjAzMWU0M2IwYWZlYThmOGE3NjIyNWUyMT5dCiUgUmVwb3J0TGFiIGdlbmVyYXRlZCBQREYgZG9jdW1lbnQgLS0gZGlnZXN0IChvcGVuc291cmNlKQoKL0luZm8gMTQgMCBSCi9Sb290IDEzIDAgUgovU2l6ZSAxOAo+PgpzdGFydHhyZWYKNDg3NTMKJSVFT0YK" download="Maturiraj_Panic_Kartice.pdf" style="font-family:var(--mono);font-size:13px;font-weight:700;padding:12px 28px;border-radius:var(--r2);background:linear-gradient(135deg,var(--union-red),#1C3A8A);color:#fff;border:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;text-decoration:none;transition:opacity .15s" onmouseover="this.style.opacity='.85'" onmouseout="this.style.opacity='1'">⬇️ Preuzmi PDF (2 stranice)</a>
      <button onclick="window.print()" style="font-family:var(--mono);font-size:13px;font-weight:700;padding:12px 28px;border-radius:var(--r2);background:var(--bg-card);color:var(--t2);border:1px solid var(--bd-mid);cursor:pointer;display:inline-flex;align-items:center;gap:8px;transition:all .15s" onmouseover="this.style.color='var(--t1)';this.style.borderColor='var(--bd-light)'" onmouseout="this.style.color='var(--t2)';this.style.borderColor='var(--bd-mid)'">🖨️ Ispiši stranicu</button>
    </div>

    <div class="nav-row">
      <span class="nav-btn" onclick="switchTab(0)">← Finalni savjeti</span>
      <span class="nav-btn primary" onclick="switchTab(2)">Master checklist →</span>
    </div>
  </div><!-- /l1 -->

  <!-- ═══ LAYER 2 — MASTER CHECKLIST ═══ -->
  <div class="layer" id="l2">
    <div class="sec-label">// master checklist — jesi li spreman/na</div>
    <p style="font-size:13px;color:var(--t2);font-family:var(--mono);margin-bottom:16px">Provjeri svaku stavku. Klikni kad si siguran/na. Kad su sve zelene — spreman/na si za maturu.</p>

    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;flex-wrap:wrap;gap:10px">
      <div style="font-family:var(--mono);font-size:13px;color:var(--t2)">Označeno: <span id="clCount" style="color:var(--brit-green);font-weight:700">0</span> / 22</div>
      <div style="height:6px;background:var(--bd-mid);border-radius:3px;overflow:hidden;flex:1;min-width:120px;max-width:280px"><div id="clBar" style="height:100%;background:linear-gradient(90deg,var(--blue),var(--brit-green));border-radius:3px;width:0%;transition:width .3s"></div></div>
      <button onclick="resetChecklist()" style="font-family:var(--mono);font-size:11px;font-weight:600;padding:6px 14px;border-radius:var(--r2);border:1px solid var(--bd-mid);background:var(--bg-card);color:var(--t3);cursor:pointer;transition:all .15s" onmouseover="this.style.color='var(--t1)';this.style.borderColor='var(--bd-light)'" onmouseout="this.style.color='var(--t3)';this.style.borderColor='var(--bd-mid)'">↺ Reset</button>
    </div>
    <div style="font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:2px;color:var(--blue);margin-bottom:10px;text-transform:uppercase">// gramatika (P3–P8)</div>
    <div class="final-checklist" id="cl-gram">
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Present Perfect:</b> znam razliku have done / did i koristim for/since točno</div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Conditionals:</b> znam 0/1/2/3 i miješane uvjetne rečenice</div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Passive:</b> znam sve tenses u pasivu i causative have/get</div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Reported speech:</b> znam backshift pravila i reporting verbs</div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Modals:</b> znam must/can/should/might i past modals (should have done)</div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Gerund/infinitiv:</b> znam glagole koji idu s -ing i koji s to + inf</div></div>
    </div>

    <div style="font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:2px;color:var(--gold);margin-bottom:10px;text-transform:uppercase">// rječnik i dopunjavanje (P9–P12)</div>
    <div class="final-checklist" id="cl-uoe">
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>(Dodatno) KWT: znam prepričati rečenicu a da značenje ostane isto</b></div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>(Dodatno) Strukture: wish, enough/too, despite, since, causative have</b></div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Dopunjavanje teksta: provjeravam kolokaciju i gramatiku</b></div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Collocations:</b> znam do/make/take/have grupe i česte zamke</div></div>
    </div>

    <div style="font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:2px;color:var(--brit-green);margin-bottom:10px;text-transform:uppercase">// writing (P13–P16)</div>
    <div class="final-checklist" id="cl-writing">
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Esej struktura: 4 odlomka, obje strane, linkeri, 200–250 riječi</b></div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Esej ton: bez kontrakcija, formalni registar, vlastito mišljenje u zaključku</b></div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>(Dodatno) E-mail/pismo: faithful</b> vs sincerely, razlog pisanja, action point</div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>(Dodatno) Članak: naslov obavezan</b>, hook, "you" i pitanja su OK</div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>(Dodatno) Recenzija: naslov + opis</b> + evaluacija (+ i -) + preporuka</div></div>
    </div>

    <div style="font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:2px;color:var(--amber);margin-bottom:10px;text-transform:uppercase">// reading i listening (P17–P18)</div>
    <div class="final-checklist" id="cl-rl">
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Reading strategija:</b> pitanja prvo → skim → scan → odgovor</div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Povezivanje i umetanje: tražim parafrazu i pratim zamjenice</b></div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Listening strategija:</b> čitam pitanja u pauzi, pišem odmah, ne ostavljam prazno</div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Parafraza: uspoređujem smisao, a ne iste riječi</b></div></div>
    </div>

    <div style="font-family:var(--mono);font-size:10px;font-weight:700;letter-spacing:2px;color:var(--violet);margin-bottom:10px;text-transform:uppercase">// vokabular (P19)</div>
    <div class="final-checklist" id="cl-vocab">
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Frazalni glagoli:</b> znam top 30 s primjerima (give up, put off, carry out...)</div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>False friends:</b> actually=zapravo, eventually=na kraju, sympathetic=suosjećajan</div></div>
      <div class="fcl-item" onclick="clCheck(this)"><div class="fcl-box">✓</div><div class="fcl-text"><b>Konfuzni parovi:</b> affect/effect, lend/borrow, raise/rise, lay/lie</div></div>
    </div>

    <div id="completionMsg" style="display:none;margin:20px 0">
      <div class="final-cta">
        <div class="cta-title">🏆 Sve provjere su zelene!</div>
        <p class="cta-sub">22 / 22 stavki potvrđene. Završio/la si svih 20 poglavlja i prošao/la cijeli master checklist. Spreman/na si za državnu maturu iz engleskog — sretno!</p>
        <span class="cta-btn" onclick="launchBigConfetti()">🎉 Proslavi!</span>
      </div>
    </div>


    <!-- DISCERE LINK -->
    <div class="discere-box" style="margin-top:28px">
      <div class="discere-hd"><div class="discere-hd-icon">🚀</div><div class="discere-hd-text">Vježbaj na Discere</div></div>
      <div class="discere-body">
        <div class="discere-desc">Završio/la si cijelu skriptu. Pravi test je <b>simulator ispita na Discere</b> — pravo rješavanje pod vremenskim pritiskom.</div>
        <button class="discere-btn" onclick="openDiscere()">Otvori Discere →</button>
      </div>
    </div>
    
<!-- ═══ PREMIUM GATE: AI PROFESSOR ═══ -->
<div class="pg-ai">
  <div class="pg-ai-hd">
    <div class="pg-ai-ico">🤖</div>
    <div style="flex:1;min-width:0">
      <div class="pg-ai-ttl">AI Profesor <span class="pg-ai-badge">PRO · 200 msg/dan</span></div>
      <div class="pg-ai-sub">Imaš pitanje o gramatici, pisanju eseja ili strategiji ispita? Pitaj me — odgovorim odmah, korak po korak.</div>
    </div>
  </div>
  <div class="pg-ai-chips">
    <span class="pg-ai-chip" onclick="openPaywall('ai')">&#128172; Kako pisati esej na C1/C2 razini?</span>
    <span class="pg-ai-chip" onclick="openPaywall('ai')">&#128172; Top 5 grešaka na engleskom ispitu</span>
    <span class="pg-ai-chip" onclick="openPaywall('ai')">&#128172; Plan učenja za 3 tjedna do mature</span>
  </div>
  <div class="pg-ai-bubble">
    Gramatika, esej struktura, linking words, strategija za reading i listening — <strong>AI profesor odgovara 24/7</strong><span class="pg-ai-typing"><span></span><span></span><span></span></span>
  </div>
  <button class="pg-ai-cta" onclick="openPaywall('ai')">Otključaj AI profesora &#8594;</button>
</div>

<!-- ═══ PREMIUM GATE: DISCERE SIMULATOR ═══ -->
<div class="pg-disc">
  <div class="pg-disc-hd">
    <div class="pg-disc-ico">&#127919;</div>
    <div style="flex:1;min-width:0">
      <div class="pg-disc-ttl">Discere Simulator <span class="pg-disc-badge">STANDARD</span></div>
      <div class="pg-disc-sub">Pravi ispit uvjeti — tajmer, bodovi, feedback. Provjeri se na 40+ stvarnih ENJ ispita.</div>
    </div>
  </div>
  <div class="pg-disc-split">
    <div class="pg-disc-col">
      <div class="pg-disc-col-ttl">Samo skripta</div>
      <div class="pg-disc-col-val">&#128218;</div>
      <div class="pg-disc-col-sub">pasivno čitanje</div>
    </div>
    <div class="pg-disc-arrow">&#8594;</div>
    <div class="pg-disc-col on">
      <div class="pg-disc-col-ttl">Discere simulacija</div>
      <div class="pg-disc-col-val">&#9201; 120:00</div>
      <div class="pg-disc-col-sub">pravi ispit iskustvo</div>
    </div>
  </div>
  <div class="pg-disc-stats">
    <div class="pg-disc-stat"><span class="pg-disc-stat-n">40+</span><span class="pg-disc-stat-l">ispita ENJ viša</span></div>
    <div class="pg-disc-stat"><span class="pg-disc-stat-n">100%</span><span class="pg-disc-stat-l">feedback</span></div>
    <div class="pg-disc-stat"><span class="pg-disc-stat-n">${getPrice('starter').perMonth} €</span><span class="pg-disc-stat-l">/mjesec</span></div>
  </div>
  <button class="pg-disc-cta" onclick="openDiscereModal()">Pokreni simulator &#8594;</button>
</div>

<div class="nav-row">
      <span class="nav-btn" onclick="switchTab(1)">← Panic kartice</span>
      <button class="nav-btn" onclick="navigateChapter(1)">← Početak skripte</button>
    </div>
  </div><!-- /l2 -->
</div>
</main>

<script>
const PAGE_KEY='maturiraj_en_visa_p20';
const TOTAL_CL=22;

function clCheck(el){
  el.classList.toggle('checked');
  saveChecklist();
  updateClProgress();
  checkCompletion();
}

function updateClProgress(){
  const items=document.querySelectorAll('.fcl-item');
  const done=[...items].filter(i=>i.classList.contains('checked')).length;
  const total=items.length;
  const pct=Math.round(done/total*100);
  const cnt=document.getElementById('clCount');
  const bar=document.getElementById('clBar');
  if(cnt)cnt.textContent=done;
  if(bar)bar.style.width=pct+'%';
}

function resetChecklist(){
  if(!confirm('Resetirati cijeli checklist?')) return;
  document.querySelectorAll('.fcl-item').forEach(i=>i.classList.remove('checked'));
  const msg=document.getElementById('completionMsg');
  if(msg)msg.style.display='none';
  saveChecklist();
  updateClProgress();
}

function saveChecklist(){
  try{
    const d=JSON.parse(localStorage.getItem(PAGE_KEY)||'{}');
    d.checklist=Array.from(document.querySelectorAll('.fcl-item')).map(i=>i.classList.contains('checked'));
    localStorage.setItem(PAGE_KEY,JSON.stringify(d));
  }catch(e){}
}

function checkCompletion(){
  const items=document.querySelectorAll('.fcl-item');
  const done=[...items].filter(i=>i.classList.contains('checked')).length;
  const msg=document.getElementById('completionMsg');
  if(msg){msg.style.display=done===items.length?'block':'none';}
}

function saveProgress(i){try{const d=JSON.parse(localStorage.getItem(PAGE_KEY)||'{}');d['tab_'+i]=true;localStorage.setItem(PAGE_KEY,JSON.stringify(d));}catch(e){}}

function loadProgress(){
  try{
    const d=JSON.parse(localStorage.getItem(PAGE_KEY)||'{}');
    document.querySelectorAll('.tab').forEach((t,i)=>{if(d['tab_'+i])t.classList.add('done-tab');});
    if(d.checklist){
      const items=document.querySelectorAll('.fcl-item');
      d.checklist.forEach((v,i)=>{if(items[i]&&v)items[i].classList.add('checked');});
      updateClProgress();
      checkCompletion();
    }
  }catch(e){}
}

function switchTab(i){
  document.querySelectorAll('.tab').forEach((t,j)=>{t.classList.toggle('active',j===i);t.setAttribute('aria-selected',j===i);t.tabIndex=j===i?0:-1;});
  document.querySelectorAll('.layer').forEach((l,j)=>l.classList.toggle('active',j===i));
  document.querySelectorAll('.tab-prog-item').forEach((t,j)=>{t.classList.toggle('active',j===i);if(j<i)t.classList.add('done');else t.classList.remove('done');});
  if(i>0){document.querySelectorAll('.tab')[i-1].classList.add('done-tab');saveProgress(i-1);}
  window.scrollTo({top:0,behavior:'smooth'});
}

function tabKey(e,i){
  if(e.key==='Enter'||e.key===' '){e.preventDefault();switchTab(i);}
  else if(e.key==='ArrowRight'){e.preventDefault();switchTab(Math.min(i+1,2));}
  else if(e.key==='ArrowLeft'){e.preventDefault();switchTab(Math.max(i-1,0));}
}

function launchConfetti(n){
  const colors=['#4F7BE8','#CF142B','#52D688','#E8A838','#A78BFA','#C9A227','#fff'];
  for(let i=0;i<(n||55);i++){
    const p=document.createElement('div');p.className='confetti-piece';
    p.style.cssText=\`left:\${Math.random()*100}vw;background:\${colors[Math.floor(Math.random()*colors.length)]};animation-duration:\${2+Math.random()*2.5}s;animation-delay:\${Math.random()*1.2}s;width:\${6+Math.random()*8}px;height:\${6+Math.random()*8}px;border-radius:\${Math.random()>.5?'50%':'2px'}\`;
    document.body.appendChild(p);setTimeout(()=>p.remove(),5000);
  }
}

function launchBigConfetti(){launchConfetti(120);}

window.addEventListener('scroll',()=>{const b=document.getElementById('backTop');if(b)b.classList.toggle('show',window.scrollY>400);},{passive:true});
function openMobDrawer(){document.getElementById('mobDrawer').classList.add('open');document.body.style.overflow='hidden';}
function closeMobDrawer(){document.getElementById('mobDrawer').classList.remove('open');document.body.style.overflow='';}
document.getElementById('mobDrawer').addEventListener('click',e=>{if(e.target===e.currentTarget)closeMobDrawer();});

// Launch confetti on load if all done
loadProgress();
setTimeout(()=>{
  const items=document.querySelectorAll('.fcl-item');
  const done=[...items].filter(i=>i.classList.contains('checked')).length;
  if(done>0&&done===items.length)launchConfetti(40);
},600);

function openDiscere(){ openDiscereModal(); }


/* ═══ PREMIUM GATES JS ═══ */
window.__pwTier = 'pro';
function openPaywall(feature) {
  var sub = document.getElementById('pw-sub');
  if (sub) {
    var msgs = {
      'ai': 'AI profesor pomaže s gramatikom, strukturom eseja i strategijom ispita — personalizirano za tebe.',
      'default': 'Pristupi AI profesoru, Discere simulatoru i personaliziranom planu učenja.'
    };
    sub.textContent = msgs[feature] || msgs['default'];
  }
  var m = document.getElementById('paywall-modal');
  if (m) m.classList.add('show');
}
function closePaywall() {
  var m = document.getElementById('paywall-modal');
  if (m) m.classList.remove('show');
}
function openDiscereModal() {
  var m = document.getElementById('discere-modal');
  if (m) m.classList.add('show');
}
function closeDiscereModal() {
  var m = document.getElementById('discere-modal');
  if (m) m.classList.remove('show');
}
function selectTier(t) {
  window.__pwTier = t;
  document.querySelectorAll('.paywall-tier').forEach(function(el) {
    if (el.textContent.toLowerCase().indexOf(t) !== -1) el.classList.add('pro');
    else el.classList.remove('pro');
  });
  var n = document.getElementById('pw-tier-name');
  if (n) n.textContent = t === 'pro' ? 'Pro' : 'Standard';
}
function goCheckout() {
  closePaywall();
  closeDiscereModal();
  if (window.parent && window.parent !== window) {
    window.parent.postMessage({type: 'maturiraj:navigateUrl', url: '/pro'}, '*');
  }
}
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') { closePaywall(); closeDiscereModal(); }
});

function navigateChapter(n){
  if(window.parent && window.parent !== window){
    window.parent.postMessage({type:'maturiraj:navigateChapter',chapter:n},'*');
  }
}

function backToList(){
  if(window.parent && window.parent !== window){
    window.parent.postMessage({type:'maturiraj:backToList'},'*');
  }
}

</script>

<div class="paywall-modal" id="paywall-modal" onclick="if(event.target===this)closePaywall()" role="dialog" aria-modal="true" aria-labelledby="pw-h">
  <div class="paywall-card">
    <button class="paywall-close" onclick="closePaywall()" aria-label="Zatvori">&#215;</button>
    <div class="paywall-h" id="pw-h">&#128142; Otključaj <span style="background:linear-gradient(135deg,#C9A227,#CF142B);-webkit-background-clip:text;-webkit-text-fill-color:transparent">Pro</span></div>
    <div class="paywall-sub" id="pw-sub">Pristupi AI profesoru, Discere simulatoru i personaliziranom planu učenja. Otkazivanje bilo kad.</div>
    <div class="paywall-tiers">
      <div class="paywall-tier" onclick="selectTier('standard')">
        <div class="paywall-tier-lbl">Standard</div>
        <div class="paywall-tier-name">Za samostalno učenje</div>
        <div class="paywall-tier-price">${getPrice('starter').perMonth} €<span class="per"> /mj</span></div>
        <div class="paywall-tier-feat">&#8226; Svi Discere simulatori<br>&#8226; Sva gradiva u skriptama<br>&#8226; AI profesor: 30 poruka/dan</div>
      </div>
      <div class="paywall-tier pro" onclick="selectTier('pro')">
        <div class="paywall-tier-lbl">Pro</div>
        <div class="paywall-tier-name">Za maksimalan uspjeh</div>
        <div class="paywall-tier-price">${getPrice('pro').perMonth} €<span class="per"> /mj</span></div>
        <div class="paywall-tier-feat">&#8226; Sve iz Standard<br>&#8226; AI: 200 poruka/dan<br>&#8226; Prijemni priprema<br>&#8226; AI plan učenja</div>
      </div>
    </div>
    <button class="paywall-cta" onclick="goCheckout()">Nastavi s <span id="pw-tier-name">Pro</span> &#8594;</button>
    <div class="paywall-note"><strong>7 dana besplatno</strong> &#183; otkaži bilo kada &#183; bez obveze</div>
  </div>
</div>
<div class="paywall-modal" id="discere-modal" onclick="if(event.target===this)closeDiscereModal()" role="dialog" aria-modal="true">
  <div class="paywall-card">
    <button class="paywall-close" onclick="closeDiscereModal()">&#215;</button>
    <div class="paywall-h">&#127919; Discere &#8212; <span style="background:linear-gradient(135deg,#4CAF7D,#34D399);-webkit-background-clip:text;-webkit-text-fill-color:transparent">Simulator</span></div>
    <div class="paywall-sub">Simuliraj pravi ENJ viša ispit. Dostupno uz Standard plan.</div>
    <div class="paywall-tiers">
      <div class="paywall-tier pro"><div class="paywall-tier-lbl">Standard</div><div class="paywall-tier-price">${getPrice('starter').perMonth} €<span class="per"> /mj</span></div></div>
      <div class="paywall-tier"><div class="paywall-tier-lbl">Pro</div><div class="paywall-tier-price">${getPrice('pro').perMonth} €<span class="per"> /mj</span></div></div>
    </div>
    <button class="paywall-cta" style="background:linear-gradient(135deg,#4CAF7D,#34D399)" onclick="goCheckout()">Otključaj Discere &#8594;</button>
    <div class="paywall-note"><strong>7 dana besplatno</strong> &#183; otkaži bilo kada</div>
  </div>
</div>
</body>
</html>
`;

export default { meta, html };