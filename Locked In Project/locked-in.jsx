import { useState, useEffect, useRef, useCallback } from "react";

// ── Fonts ──────────────────────────────────────────────────────────────────
const _fl = document.createElement("link");
_fl.rel = "stylesheet";
_fl.href = "https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=DM+Serif+Display:ital@0;1&display=swap";
document.head.appendChild(_fl);

// ── Global CSS ─────────────────────────────────────────────────────────────
const _cs = document.createElement("style");
_cs.textContent = `
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

/* ─── Dark theme (default) ─────────────────────────────────────── */
:root,[data-theme="dark"]{
  --bg:#000000;
  --bg2:#111111;
  --bg3:#1a1a1a;
  --bg4:#222222;
  --g:rgba(255,255,255,.03);
  --g2:rgba(255,255,255,.06);
  --g3:rgba(255,255,255,.09);
  --b:rgba(255,255,255,.08);
  --b2:rgba(255,255,255,.13);
  --t:#f0f0f0;
  --t2:rgba(240,240,240,.55);
  --t3:rgba(240,240,240,.32);
  --t4:rgba(240,240,240,.16);
  --acc:#2997ff;
  --acc-h:#3da6ff;
  --grn:#30d158;
  --red:#ff453a;
  --org:#ff9f0a;
  --pur:#bf5af2;
  --tel:#32d2df;
  --sol:#9945ff;
  --sol2:#14f195;
  --r:12px;--rsm:8px;--rlg:16px;--rxl:22px;
  --sh:0 1px 0 rgba(255,255,255,.04),0 8px 32px rgba(0,0,0,.6),0 2px 8px rgba(0,0,0,.4);
  --shsm:0 1px 0 rgba(255,255,255,.04),0 2px 12px rgba(0,0,0,.5);
  --shlg:0 1px 0 rgba(255,255,255,.05),0 24px 64px rgba(0,0,0,.8);
  --sb-bg:rgba(10,10,10,.98);
  --sb-border:rgba(255,255,255,.07);
  --topbar-bg:rgba(0,0,0,.85);
  --topbar-border:rgba(255,255,255,.07);
  --card-bg:var(--bg2);
  --input-bg:#1a1a1a;
  --input-border:rgba(255,255,255,.1);
  --input-focus:rgba(41,151,255,.5);
  --input-focus-ring:rgba(41,151,255,.12);
  --modal-bg:#161616;
  --toast-bg:rgba(22,22,22,.98);
  --nlp-bg:#1a1a1a;
  --prog-track:rgba(255,255,255,.06);
  --stat-glow-opacity:.22;
  --chip-bg:rgba(191,90,242,.1);
  --chip-color:#d084ff;
  --chip-border:rgba(191,90,242,.2);
  --mlbdg-bg:rgba(191,90,242,.1);
  --mlbdg-color:#c880ff;
  --mlbdg-border:rgba(191,90,242,.2);
  --ml-pill-bg:linear-gradient(135deg,rgba(191,90,242,.12),rgba(41,151,255,.08));
  --ml-pill-border:rgba(191,90,242,.22);
  --ml-pill-label:rgba(191,90,242,.65);
  --ml-pill-val:#d8a8ff;
  --sol-hero-bg:linear-gradient(135deg,rgba(153,69,255,.1),rgba(20,241,149,.06));
  --sol-hero-border:rgba(153,69,255,.22);
  --wbox-bg:rgba(0,0,0,.35);
  --wbox-border:rgba(153,69,255,.18);
  --sig-bg:rgba(0,0,0,.45);
  --sig-border:rgba(20,241,149,.18);
  --sig-text:rgba(20,241,149,.65);
  --bdg-elig-bg:rgba(153,69,255,.04);
  --bdg-elig-border:rgba(153,69,255,.3);
  --bdg-clmd-bg:rgba(20,241,149,.03);
  --bdg-clmd-border:rgba(20,241,149,.25);
  --dvnt-bg:rgba(20,241,149,.05);
  --dvnt-border:rgba(20,241,149,.14);
  --dvnt-color:rgba(20,241,149,.65);
  --gen-bg:rgba(191,90,242,.04);
  --gen-border:rgba(191,90,242,.16);
  --gen-text:rgba(191,90,242,.7);
  --fc-card-bg:linear-gradient(150deg,#1a1a1a,#131313);
  --fc-card-glow:rgba(41,151,255,.05);
  --ring-track:rgba(255,255,255,.06);
  --ov-bg:rgba(0,0,0,.75);
  --claim-glow:rgba(153,69,255,.25);
  --task-hover-border:rgba(255,255,255,.1);
  --cal-day-hover:rgba(255,255,255,.02);
  --cal-blk-bg:rgba(48,209,88,.06);
  --cal-blk-b:rgba(48,209,88,.4);
  --cal-blk-t:rgba(48,209,88,.7);
  --cal-lk-bg:rgba(255,159,10,.06);
  --cal-lk-b:rgba(255,159,10,.4);
  --cal-lk-t:rgba(255,159,10,.7);
  --cal-ev-bg:rgba(41,151,255,.06);
  --cal-ev-b:rgba(41,151,255,.4);
  --cal-ev-t:rgba(41,151,255,.7);
  --sb-score-bg:rgba(255,255,255,.04);
  --sb-score-border:rgba(255,255,255,.07);
  --theme-btn-bg:#111;
  --theme-btn-border:rgba(255,255,255,.1);
  --theme-knob-bg:#2a2a2a;
}

/* ─── Light theme ────────────────────────────────────────────────── */
[data-theme="light"]{
  --bg:#ffffff;
  --bg2:#fafafa;
  --bg3:#f5f5f5;
  --bg4:#eeeeee;
  --g:rgba(0,0,0,.03);
  --g2:rgba(0,0,0,.05);
  --g3:rgba(0,0,0,.08);
  --b:rgba(0,0,0,.08);
  --b2:rgba(0,0,0,.13);
  --t:#1d1d1f;
  --t2:rgba(29,29,31,.52);
  --t3:rgba(29,29,31,.32);
  --t4:rgba(29,29,31,.18);
  --acc:#0066cc;
  --acc-h:#0077ee;
  --grn:#1a8a3a;
  --red:#c0392b;
  --org:#b35a00;
  --pur:#6e3fa3;
  --tel:#006b8f;
  --sol:#5c2fa3;
  --sol2:#00875a;
  --sh:0 1px 0 rgba(255,255,255,.9),0 4px 16px rgba(0,0,0,.07),0 1px 4px rgba(0,0,0,.06);
  --shsm:0 1px 0 rgba(255,255,255,.9),0 2px 8px rgba(0,0,0,.06);
  --shlg:0 1px 0 rgba(255,255,255,.9),0 16px 48px rgba(0,0,0,.12),0 4px 16px rgba(0,0,0,.07);
  --sb-bg:#fafafa;
  --sb-border:rgba(0,0,0,.09);
  --topbar-bg:rgba(255,255,255,.9);
  --topbar-border:rgba(0,0,0,.08);
  --card-bg:#ffffff;
  --input-bg:#ffffff;
  --input-border:rgba(0,0,0,.14);
  --input-focus:rgba(0,102,204,.45);
  --input-focus-ring:rgba(0,102,204,.1);
  --modal-bg:#ffffff;
  --toast-bg:rgba(255,255,255,.98);
  --nlp-bg:#ffffff;
  --prog-track:rgba(0,0,0,.07);
  --stat-glow-opacity:.08;
  --chip-bg:rgba(110,63,163,.07);
  --chip-color:#5a2d8c;
  --chip-border:rgba(110,63,163,.15);
  --mlbdg-bg:rgba(110,63,163,.07);
  --mlbdg-color:#5a2d8c;
  --mlbdg-border:rgba(110,63,163,.14);
  --ml-pill-bg:linear-gradient(135deg,rgba(110,63,163,.07),rgba(0,102,204,.05));
  --ml-pill-border:rgba(110,63,163,.14);
  --ml-pill-label:rgba(110,63,163,.7);
  --ml-pill-val:#4a1f7c;
  --sol-hero-bg:linear-gradient(135deg,rgba(92,47,163,.07),rgba(0,135,90,.05));
  --sol-hero-border:rgba(92,47,163,.15);
  --wbox-bg:rgba(248,248,252,.9);
  --wbox-border:rgba(92,47,163,.14);
  --sig-bg:rgba(0,135,90,.04);
  --sig-border:rgba(0,135,90,.16);
  --sig-text:rgba(0,100,65,.65);
  --bdg-elig-bg:rgba(92,47,163,.03);
  --bdg-elig-border:rgba(92,47,163,.18);
  --bdg-clmd-bg:rgba(0,135,90,.03);
  --bdg-clmd-border:rgba(0,135,90,.18);
  --dvnt-bg:rgba(0,135,90,.04);
  --dvnt-border:rgba(0,135,90,.12);
  --dvnt-color:rgba(0,100,60,.7);
  --gen-bg:rgba(110,63,163,.04);
  --gen-border:rgba(110,63,163,.14);
  --gen-text:rgba(90,45,140,.75);
  --fc-card-bg:linear-gradient(150deg,#ffffff,#f8f8fa);
  --fc-card-glow:rgba(0,102,204,.04);
  --ring-track:rgba(0,0,0,.07);
  --ov-bg:rgba(0,0,0,.45);
  --claim-glow:rgba(92,47,163,.1);
  --task-hover-border:rgba(0,0,0,.1);
  --cal-day-hover:rgba(0,0,0,.01);
  --cal-blk-bg:rgba(26,138,58,.06);
  --cal-blk-b:rgba(26,138,58,.35);
  --cal-blk-t:rgba(20,105,44,.8);
  --cal-lk-bg:rgba(179,90,0,.06);
  --cal-lk-b:rgba(179,90,0,.35);
  --cal-lk-t:rgba(140,70,0,.8);
  --cal-ev-bg:rgba(0,102,204,.06);
  --cal-ev-b:rgba(0,102,204,.35);
  --cal-ev-t:rgba(0,80,160,.8);
  --sb-score-bg:rgba(0,0,0,.03);
  --sb-score-border:rgba(0,0,0,.07);
  --theme-btn-bg:#f5f5f7;
  --theme-btn-border:rgba(0,0,0,.1);
  --theme-knob-bg:#ffffff;
}

/* ─── Theme transition ──────────────────────────────────────────── */
*{transition:background-color .22s ease,border-color .22s ease,color .18s ease,box-shadow .22s ease,stroke .22s ease,fill .22s ease}
.btn,.stat,.task,.sblk,.ni,.bdg-c,.rv-c,.cal-day{transition:background-color .22s ease,border-color .22s ease,color .18s ease,box-shadow .22s ease,transform .16s cubic-bezier(.25,.46,.45,.94)}

html,body,#root{height:100%}
body{background:var(--bg);color:var(--t);font-family:'DM Sans',system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow:hidden}
h1,h2,h3,h4{font-family:'DM Serif Display',serif}
input,select,button,textarea{font-family:'DM Sans',system-ui,sans-serif}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:var(--b2);border-radius:2px}
.app{display:flex;height:100vh;overflow:hidden}

/* ─── Sidebar ───────────────────────────────────────────────────── */
.sb{width:228px;flex-shrink:0;background:var(--sb-bg);backdrop-filter:blur(40px);-webkit-backdrop-filter:blur(40px);border-right:1px solid var(--sb-border);display:flex;flex-direction:column;z-index:10}
.sb-logo{padding:24px 20px 16px}
.sb-ey{font-size:9px;letter-spacing:.15em;text-transform:uppercase;color:var(--t4);margin-bottom:4px;font-weight:600}
.sb-nm{font-family:'DM Serif Display',serif;font-size:21px;color:var(--t);letter-spacing:-.02em;line-height:1}
.sb-tg{font-size:10px;color:var(--t3);margin-top:3px;font-style:italic;font-family:'DM Serif Display',serif}
.sb-dv{height:1px;background:var(--sb-border);margin:0 16px}
.sb-nav{padding:10px 8px;flex:1;overflow-y:auto}
.nsl{font-size:8.5px;text-transform:uppercase;letter-spacing:.14em;color:var(--t4);padding:0 10px;margin-bottom:4px;margin-top:12px;font-weight:600}
.ni{display:flex;align-items:center;gap:9px;padding:7px 10px;border-radius:var(--rsm);cursor:pointer;border:none;background:none;width:100%;text-align:left;color:var(--t2);font-size:13px;font-weight:400;transition:background-color .14s,color .14s;margin-bottom:1px;position:relative;overflow:hidden}
.ni:hover{background:var(--g2);color:var(--t)}
.ni.on{background:var(--g3);color:var(--t)}
.ni.on::before{content:'';position:absolute;left:0;top:50%;transform:translateY(-50%);width:2px;height:16px;background:var(--acc);border-radius:0 2px 2px 0}
.ni-ic{width:26px;height:26px;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:13px;flex-shrink:0;background:var(--g);transition:background .14s}
.ni.on .ni-ic{background:var(--g3)}
.ni-bd{margin-left:auto;background:var(--red);color:#fff;font-size:8.5px;padding:1.5px 5.5px;border-radius:20px;font-weight:700;min-width:16px;text-align:center}
.sb-ft{padding:12px 14px 18px;border-top:1px solid var(--sb-border)}
.ml-pill{background:var(--ml-pill-bg);border:1px solid var(--ml-pill-border);border-radius:10px;padding:10px 12px}
.ml-pill-l{font-size:8.5px;text-transform:uppercase;letter-spacing:.12em;color:var(--ml-pill-label);margin-bottom:3px;font-weight:600}
.ml-pill-v{font-size:11.5px;color:var(--ml-pill-val);font-weight:500}

/* ─── Topbar ────────────────────────────────────────────────────── */
.main{flex:1;display:flex;flex-direction:column;overflow:hidden;min-width:0}
.topbar{height:56px;background:var(--topbar-bg);backdrop-filter:blur(30px);-webkit-backdrop-filter:blur(30px);border-bottom:1px solid var(--topbar-border);display:flex;align-items:center;padding:0 24px;gap:12px;flex-shrink:0}
.tb-title{font-family:'DM Serif Display',serif;font-size:18px;color:var(--t);letter-spacing:-.02em;flex:1}
.content{flex:1;overflow-y:auto;padding:24px}

/* ─── Buttons ───────────────────────────────────────────────────── */
.btn{display:inline-flex;align-items:center;gap:5px;padding:7px 15px;border-radius:980px;font-size:12px;font-weight:500;cursor:pointer;border:none;transition:all .15s;white-space:nowrap;letter-spacing:-.01em}
.btn:disabled{opacity:.35;cursor:not-allowed}
.btn:not(:disabled):active{transform:scale(.97)}
.btn-acc{background:var(--acc);color:#fff;box-shadow:0 1px 0 rgba(255,255,255,.15) inset,0 2px 8px rgba(0,102,204,.3)}
.btn-acc:hover:not(:disabled){background:var(--acc-h)}
.btn-sec{background:var(--g2);color:var(--t);border:1px solid var(--b)}
.btn-sec:hover:not(:disabled){background:var(--g3)}
.btn-gh{background:transparent;color:var(--t2);border:none}
.btn-gh:hover:not(:disabled){background:var(--g2);color:var(--t)}
.btn-pur{background:var(--pur);color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.2)}
[data-theme="light"] .btn-pur{box-shadow:0 2px 8px rgba(110,63,163,.25)}
.btn-grn{background:var(--g);color:var(--grn);border:1px solid rgba(0,0,0,.06)}
[data-theme="dark"] .btn-grn{background:rgba(48,209,88,.1);border-color:rgba(48,209,88,.2)}
.btn-red{background:var(--g);color:var(--red);border:1px solid rgba(0,0,0,.06)}
[data-theme="dark"] .btn-red{background:rgba(255,69,58,.1);border-color:rgba(255,69,58,.18)}
.btn-sol{background:var(--sol);color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.2)}
.btn-sm{padding:5px 12px;font-size:11.5px}
.btn-xs{padding:3px 9px;font-size:11px;border-radius:7px}

/* ─── Cards ─────────────────────────────────────────────────────── */
.card{background:var(--card-bg);border:1px solid var(--b);border-radius:var(--rlg);box-shadow:var(--shsm)}
[data-theme="light"] .card{box-shadow:0 1px 0 rgba(255,255,255,.9),0 2px 10px rgba(0,0,0,.055)}
.cp{padding:18px}.cpl{padding:20px}

/* ─── Stats ─────────────────────────────────────────────────────── */
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-bottom:20px}
.stat{background:var(--card-bg);border:1px solid var(--b);border-radius:var(--rlg);padding:18px;position:relative;overflow:hidden;animation:slideIn .3s cubic-bezier(.34,1.4,.64,1) both}
.stat:hover{transform:translateY(-1px);box-shadow:var(--sh)}
[data-theme="light"] .stat{box-shadow:0 1px 0 rgba(255,255,255,.9),0 2px 10px rgba(0,0,0,.055)}
[data-theme="light"] .stat:hover{box-shadow:0 4px 20px rgba(0,0,0,.1)}
.stat-gw{position:absolute;width:80px;height:80px;border-radius:50%;filter:blur(36px);top:-16px;right:-8px;opacity:var(--stat-glow-opacity);pointer-events:none}
.stat-ic{font-size:18px;margin-bottom:10px}
.stat-vl{font-family:'DM Serif Display',serif;font-size:36px;line-height:1;letter-spacing:-.04em}
.stat-lb{font-size:9px;color:var(--t4);margin-top:5px;font-weight:600;letter-spacing:.05em;text-transform:uppercase}

/* ─── Tasks ─────────────────────────────────────────────────────── */
.task{background:var(--card-bg);border:1px solid var(--b);border-radius:var(--r);padding:12px 14px;margin-bottom:5px;border-left:2px solid transparent;animation:slideIn .2s ease both}
[data-theme="light"] .task{box-shadow:0 1px 3px rgba(0,0,0,.04)}
.task:hover{background:var(--bg3);border-color:var(--task-hover-border);transform:translateX(1px)}
.task.done{opacity:.42}
.tname{font-size:13px;font-weight:500;color:var(--t);letter-spacing:-.01em}
.tname.done{text-decoration:line-through;color:var(--t3)}
.tmeta{display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;align-items:center}
.tag{display:inline-flex;align-items:center;gap:3px;font-size:10px;padding:2px 7px;border-radius:5px;font-weight:500}
.tdur{background:rgba(41,151,255,.08);color:var(--acc);border:1px solid rgba(41,151,255,.15)}
[data-theme="light"] .tdur{background:rgba(0,102,204,.06);border-color:rgba(0,102,204,.12)}
.tdl{background:rgba(255,159,10,.07);color:var(--org);border:1px solid rgba(255,159,10,.15)}
[data-theme="light"] .tdl{background:rgba(179,90,0,.06);border-color:rgba(179,90,0,.12)}
.tpri{background:var(--g2);color:var(--t2);border:1px solid var(--b)}
.trow{display:flex;align-items:flex-start;gap:10px}
.tacts{display:flex;gap:3px;margin-left:auto;opacity:0;transition:opacity .12s;flex-shrink:0}
.task:hover .tacts{opacity:1}

/* ─── NLP bar ───────────────────────────────────────────────────── */
.nlp{display:flex;gap:9px;align-items:center;background:var(--nlp-bg);border:1px solid var(--input-border);border-radius:var(--rlg);padding:10px 14px;margin-bottom:16px;box-shadow:var(--shsm)}
.nlp:focus-within{border-color:var(--input-focus);box-shadow:0 0 0 3px var(--input-focus-ring),var(--shsm)}
.nlp input{border:none;background:transparent;flex:1;font-size:13px;color:var(--t);outline:none}
.nlp input::placeholder{color:var(--t4)}

/* ─── Tabs ──────────────────────────────────────────────────────── */
.tabs{display:inline-flex;background:var(--g);border:1px solid var(--b);border-radius:10px;padding:3px;gap:1px}
[data-theme="light"] .tabs{background:var(--bg3);box-shadow:inset 0 1px 3px rgba(0,0,0,.05)}
.tab{padding:5px 12px;border-radius:7px;border:none;cursor:pointer;font-size:11px;font-weight:500;background:transparent;color:var(--t3);transition:all .12s}
.tab:hover{color:var(--t2)}
.tab.on{background:var(--card-bg);color:var(--t);box-shadow:var(--shsm)}
[data-theme="light"] .tab.on{box-shadow:0 1px 4px rgba(0,0,0,.08)}

/* ─── Schedule blocks ───────────────────────────────────────────── */
.sblk{display:flex;align-items:center;gap:12px;padding:11px 14px;border-radius:var(--r);background:var(--card-bg);border:1px solid var(--b);margin-bottom:5px;cursor:pointer}
[data-theme="light"] .sblk{box-shadow:0 1px 3px rgba(0,0,0,.04)}
.sblk:hover{background:var(--bg3);border-color:var(--b2);transform:translateX(2px)}
.sbt{font-size:9.5px;color:var(--t3);font-weight:500;min-width:64px;line-height:1.8}
.sbn{font-size:13px;font-weight:500;color:var(--t);letter-spacing:-.01em}
.sbr{font-size:10px;color:var(--t3);margin-top:2px;font-style:italic}
.mlbdg{margin-left:auto;background:var(--mlbdg-bg);color:var(--mlbdg-color);font-size:8.5px;padding:2px 7px;border-radius:5px;font-weight:700;letter-spacing:.04em;border:1px solid var(--mlbdg-border);flex-shrink:0}
.chip{display:inline-block;font-size:8px;font-family:monospace;background:var(--chip-bg);color:var(--chip-color);padding:2px 5px;border-radius:4px;margin:2px 2px 0 0;letter-spacing:.03em;font-weight:700;border:1px solid var(--chip-border)}

/* ─── Calendar ──────────────────────────────────────────────────── */
.cal-hd{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;margin-bottom:6px}
.cal-gd{display:grid;grid-template-columns:repeat(7,1fr);gap:8px}
.cal-dl{font-size:8.5px;text-transform:uppercase;letter-spacing:.12em;color:var(--t4);text-align:center;font-weight:600}
.cal-day{background:var(--card-bg);border:1px solid var(--b);border-radius:var(--r);min-height:112px;padding:10px}
[data-theme="light"] .cal-day{box-shadow:0 1px 3px rgba(0,0,0,.04)}
.cal-day:hover{background:var(--bg3)}
.cal-day.tod{border-color:rgba(41,151,255,.3);background:rgba(41,151,255,.03)}
[data-theme="light"] .cal-day.tod{border-color:rgba(0,102,204,.25);background:rgba(0,102,204,.03)}
.cal-num{font-family:'DM Serif Display',serif;font-size:16px;color:var(--t3);margin-bottom:7px}
.cal-num.tod{color:var(--acc)}
.cal-blk{background:var(--cal-blk-bg);border-left:2px solid var(--cal-blk-b);border-radius:4px;padding:2px 5px;font-size:9px;color:var(--cal-blk-t);margin-bottom:3px;cursor:pointer;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-weight:500}
.cal-blk:hover{opacity:.8}
.cal-blk.lk{background:var(--cal-lk-bg);border-left-color:var(--cal-lk-b);color:var(--cal-lk-t)}
.cal-ev{background:var(--cal-ev-bg);border-left:2px solid var(--cal-ev-b);border-radius:4px;padding:2px 5px;font-size:9px;color:var(--cal-ev-t);margin-bottom:3px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-weight:500}

/* ─── Focus ─────────────────────────────────────────────────────── */
.fc-wrap{max-width:320px;margin:0 auto}
.fc-card{background:var(--fc-card-bg);border:1px solid var(--b);border-radius:var(--rxl);padding:32px 24px;text-align:center;position:relative;overflow:hidden;box-shadow:var(--shsm)}
.fc-card::before{content:'';position:absolute;width:240px;height:240px;border-radius:50%;background:radial-gradient(circle,var(--fc-card-glow),transparent 70%);top:-80px;left:50%;transform:translateX(-50%);pointer-events:none}
.fc-ring{position:relative;width:164px;height:164px;margin:0 auto 20px}
.fc-ring svg{transform:rotate(-90deg)}
.rk-tr{fill:none;stroke:var(--ring-track);stroke-width:2.5}
.rk-fl{fill:none;stroke:var(--acc);stroke-width:2.5;stroke-linecap:round;transition:stroke-dashoffset 1s linear}
.rk-in{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);text-align:center}
.fc-tm{font-family:'DM Serif Display',serif;font-size:40px;line-height:1;letter-spacing:-.04em;color:var(--t)}
.fc-ts{font-size:9px;color:var(--t4);margin-top:2px;font-style:italic;font-family:'DM Serif Display',serif}
.fc-tn{font-family:'DM Serif Display',serif;font-size:14px;margin-bottom:4px;color:var(--t)}
.fc-tb{font-size:10px;color:var(--t3);margin-bottom:20px}

/* ─── Score bars ────────────────────────────────────────────────── */
.sb-rw{margin-bottom:10px}
.sb-hd{display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:var(--t2);margin-bottom:4px}
.sb-wt{font-size:8.5px;color:var(--t4)}
.sb-vl{font-weight:600;font-size:11px}
.sb-tr{height:4px;background:var(--g2);border-radius:2px;overflow:hidden}
.sb-fl{height:100%;border-radius:2px;transition:width .6s cubic-bezier(.34,1.2,.64,1)}
.sb-rw .raw{font-size:8px;color:var(--t4);margin-top:2px}
.sb-tot{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;background:var(--sb-score-bg);border:1px solid var(--sb-score-border);border-radius:9px;margin-top:10px}
.sb-tl{font-size:11px;color:var(--t2);font-weight:500}
.sb-tv{font-family:'DM Serif Display',serif;font-size:20px;color:var(--acc)}

/* ─── Review ────────────────────────────────────────────────────── */
.rv-gd{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:20px}
.rv-c{background:var(--card-bg);border:1px solid var(--b);border-radius:var(--rlg);padding:20px;text-align:center}
[data-theme="light"] .rv-c{box-shadow:0 1px 3px rgba(0,0,0,.04)}
.rv-c:hover{transform:translateY(-1px);box-shadow:var(--sh)}
.rv-ic{font-size:22px;margin-bottom:8px}
.rv-vl{font-family:'DM Serif Display',serif;font-size:36px;letter-spacing:-.04em;line-height:1}
.rv-lb{font-size:8.5px;color:var(--t4);margin-top:5px;text-transform:uppercase;letter-spacing:.08em;font-weight:600}

/* ─── Forms ─────────────────────────────────────────────────────── */
.fg{margin-bottom:14px}
.fg label{display:block;font-size:9px;font-weight:600;color:var(--t3);margin-bottom:4px;text-transform:uppercase;letter-spacing:.08em}
.fg input,.fg select,.fg textarea{width:100%;background:var(--input-bg);border:1px solid var(--input-border);border-radius:var(--rsm);padding:8px 11px;font-size:12.5px;color:var(--t);outline:none;transition:border-color .14s,box-shadow .14s}
.fg input:focus,.fg select:focus{border-color:var(--input-focus);box-shadow:0 0 0 3px var(--input-focus-ring)}
.fg select option{background:var(--bg2);color:var(--t)}
.r2{display:grid;grid-template-columns:1fr 1fr;gap:10px}

/* ─── Modal ─────────────────────────────────────────────────────── */
.ov{position:fixed;inset:0;background:var(--ov-bg);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);display:flex;align-items:center;justify-content:center;z-index:1000;animation:fadeIn .16s}
.modal{background:var(--modal-bg);border:1px solid var(--b2);border-radius:var(--rxl);padding:24px;width:90%;max-width:440px;box-shadow:var(--shlg);animation:modalIn .2s cubic-bezier(.34,1.4,.64,1);max-height:88vh;overflow-y:auto}
[data-theme="light"] .modal{box-shadow:0 1px 0 rgba(255,255,255,.9),0 20px 60px rgba(0,0,0,.15)}
.mhd{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:18px}
.mtitle{font-family:'DM Serif Display',serif;font-size:17px;line-height:1.2;color:var(--t)}
.msub{font-size:10px;color:var(--t3);margin-top:2px}
.xcbtn{background:var(--g2);border:none;border-radius:8px;width:26px;height:26px;cursor:pointer;font-size:12px;display:flex;align-items:center;justify-content:center;color:var(--t3);transition:all .12s;flex-shrink:0}
.xcbtn:hover{background:var(--g3);color:var(--t)}
.mft{display:flex;gap:7px;justify-content:flex-end;margin-top:18px;padding-top:14px;border-top:1px solid var(--b)}

/* ─── Priority grid ─────────────────────────────────────────────── */
.pri-gd{display:flex;gap:5px;flex-wrap:wrap;margin-top:6px}
.pri-b{padding:5px 10px;border-radius:7px;border:1px solid var(--b);cursor:pointer;font-size:11px;font-weight:500;background:var(--bg3);color:var(--t3);transition:all .12s}

/* ─── Section header ────────────────────────────────────────────── */
.sh{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}
.sh-t{font-family:'DM Serif Display',serif;font-size:18px;letter-spacing:-.02em}
.sh-s{font-size:10px;color:var(--t3);margin-top:2px}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:18px}

/* ─── Generating ────────────────────────────────────────────────── */
.gen{display:flex;align-items:center;gap:9px;background:var(--gen-bg);border:1px solid var(--gen-border);border-radius:10px;padding:9px 14px;margin-bottom:16px;animation:fadeIn .2s}
.gdts{display:flex;gap:3px}
.gdt{width:5px;height:5px;border-radius:50%;background:var(--pur);animation:dp 1.4s ease-in-out infinite}
.gdt:nth-child(2){animation-delay:.2s}.gdt:nth-child(3){animation-delay:.4s}
.gtxt{font-size:10.5px;color:var(--gen-text);font-weight:500}

/* ─── Toasts ────────────────────────────────────────────────────── */
.toasts{position:fixed;bottom:16px;right:16px;z-index:9999;display:flex;flex-direction:column;gap:6px;pointer-events:none}
.toast{background:var(--toast-bg);border:1px solid var(--b2);color:var(--t);padding:10px 15px;border-radius:12px;font-size:12px;backdrop-filter:blur(20px);box-shadow:var(--shlg);display:flex;align-items:center;gap:8px;min-width:200px;animation:toastIn .2s cubic-bezier(.34,1.4,.64,1)}
.tic{width:16px;height:16px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:9px;flex-shrink:0}
.toast.success .tic{background:rgba(48,209,88,.12);color:var(--grn)}
.toast.error .tic{background:rgba(255,69,58,.12);color:var(--red)}
.toast.default .tic{background:var(--g2);color:var(--t3)}

.empty{text-align:center;padding:40px 20px}
.eic{font-size:32px;margin-bottom:10px;opacity:.25}
.et{font-family:'DM Serif Display',serif;font-size:15px;color:var(--t2);margin-bottom:4px}
.es{font-size:11px;color:var(--t3)}

/* ─── Solana / Rewards ──────────────────────────────────────────── */
.sol-hero{background:var(--sol-hero-bg);border:1px solid var(--sol-hero-border);border-radius:var(--rxl);padding:26px;margin-bottom:20px;position:relative;overflow:hidden}
.sol-hdr{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.sol-ico{width:36px;height:36px;border-radius:50%;background:var(--sol);display:flex;align-items:center;justify-content:center;font-size:16px;box-shadow:0 4px 14px rgba(0,0,0,.2)}
.sol-nm{font-family:'DM Serif Display',serif;font-size:17px;color:var(--t)}
.sol-net{font-size:9px;background:var(--g2);color:var(--t3);border:1px solid var(--b);padding:2px 7px;border-radius:20px;font-weight:600;letter-spacing:.04em;margin-left:4px}
.wbox{background:var(--wbox-bg);border:1px solid var(--wbox-border);border-radius:var(--rlg);padding:14px 16px}
.wlbl{font-size:9px;color:var(--t4);text-transform:uppercase;letter-spacing:.1em;font-weight:600;margin-bottom:5px}
.wrow{display:flex;align-items:center;gap:10px}
.wdot{width:7px;height:7px;border-radius:50%;background:var(--sol2);box-shadow:0 0 6px var(--sol2);flex-shrink:0;animation:solP 2.5s ease-in-out infinite}
.waddr{font-family:monospace;font-size:10.5px;color:var(--sol2);letter-spacing:.02em;word-break:break-all;flex:1}
.bdg-gd{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin-bottom:20px}
.bdg-c{background:var(--card-bg);border:1px solid var(--b);border-radius:var(--rlg);padding:18px;position:relative;overflow:hidden}
[data-theme="light"] .bdg-c{box-shadow:0 1px 3px rgba(0,0,0,.04)}
.bdg-c:hover{transform:translateY(-1px);box-shadow:var(--sh)}
.bdg-c.elig{border-color:var(--bdg-elig-border);background:var(--bdg-elig-bg)}
.bdg-c.clmd{border-color:var(--bdg-clmd-border);background:var(--bdg-clmd-bg)}
.bdg-ic{font-size:28px;margin-bottom:10px;display:block}
.bdg-nm{font-family:'DM Serif Display',serif;font-size:14px;color:var(--t);margin-bottom:4px}
.bdg-ds{font-size:10.5px;color:var(--t3);line-height:1.6;margin-bottom:12px}
.prog-l{display:flex;justify-content:space-between;font-size:9.5px;color:var(--t3);margin-bottom:3px}
.prog-tr{height:4px;background:var(--prog-track);border-radius:2px;overflow:hidden;margin-bottom:7px}
.prog-fl{height:100%;border-radius:2px;transition:width .7s cubic-bezier(.34,1.2,.64,1)}
.bdg-st{font-size:9.5px;text-transform:uppercase;letter-spacing:.08em;font-weight:600;display:flex;align-items:center;gap:4px}
.st-clm{color:var(--sol2)}
.st-elg{color:var(--sol)}
.st-lck{color:var(--t4)}
.sig-bx{background:var(--sig-bg);border:1px solid var(--sig-border);border-radius:9px;padding:11px 13px;margin-top:10px}
.sig-lb{font-size:8.5px;color:var(--sol2);text-transform:uppercase;letter-spacing:.1em;font-weight:600;margin-bottom:4px}
.sig-vl{font-family:monospace;font-size:9.5px;color:var(--sig-text);word-break:break-all;line-height:1.6}
.sig-lk{font-size:9px;color:var(--sol);text-decoration:none;display:inline-flex;align-items:center;gap:3px;margin-top:5px;opacity:.75}
.sig-lk:hover{opacity:1}
.dvnt{background:var(--dvnt-bg);border:1px solid var(--dvnt-border);border-radius:9px;padding:9px 13px;margin-bottom:16px;font-size:10.5px;color:var(--dvnt-color);text-align:center;letter-spacing:.01em}
.claim-ov{position:fixed;inset:0;background:var(--ov-bg);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);display:flex;align-items:center;justify-content:center;z-index:2000;animation:fadeIn .18s}
.claim-c{background:var(--modal-bg);border:1px solid var(--b2);border-radius:var(--rxl);padding:36px;text-align:center;max-width:360px;box-shadow:var(--shlg);animation:modalIn .22s cubic-bezier(.34,1.4,.64,1)}
.claim-ic{font-size:48px;margin-bottom:14px;animation:popIn .35s cubic-bezier(.34,1.6,.64,1)}
.claim-t{font-family:'DM Serif Display',serif;font-size:20px;color:var(--t);margin-bottom:7px}
.claim-s{font-size:12px;color:var(--t3);line-height:1.7;margin-bottom:18px}

input[type=range]{-webkit-appearance:none;width:100%;height:3px;background:var(--bg3);border-radius:2px;outline:none;cursor:pointer}
[data-theme="light"] input[type=range]{background:var(--bg4)}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:var(--acc);cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.2)}

/* ─── Theme toggle ──────────────────────────────────────────────── */
.theme-toggle{position:relative;width:48px;height:26px;border-radius:13px;border:1px solid var(--theme-btn-border);cursor:pointer;background:var(--theme-btn-bg);flex-shrink:0;padding:0}
.theme-toggle-knob{position:absolute;top:2px;left:2px;width:20px;height:20px;border-radius:50%;background:var(--theme-knob-bg);box-shadow:0 1px 4px rgba(0,0,0,.2);transition:transform .28s cubic-bezier(.34,1.4,.64,1);display:flex;align-items:center;justify-content:center;font-size:11px;line-height:1}
[data-theme="light"] .theme-toggle-knob{transform:translateX(22px)}

@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes modalIn{from{opacity:0;transform:scale(.95) translateY(8px)}to{opacity:1;transform:none}}
@keyframes toastIn{from{opacity:0;transform:translateX(12px) scale(.96)}to{opacity:1;transform:none}}
@keyframes dp{0%,100%{opacity:.2;transform:scale(.7)}50%{opacity:1;transform:scale(1.1)}}
@keyframes solP{0%,100%{opacity:.6;transform:scale(1)}50%{opacity:1;transform:scale(1.25)}}
@keyframes popIn{0%{transform:scale(.4);opacity:0}70%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
@keyframes spin{to{transform:rotate(360deg)}}
.s1{animation-delay:.05s}.s2{animation-delay:.1s}.s3{animation-delay:.15s}.s4{animation-delay:.2s}

/* ─── Auth screen ───────────────────────────────────────────────── */
.auth-root{min-height:100vh;display:flex;align-items:center;justify-content:center;background:var(--bg);padding:20px}
.auth-card{width:100%;max-width:380px;background:var(--card-bg);border:1px solid var(--b);border-radius:var(--rxl);padding:40px 36px;box-shadow:var(--shlg);animation:modalIn .3s cubic-bezier(.34,1.3,.64,1)}
[data-theme="light"] .auth-card{box-shadow:0 1px 0 rgba(255,255,255,.9),0 20px 60px rgba(0,0,0,.1)}
.auth-brand{text-align:center;margin-bottom:32px}
.auth-brand-ey{font-size:9px;letter-spacing:.18em;text-transform:uppercase;color:var(--t4);margin-bottom:6px;font-weight:600}
.auth-brand-nm{font-family:'DM Serif Display',serif;font-size:28px;color:var(--t);letter-spacing:-.03em;line-height:1}
.auth-brand-tg{font-size:11px;color:var(--t3);margin-top:4px;font-style:italic;font-family:'DM Serif Display',serif}
.auth-tabs{display:flex;background:var(--g);border:1px solid var(--b);border-radius:10px;padding:3px;margin-bottom:28px}
.auth-tab{flex:1;padding:7px;border-radius:7px;border:none;cursor:pointer;font-size:12px;font-weight:500;background:transparent;color:var(--t3);transition:all .14s;text-align:center}
.auth-tab.on{background:var(--card-bg);color:var(--t);box-shadow:var(--shsm)}
[data-theme="light"] .auth-tab.on{box-shadow:0 1px 4px rgba(0,0,0,.08)}
.auth-fg{margin-bottom:14px}
.auth-fg label{display:block;font-size:9px;font-weight:600;color:var(--t3);margin-bottom:5px;text-transform:uppercase;letter-spacing:.09em}
.auth-fg input{width:100%;background:var(--input-bg);border:1px solid var(--input-border);border-radius:var(--rsm);padding:10px 13px;font-size:13px;color:var(--t);outline:none;transition:border-color .14s,box-shadow .14s;font-family:'DM Sans',system-ui,sans-serif}
.auth-fg input:focus{border-color:var(--input-focus);box-shadow:0 0 0 3px var(--input-focus-ring)}
.auth-err{background:rgba(255,69,58,.06);border:1px solid rgba(255,69,58,.18);color:var(--red);font-size:11.5px;padding:9px 12px;border-radius:8px;margin-bottom:14px;animation:slideIn .18s ease}
[data-theme="light"] .auth-err{background:rgba(192,57,43,.05);border-color:rgba(192,57,43,.15)}
.auth-btn{width:100%;padding:11px;border-radius:980px;border:none;cursor:pointer;font-size:13px;font-weight:600;background:var(--acc);color:#fff;box-shadow:0 2px 10px rgba(0,102,204,.3);transition:all .15s;letter-spacing:-.01em;font-family:'DM Sans',system-ui,sans-serif}
.auth-btn:hover:not(:disabled){filter:brightness(1.08)}
.auth-btn:disabled{opacity:.4;cursor:not-allowed}
.auth-divider{display:flex;align-items:center;gap:12px;margin:20px 0;color:var(--t4);font-size:10px}
.auth-divider::before,.auth-divider::after{content:'';flex:1;height:1px;background:var(--b)}
.auth-footer{text-align:center;margin-top:20px;font-size:11px;color:var(--t3)}
.auth-link{color:var(--acc);cursor:pointer;font-weight:500}
.auth-link:hover{text-decoration:underline}

/* ─── User avatar in topbar ────────────────────────────────────── */
.usr-av{width:26px;height:26px;border-radius:50%;background:var(--acc);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#fff;flex-shrink:0;cursor:pointer;transition:opacity .14s;letter-spacing:0}
.usr-av:hover{opacity:.8}
.usr-menu{position:absolute;top:44px;right:0;background:var(--card-bg);border:1px solid var(--b2);border-radius:var(--rlg);padding:6px;min-width:180px;box-shadow:var(--shlg);z-index:100;animation:modalIn .16s cubic-bezier(.34,1.4,.64,1)}
[data-theme="light"] .usr-menu{box-shadow:0 4px 20px rgba(0,0,0,.12)}
.usr-menu-hd{padding:8px 10px 10px;border-bottom:1px solid var(--b);margin-bottom:5px}
.usr-nm{font-size:13px;font-weight:600;color:var(--t)}
.usr-em{font-size:10.5px;color:var(--t3);margin-top:1px}
.usr-mi{display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:7px;cursor:pointer;font-size:12.5px;color:var(--t2);border:none;background:none;width:100%;text-align:left;transition:background .12s,color .12s}
.usr-mi:hover{background:var(--g2);color:var(--t)}
.usr-mi.danger{color:var(--red)}
.usr-mi.danger:hover{background:rgba(255,69,58,.07)}
[data-theme="light"] .usr-mi.danger:hover{background:rgba(192,57,43,.06)}
`;
document.head.appendChild(_cs);

/* ══ ML SCHEDULER (exact Python port) ════════════════════════════════════ */
const WDL=0.45,WPRI=0.30,WTP=0.15,WFR=0.10,CBUF=10,MINFRAG=15,DAYS7=7;
function parseWT(s){const[h,m]=s.split(":").map(Number);return{h,m}}
function workWin(day,prefs){
  const{h:sh,m:sm}=parseWT(prefs.working_hours_start),{h:eh,m:em}=parseWT(prefs.working_hours_end);
  const s=new Date(day);s.setHours(sh,sm,0,0);const e=new Date(day);e.setHours(eh,em,0,0);return{s,e};
}
function freeSlots(ds,de,busy){
  const b=busy.map(([a,z])=>[Math.max(a.getTime(),ds.getTime()),Math.min(z.getTime(),de.getTime())]).filter(([a,z])=>a<z).sort((a,c)=>a[0]-c[0]);
  const f=[];let cur=ds.getTime();
  for(const[bs,be]of b){if(bs>cur&&(bs-cur)/6e4>=MINFRAG)f.push([new Date(cur),new Date(bs)]);cur=Math.max(cur,be)}
  if(cur<de.getTime()&&(de.getTime()-cur)/6e4>=MINFRAG)f.push([new Date(cur),de]);
  return f;
}
function tod(dt){const h=dt.getHours();return h<12?"morning":h<17?"afternoon":"evening"}
function tpSc(s,w){return parseFloat(w[tod(s)+"_weight"]??0.5)}
function dlSc(t,s){if(!t.deadline)return 0.2;const dh=(new Date(t.deadline)-s)/36e5;return dh<=0?1:dh<=24?1:dh<=72?.7:dh<=168?.4:.15}
function priSc(t){return(t.priority-1)/4}
function fragP(s,e,dur){const lo=(e-s)/6e4-dur;return lo<=0?0:lo<MINFRAG?.9:lo<30?.3:.05}
function slotSc(t,s,e,dur,prefs){const dl=dlSc(t,s),pri=priSc(t),tp=tpSc(s,prefs.preference_weights),fp=fragP(s,e,dur);return{total:WDL*dl+WPRI*pri+WTP*tp-WFR*fp,deadline:dl,priority:pri,timePref:tp,fragPenalty:fp}}
function buildR(t,s,codes){const dn=s.toLocaleDateString("en-US",{weekday:"long"}),t2=tod(s);let r;if(codes.includes("DEADLINE_URGENT"))r=`Scheduled ${dn} ${t2} — due very soon.`;else if(codes.includes("DEADLINE_SOON"))r=`Scheduled ${dn} ${t2} — due within 72h.`;else if(codes.includes("HIGH_PRIORITY_FIRST"))r=`Top-priority block, ${dn} ${t2}.`;else r=`Best slot on ${dn} ${t2} per your prefs.`;return`${r} [codes:${codes.join(",")}]`}
function gid(){return"b"+Math.random().toString(36).slice(2,9)}
function runML(tasks,events,locked,prefs){
  const now=new Date(),ws=new Date(now);ws.setHours(0,0,0,0);
  const sorted=[...tasks].sort((a,b)=>{const ua=a.deadline?1/Math.max((new Date(a.deadline)-now)/36e5,.01):0,ub=b.deadline?1/Math.max((new Date(b.deadline)-now)/36e5,.01):0;return ub!==ua?ub-ua:b.priority-a.priority});
  const busyG=[...events.map(e=>[new Date(e.start_time),new Date(e.end_time)]),...locked.map(b=>[new Date(b.start_time),new Date(b.end_time)])];
  const placedB=[],out=[],unsched=[];
  for(const t of sorted){
    const maxC=Math.min(t.duration_minutes,prefs.max_focus_block_minutes);let rem=t.duration_minutes,placed=true;
    while(rem>0){
      const cd=Math.min(rem,maxC);let best=-999,slot=null,bd=null;
      for(let d=0;d<DAYS7;d++){const day=new Date(ws);day.setDate(day.getDate()+d);const{s:whs,e:whe}=workWin(day,prefs);if(whe<now)continue;const es=whs<now?now:whs;for(const[fs,fe]of freeSlots(es,whe,[...busyG,...placedB])){if((fe-fs)/6e4<cd)continue;const sc=slotSc(t,fs,fe,cd,prefs);if(sc.total>best){best=sc.total;slot=[fs,new Date(fs.getTime()+cd*6e4)];bd=sc}}}
      if(!slot){placed=false;break}
      const codes=[];if(t.deadline){const dh=(new Date(t.deadline)-slot[0])/36e5;if(dh<=24)codes.push("DEADLINE_URGENT");else if(dh<=72)codes.push("DEADLINE_SOON")}
      if(t.priority>=4)codes.push("HIGH_PRIORITY_FIRST");if(!codes.length)codes.push("STANDARD");
      out.push({id:gid(),task_id:t.id,start_time:slot[0].toISOString(),end_time:slot[1].toISOString(),is_locked:0,explainability_reason:buildR(t,slot[0],codes),codes,scoreBreakdown:bd});
      placedB.push(slot);rem-=cd;if(rem>0)placedB.push([slot[1],new Date(slot[1].getTime()+CBUF*6e4)]);
    }
    if(!placed)unsched.push(t.id);
  }
  return{blocks:out,unscheduledIds:unsched};
}

/* ══ NLP PARSER ══════════════════════════════════════════════════════════ */
function parseNLP(text){
  const t=text.toLowerCase();let dur=30;
  const dh=t.match(/(\d+(?:\.\d+)?)\s*(hours?|hrs?)/),dm=t.match(/(\d+)\s*(minutes?|mins?)/);
  if(dh)dur=Math.round(parseFloat(dh[1])*60);else if(dm)dur=parseInt(dm[1]);
  let pri=3;if(/urgent|asap|critical/.test(t))pri=5;else if(/important|high/.test(t))pri=4;else if(/low|no.?rush/.test(t))pri=2;
  let dl=null;const now=new Date();
  if(/tomorrow/.test(t)){const d=new Date(now);d.setDate(d.getDate()+1);d.setHours(23,59,0,0);dl=d.toISOString()}
  else if(/today/.test(t)){const d=new Date(now);d.setHours(23,59,0,0);dl=d.toISOString()}
  else if(/next week/.test(t)){const d=new Date(now);d.setDate(d.getDate()+7);dl=d.toISOString()}
  const inD=t.match(/in\s+(\d+)\s+days?/);if(inD){const d=new Date(now);d.setDate(d.getDate()+parseInt(inD[1]));dl=d.toISOString()}
  let name=text.replace(/\b(remind me to|i need to|add|create)\b/gi,"").replace(/\b(\d+(?:\.\d+)?\s*(hours?|hrs?|minutes?|mins?))\b/gi,"").replace(/\b(tomorrow|today|next week|urgent|asap|critical|important|low priority|in \d+ days?)\b/gi,"").replace(/\s+/g," ").trim()||text;
  return{name:name.charAt(0).toUpperCase()+name.slice(1),duration_minutes:dur,priority:pri,deadline:dl};
}

/* ══ SOLANA HELPERS ══════════════════════════════════════════════════════ */
function simulateDevnet(publicKey,badgeId){
  return new Promise(resolve=>{
    setTimeout(()=>{
      const chars="123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
      let sig="";for(let i=0;i<88;i++)sig+=chars[Math.floor(Math.random()*chars.length)];
      resolve({success:true,signature:sig,slot:Math.floor(Math.random()*9e7+1e8)});
    },2200);
  });
}
function mockPhantomConnect(){
  return new Promise(resolve=>{
    setTimeout(()=>{
      const bytes=new Uint8Array(32);crypto.getRandomValues(bytes);
      const chars="123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
      let key="";for(const b of bytes)key+=chars[b%58];
      resolve({publicKey:key.slice(0,44)});
    },900);
  });
}

/* ══ HELPERS ═════════════════════════════════════════════════════════════ */
const PL={1:"Minimal",2:"Low",3:"Medium",4:"High",5:"Critical"};
const PC={1:"rgba(255,255,255,.25)",2:"var(--tel)",3:"var(--org)",4:"#ff8a50",5:"var(--red)"};
const DNAMES=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const fmtD=s=>{if(!s)return"—";const d=new Date(s);return isNaN(d)?s:d.toLocaleDateString("en-US",{month:"short",day:"numeric"})};
const fmtT=s=>{if(!s)return"";const d=new Date(s);return isNaN(d)?s:d.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"})};
const s2s=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`;
const isToday=d=>new Date(d).toDateString()===new Date().toDateString();

/* ══ SEED DATA ═══════════════════════════════════════════════════════════ */
const n0=new Date(),dh2=h=>new Date(n0.getTime()+h*36e5).toISOString();
const T0=[
  {id:"t1",name:"Finish project proposal",duration_minutes:90,deadline:dh2(28),priority:5,status:"pending",completed_at:null},
  {id:"t2",name:"Review pull requests",duration_minutes:45,deadline:null,priority:4,status:"pending",completed_at:null},
  {id:"t3",name:"Write weekly status update",duration_minutes:30,deadline:dh2(120),priority:3,status:"pending",completed_at:null},
  {id:"t4",name:"Read ML scheduling research",duration_minutes:120,deadline:null,priority:2,status:"pending",completed_at:null},
  {id:"t5",name:"Morning run",duration_minutes:40,deadline:null,priority:3,status:"pending",completed_at:null},
  {id:"t6",name:"Debug login page bug",duration_minutes:30,deadline:dh2(6),priority:5,status:"pending",completed_at:null},
  {id:"t7",name:"Study for algorithms exam",duration_minutes:180,deadline:dh2(48),priority:5,status:"pending",completed_at:null},
  {id:"t8",name:"Prepare presentation slides",duration_minutes:60,deadline:dh2(96),priority:4,status:"pending",completed_at:null},
  {id:"t9",name:"Update portfolio website",duration_minutes:90,deadline:null,priority:2,status:"completed",completed_at:new Date(n0-864e5).toISOString()},
];
const E0=[
  {id:"e1",title:"Team Standup",start_time:dh2(24),end_time:new Date(new Date(dh2(24)).getTime()+18e5).toISOString()},
  {id:"e2",title:"1:1 with Manager",start_time:dh2(72),end_time:new Date(new Date(dh2(72)).getTime()+36e5).toISOString()},
];
const PREFS0={working_hours_start:"09:00",working_hours_end:"17:00",max_focus_block_minutes:120,preference_weights:{morning_weight:.8,afternoon_weight:.5,evening_weight:.2}};

/* ══ AUTH / STORAGE HELPERS ═════════════════════════════════════════════ */
// All user data is stored with window.storage (persistent across sessions).
// Key schema:
//   accounts          → { [email]: { name, email, passwordHash } }
//   session           → email of currently logged-in user (personal)
//   userdata:{email}  → { tasks, events, prefs, focusHist, claims, wallet, theme, blocks }

function hashPw(pw){
  // Simple deterministic hash — NOT for production, demo only
  let h=0;for(let i=0;i<pw.length;i++){h=((h<<5)-h)+pw.charCodeAt(i);h|=0}
  return h.toString(16);
}

async function loadAccounts(){
  try{const r=await window.storage.get("accounts");return r?JSON.parse(r.value):{}}
  catch{return{}}
}
async function saveAccounts(acc){
  try{await window.storage.set("accounts",JSON.stringify(acc))}catch{}
}
async function loadSession(){
  try{const r=await window.storage.get("session");return r?r.value:null}
  catch{return null}
}
async function saveSession(email){
  try{if(email)await window.storage.set("session",email);else await window.storage.delete("session")}catch{}
}
async function loadUserData(email){
  try{const r=await window.storage.get("userdata:"+email);return r?JSON.parse(r.value):null}
  catch{return null}
}
async function saveUserData(email,data){
  try{await window.storage.set("userdata:"+email,JSON.stringify(data))}catch{}
}

/* ══ TOAST HOOK ══════════════════════════════════════════════════════════ */
let _tid=0;
function useToast(){
  const[ts,set]=useState([]);
  const toast=useCallback((msg,type="default")=>{const id=++_tid;set(t=>[...t,{id,msg,type}]);setTimeout(()=>set(t=>t.filter(x=>x.id!==id)),3500);},[]);
  return{ts,toast};
}

/* ══ SPINNER ═════════════════════════════════════════════════════════════ */
function Spin(){
  return(
    <span style={{display:"inline-block",width:10,height:10,border:"2px solid rgba(255,255,255,.3)",borderTopColor:"#fff",borderRadius:"50%",animation:"spin .7s linear infinite"}}/>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   ROOT APP
   ══════════════════════════════════════════════════════════════════════════ */
export default function App(){
  const[theme,setTheme]=useState("dark");
  const[authState,setAuthState]=useState("loading"); // loading | auth | app
  const[currentUser,setCurrentUser]=useState(null);  // {name, email}
  const[screen,setScreen]=useState("dashboard");
  const[tasks,setTasks]=useState(T0);
  const[events,setEvents]=useState(E0);
  const[blocks,setBlocks]=useState([]);
  const[prefs,setPrefs]=useState(PREFS0);
  const[gen,setGen]=useState(false);
  const[modal,setModal]=useState(null);
  const[focus,setFocus]=useState(null);
  const[focusLeft,setFL]=useState(0);
  const[focusHist,setFH]=useState([]);
  const[wallet,setWallet]=useState(null);
  const[claims,setClaims]=useState([]);
  const[claimAnim,setClaimAnim]=useState(null);
  const{ts,toast}=useToast();
  const timerRef=useRef(null);
  const saveTimer=useRef(null);

  // ── On mount: check for existing session ──────────────────────────────
  useEffect(()=>{
    (async()=>{
      const email=await loadSession();
      if(email){
        const accounts=await loadAccounts();
        if(accounts[email]){
          const data=await loadUserData(email);
          if(data){
            if(data.tasks)setTasks(data.tasks);
            if(data.events)setEvents(data.events);
            if(data.blocks)setBlocks(data.blocks);
            if(data.prefs)setPrefs(data.prefs);
            if(data.focusHist)setFH(data.focusHist);
            if(data.claims)setClaims(data.claims);
            if(data.wallet)setWallet(data.wallet);
            if(data.theme){setTheme(data.theme);document.documentElement.setAttribute("data-theme",data.theme);}
          }
          setCurrentUser({name:accounts[email].name,email});
          setAuthState("app");
          return;
        }
      }
      setAuthState("auth");
    })();
  },[]);

  // ── Auto-save user data on every meaningful state change ──────────────
  useEffect(()=>{
    if(authState!=="app"||!currentUser)return;
    clearTimeout(saveTimer.current);
    saveTimer.current=setTimeout(()=>{
      saveUserData(currentUser.email,{tasks,events,blocks,prefs,focusHist,claims,wallet,theme});
    },800);
  },[tasks,events,blocks,prefs,focusHist,claims,wallet,theme,authState,currentUser]);

  useEffect(()=>{document.documentElement.setAttribute("data-theme",theme);},[theme]);

  useEffect(()=>{
    if(!focus)return;
    timerRef.current=setInterval(()=>{
      setFL(p=>{
        if(p<=1){clearInterval(timerRef.current);endFocus("completed");return 0}
        return p-1;
      });
    },1000);
    return()=>clearInterval(timerRef.current);
  },[focus]);

  function doGen(){
    setGen(true);
    const pending=tasks.filter(t=>t.status==="pending");
    setTimeout(()=>{
      const locked=blocks.filter(b=>b.is_locked);
      const r=runML(pending,events,locked,prefs);
      setBlocks([...locked,...r.blocks]);
      setGen(false);
      toast("ML placed "+r.blocks.length+" blocks","success");
    },850);
  }

  function endFocus(status){
    clearInterval(timerRef.current);
    if(focus){
      const elapsed=Math.round((focus.durMin*60-focusLeft)/60);
      setFH(h=>[{name:focus.task?.name||"Free",dur:elapsed,status,time:new Date().toISOString()},...h.slice(0,9)]);
      if(status==="completed")toast("Session complete!","success");
    }
    setFocus(null);setFL(0);
  }

  function startFocus(task,mins){
    clearInterval(timerRef.current);
    setFocus({task,durMin:mins});setFL(mins*60);
    toast("Focusing — "+(task?.name||"free")+" · "+mins+"min","success");
  }

  async function handleLogin(email,data){
    const accounts=await loadAccounts();
    if(accounts[email]){
      setCurrentUser({name:accounts[email].name,email});
      if(data.tasks)setTasks(data.tasks);
      if(data.events)setEvents(data.events);
      if(data.blocks)setBlocks(data.blocks);
      if(data.prefs)setPrefs(data.prefs);
      if(data.focusHist)setFH(data.focusHist);
      if(data.claims)setClaims(data.claims);
      if(data.wallet)setWallet(data.wallet);
      if(data.theme){setTheme(data.theme);document.documentElement.setAttribute("data-theme",data.theme);}
    }
    await saveSession(email);
    setAuthState("app");
  }

  async function handleLogout(){
    clearTimeout(saveTimer.current);
    if(currentUser){
      await saveUserData(currentUser.email,{tasks,events,blocks,prefs,focusHist,claims,wallet,theme});
    }
    await saveSession(null);
    setCurrentUser(null);
    setScreen("dashboard");
    setTasks(T0);setEvents(E0);setBlocks([]);setPrefs(PREFS0);
    setFH([]);setClaims([]);setWallet(null);setFocus(null);setFL(0);
    setAuthState("auth");
    toast("Signed out","default");
  }

  const pending=tasks.filter(t=>t.status==="pending");
  const urgent=pending.filter(t=>t.priority>=4);

  const NAV=[
    {sec:"Main",items:[
      {id:"dashboard",ic:"⬡",lbl:"Dashboard"},
      {id:"tasks",ic:"◈",lbl:"Tasks",badge:urgent.length},
      {id:"calendar",ic:"◻",lbl:"Calendar"},
    ]},
    {sec:"Intelligence",items:[
      {id:"focus",ic:"◉",lbl:"Focus",badge:focus?1:0},
      {id:"ml",ic:"⬟",lbl:"ML Engine"},
    ]},
    {sec:"Web3",items:[
      {id:"rewards",ic:"◎",lbl:"Rewards"},
    ]},
    {sec:"Settings",items:[
      {id:"review",ic:"◇",lbl:"Review"},
      {id:"prefs",ic:"⚙",lbl:"Preferences"},
    ]},
  ];

  const screenLabel=NAV.flatMap(s=>s.items).find(n=>n.id===screen)?.lbl||"";



  function completeTask(id){
    setTasks(ts=>ts.map(t=>t.id===id?{...t,status:"completed",completed_at:new Date().toISOString()}:t));
    toast("Completed ✓","success");
  }

  // Loading splash
  if(authState==="loading") return(
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--bg)"}}>
      <div style={{textAlign:"center"}}>
        <div style={{fontFamily:"'DM Serif Display',serif",fontSize:28,color:"var(--t)",letterSpacing:"-.03em",marginBottom:8}}>Locked In</div>
        <div style={{display:"flex",gap:5,justifyContent:"center"}}>
          {[0,1,2].map(i=><div key={i} className="gdt" style={{animationDelay:i*.2+"s"}}/>)}
        </div>
      </div>
    </div>
  );

  // Auth gate
  if(authState==="auth") return(
    <AuthScreen onLogin={handleLogin} theme={theme} setTheme={setTheme}/>
  );

  return(
    <div className="app">
      {/* Sidebar */}
      <div className="sb">
        <div className="sb-logo">
          <div className="sb-ey">AI Productivity</div>
          <div className="sb-nm">Locked In</div>
          <div className="sb-tg">Intelligent Secretary</div>
        </div>
        <div className="sb-dv"/>
        <div className="sb-nav">
          {NAV.map(({sec,items})=>(
            <div key={sec}>
              <div className="nsl">{sec}</div>
              {items.map(n=>(
                <button key={n.id} className={"ni"+(screen===n.id?" on":"")} onClick={()=>setScreen(n.id)}>
                  <span className="ni-ic">{n.ic}</span>
                  <span>{n.lbl}</span>
                  {n.badge>0 && <span className="ni-bd">{n.badge}</span>}
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="sb-ft">
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
            <span style={{fontSize:10,color:"var(--t3)",fontWeight:500,letterSpacing:".04em"}}>
              {theme==="dark" ? "🌙 Dark Mode" : "☀️ Light Mode"}
            </span>
            <button className="theme-toggle" onClick={()=>setTheme(t=>t==="dark"?"light":"dark")} title="Toggle theme">
              <div className="theme-toggle-knob">
                {theme==="dark" ? "🌙" : "☀️"}
              </div>
            </button>
          </div>
          <div className="ml-pill">
            <div className="ml-pill-l">ML Engine v1.0</div>
            <div className="ml-pill-v">{gen?"⏳ Scheduling…":"✓ "+blocks.length+" blocks placed"}</div>
          </div>
        </div>
      </div>

      {/* Main */}
      <div className="main">
        <div className="topbar">
          <div className="tb-title">{screenLabel}</div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            {screen==="dashboard" && <>
              <button className="btn btn-sec btn-sm" onClick={()=>setModal({type:"event"})}>+ Event</button>
              <button className="btn btn-pur btn-sm" onClick={doGen} disabled={gen}>{gen?"⏳ Running…":"⬟ Run ML"}</button>
            </>}
            {screen==="tasks" && <>
              <button className="btn btn-sec btn-sm" onClick={()=>setModal({type:"event"})}>+ Event</button>
              <button className="btn btn-acc btn-sm" onClick={()=>setModal({type:"task"})}>+ New Task</button>
            </>}
            {screen==="calendar" && <button className="btn btn-pur btn-sm" onClick={doGen} disabled={gen}>{gen?"⏳ Scheduling…":"⬟ Re-run ML"}</button>}
            {screen==="ml" && <button className="btn btn-pur btn-sm" onClick={doGen} disabled={gen}>{gen?"⏳ Running…":"⬟ Run Scheduler"}</button>}
            <UserMenu user={currentUser} onLogout={handleLogout} theme={theme} setTheme={setTheme}/>
          </div>
        </div>
        <div className="content">
          {gen && (
            <div className="gen">
              <div className="gdts"><div className="gdt"/><div className="gdt"/><div className="gdt"/></div>
              <div className="gtxt">ML Scheduler — W_DL={WDL} · W_PRI={WPRI} · W_TP={WTP} · scoring {DAYS7}-day window…</div>
            </div>
          )}
          {screen==="dashboard" && <Dashboard tasks={tasks} blocks={blocks} events={events} pending={pending} urgent={urgent} onComplete={completeTask} onFocus={t=>{setScreen("focus");startFocus(t,25)}} onNav={setScreen} onGen={doGen} gen={gen}/>}
          {screen==="tasks"     && <Tasks tasks={tasks} setTasks={setTasks} blocks={blocks} setBlocks={setBlocks} onFocus={t=>{setScreen("focus");startFocus(t,25)}} onModal={setModal} toast={toast}/>}
          {screen==="calendar"  && <CalendarView tasks={tasks} blocks={blocks} events={events} onBlock={b=>setModal({type:"block",data:b})}/>}
          {screen==="focus"     && <FocusMode tasks={tasks} focus={focus} focusLeft={focusLeft} onStart={startFocus} onStop={()=>endFocus("interrupted")} onDone={id=>{completeTask(id);endFocus("completed");toast("Task done + session logged!","success")}} history={focusHist}/>}
          {screen==="review"    && <Review tasks={tasks} history={focusHist}/>}
          {screen==="ml"        && <MLDebug tasks={tasks.filter(t=>t.status==="pending")} blocks={blocks} prefs={prefs} onGen={doGen} gen={gen}/>}
          {screen==="rewards"   && <Rewards tasks={tasks} focusHist={focusHist} wallet={wallet} setWallet={setWallet} claims={claims} setClaims={setClaims} setClaimAnim={setClaimAnim} toast={toast}/>}
          {screen==="prefs"     && <Prefs prefs={prefs} setPrefs={setPrefs} onGen={doGen} toast={toast}/>}
        </div>
      </div>

      {/* Modals */}
      {modal && (
        <div className="ov" onClick={e=>{if(e.target.className==="ov")setModal(null)}}>
          {modal.type==="task"  && <TaskModal  init={modal.data} onSave={(d,eid)=>{if(eid)setTasks(ts=>ts.map(t=>t.id===eid?{...t,...d}:t));else setTasks(ts=>[{id:gid(),status:"pending",completed_at:null,...d},...ts]);toast(eid?"Updated":"Created ✓","success");setModal(null)}} onClose={()=>setModal(null)}/>}
          {modal.type==="event" && <EventModal onSave={d=>{setEvents(es=>[...es,{id:gid(),...d}]);toast("Event added","success");setModal(null)}} onClose={()=>setModal(null)}/>}
          {modal.type==="block" && <BlockModal block={modal.data} tasks={tasks} onClose={()=>setModal(null)}/>}
        </div>
      )}

      {/* Claim success overlay */}
      {claimAnim && <ClaimSuccess badge={claimAnim} onClose={()=>setClaimAnim(null)}/>}

      {/* Toasts */}
      <div className="toasts">
        {ts.map(t=>(
          <div key={t.id} className={"toast "+t.type}>
            <div className="tic">{t.type==="success"?"✓":t.type==="error"?"✕":"·"}</div>
            <span>{t.msg}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ══ DASHBOARD ═══════════════════════════════════════════════════════════ */
function Dashboard({tasks,blocks,events,pending,urgent,onComplete,onFocus,onNav,onGen,gen}){
  const today=blocks.filter(b=>isToday(b.start_time)).sort((a,b)=>new Date(a.start_time)-new Date(b.start_time));
  const STATS=[
    {ic:"◈",val:pending.length,lbl:"Pending",color:"var(--acc)",glow:"rgba(41,151,255,.3)"},
    {ic:"✓",val:tasks.filter(t=>t.status==="completed").length,lbl:"Completed",color:"var(--grn)",glow:"rgba(48,209,88,.3)"},
    {ic:"⚡",val:urgent.length,lbl:"Urgent",color:"var(--red)",glow:"rgba(255,69,58,.3)"},
    {ic:"⬟",val:blocks.length,lbl:"ML Blocks",color:"var(--pur)",glow:"rgba(191,90,242,.3)"},
  ];
  return(
    <>
      <div className="stats">
        {STATS.map((s,i)=>(
          <div key={i} className={"stat s"+(i+1)} style={{animationFillMode:"backwards"}}>
            <div className="stat-gw" style={{background:s.glow}}/>
            <div className="stat-ic" style={{color:s.color}}>{s.ic}</div>
            <div className="stat-vl" style={{color:s.color}}>{s.val}</div>
            <div className="stat-lb">{s.lbl}</div>
          </div>
        ))}
      </div>
      <div className="g2">
        <div>
          <div className="sh">
            <div><div className="sh-t">High Priority</div><div className="sh-s">{urgent.length?urgent.length+" tasks need attention":"All clear"}</div></div>
            <button className="btn btn-gh btn-sm" onClick={()=>onNav("tasks")}>View all</button>
          </div>
          {urgent.slice(0,5).map(t=><TaskCard key={t.id} task={t} onComplete={onComplete} onFocus={onFocus} compact/>)}
          {!urgent.length && <div className="empty"><div className="eic">✓</div><div className="et">All clear</div><div className="es">No urgent tasks</div></div>}
        </div>
        <div>
          <div className="sh">
            <div><div className="sh-t">Today's Schedule</div><div className="sh-s">AI-generated · {today.length} blocks</div></div>
            <button className="btn btn-gh btn-sm" onClick={()=>onNav("calendar")}>Calendar</button>
          </div>
          {today.length>0 ? today.map(b=>{
            const task=tasks.find(t=>t.id===b.task_id);
            return(
              <div key={b.id} className="sblk">
                <div className="sbt">{fmtT(b.start_time)}<br/>{fmtT(b.end_time)}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div className="sbn">{task?.name||"Task"}</div>
                  <div className="sbr">{b.explainability_reason?.split("[codes:")[0]?.trim()}</div>
                  <div style={{marginTop:4}}>{b.codes?.map(c=><span key={c} className="chip">{c}</span>)}</div>
                </div>
                {b.is_locked ? <span className="mlbdg" style={{color:"var(--org)"}}>Pinned</span> : <span className="mlbdg">ML</span>}
              </div>
            );
          }) : (
            <div style={{textAlign:"center",padding:"30px 0",color:"var(--t3)"}}>
              <div style={{fontSize:30,opacity:.2,marginBottom:10}}>◻</div>
              <div style={{fontSize:12.5,marginBottom:12}}>No blocks scheduled today</div>
              <button className="btn btn-pur btn-sm" onClick={onGen} disabled={gen}>⬟ Run ML Scheduler</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

/* ══ TASK CARD ═══════════════════════════════════════════════════════════ */
function TaskCard({task:t,onComplete,onIgnore,onDelete,onEdit,onFocus,compact=false}){
  return(
    <div className={"task"+(t.status==="completed"?" done":"")} style={{borderLeftColor:PC[t.priority]}}>
      <div className="trow">
        <div style={{flex:1,minWidth:0}}>
          <div className={"tname"+(t.status==="completed"?" done":"")}>{t.name}</div>
          <div className="tmeta">
            <span className="tag tdur">⏱ {t.duration_minutes}m</span>
            {t.deadline && <span className="tag tdl">⚑ {fmtD(t.deadline)}</span>}
            <span className="tag tpri" style={{color:PC[t.priority]}}>P{t.priority} {PL[t.priority]}</span>
          </div>
        </div>
        {t.status==="pending" && (
          <div className="tacts">
            {onFocus    && <button className="btn btn-xs btn-sec" onClick={()=>onFocus(t)}>◉</button>}
            {onComplete && <button className="btn btn-xs btn-grn" onClick={()=>onComplete(t.id)}>✓</button>}
            {!compact && onEdit   && <button className="btn btn-xs btn-sec" onClick={()=>onEdit(t)}>✎</button>}
            {!compact && onIgnore && <button className="btn btn-xs btn-gh" style={{color:"var(--t4)"}} onClick={()=>onIgnore(t.id)}>✕</button>}
          </div>
        )}
        {t.status!=="pending" && onDelete && (
          <div className="tacts" style={{opacity:1}}>
            <button className="btn btn-xs btn-red" onClick={()=>onDelete(t.id)}>✕</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ══ TASKS SCREEN ════════════════════════════════════════════════════════ */
function Tasks({tasks,setTasks,blocks,setBlocks,onFocus,onModal,toast}){
  const[filter,setFilter]=useState("pending");
  const[nlp,setNlp]=useState("");
  const[parsed,setParsed]=useState(null);
  const filtered=tasks.filter(t=>filter==="all"||t.status===filter);

  function doNLP(){
    if(!nlp.trim())return;
    const r=parseNLP(nlp);setParsed(r);setNlp("");
    toast("Parsed: \""+r.name+"\" · "+r.duration_minutes+"min · P"+r.priority,"success");
  }

  return(
    <>
      <div className="nlp">
        <span style={{fontSize:15,color:"var(--t4)",flexShrink:0}}>✦</span>
        <input value={nlp} onChange={e=>setNlp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&doNLP()} placeholder={'Try "Debug auth bug today urgent 45 mins" — AI parses it'}/>
        <button className="btn btn-acc btn-sm" onClick={doNLP}>Parse</button>
      </div>

      {parsed && (
        <div style={{background:"rgba(41,151,255,.05)",border:"1px solid rgba(41,151,255,.18)",borderRadius:"var(--r)",padding:"12px 15px",marginBottom:14,display:"flex",alignItems:"center",gap:12,animation:"slideIn .18s ease"}}>
          <div style={{flex:1}}>
            <div style={{fontSize:9.5,color:"var(--acc)",textTransform:"uppercase",letterSpacing:".1em",marginBottom:5,fontWeight:600}}>AI Parsed</div>
            <div style={{fontSize:13,color:"var(--t)",fontWeight:500}}>{parsed.name}</div>
            <div style={{fontSize:10.5,color:"var(--t3)",marginTop:3}}>{parsed.duration_minutes}min · P{parsed.priority} {PL[parsed.priority]}{parsed.deadline?" · due "+fmtD(parsed.deadline):""}</div>
          </div>
          <div style={{display:"flex",gap:6}}>
            <button className="btn btn-acc btn-sm" onClick={()=>{onModal({type:"task",data:parsed});setParsed(null)}}>Create</button>
            <button className="btn btn-gh btn-sm" onClick={()=>setParsed(null)}>✕</button>
          </div>
        </div>
      )}

      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:13}}>
        <div className="tabs">
          {["all","pending","completed","ignored"].map(f=>(
            <button key={f} className={"tab"+(filter===f?" on":"")} onClick={()=>setFilter(f)}>
              {f.charAt(0).toUpperCase()+f.slice(1)} ({f==="all"?tasks.length:tasks.filter(t=>t.status===f).length})
            </button>
          ))}
        </div>
        <span style={{fontSize:10.5,color:"var(--t4)"}}>{filtered.length} tasks</span>
      </div>

      {filtered.length>0 ? filtered.map(t=>(
        <TaskCard key={t.id} task={t}
          onComplete={id=>{setTasks(ts=>ts.map(x=>x.id===id?{...x,status:"completed",completed_at:new Date().toISOString()}:x));toast("Completed ✓","success")}}
          onIgnore={id=>{setTasks(ts=>ts.map(x=>x.id===id?{...x,status:"ignored"}:x));toast("Ignored","default")}}
          onDelete={id=>{setTasks(ts=>ts.filter(x=>x.id!==id));setBlocks(bs=>bs.filter(b=>b.task_id!==id));toast("Deleted","default")}}
          onEdit={t=>onModal({type:"task",data:t})}
          onFocus={onFocus}
        />
      )) : (
        <div className="empty"><div className="eic">◈</div><div className="et">No {filter} tasks</div></div>
      )}
    </>
  );
}

/* ══ CALENDAR ════════════════════════════════════════════════════════════ */
function CalendarView({tasks,blocks,events,onBlock}){
  const now=new Date(),ws=new Date(now);ws.setDate(now.getDate()-now.getDay());ws.setHours(0,0,0,0);
  const days=Array.from({length:7},(_,i)=>{const d=new Date(ws);d.setDate(d.getDate()+i);return d});
  return(
    <>
      <div className="cal-hd">{DNAMES.map(d=><div key={d} className="cal-dl">{d}</div>)}</div>
      <div className="cal-gd">
        {days.map(day=>{
          const ds=day.toDateString();
          const db=blocks.filter(b=>new Date(b.start_time).toDateString()===ds).sort((a,b)=>new Date(a.start_time)-new Date(b.start_time));
          const de=events.filter(e=>new Date(e.start_time).toDateString()===ds);
          return(
            <div key={ds} className={"cal-day"+(isToday(day)?" tod":"")}>
              <div className={"cal-num"+(isToday(day)?" tod":"")}>{day.getDate()}</div>
              {de.map(e=><div key={e.id} className="cal-ev" title={e.title}>{fmtT(e.start_time)} {e.title}</div>)}
              {db.map(b=>{
                const task=tasks.find(t=>t.id===b.task_id);
                return <div key={b.id} className={"cal-blk"+(b.is_locked?" lk":"")} onClick={()=>onBlock(b)} title={task?.name}>{fmtT(b.start_time)} {(task?.name||"Task").slice(0,14)}</div>;
              })}
            </div>
          );
        })}
      </div>
      <div style={{marginTop:11,display:"flex",gap:14,fontSize:10,color:"var(--t4)"}}>
        {[["rgba(48,209,88,.45)","rgba(48,209,88,.07)","AI Scheduled"],["rgba(255,159,10,.45)","rgba(255,159,10,.07)","Pinned"],["rgba(41,151,255,.45)","rgba(41,151,255,.07)","Event"]].map(([bc,bg,lbl])=>(
          <span key={lbl} style={{display:"flex",alignItems:"center",gap:5}}>
            <span style={{width:10,height:10,background:bg,borderLeft:"2px solid "+bc,display:"inline-block",borderRadius:3}}/>
            {lbl}
          </span>
        ))}
      </div>
    </>
  );
}

/* ══ FOCUS MODE ══════════════════════════════════════════════════════════ */
function FocusMode({tasks,focus,focusLeft,onStart,onStop,onDone,history}){
  const[dur,setDur]=useState(25);
  const pending=tasks.filter(t=>t.status==="pending").sort((a,b)=>b.priority-a.priority);

  if(focus){
    const total=focus.durMin*60,pct=1-focusLeft/total,r=78,circ=2*Math.PI*r,offset=circ*(1-pct);
    return(
      <div className="fc-wrap">
        <div className="fc-card">
          <div className="fc-tn">{focus.task?.name||"Free Session"}</div>
          <div className="fc-tb">Stay focused · {Math.round(pct*100)}% complete</div>
          <div className="fc-ring">
            <svg width="176" height="176" viewBox="0 0 176 176">
              <circle className="rk-tr" cx="88" cy="88" r={r}/>
              <circle className="rk-fl" cx="88" cy="88" r={r} strokeDasharray={circ} strokeDashoffset={offset}/>
            </svg>
            <div className="rk-in">
              <div className="fc-tm">{s2s(focusLeft)}</div>
              <div className="fc-ts">remaining</div>
            </div>
          </div>
          {focus.task && <button className="btn btn-grn" style={{width:"100%",borderRadius:"var(--r)",marginBottom:9}} onClick={()=>onDone(focus.task.id)}>✓ Mark Done & Log</button>}
          <button className="btn btn-sec" style={{width:"100%",borderRadius:"var(--r)"}} onClick={onStop}>Stop</button>
        </div>
        {history.length>0 && (
          <div style={{marginTop:16}}>
            <div style={{fontSize:9,color:"var(--t4)",textTransform:"uppercase",letterSpacing:".12em",marginBottom:9,fontWeight:600}}>Recent Sessions</div>
            {history.slice(0,4).map((h,i)=>(
              <div key={i} className="sblk" style={{animation:"none"}}>
                <div className="sbt">{new Date(h.time).toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"})}</div>
                <div style={{flex:1}}><div className="sbn">{h.name}</div></div>
                <div style={{fontSize:11,color:h.status==="completed"?"var(--grn)":"var(--t3)",fontWeight:500}}>{h.dur}m</div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return(
    <div style={{maxWidth:540}}>
      <div className="card cpl" style={{marginBottom:18}}>
        <div style={{fontSize:9.5,color:"var(--t4)",textTransform:"uppercase",letterSpacing:".1em",marginBottom:13,fontWeight:600}}>Session Length</div>
        <div style={{display:"flex",gap:7,flexWrap:"wrap",marginBottom:15}}>
          {[15,25,45,60,90].map(d=>(
            <button key={d} className="btn btn-sm" style={{borderRadius:"var(--rsm)",background:dur===d?"var(--acc)":"var(--bg3)",color:dur===d?"#fff":"var(--t3)",border:"1px solid "+(dur===d?"var(--acc)":"var(--b)"),transition:"all .15s"}} onClick={()=>setDur(d)}>{d}m</button>
          ))}
        </div>
        <button className="btn btn-acc" style={{borderRadius:"var(--r)"}} onClick={()=>onStart(null,dur)}>◉ Start Free Session ({dur} min)</button>
      </div>
      <div className="sh"><div className="sh-t">Choose a Task</div><div className="sh-s">Sorted by priority</div></div>
      {pending.map(t=>(
        <div key={t.id} className="task" style={{cursor:"pointer",borderLeftColor:PC[t.priority]}} onClick={()=>onStart(t,dur)}>
          <div className="trow">
            <div style={{flex:1}}>
              <div className="tname">{t.name}</div>
              <div className="tmeta">
                <span className="tag tdur">{t.duration_minutes}m</span>
                <span className="tag tpri" style={{color:PC[t.priority]}}>P{t.priority}</span>
                {t.deadline && <span className="tag tdl">{fmtD(t.deadline)}</span>}
              </div>
            </div>
            <span style={{fontSize:10,color:"var(--t4)"}}>Focus →</span>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ══ REVIEW ══════════════════════════════════════════════════════════════ */
function Review({tasks,history}){
  const now=new Date(),ws=new Date(now);ws.setDate(now.getDate()-now.getDay());ws.setHours(0,0,0,0);
  const completed=tasks.filter(t=>t.status==="completed"&&t.completed_at&&new Date(t.completed_at)>=ws);
  const focusMins=history.filter(h=>h.status==="completed").reduce((s,h)=>s+h.dur,0);
  return(
    <div style={{maxWidth:540}}>
      <div style={{fontSize:10.5,color:"var(--t4)",marginBottom:13}}>{ws.toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})}</div>
      <div className="rv-gd">
        {[["✓",completed.length,"Completed","var(--grn)"],["◉",(focusMins/60).toFixed(1)+"h","Focus Time","var(--acc)"],["⬡",history.length,"Sessions","var(--pur)"]].map(([ic,val,lbl,color])=>(
          <div key={lbl} className="rv-c">
            <div className="rv-ic" style={{color}}>{ic}</div>
            <div className="rv-vl" style={{color}}>{val}</div>
            <div className="rv-lb">{lbl}</div>
          </div>
        ))}
      </div>
      {history.length>0 ? (
        <div className="card cpl">
          <div style={{fontSize:9.5,color:"var(--t4)",textTransform:"uppercase",letterSpacing:".1em",marginBottom:13,fontWeight:600}}>Focus History</div>
          {history.map((h,i)=>(
            <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:i<history.length-1?"1px solid var(--b)":"none"}}>
              <div><div style={{fontWeight:500,fontSize:13}}>{h.name}</div><div style={{fontSize:9.5,color:"var(--t4)",marginTop:2}}>{new Date(h.time).toLocaleString()}</div></div>
              <div style={{textAlign:"right"}}><div style={{fontWeight:600,fontSize:13}}>{h.dur}m</div><div style={{fontSize:9.5,color:h.status==="completed"?"var(--grn)":"var(--t4)",marginTop:2}}>{h.status}</div></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty"><div className="eic">◇</div><div className="et">No sessions yet</div><div className="es">Complete focus sessions to see stats</div></div>
      )}
    </div>
  );
}

/* ══ ML DEBUG ════════════════════════════════════════════════════════════ */
function ScoreBar({label,val,w,color,neg}){
  const contrib=(neg?-w:w)*val;
  return(
    <div className="sb-rw">
      <div className="sb-hd"><span>{label} <span className="sb-wt">×{w}</span></span><span className="sb-vl" style={{color}}>{neg&&contrib!==0?"-":""}{Math.abs(contrib).toFixed(3)}</span></div>
      <div className="sb-tr"><div className="sb-fl" style={{width:(val*100)+"%",background:color}}/></div>
      <div className="raw">raw: {val.toFixed(3)}</div>
    </div>
  );
}

function MLDebug({tasks,blocks,prefs,onGen,gen}){
  const[sel,setSel]=useState(null);
  const block=sel?blocks.find(b=>b.id===sel):null;
  const task=block?tasks.find(t=>t.id===block.task_id):null;
  return(
    <div style={{maxWidth:840}}>
      <div style={{background:"rgba(191,90,242,.05)",border:"1px solid rgba(191,90,242,.16)",borderRadius:"var(--rlg)",padding:"14px 18px",marginBottom:20}}>
        <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:6}}><span style={{color:"var(--pur)",fontSize:15}}>⬟</span><div style={{fontFamily:"'DM Serif Display',serif",fontSize:15,color:"var(--t)"}}>ML Scheduling Engine</div></div>
        <div style={{fontSize:11,color:"var(--t3)",lineHeight:2,fontFamily:"monospace"}}>Score = <span style={{color:"var(--red)"}}>0.45</span>×dl_urgency + <span style={{color:"var(--org)"}}>0.30</span>×priority + <span style={{color:"var(--grn)"}}>0.15</span>×time_pref − <span style={{color:"var(--tel)"}}>0.10</span>×frag_penalty · {prefs.working_hours_start}–{prefs.working_hours_end} · max_chunk: {prefs.max_focus_block_minutes}min</div>
      </div>
      <div className="g2">
        <div>
          <div className="sh"><div className="sh-t">Scheduled Blocks</div><div className="sh-s">Click to inspect score</div></div>
          {blocks.length===0 && <div className="empty"><div className="eic">⬟</div><div className="et">No blocks yet</div><button className="btn btn-pur" style={{marginTop:11}} onClick={onGen}>Run Scheduler</button></div>}
          {blocks.slice(0,14).map(b=>{
            const t=tasks.find(x=>x.id===b.task_id);
            return(
              <div key={b.id} className="sblk" style={{borderColor:sel===b.id?"rgba(191,90,242,.4)":"",background:sel===b.id?"rgba(191,90,242,.04)":""}} onClick={()=>setSel(sel===b.id?null:b.id)}>
                <div className="sbt">{fmtT(b.start_time)}<br/>{fmtT(b.end_time)}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div className="sbn">{t?.name||b.task_id}</div>
                  <div style={{marginTop:4}}>{b.codes?.map(c=><span key={c} className="chip">{c}</span>)}</div>
                </div>
                {b.scoreBreakdown && <span style={{fontSize:12,color:"var(--pur)",fontFamily:"'DM Serif Display',serif",fontWeight:700,flexShrink:0}}>{b.scoreBreakdown.total.toFixed(3)}</span>}
              </div>
            );
          })}
        </div>
        <div>
          {block&&block.scoreBreakdown ? (
            <>
              <div className="sh"><div className="sh-t">Score Breakdown</div><div className="sh-s">{task?.name}</div></div>
              <div className="card cpl">
                <ScoreBar label="Deadline Urgency" val={block.scoreBreakdown.deadline} w={WDL} color="var(--red)"/>
                <ScoreBar label="Priority" val={block.scoreBreakdown.priority} w={WPRI} color="var(--org)"/>
                <ScoreBar label="Time Preference" val={block.scoreBreakdown.timePref} w={WTP} color="var(--grn)"/>
                <ScoreBar label="Frag Penalty (−)" val={block.scoreBreakdown.fragPenalty} w={WFR} color="var(--tel)" neg/>
                <div className="sb-tot"><span className="sb-tl">Total Score</span><span className="sb-tv">{block.scoreBreakdown.total.toFixed(4)}</span></div>
                <div style={{marginTop:15,paddingTop:15,borderTop:"1px solid var(--b)"}}>
                  <div style={{fontSize:9,color:"var(--t4)",textTransform:"uppercase",letterSpacing:".1em",marginBottom:7,fontWeight:600}}>Reason Codes</div>
                  <div>{block.codes?.map(c=><span key={c} className="chip" style={{fontSize:10.5,padding:"3px 8px"}}>{c}</span>)}</div>
                  <div style={{marginTop:9,fontSize:11.5,color:"var(--t3)",lineHeight:1.7,fontStyle:"italic"}}>"{block.explainability_reason?.split("[codes:")[0]?.trim()}"</div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="sh"><div className="sh-t">Stats</div></div>
              <div className="card cpl">
                {[["Pending tasks",tasks.length,"var(--acc)"],["Blocks placed",blocks.length,"var(--pur)"],["Days covered",new Set(blocks.map(b=>new Date(b.start_time).toDateString())).size,"var(--grn)"]].map(([l,v,c])=>(
                  <div key={l} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"10px 0",borderBottom:"1px solid var(--b)"}}>
                    <span style={{fontSize:12,color:"var(--t3)"}}>{l}</span>
                    <span style={{fontFamily:"'DM Serif Display',serif",fontSize:19,color:c}}>{v}</span>
                  </div>
                ))}
                <div style={{marginTop:14}}>
                  <div style={{fontSize:9,color:"var(--t4)",textTransform:"uppercase",letterSpacing:".1em",marginBottom:11,fontWeight:600}}>Weights</div>
                  {[[WDL,"Deadline Urgency","var(--red)"],[WPRI,"Priority","var(--org)"],[WTP,"Time Pref","var(--grn)"],[WFR,"Frag Penalty","var(--tel)"]].map(([w,l,c])=>(
                    <div key={l} style={{display:"flex",alignItems:"center",gap:9,marginBottom:7}}>
                      <span style={{minWidth:120,fontSize:10.5,color:"var(--t3)"}}>{l}</span>
                      <div style={{flex:1,height:4,background:"var(--bg3)",borderRadius:2,overflow:"hidden"}}><div style={{width:(w*100)+"%",height:"100%",background:c,borderRadius:2}}/></div>
                      <span style={{fontFamily:"monospace",fontSize:10,color:c,fontWeight:700,minWidth:26,textAlign:"right"}}>{w}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{textAlign:"center",fontSize:10.5,color:"var(--t4)",marginTop:11}}>← Click a block to inspect its ML score</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ══ SOLANA REWARDS ══════════════════════════════════════════════════════ */
function Rewards({tasks,focusHist,wallet,setWallet,claims,setClaims,setClaimAnim,toast}){
  const[connecting,setConnecting]=useState(false);
  const[claiming,setClaiming]=useState(null);

  // Compute eligibility from off-chain data (mirrors backend /rewards/eligibility)
  const now=new Date();
  const weekStart=new Date(now);weekStart.setDate(now.getDate()-now.getDay());weekStart.setHours(0,0,0,0);
  const weekDone=tasks.filter(t=>t.status==="completed"&&t.completed_at&&new Date(t.completed_at)>=weekStart);
  const weekFocusH=focusHist.filter(h=>h.status==="completed"&&new Date(h.time)>=weekStart).reduce((s,h)=>s+h.dur,0)/60;
  const totalDone=tasks.filter(t=>t.status==="completed").length;
  const totalFocusH=focusHist.filter(h=>h.status==="completed").reduce((s,h)=>s+h.dur,0)/60;

  const BADGES=[
    {id:"proof-of-productivity-weekly",icon:"🏆",name:"Proof of Productivity",desc:"Complete 5+ tasks and log 5+ focus hours in a single week. Minted as on-chain proof of achievement.",reqs:[{label:weekDone.length+"/5 tasks this week",met:weekDone.length>=5,val:Math.min(weekDone.length/5,1)},{label:weekFocusH.toFixed(1)+"/5 focus hours this week",met:weekFocusH>=5,val:Math.min(weekFocusH/5,1)}],eligible:weekDone.length>=5&&weekFocusH>=5},
    {id:"first-task-completed",icon:"⚡",name:"First Strike",desc:"Complete your very first task. Every productive journey starts with a single action.",reqs:[{label:totalDone+"/1 task completed",met:totalDone>=1,val:Math.min(totalDone,1)}],eligible:totalDone>=1},
    {id:"focus-master",icon:"🎯",name:"Focus Master",desc:"Accumulate 2+ total hours of deep focus sessions. Proof you can enter the flow state.",reqs:[{label:totalFocusH.toFixed(1)+"/2 total focus hours",met:totalFocusH>=2,val:Math.min(totalFocusH/2,1)}],eligible:totalFocusH>=2},
    {id:"streak-champion",icon:"🔥",name:"Streak Champion",desc:"Complete 10+ tasks total. A relentless executor who never stops shipping.",reqs:[{label:totalDone+"/10 tasks completed",met:totalDone>=10,val:Math.min(totalDone/10,1)}],eligible:totalDone>=10},
  ];

  async function connectWallet(){
    setConnecting(true);
    try{
      const r=await mockPhantomConnect();
      const short=r.publicKey.slice(0,4)+"..."+r.publicKey.slice(-4);
      setWallet({publicKey:r.publicKey,shortKey:short});
      toast("Wallet connected: "+short,"success");
    }catch(e){toast("Wallet connection failed","error")}
    setConnecting(false);
  }

  async function claimBadge(badge){
    if(!wallet){toast("Connect wallet first","error");return}
    if(claiming)return;
    const already=claims.find(c=>c.badge_id===badge.id&&c.status==="claimed");
    if(already)return;
    setClaiming(badge.id);
    toast("Submitting to Solana Devnet…","default");
    try{
      // In production: call wallet adapter sign+send, POST /rewards/claim with signature
      const r=await simulateDevnet(wallet.publicKey,badge.id);
      if(r.success){
        const claim={badge_id:badge.id,status:"claimed",signature:r.signature,slot:r.slot,created_at:new Date().toISOString(),wallet:wallet.publicKey};
        setClaims(prev=>[...prev.filter(c=>c.badge_id!==badge.id),claim]);
        setClaimAnim({...badge,...claim});
        toast("Badge minted! Slot #"+r.slot.toLocaleString(),"success");
      }
    }catch(e){toast("Transaction failed — try again","error")}
    setClaiming(null);
  }

  return(
    <div style={{maxWidth:680}}>
      <div className="dvnt">🌐 Solana Devnet · Simulated transactions — no real SOL required</div>

      {/* Hero + wallet */}
      <div className="sol-hero">
        <div className="sol-hdr">
          <div className="sol-ico">◎</div>
          <div><div className="sol-nm">Proof of Productivity</div></div>
          <span className="sol-net">DEVNET</span>
        </div>
        <div style={{fontSize:12,color:"var(--t3)",lineHeight:1.8,marginBottom:20,maxWidth:480}}>
          Earn on-chain badges for real productivity. Backend computes eligibility from your focus sessions and tasks — then mints proof to Solana Devnet.
        </div>
        <div className="wbox">
          {wallet ? (
            <>
              <div className="wlbl">Connected Wallet</div>
              <div className="wrow">
                <div className="wdot"/>
                <div className="waddr">{wallet.publicKey}</div>
                <button className="btn btn-gh btn-xs" style={{marginLeft:"auto",color:"var(--t4)",flexShrink:0}} onClick={()=>{setWallet(null);toast("Wallet disconnected","default")}}>Disconnect</button>
              </div>
            </>
          ) : (
            <>
              <div className="wlbl">No Wallet Connected</div>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12}}>
                <div style={{fontSize:11.5,color:"var(--t3)"}}>Connect Phantom or any Solana wallet to claim badges on Devnet</div>
                <button className="btn btn-sol btn-sm" style={{flexShrink:0}} onClick={connectWallet} disabled={connecting}>
                  {connecting ? <><Spin/> Connecting…</> : "◎ Connect Wallet"}
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Badge grid */}
      <div style={{fontSize:9.5,color:"var(--t4)",textTransform:"uppercase",letterSpacing:".1em",fontWeight:600,marginBottom:13}}>Achievement Badges</div>
      <div className="bdg-gd">
        {BADGES.map(badge=>{
          const claim=claims.find(c=>c.badge_id===badge.id&&c.status==="claimed");
          const isClaiming=claiming===badge.id;
          return(
            <div key={badge.id} className={"bdg-c"+(badge.eligible?" elig":"")+(claim?" clmd":"")}>
              {claim && <div style={{position:"absolute",inset:0,background:"radial-gradient(circle at 50% 0%,rgba(20,241,149,.06),transparent 70%)",pointerEvents:"none"}}/>}
              <span className="bdg-ic">{badge.icon}</span>
              <div className="bdg-nm">{badge.name}</div>
              <div className="bdg-ds">{badge.desc}</div>
              {badge.reqs.map((req,i)=>(
                <div key={i}>
                  <div className="prog-l">
                    <span style={{color:req.met?"var(--sol2)":"var(--t3)"}}>{req.label}</span>
                    <span style={{color:req.met?"var(--sol2)":"var(--t4)"}}>{Math.round(req.val*100)}%</span>
                  </div>
                  <div className="prog-tr">
                    <div className="prog-fl" style={{width:(req.val*100)+"%",background:req.met?"linear-gradient(90deg,#9945ff,#14f195)":"rgba(255,255,255,.12)"}}/>
                  </div>
                </div>
              ))}
              {claim ? (
                <div>
                  <div className="bdg-st st-clm" style={{marginBottom:8}}>✓ Claimed on Devnet</div>
                  <div className="sig-bx">
                    <div className="sig-lb">Transaction Signature</div>
                    <div className="sig-vl">{claim.signature}</div>
                    <a className="sig-lk" href={"https://explorer.solana.com/tx/"+claim.signature+"?cluster=devnet"} target="_blank" rel="noopener">↗ View on Solana Explorer</a>
                  </div>
                  <div style={{fontSize:9.5,color:"var(--t4)",marginTop:8}}>Slot #{claim.slot?.toLocaleString()} · {new Date(claim.created_at).toLocaleString()}</div>
                </div>
              ) : badge.eligible ? (
                <div>
                  <div className="bdg-st st-elg" style={{marginBottom:10}}>◎ Eligible — ready to claim</div>
                  <button
                    className="btn btn-sol btn-sm"
                    style={{width:"100%",borderRadius:"var(--rsm)",justifyContent:"center"}}
                    onClick={()=>claimBadge(badge)}
                    disabled={!wallet||isClaiming}
                  >
                    {isClaiming ? <><Spin/> Minting on Devnet…</> : !wallet ? "Connect wallet to claim" : "◎ Claim Badge on Devnet"}
                  </button>
                </div>
              ) : (
                <div className="bdg-st st-lck">🔒 Complete requirements to unlock</div>
              )}
            </div>
          );
        })}
      </div>

      {/* Claim history */}
      {claims.length>0 && (
        <div>
          <div style={{fontSize:9.5,color:"var(--t4)",textTransform:"uppercase",letterSpacing:".1em",fontWeight:600,marginBottom:13}}>Claim History</div>
          <div className="card cpl">
            {claims.map((c,i)=>{
              const badge=BADGES.find(b=>b.id===c.badge_id);
              return(
                <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"10px 0",borderBottom:i<claims.length-1?"1px solid var(--b)":"none"}}>
                  <span style={{fontSize:22,flexShrink:0}}>{badge?.icon||"◎"}</span>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:500,fontSize:13}}>{badge?.name||c.badge_id}</div>
                    <div style={{fontFamily:"monospace",fontSize:9.5,color:"var(--t4)",marginTop:2,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{c.signature}</div>
                  </div>
                  <div style={{textAlign:"right",flexShrink:0}}>
                    <div style={{fontSize:10,color:"var(--sol2)",fontWeight:600}}>✓ CLAIMED</div>
                    <div style={{fontSize:9,color:"var(--t4)",marginTop:2}}>{new Date(c.created_at).toLocaleDateString()}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Architecture boundary note */}
      <div style={{marginTop:20,background:"rgba(255,255,255,.02)",border:"1px solid var(--b)",borderRadius:"var(--r)",padding:"12px 16px"}}>
        <div style={{fontSize:9,color:"var(--t4)",textTransform:"uppercase",letterSpacing:".1em",fontWeight:600,marginBottom:7}}>Architecture · Off-chain / On-chain Boundary</div>
        <div style={{display:"flex",gap:20,fontSize:10.5,color:"var(--t3)",lineHeight:1.8}}>
          <span><span style={{color:"var(--t2)",fontWeight:600}}>Off-chain</span> · tasks · schedules · focus sessions · ML vectors · eligibility logic</span>
          <span><span style={{color:"var(--sol)",fontWeight:600}}>On-chain</span> · badge claims · tx signatures · proof of achievement</span>
        </div>
      </div>
    </div>
  );
}

/* ══ CLAIM SUCCESS OVERLAY ═══════════════════════════════════════════════ */
function ClaimSuccess({badge,onClose}){
  useEffect(()=>{const t=setTimeout(onClose,7000);return()=>clearTimeout(t)},[]);
  return(
    <div className="claim-ov" onClick={onClose}>
      <div className="claim-c" onClick={e=>e.stopPropagation()}>
        <div className="claim-ic">{badge.icon}</div>
        <div className="claim-t">{badge.name}</div>
        <div className="claim-s">Your badge has been minted on <strong style={{color:"var(--sol2)"}}>Solana Devnet</strong>.<br/>Proof of your productivity is permanently on-chain.</div>
        <div style={{background:"rgba(20,241,149,.06)",border:"1px solid rgba(20,241,149,.2)",borderRadius:"var(--r)",padding:"12px 14px",marginBottom:18}}>
          <div style={{fontSize:9,color:"var(--sol2)",textTransform:"uppercase",letterSpacing:".1em",fontWeight:700,marginBottom:6}}>Transaction Signature</div>
          <div style={{fontFamily:"monospace",fontSize:10,color:"rgba(20,241,149,.75)",wordBreak:"break-all",lineHeight:1.7}}>{badge.signature}</div>
          <div style={{fontSize:10,color:"var(--t4)",marginTop:6}}>Slot #{badge.slot?.toLocaleString()}</div>
        </div>
        <a href={"https://explorer.solana.com/tx/"+badge.signature+"?cluster=devnet"} target="_blank" rel="noopener"
          className="btn btn-sm"
          style={{background:"linear-gradient(135deg,#9945ff,#14f195)",color:"#fff",width:"100%",justifyContent:"center",borderRadius:"var(--rsm)",marginBottom:10,textDecoration:"none",display:"flex"}}>
          ↗ View on Solana Explorer
        </a>
        <button className="btn btn-sec btn-sm" style={{width:"100%",justifyContent:"center"}} onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

/* ══ PREFS ═══════════════════════════════════════════════════════════════ */
function Prefs({prefs,setPrefs,onGen,toast}){
  const[loc,setLoc]=useState(prefs);
  const save=()=>{setPrefs(loc);toast("Saved","success")};
  return(
    <div style={{maxWidth:460}}>
      <div className="card cpl">
        <div style={{fontSize:9.5,color:"var(--t4)",textTransform:"uppercase",letterSpacing:".1em",marginBottom:16,fontWeight:600}}>Scheduling Preferences</div>
        <div className="r2">
          <div className="fg"><label>Work Start</label><input type="time" value={loc.working_hours_start} onChange={e=>setLoc({...loc,working_hours_start:e.target.value})}/></div>
          <div className="fg"><label>Work End</label><input type="time" value={loc.working_hours_end} onChange={e=>setLoc({...loc,working_hours_end:e.target.value})}/></div>
        </div>
        <div className="fg"><label>Max Focus Block (min)</label><input type="number" min={15} max={480} value={loc.max_focus_block_minutes} onChange={e=>setLoc({...loc,max_focus_block_minutes:parseInt(e.target.value)})}/></div>
        <div className="fg">
          <label>Time-of-Day Weights (ML inputs)</label>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:13,marginTop:10}}>
            {[["morning","🌅"],["afternoon","☀️"],["evening","🌙"]].map(([k,ic])=>(
              <div key={k}>
                <div style={{fontSize:10.5,color:"var(--t3)",marginBottom:7,textAlign:"center"}}>{ic} {k}</div>
                <input type="range" min={0} max={1} step={.1} value={loc.preference_weights[k+"_weight"]??0.5} onChange={e=>setLoc({...loc,preference_weights:{...loc.preference_weights,[k+"_weight"]:parseFloat(e.target.value)}})}/>
                <div style={{fontSize:12.5,fontWeight:600,color:"var(--acc)",textAlign:"center",marginTop:5}}>{(loc.preference_weights[k+"_weight"]??0.5).toFixed(1)}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{display:"flex",gap:8,marginTop:6}}>
          <button className="btn btn-acc btn-sm" onClick={save}>Save</button>
          <button className="btn btn-pur btn-sm" onClick={()=>{save();onGen()}}>Save & Re-run ML</button>
        </div>
      </div>
    </div>
  );
}

/* ══ MODALS ══════════════════════════════════════════════════════════════ */
function TaskModal({init,onSave,onClose}){
  init=init||{};
  const[name,setName]=useState(init.name||"");
  const[dur,setDur]=useState(init.duration_minutes||30);
  const[pri,setPri]=useState(init.priority||3);
  const[dl,setDl]=useState(init.deadline?new Date(init.deadline).toISOString().slice(0,16):"");
  function save(){if(!name.trim())return;onSave({name:name.trim(),duration_minutes:parseInt(dur)||30,priority:pri,deadline:dl?new Date(dl).toISOString():null},init.id)}
  const C=[["rgba(255,255,255,.15)","rgba(255,255,255,.3)"],["rgba(50,210,223,.15)","rgba(50,210,223,.45)"],["rgba(255,159,10,.13)","rgba(255,159,10,.4)"],["rgba(255,138,80,.13)","rgba(255,138,80,.4)"],["rgba(255,69,58,.12)","rgba(255,69,58,.4)"]];
  const TC=["rgba(255,255,255,.5)","var(--tel)","var(--org)","#ff8a50","var(--red)"];
  return(
    <div className="modal">
      <div className="mhd"><div><div className="mtitle">{init.id?"Edit Task":"New Task"}</div><div className="msub">{init.id?"Update details":"Add to task list"}</div></div><button className="xcbtn" onClick={onClose}>✕</button></div>
      <div className="fg"><label>Task Name</label><input autoFocus value={name} onChange={e=>setName(e.target.value)} onKeyDown={e=>e.key==="Enter"&&save()} placeholder="e.g. Write quarterly report"/></div>
      <div className="r2">
        <div className="fg"><label>Duration (min)</label><input type="number" min={1} max={480} value={dur} onChange={e=>setDur(e.target.value)}/></div>
        <div className="fg"><label>Deadline</label><input type="datetime-local" value={dl} onChange={e=>setDl(e.target.value)}/></div>
      </div>
      <div className="fg">
        <label>Priority</label>
        <div className="pri-gd">
          {[1,2,3,4,5].map(p=>(
            <button key={p} className="pri-b" style={pri===p?{background:C[p-1][0],borderColor:C[p-1][1],color:TC[p-1]}:{}} onClick={()=>setPri(p)}>P{p} {PL[p]}</button>
          ))}
        </div>
      </div>
      <div className="mft"><button className="btn btn-sec btn-sm" onClick={onClose}>Cancel</button><button className="btn btn-acc btn-sm" onClick={save}>{init.id?"Update":"Create Task"}</button></div>
    </div>
  );
}

function EventModal({onSave,onClose}){
  const now=new Date();now.setMinutes(0,0,0);
  const end=new Date(now);end.setHours(end.getHours()+1);
  const[title,setTitle]=useState("");
  const[start,setStart]=useState(now.toISOString().slice(0,16));
  const[endT,setEndT]=useState(end.toISOString().slice(0,16));
  return(
    <div className="modal">
      <div className="mhd"><div><div className="mtitle">New Event</div><div className="msub">Block time on calendar</div></div><button className="xcbtn" onClick={onClose}>✕</button></div>
      <div className="fg"><label>Title</label><input autoFocus value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Team standup"/></div>
      <div className="r2">
        <div className="fg"><label>Start</label><input type="datetime-local" value={start} onChange={e=>setStart(e.target.value)}/></div>
        <div className="fg"><label>End</label><input type="datetime-local" value={endT} onChange={e=>setEndT(e.target.value)}/></div>
      </div>
      <div className="mft"><button className="btn btn-sec btn-sm" onClick={onClose}>Cancel</button><button className="btn btn-acc btn-sm" onClick={()=>{if(!title||!start||!endT||endT<=start)return;onSave({title,start_time:new Date(start).toISOString(),end_time:new Date(endT).toISOString()})}}>Add Event</button></div>
    </div>
  );
}

function BlockModal({block,tasks,onClose}){
  const task=tasks.find(t=>t.id===block.task_id);
  return(
    <div className="modal">
      <div className="mhd"><div><div className="mtitle">Block Detail</div><div className="msub">ML-generated schedule block</div></div><button className="xcbtn" onClick={onClose}>✕</button></div>
      <div style={{background:"var(--bg3)",borderRadius:"var(--r)",padding:"13px 15px",marginBottom:14}}>
        <div style={{fontFamily:"'DM Serif Display',serif",fontSize:15,marginBottom:5}}>{task?.name||"Task"}</div>
        <div style={{fontSize:11,color:"var(--t3)"}}>⏰ {fmtT(block.start_time)} — {fmtT(block.end_time)}</div>
        <div style={{marginTop:7}}>{block.codes?.map(c=><span key={c} className="chip" style={{padding:"3px 8px",fontSize:10.5}}>{c}</span>)}</div>
      </div>
      {block.scoreBreakdown && (
        <div style={{marginBottom:14}}>
          <div style={{fontSize:9,color:"var(--t4)",textTransform:"uppercase",letterSpacing:".1em",marginBottom:11,fontWeight:600}}>ML Score Breakdown</div>
          <ScoreBar label="Deadline Urgency" val={block.scoreBreakdown.deadline} w={WDL} color="var(--red)"/>
          <ScoreBar label="Priority" val={block.scoreBreakdown.priority} w={WPRI} color="var(--org)"/>
          <ScoreBar label="Time Preference" val={block.scoreBreakdown.timePref} w={WTP} color="var(--grn)"/>
          <ScoreBar label="Frag Penalty (−)" val={block.scoreBreakdown.fragPenalty} w={WFR} color="var(--tel)" neg/>
          <div className="sb-tot"><span className="sb-tl">Total Score</span><span className="sb-tv">{block.scoreBreakdown.total.toFixed(4)}</span></div>
        </div>
      )}
      <div style={{fontSize:9,color:"var(--t4)",textTransform:"uppercase",letterSpacing:".1em",marginBottom:5,fontWeight:600}}>Reasoning</div>
      <div style={{fontSize:11.5,color:"var(--t3)",lineHeight:1.7,fontStyle:"italic"}}>"{block.explainability_reason?.split("[codes:")[0]?.trim()}"</div>
      <div className="mft"><button className="btn btn-sec btn-sm" onClick={onClose}>Close</button></div>
    </div>
  );
}

/* ══ AUTH SCREEN ═════════════════════════════════════════════════════════ */
function AuthScreen({onLogin,theme,setTheme}){
  const[mode,setMode]=useState("signin"); // signin | signup
  const[name,setName]=useState("");
  const[email,setEmail]=useState("");
  const[pw,setPw]=useState("");
  const[pwc,setPwc]=useState("");
  const[err,setErr]=useState("");
  const[loading,setLoading]=useState(false);

  useEffect(()=>{document.documentElement.setAttribute("data-theme",theme);},[theme]);

  async function submit(){
    setErr("");
    if(!email.trim()||!pw.trim()){setErr("Email and password are required.");return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setErr("Enter a valid email address.");return;}
    if(pw.length<6){setErr("Password must be at least 6 characters.");return;}
    if(mode==="signup"&&!name.trim()){setErr("Please enter your name.");return;}
    if(mode==="signup"&&pw!==pwc){setErr("Passwords don't match.");return;}

    setLoading(true);
    await new Promise(r=>setTimeout(r,400)); // realistic feel

    const accounts=await loadAccounts();
    const em=email.trim().toLowerCase();

    if(mode==="signin"){
      if(!accounts[em]){setErr("No account found with that email.");setLoading(false);return;}
      if(accounts[em].passwordHash!==hashPw(pw)){setErr("Incorrect password.");setLoading(false);return;}
      const data=(await loadUserData(em))||{};
      await onLogin(em,data);
    } else {
      if(accounts[em]){setErr("An account with that email already exists.");setLoading(false);return;}
      accounts[em]={name:name.trim(),email:em,passwordHash:hashPw(pw)};
      await saveAccounts(accounts);
      await onLogin(em,{});
    }
    setLoading(false);
  }

  return(
    <div className="auth-root">
      <div className="auth-card">
        {/* Brand */}
        <div className="auth-brand">
          <div className="auth-brand-ey">AI Productivity</div>
          <div className="auth-brand-nm">Locked In</div>
          <div className="auth-brand-tg">Intelligent Secretary</div>
        </div>

        {/* Tabs */}
        <div className="auth-tabs">
          <button className={"auth-tab"+(mode==="signin"?" on":"")} onClick={()=>{setMode("signin");setErr("")}}>Sign In</button>
          <button className={"auth-tab"+(mode==="signup"?" on":"")} onClick={()=>{setMode("signup");setErr("")}}>Create Account</button>
        </div>

        {/* Error */}
        {err && <div className="auth-err">{err}</div>}

        {/* Fields */}
        {mode==="signup" && (
          <div className="auth-fg">
            <label>Full Name</label>
            <input autoFocus value={name} onChange={e=>setName(e.target.value)} placeholder="Jane Smith" onKeyDown={e=>e.key==="Enter"&&submit()}/>
          </div>
        )}
        <div className="auth-fg">
          <label>Email</label>
          <input type="email" autoFocus={mode==="signin"} value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" onKeyDown={e=>e.key==="Enter"&&submit()}/>
        </div>
        <div className="auth-fg">
          <label>Password</label>
          <input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder={mode==="signup"?"At least 6 characters":"••••••••"} onKeyDown={e=>e.key==="Enter"&&submit()}/>
        </div>
        {mode==="signup" && (
          <div className="auth-fg">
            <label>Confirm Password</label>
            <input type="password" value={pwc} onChange={e=>setPwc(e.target.value)} placeholder="Repeat password" onKeyDown={e=>e.key==="Enter"&&submit()}/>
          </div>
        )}

        <button className="auth-btn" onClick={submit} disabled={loading}>
          {loading ? "Please wait…" : mode==="signin" ? "Sign In" : "Create Account"}
        </button>

        <div className="auth-divider">or</div>

        {/* Theme toggle on auth screen */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:10,marginBottom:16}}>
          <span style={{fontSize:10.5,color:"var(--t3)"}}>Appearance</span>
          <button className="theme-toggle" onClick={()=>setTheme(t=>t==="dark"?"light":"dark")}>
            <div className="theme-toggle-knob">{theme==="dark"?"🌙":"☀️"}</div>
          </button>
          <span style={{fontSize:10.5,color:"var(--t3)"}}>{theme==="dark"?"Dark":"Light"}</span>
        </div>

        <div className="auth-footer">
          {mode==="signin" ? (
            <>Don't have an account? <span className="auth-link" onClick={()=>{setMode("signup");setErr("")}}>Create one</span></>
          ) : (
            <>Already have an account? <span className="auth-link" onClick={()=>{setMode("signin");setErr("")}}>Sign in</span></>
          )}
        </div>
      </div>
    </div>
  );
}

/* ══ USER MENU (topbar avatar + dropdown) ════════════════════════════════ */
function UserMenu({user,onLogout,theme,setTheme}){
  const[open,setOpen]=useState(false);
  const ref=useRef(null);

  useEffect(()=>{
    function handler(e){if(ref.current&&!ref.current.contains(e.target))setOpen(false);}
    document.addEventListener("mousedown",handler);
    return()=>document.removeEventListener("mousedown",handler);
  },[]);

  const initials=(user?.name||"U").split(" ").map(w=>w[0]).join("").slice(0,2).toUpperCase();

  return(
    <div ref={ref} style={{position:"relative"}}>
      <div className="usr-av" onClick={()=>setOpen(o=>!o)}>{initials}</div>
      {open && (
        <div className="usr-menu">
          <div className="usr-menu-hd">
            <div className="usr-nm">{user?.name||"User"}</div>
            <div className="usr-em">{user?.email||""}</div>
          </div>
          <button className="usr-mi" onClick={()=>{setTheme(t=>t==="dark"?"light":"dark");setOpen(false)}}>
            <span>{theme==="dark"?"☀️":"🌙"}</span>
            <span>{theme==="dark"?"Light Mode":"Dark Mode"}</span>
          </button>
          <div style={{height:1,background:"var(--b)",margin:"5px 0"}}/>
          <button className="usr-mi danger" onClick={()=>{setOpen(false);onLogout()}}>
            <span>↗</span>
            <span>Sign Out</span>
          </button>
        </div>
      )}
    </div>
  );
}
