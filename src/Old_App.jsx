import { useState, useEffect, useRef, useCallback } from "react";

// ─── CONFIG ────────────────────────────────────────────────────────────────
const API_BASE = "http://localhost:8080";

const endpoints = {
  // ChatController
  chat: (sessionId) => `${API_BASE}/api/chat/${sessionId}`,
  sessions: () => `${API_BASE}/api/chat/sessions`,
  history: (sessionId) => `${API_BASE}/api/chat/${sessionId}/history`,
  // IngestionController
  ingest: () => `${API_BASE}/api/ingest/trigger`,
  news: () => `${API_BASE}/api/news`, // GET all news from MongoDB
  newsStats: () => `${API_BASE}/api/news/stats`, // GET stats
};

// ─── STYLES ────────────────────────────────────────────────────────────────
const styles = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:ital,wght@0,300;0,400;1,300&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,500;1,9..144,300&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #0a0d12; --sur: #111620; --sur2: #181f2e; --sur3: #1e2738;
  --b1: rgba(255,255,255,0.07); --b2: rgba(255,255,255,0.13);
  --acc: #00e5a0; --acc2: rgba(0,229,160,0.08);
  --amb: #f5a623; --red: #ff4545; --blu: #4a9eff;
  --tx: #e8ecf4; --mu: #7a8499; --mu2: #3d4659;
  --rad: 12px; --rads: 7px;
}

body { background: var(--bg); font-family: 'Syne', sans-serif; color: var(--tx); margin: 0; }
* { scrollbar-width: thin; scrollbar-color: var(--sur3) transparent; }

/* NAV */
.nav { display:flex; align-items:center; justify-content:space-between; padding:16px 26px; border-bottom:0.5px solid var(--b1); background:rgba(10,13,18,0.95); position:sticky; top:0; z-index:100; }
.logo { display:flex; align-items:center; gap:10px; cursor:pointer; }
.logo-mark { width:30px; height:30px; background:var(--acc); border-radius:7px; display:flex; align-items:center; justify-content:center; position:relative; overflow:hidden; flex-shrink:0; }
.logo-mark::before { content:''; position:absolute; width:16px; height:16px; border:2.5px solid #0a0d12; border-radius:50%; }
.logo-mark::after { content:''; position:absolute; width:6px; height:6px; background:#0a0d12; border-radius:50%; }
.logo-name { font-size:17px; font-weight:700; letter-spacing:-0.3px; }
.logo-name span { color:var(--acc); }
.nav-links { display:flex; gap:4px; }
.nl { font-size:13px; color:var(--mu); padding:6px 14px; border-radius:var(--rads); cursor:pointer; transition:all 0.15s; font-weight:400; border:none; background:none; font-family:'Syne',sans-serif; }
.nl:hover { color:var(--tx); background:var(--sur2); }
.nl.active { color:var(--acc); background:var(--acc2); }
.nav-cta { font-size:13px; font-weight:600; background:var(--acc); color:#071a12; padding:7px 16px; border-radius:var(--rads); cursor:pointer; border:none; font-family:'Syne',sans-serif; }

/* LAYOUT */
.main { display:flex; height:calc(100vh - 57px); }
.sidebar { width:210px; min-width:210px; border-right:0.5px solid var(--b1); padding:20px 0; display:flex; flex-direction:column; gap:2px; overflow-y:auto; }
.sb-sec { font-size:10px; font-weight:600; letter-spacing:1.2px; color:var(--mu2); padding:8px 18px 4px; text-transform:uppercase; font-family:'DM Mono',monospace; }
.sb-item { display:flex; align-items:center; gap:9px; padding:8px 18px; font-size:13px; color:var(--mu); cursor:pointer; transition:all 0.15s; border-left:2px solid transparent; font-weight:400; border:none; background:none; font-family:'Syne',sans-serif; width:100%; text-align:left; }
.sb-item:hover { color:var(--tx); background:var(--sur2); }
.sb-item.active { color:var(--acc); background:var(--acc2); border-left:2px solid var(--acc); }
.sb-badge { margin-left:auto; font-size:10px; font-weight:500; padding:2px 7px; border-radius:20px; font-family:'DM Mono',monospace; }
.sb-badge.g { background:rgba(0,229,160,0.12); color:var(--acc); }
.sb-badge.a { background:rgba(245,166,35,0.12); color:var(--amb); }
.content { flex:1; overflow:hidden; display:flex; flex-direction:column; }
.page { display:none; flex-direction:column; flex:1; height:100%; overflow:hidden; }
.page.show { display:flex; }

/* VERIFY PAGE */
.hero { padding:32px 32px 24px; border-bottom:0.5px solid var(--b1); background:rgba(0,229,160,0.02); flex-shrink:0; }
.hero-chip { font-size:11px; letter-spacing:1.4px; text-transform:uppercase; color:var(--acc); font-weight:600; margin-bottom:8px; font-family:'DM Mono',monospace; }
.hero-title { font-family:'Fraunces',serif; font-size:26px; font-weight:300; line-height:1.25; margin-bottom:20px; letter-spacing:-0.4px; }
.hero-title em { font-style:italic; color:var(--acc); }
.input-wrap { background:var(--sur); border:0.5px solid var(--b2); border-radius:var(--rad); overflow:hidden; transition:border-color 0.2s; }
.input-wrap:focus-within { border-color:var(--acc); }
.ta { width:100%; background:transparent; border:none; outline:none; resize:none; padding:14px 16px 10px; font-size:13.5px; color:var(--tx); font-family:'Syne',sans-serif; line-height:1.6; min-height:72px; caret-color:var(--acc); }
.ta::placeholder { color:var(--mu); }
.input-foot { display:flex; align-items:center; justify-content:space-between; padding:9px 12px; border-top:0.5px solid var(--b1); }
.tags { display:flex; gap:5px; flex-wrap:wrap; }
.tag { font-size:11px; font-family:'DM Mono',monospace; padding:3px 8px; border-radius:20px; border:0.5px solid var(--b2); color:var(--mu); cursor:pointer; transition:all 0.15s; background:none; }
.tag.on { border-color:var(--acc); color:var(--acc); background:var(--acc2); }
.analyze-btn { display:flex; align-items:center; gap:7px; background:var(--acc); color:#071a12; font-family:'Syne',sans-serif; font-size:13px; font-weight:600; padding:8px 18px; border-radius:var(--rads); border:none; cursor:pointer; transition:opacity 0.2s; white-space:nowrap; }
.analyze-btn:hover { opacity:0.86; }
.analyze-btn:disabled { opacity:0.5; cursor:not-allowed; }
.results { flex:1; padding:24px 32px; display:flex; flex-direction:column; gap:18px; overflow-y:auto; }

/* verdict card */
.vcard { background:var(--sur); border:0.5px solid var(--b2); border-radius:var(--rad); overflow:hidden; }
.vcard-head { display:flex; align-items:center; justify-content:space-between; padding:16px 20px; border-bottom:0.5px solid var(--b1); }
.vpill { font-size:10px; font-weight:700; letter-spacing:1.5px; text-transform:uppercase; font-family:'DM Mono',monospace; padding:4px 12px; border-radius:20px; }
.vf { background:rgba(255,69,69,0.15); color:var(--red); border:0.5px solid rgba(255,69,69,0.3); }
.vt { background:rgba(0,229,160,0.12); color:var(--acc); border:0.5px solid rgba(0,229,160,0.3); }
.vu { background:rgba(245,166,35,0.12); color:var(--amb); border:0.5px solid rgba(245,166,35,0.3); }
.vclaim { font-size:12px; color:var(--mu); font-family:'DM Mono',monospace; max-width:340px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.vtime { font-size:11px; color:var(--mu2); font-family:'DM Mono',monospace; }
.conf-row { display:flex; align-items:center; gap:14px; padding:14px 20px; border-bottom:0.5px solid var(--b1); }
.conf-lbl { font-size:10px; color:var(--mu); text-transform:uppercase; letter-spacing:0.8px; font-family:'DM Mono',monospace; width:84px; }
.conf-track { flex:1; height:5px; background:var(--sur2); border-radius:3px; overflow:hidden; }
.conf-fill { height:100%; border-radius:3px; transition:width 1s cubic-bezier(0.22,1,0.36,1); }
.cf-red { background:var(--red); } .cf-grn { background:var(--acc); } .cf-amb { background:var(--amb); }
.conf-num { font-size:13px; font-weight:600; font-family:'DM Mono',monospace; width:38px; text-align:right; }
.reasoning-sec { padding:16px 20px; border-bottom:0.5px solid var(--b1); }
.sec-lbl { font-size:10px; letter-spacing:1.4px; text-transform:uppercase; color:var(--mu2); font-weight:600; margin-bottom:8px; font-family:'DM Mono',monospace; }
.reasoning-txt { font-size:13px; line-height:1.7; color:var(--tx); font-family:'Fraunces',serif; font-weight:300; }
.cits { padding:14px 20px; }
.cit-list { display:flex; flex-direction:column; gap:7px; margin-top:8px; }
.cit { display:flex; align-items:center; gap:9px; padding:8px 11px; background:var(--sur2); border-radius:var(--rads); cursor:pointer; }
.cit:hover { background:var(--sur3); }
.cit-dot { width:6px; height:6px; border-radius:50%; background:var(--blu); flex-shrink:0; }
.cit-url { font-size:11px; color:var(--blu); font-family:'DM Mono',monospace; flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.cit-src { font-size:10px; color:var(--mu); font-family:'DM Mono',monospace; white-space:nowrap; }

/* stats */
.stats-row { display:grid; grid-template-columns:repeat(4,1fr); gap:11px; }
.stat { background:var(--sur); border:0.5px solid var(--b2); border-radius:var(--rad); padding:14px 16px; }
.stat-lbl { font-size:10px; text-transform:uppercase; letter-spacing:0.9px; color:var(--mu); margin-bottom:6px; font-family:'DM Mono',monospace; }
.stat-val { font-size:20px; font-weight:700; color:var(--tx); line-height:1; margin-bottom:3px; }
.stat-sub { font-size:10px; color:var(--mu); font-family:'DM Mono',monospace; }
.sv-red { color:var(--red)!important; } .sv-grn { color:var(--acc)!important; } .sv-amb { color:var(--amb)!important; } .sv-blu { color:var(--blu)!important; }

/* chart row */
.chart-row { display:grid; grid-template-columns:1fr 1fr; gap:11px; }
.mini { background:var(--sur); border:0.5px solid var(--b2); border-radius:var(--rad); padding:14px 16px; }
.donut-wrap { display:flex; align-items:center; gap:14px; margin-top:10px; }
.dleg { display:flex; flex-direction:column; gap:6px; }
.ditem { display:flex; align-items:center; gap:7px; font-size:11px; color:var(--mu); font-family:'DM Mono',monospace; }
.ddot { width:7px; height:7px; border-radius:50%; flex-shrink:0; }
.bar-chart { margin-top:10px; display:flex; flex-direction:column; gap:7px; }
.bar-row { display:flex; align-items:center; gap:7px; }
.bar-mdl { font-size:10px; font-family:'DM Mono',monospace; color:var(--mu); width:48px; }
.bar-trk { flex:1; height:5px; background:var(--sur2); border-radius:3px; overflow:hidden; }
.bar-fl { height:100%; border-radius:3px; }
.bar-v { font-size:10px; font-family:'DM Mono',monospace; color:var(--mu); width:34px; text-align:right; }

/* history card inside verify */
.hcard { background:var(--sur); border:0.5px solid var(--b2); border-radius:var(--rad); overflow:hidden; }
.hcard-head { display:flex; align-items:center; justify-content:space-between; padding:12px 16px; border-bottom:0.5px solid var(--b1); }
.hcard-title { font-size:12px; font-weight:600; color:var(--tx); }
.hrow { display:flex; align-items:center; gap:12px; padding:11px 16px; border-bottom:0.5px solid var(--b1); cursor:pointer; transition:background 0.15s; }
.hrow:last-child { border-bottom:none; }
.hrow:hover { background:var(--sur2); }
.hverd { width:66px; flex-shrink:0; font-size:9px; font-weight:700; letter-spacing:1px; text-transform:uppercase; font-family:'DM Mono',monospace; text-align:center; padding:2px 0; border-radius:4px; }
.hclaim { flex:1; font-size:12px; color:var(--tx); overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.hconf { font-size:10px; font-family:'DM Mono',monospace; color:var(--mu); width:32px; text-align:right; }
.htime { font-size:10px; font-family:'DM Mono',monospace; color:var(--mu2); width:48px; text-align:right; }

/* DASHBOARD */
.dash-body { flex:1; padding:28px 32px; display:flex; flex-direction:column; gap:18px; overflow-y:auto; }
.dash-header { display:flex; align-items:flex-end; justify-content:space-between; margin-bottom:4px; }
.dash-title { font-family:'Fraunces',serif; font-size:24px; font-weight:300; letter-spacing:-0.4px; }
.dash-sub { font-size:12px; color:var(--mu); font-family:'DM Mono',monospace; }
.dash-date { font-size:11px; color:var(--mu2); font-family:'DM Mono',monospace; }
.kpi-grid { display:grid; grid-template-columns:repeat(4,1fr); gap:11px; }
.kpi { background:var(--sur); border:0.5px solid var(--b2); border-radius:var(--rad); padding:16px 18px; }
.kpi-lbl { font-size:10px; text-transform:uppercase; letter-spacing:0.9px; color:var(--mu); margin-bottom:6px; font-family:'DM Mono',monospace; }
.kpi-val { font-size:26px; font-weight:700; line-height:1; margin-bottom:4px; }
.kpi-delta { font-size:11px; font-family:'DM Mono',monospace; }
.kpi-delta.up { color:var(--acc); } .kpi-delta.dn { color:var(--red); }
.dash-mid { display:grid; grid-template-columns:2fr 1fr; gap:11px; }
.dash-card { background:var(--sur); border:0.5px solid var(--b2); border-radius:var(--rad); padding:16px 18px; }
.dc-title { font-size:12px; font-weight:600; color:var(--tx); margin-bottom:14px; }
.pipeline-steps { display:flex; flex-direction:column; gap:8px; }
.p-step { display:flex; align-items:center; gap:10px; padding:9px 12px; background:var(--sur2); border-radius:var(--rads); }
.p-dot { width:8px; height:8px; border-radius:50%; flex-shrink:0; }
.p-name { font-size:12px; color:var(--tx); flex:1; }
.p-stat { font-size:11px; font-family:'DM Mono',monospace; color:var(--mu); }
.p-ok { background:var(--acc); } .p-warn { background:var(--amb); } .p-err { background:var(--red); }
.dash-bot { display:grid; grid-template-columns:1fr 1fr; gap:11px; }
.model-table { width:100%; border-collapse:collapse; font-size:12px; }
.model-table th { font-size:10px; text-transform:uppercase; letter-spacing:0.8px; color:var(--mu2); font-weight:600; font-family:'DM Mono',monospace; text-align:left; padding:0 8px 8px; }
.model-table td { padding:8px; border-top:0.5px solid var(--b1); color:var(--tx); }
.model-table tr.sel td { background:rgba(0,229,160,0.05); color:var(--acc); }
.model-table td:last-child { text-align:right; font-family:'DM Mono',monospace; }
.feed-item { display:flex; align-items:flex-start; gap:10px; padding:9px 0; border-bottom:0.5px solid var(--b1); }
.feed-item:last-child { border-bottom:none; }
.feed-pill { font-size:9px; font-weight:700; letter-spacing:1px; text-transform:uppercase; font-family:'DM Mono',monospace; padding:2px 7px; border-radius:4px; white-space:nowrap; margin-top:2px; }
.feed-text { font-size:12px; color:var(--tx); line-height:1.5; flex:1; }
.feed-time { font-size:10px; color:var(--mu2); font-family:'DM Mono',monospace; white-space:nowrap; }

/* NEWS FEED (Dashboard — replaces activity feed with real MongoDB data) */
.news-grid { display:flex; flex-direction:column; gap:0; }
.news-item { display:flex; align-items:flex-start; gap:12px; padding:12px 0; border-bottom:0.5px solid var(--b1); cursor:pointer; transition:background 0.15s; }
.news-item:last-child { border-bottom:none; }
.news-item:hover { background:rgba(255,255,255,0.02); }
.news-source { font-size:10px; font-family:'DM Mono',monospace; color:var(--mu); white-space:nowrap; width:64px; flex-shrink:0; overflow:hidden; text-overflow:ellipsis; }
.news-title { font-size:12px; color:var(--tx); line-height:1.5; flex:1; }
.news-date { font-size:10px; color:var(--mu2); font-family:'DM Mono',monospace; white-space:nowrap; }
.news-empty { font-size:12px; color:var(--mu); font-family:'DM Mono',monospace; text-align:center; padding:24px 0; }

/* HISTORY */
.hist-body { flex:1; padding:28px 32px; display:flex; flex-direction:column; gap:16px; overflow-y:auto; }
.hist-toolbar { display:flex; align-items:center; gap:10px; }
.hist-search-inp { flex:1; background:var(--sur); border:0.5px solid var(--b2); border-radius:var(--rads); padding:8px 14px; font-size:13px; color:var(--tx); outline:none; font-family:'Syne',sans-serif; }
.hist-search-inp::placeholder { color:var(--mu); }
.hist-search-inp:focus { border-color:var(--acc); }
.filter-btn { font-size:12px; font-family:'DM Mono',monospace; background:var(--sur); border:0.5px solid var(--b2); border-radius:var(--rads); padding:7px 14px; color:var(--mu); cursor:pointer; transition:all 0.15s; }
.filter-btn.on { border-color:var(--acc); color:var(--acc); background:var(--acc2); }
.hist-table-wrap { background:var(--sur); border:0.5px solid var(--b2); border-radius:var(--rad); overflow:hidden; }
.hist-th { display:grid; grid-template-columns:80px 1fr 80px 60px; gap:12px; padding:10px 16px; border-bottom:0.5px solid var(--b1); }
.hist-th-cell { font-size:10px; text-transform:uppercase; letter-spacing:0.8px; color:var(--mu2); font-weight:600; font-family:'DM Mono',monospace; }
.hist-tr { display:grid; grid-template-columns:80px 1fr 80px 60px; gap:12px; padding:11px 16px; border-bottom:0.5px solid var(--b1); cursor:pointer; transition:background 0.15s; align-items:center; }
.hist-tr:last-child { border-bottom:none; }
.hist-tr:hover { background:var(--sur2); }
.hist-td { font-size:12px; color:var(--tx); }
.hist-td.mono { font-family:'DM Mono',monospace; color:var(--mu); }
.hist-td.claim { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
.hist-summary { display:grid; grid-template-columns:repeat(3,1fr); gap:11px; }
.hs-card { background:var(--sur); border:0.5px solid var(--b2); border-radius:var(--rad); padding:14px 16px; display:flex; align-items:center; gap:14px; }
.hs-icon { width:36px; height:36px; border-radius:var(--rads); display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.hs-num { font-size:22px; font-weight:700; line-height:1; }
.hs-lbl { font-size:11px; color:var(--mu); font-family:'DM Mono',monospace; margin-top:2px; }
.export-btn { font-size:12px; font-family:'DM Mono',monospace; background:var(--sur2); border:0.5px solid var(--b2); border-radius:var(--rads); padding:7px 14px; color:var(--mu); cursor:pointer; }

/* ABOUT */
.about-body { flex:1; padding:28px 32px; display:flex; flex-direction:column; gap:20px; overflow-y:auto; }
.about-hero { background:var(--sur); border:0.5px solid var(--b2); border-radius:var(--rad); padding:28px; display:flex; align-items:center; gap:28px; }
.about-logo-big { width:64px; height:64px; background:var(--acc); border-radius:14px; display:flex; align-items:center; justify-content:center; position:relative; overflow:hidden; flex-shrink:0; }
.about-logo-big::before { content:''; position:absolute; width:36px; height:36px; border:4px solid #0a0d12; border-radius:50%; }
.about-logo-big::after { content:''; position:absolute; width:14px; height:14px; background:#0a0d12; border-radius:50%; }
.about-name { font-family:'Fraunces',serif; font-size:30px; font-weight:300; letter-spacing:-0.5px; }
.about-name span { color:var(--acc); }
.about-tagline { font-size:13px; color:var(--mu); margin-top:4px; font-family:'DM Mono',monospace; }
.about-version { font-size:11px; font-family:'DM Mono',monospace; background:var(--acc2); color:var(--acc); border:0.5px solid rgba(0,229,160,0.25); padding:3px 10px; border-radius:20px; margin-top:8px; display:inline-block; }
.about-grid { display:grid; grid-template-columns:1fr 1fr; gap:11px; }
.about-card { background:var(--sur); border:0.5px solid var(--b2); border-radius:var(--rad); padding:18px 20px; }
.about-card-title { font-size:13px; font-weight:600; color:var(--tx); margin-bottom:12px; display:flex; align-items:center; gap:8px; }
.about-card-icon { width:20px; height:20px; border-radius:5px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
.pipeline-flow { display:flex; flex-direction:column; }
.flow-step { display:flex; align-items:center; gap:10px; padding:8px 0; }
.flow-num { width:22px; height:22px; border-radius:50%; background:var(--sur2); border:0.5px solid var(--b2); display:flex; align-items:center; justify-content:center; font-size:10px; font-family:'DM Mono',monospace; color:var(--mu); flex-shrink:0; }
.flow-num.acc { background:var(--acc2); border-color:rgba(0,229,160,0.3); color:var(--acc); }
.flow-txt { font-size:12px; color:var(--tx); flex:1; }
.flow-sub { font-size:10px; color:var(--mu); font-family:'DM Mono',monospace; }
.flow-line { width:1px; height:14px; background:var(--b2); margin-left:10px; }
.tech-grid { display:grid; grid-template-columns:1fr 1fr; gap:7px; }
.tech-item { display:flex; align-items:center; gap:8px; padding:7px 10px; background:var(--sur2); border-radius:var(--rads); }
.tech-dot { width:7px; height:7px; border-radius:50%; flex-shrink:0; }
.tech-name { font-size:11.5px; color:var(--tx); }
.tech-role { font-size:10px; color:var(--mu); font-family:'DM Mono',monospace; }
.team-list { display:flex; flex-direction:column; gap:9px; }
.team-item { display:flex; align-items:center; gap:12px; padding:10px 12px; background:var(--sur2); border-radius:var(--rads); }
.avatar { width:34px; height:34px; border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:12px; font-weight:600; flex-shrink:0; }
.tm-name { font-size:13px; color:var(--tx); font-weight:500; }
.tm-id { font-size:11px; color:var(--mu); font-family:'DM Mono',monospace; margin-top:1px; }
.tm-role { margin-left:auto; font-size:10px; color:var(--acc); font-family:'DM Mono',monospace; background:var(--acc2); padding:2px 8px; border-radius:20px; }
.guide-card { background:rgba(0,229,160,0.04); border:0.5px solid rgba(0,229,160,0.2); border-radius:var(--rad); padding:16px 18px; display:flex; align-items:center; gap:16px; }
.guide-av { width:44px; height:44px; border-radius:50%; background:rgba(0,229,160,0.15); border:0.5px solid rgba(0,229,160,0.3); display:flex; align-items:center; justify-content:center; font-size:14px; font-weight:600; color:var(--acc); flex-shrink:0; }
.guide-name { font-size:14px; font-weight:600; color:var(--tx); }
.guide-sub { font-size:12px; color:var(--mu); margin-top:2px; }
.guide-badge { margin-left:auto; font-size:10px; font-family:'DM Mono',monospace; color:var(--acc); background:var(--acc2); border:0.5px solid rgba(0,229,160,0.25); padding:4px 10px; border-radius:var(--rads); }
.metrics-row { display:grid; grid-template-columns:repeat(4,1fr); gap:9px; }
.mcard { background:var(--sur); border:0.5px solid var(--b2); border-radius:var(--rad); padding:13px 14px; text-align:center; }
.mcard-val { font-size:20px; font-weight:700; margin-bottom:3px; }
.mcard-lbl { font-size:10px; color:var(--mu); font-family:'DM Mono',monospace; text-transform:uppercase; letter-spacing:0.7px; }

/* Spinners / loading */
.spin { display:inline-block; width:12px; height:12px; border:2px solid rgba(0,229,160,0.2); border-top-color:var(--acc); border-radius:50%; animation:spin 0.7s linear infinite; }
@keyframes spin { to { transform:rotate(360deg); } }
.loading-row { display:flex; align-items:center; justify-content:center; gap:8px; padding:20px; font-size:12px; color:var(--mu); font-family:'DM Mono',monospace; }
.error-row { font-size:12px; color:var(--red); font-family:'DM Mono',monospace; padding:12px 16px; background:rgba(255,69,69,0.06); border-radius:var(--rads); border:0.5px solid rgba(255,69,69,0.2); }
.ingest-btn { font-size:12px; font-family:'DM Mono',monospace; background:rgba(0,229,160,0.1); border:0.5px solid rgba(0,229,160,0.3); border-radius:var(--rads); padding:7px 14px; color:var(--acc); cursor:pointer; transition:all 0.15s; }
.ingest-btn:hover { background:rgba(0,229,160,0.2); }
.ingest-btn:disabled { opacity:0.5; cursor:not-allowed; }
`;

// ─── HELPERS ───────────────────────────────────────────────────────────────
function timeAgo(dateStr) {
  if (!dateStr) return "–";
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr;
  const sec = Math.floor((Date.now() - d) / 1000);
  if (sec < 60) return "just now";
  if (sec < 3600) return `${Math.floor(sec / 60)}m ago`;
  if (sec < 86400) return `${Math.floor(sec / 3600)}h ago`;
  return `${Math.floor(sec / 86400)}d ago`;
}

function verdictClass(v) {
  if (!v) return "vu";
  const up = v.toString().toUpperCase();
  if (up === "FAKE" || up === "FALSE") return "vf";
  if (up === "REAL" || up === "TRUE") return "vt";
  return "vu";
}

function verdictLabel(v) {
  if (!v) return "UNVERF.";
  const up = v.toString().toUpperCase();
  if (up === "FAKE" || up === "FALSE") return "FAKE";
  if (up === "REAL" || up === "TRUE") return "REAL";
  return "UNVERF.";
}

function colorClass(v) {
  const lbl = verdictLabel(v);
  if (lbl === "FAKE") return "red";
  if (lbl === "REAL") return "grn";
  return "amb";
}

// ─── API HOOKS ─────────────────────────────────────────────────────────────
function useFetch(url, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const reload = useCallback(async () => {
    if (!url) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setData(await res.json());
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [url]);
  useEffect(() => {
    reload();
  }, [reload, ...deps]);
  return { data, loading, error, reload };
}

// ─── SVG ICONS ─────────────────────────────────────────────────────────────
const IconCheck = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M5 8l2 2 4-4"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);
const IconGrid = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
    <rect
      x="2"
      y="2"
      width="5"
      height="5"
      rx="1"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <rect
      x="9"
      y="2"
      width="5"
      height="5"
      rx="1"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <rect
      x="2"
      y="9"
      width="5"
      height="5"
      rx="1"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <rect
      x="9"
      y="9"
      width="5"
      height="5"
      rx="1"
      stroke="currentColor"
      strokeWidth="1.2"
    />
  </svg>
);
const IconClock = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M8 5v3l2 1.5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);
const IconInfo = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
    <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
    <path
      d="M8 7v4M8 5.5v.5"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);
const IconDB = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
    <path
      d="M2 12V4l6-2 6 2v8"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
    <rect
      x="5.5"
      y="8"
      width="5"
      height="4"
      rx="0.5"
      stroke="currentColor"
      strokeWidth="1.2"
    />
  </svg>
);
const IconChart = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
    <path
      d="M2 13l3-4 3 2 3-5 3 2"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
const IconAnalyze = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
    <circle cx="6.5" cy="6.5" r="5.5" stroke="#071a12" strokeWidth="1.5" />
    <circle cx="6.5" cy="6.5" r="2" fill="#071a12" />
  </svg>
);

function VerifyPage({ sessionId, recentVerifications, onNewVerification }) {
  const [input, setInput] = useState(
    "Scientists at MIT claim that drinking coffee reverses aging by 20 years, according to a new study published last week.",
  );
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [confWidth, setConfWidth] = useState(0);

  const runAnalysis = async () => {
    if (!input.trim() || loading) return;
    setLoading(true);
    setError(null);
    setResult(null);
    setConfWidth(0);

    try {
      const res = await fetch(endpoints.chat(sessionId), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: "madhur3", message: input }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json(); // ChatMessage
      const verification = data.verification; // VerifyResponse

      if (!verification) throw new Error("No verification data returned.");

      setResult(verification);
      onNewVerification(verification, input);

      // Animate confidence bar
      setTimeout(() => {
        const prob =
          verification.verdict === "TRUE"
            ? verification.true_probability
            : verification.fake_probability;
        setConfWidth(prob ?? 0);
      }, 60);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  // Derive display values from VerifyResponse
  const verdict = result?.verdict ?? null; // "TRUE" | "FALSE" | "UNVERIFIED"
  const col = verdict ? colorClass(verdict) : "red";
  const vLabel = verdict ? verdictLabel(verdict) : "FAKE";
  const vClass = verdict ? verdictClass(verdict) : "vf";
  const conf =
    verdict === "TRUE"
      ? (result?.true_probability ?? 0)
      : (result?.fake_probability ?? 0);
  const citations = result?.citations ?? [];
  const reasoning = result?.reasoning ?? "No reasoning returned.";

  return (
    <div className="page show">
      <div className="hero">
        <div className="hero-chip">// claim verification engine</div>
        <div className="hero-title">
          Is this news <em>real</em>?<br />
          Let's find out.
        </div>
        <div className="input-wrap">
          <textarea
            className="ta"
            rows={3}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Paste a news headline, article excerpt, or claim to verify..."
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) runAnalysis();
            }}
          />
          <div className="input-foot">
            <div className="tags">
              <button className="tag on">RAG verify</button>
              <button className="tag on">LLM classify</button>
            </div>
            <button
              className="analyze-btn"
              onClick={runAnalysis}
              disabled={loading}
            >
              {loading ? <span className="spin" /> : <IconAnalyze />}
              {loading ? "Analyzing..." : "Analyze"}
            </button>
          </div>
        </div>
        {error && (
          <div className="error-row" style={{ marginTop: 12 }}>
            API error: {error} — check backend is running on port 8080.
          </div>
        )}
      </div>

      <div className="results">
        {/* Result card */}
        {result ? (
          <div className="vcard">
            <div className="vcard-head">
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div className={`vpill ${vClass}`}>{vLabel}</div>
                <div className="vclaim">
                  {input.length > 50 ? input.slice(0, 50) + "..." : input}
                </div>
              </div>
              <div className="vtime">just now · LLM + RAG</div>
            </div>

            <div className="conf-row">
              <div className="conf-lbl">
                {verdict === "TRUE" ? "True Probability" : "Fake Probability"}
              </div>
              <div className="conf-track">
                <div
                  className={`conf-fill cf-${col}`}
                  style={{ width: `${confWidth}%` }}
                />
              </div>
              <div className={`conf-num sv-${col}`}>{conf}%</div>
            </div>

            <div className="reasoning-sec">
              <div className="sec-lbl">LLM Reasoning</div>
              <div className={`reasoning-txt${col === "grn" ? " rt" : ""}`}>
                {reasoning}
              </div>
            </div>

            {citations.length > 0 && (
              <div className="cits">
                <div className="sec-lbl">
                  Retrieved Evidence (Top-{citations.length})
                </div>
                <div className="cit-list">
                  {citations.map((url, i) => (
                    <div
                      key={i}
                      className="cit"
                      onClick={() => window.open(url, "_blank")}
                    >
                      <div className="cit-dot" />
                      <div className="cit-url">{url}</div>
                      <div className="cit-src">
                        {(() => {
                          try {
                            return new URL(url).hostname.replace("www.", "");
                          } catch {
                            return "source";
                          }
                        })()}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Placeholder card */
          !loading && (
            <div className="vcard">
              <div className="vcard-head">
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div className="vpill vf">FAKE</div>
                  <div className="vclaim">
                    Scientists at MIT claim that drinking coffee reverses...
                  </div>
                </div>
                <div className="vtime">example result · LLM + RAG</div>
              </div>
              <div className="conf-row">
                <div className="conf-lbl">Fake Probability</div>
                <div className="conf-track">
                  <div className="conf-fill cf-red" style={{ width: "87%" }} />
                </div>
                <div className="conf-num sv-red">87%</div>
              </div>
              <div className="reasoning-sec">
                <div className="sec-lbl">LLM Reasoning</div>
                <div className="reasoning-txt">
                  Submit a claim above to see AI-powered verdict, probability
                  score, and RAG-retrieved evidence citations.
                </div>
              </div>
            </div>
          )
        )}

        {/* Stats row */}
        <div className="stats-row">
          <div className="stat">
            <div className="stat-lbl">Last Verdict</div>
            <div className={`stat-val sv-${result ? col : "mu"}`}>
              {result ? (vLabel === "UNVERIFIED" ? "UNVERF." : vLabel) : "—"}
            </div>
            <div className="stat-sub">
              {result ? `${conf}% probability` : "no analysis yet"}
            </div>
          </div>
          <div className="stat">
            <div className="stat-lbl">Pipeline</div>
            <div className="stat-val sv-amb">RAG</div>
            <div className="stat-sub">MongoDB vector store</div>
          </div>
          <div className="stat">
            <div className="stat-lbl">Session ID</div>
            <div className="stat-val" style={{ fontSize: 13, paddingTop: 4 }}>
              {sessionId}
            </div>
            <div className="stat-sub">active session</div>
          </div>
        </div>

        {/* Recent verifications */}
        <div className="hcard">
          <div className="hcard-head">
            <div className="hcard-title">Recent Verifications</div>
          </div>
          {recentVerifications.length === 0 ? (
            <div className="news-empty">No verifications yet this session.</div>
          ) : (
            recentVerifications.slice(0, 5).map((item, i) => (
              <div key={i} className="hrow">
                <div className={`hverd ${verdictClass(item.verdict)}`}>
                  {verdictLabel(item.verdict)}
                </div>
                <div className="hclaim">{item.claim}</div>
                <div className={`hconf sv-${colorClass(item.verdict)}`}>
                  {item.verdict === "TRUE"
                    ? item.true_probability
                    : item.fake_probability}
                  %
                </div>
                <div className="htime">{timeAgo(item.timestamp)}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD PAGE ────────────────────────────────────────────────────────
function DashboardPage({ onIngest }) {
  const {
    data: newsData,
    loading: newsLoading,
    error: newsError,
    reload: reloadNews,
  } = useFetch(endpoints.news());
  const { data: statsData, loading: statsLoading } = useFetch(
    endpoints.newsStats(),
  );
  const [ingesting, setIngesting] = useState(false);
  const [ingestMsg, setIngestMsg] = useState(null);

  const news = Array.isArray(newsData)
    ? newsData
    : (newsData?.articles ?? newsData?.data ?? []);
  const totalArticles = statsData?.total ?? news.length;
  const now = new Date();
  const dateStr =
    now.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }) +
    " · " +
    now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

  const handleIngest = async () => {
    setIngesting(true);
    setIngestMsg(null);
    try {
      const res = await fetch(endpoints.ingest(), { method: "POST" });
      const txt = await res.text();
      setIngestMsg(txt || "Ingestion triggered successfully.");
      setTimeout(() => reloadNews(), 2000);
    } catch (e) {
      setIngestMsg("Error: " + e.message);
    } finally {
      setIngesting(false);
    }
  };

  return (
    <div className="page show">
      <div className="dash-body">
        <div className="dash-header">
          <div>
            <div className="dash-title">System Dashboard</div>
            <div className="dash-sub">
              Live pipeline status & MongoDB news feed
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div className="dash-date">{dateStr}</div>
            <button
              className="ingest-btn"
              onClick={handleIngest}
              disabled={ingesting}
            >
              {ingesting ? (
                <>
                  <span className="spin" style={{ marginRight: 6 }} />
                  Ingesting...
                </>
              ) : (
                "⬇ Trigger Ingest"
              )}
            </button>
          </div>
        </div>

        {ingestMsg && (
          <div
            className={`error-row`}
            style={{
              color: "var(--acc)",
              background: "rgba(0,229,160,0.06)",
              borderColor: "rgba(0,229,160,0.2)",
            }}
          >
            {ingestMsg}
          </div>
        )}

        <div className="kpi-grid">
          <div className="kpi">
            <div className="kpi-lbl">Articles Indexed</div>
            <div className="kpi-val sv-blu">
              {statsLoading ? "…" : totalArticles.toLocaleString()}
            </div>
            <div className="kpi-delta up">MongoDB vector store</div>
          </div>
          <div className="kpi">
            <div className="kpi-lbl">BERT F1-Score</div>
            <div className="kpi-val sv-grn">96.6%</div>
            <div className="kpi-delta up">fine-tuned model</div>
          </div>
          <div className="kpi">
            <div className="kpi-lbl">Sources</div>
            <div className="kpi-val sv-amb">
              {statsLoading
                ? "…"
                : (
                    statsData?.sources ??
                    new Set(news.map((n) => n.source?.name)).size
                  ).toLocaleString()}
            </div>
            <div className="kpi-delta up">distinct news sources</div>
          </div>
          <div className="kpi">
            <div className="kpi-lbl">Avg Response</div>
            <div className="kpi-val" style={{ color: "var(--tx)" }}>
              1.9s
            </div>
            <div className="kpi-delta up">RAG + LLM pipeline</div>
          </div>
        </div>

        <div className="dash-mid">
          {/* News from MongoDB */}
          <div className="dash-card">
            <div
              className="dc-title"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span>📰 News Articles (MongoDB)</span>
              <button className="export-btn" onClick={reloadNews}>
                ↻ Refresh
              </button>
            </div>
            {newsLoading && (
              <div className="loading-row">
                <span className="spin" />
                Loading articles…
              </div>
            )}
            {newsError && (
              <div className="error-row">
                Could not fetch news: {newsError}
                <br />
                <span style={{ opacity: 0.7 }}>
                  Ensure backend is running at {API_BASE}
                </span>
              </div>
            )}
            {!newsLoading && !newsError && (
              <div className="news-grid">
                {news.length === 0 ? (
                  <div className="news-empty">
                    No articles in database yet.
                    <br />
                    Trigger an ingest to populate.
                  </div>
                ) : (
                  news.slice(0, 8).map((article, i) => (
                    <div
                      key={article._id ?? article.id ?? i}
                      className="news-item"
                      onClick={() =>
                        article.url && window.open(article.url, "_blank")
                      }
                    >
                      <div className="news-source">
                        {article.source?.name ??
                          article.sourceName ??
                          article.source ??
                          "–"}
                      </div>
                      <div className="news-title">
                        {article.title ?? "Untitled"}
                      </div>
                      <div className="news-date">
                        {timeAgo(
                          article.publishedAt ??
                            article.createdAt ??
                            article.date,
                        )}
                      </div>
                    </div>
                  ))
                )}
                {news.length > 8 && (
                  <div
                    style={{
                      padding: "10px 0",
                      textAlign: "center",
                      fontSize: 11,
                      color: "var(--mu)",
                      fontFamily: "'DM Mono',monospace",
                    }}
                  >
                    +{news.length - 8} more articles in DB
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Pipeline health */}
          <div className="dash-card">
            <div className="dc-title">Pipeline health</div>
            <div className="pipeline-steps">
              <div className="p-step">
                <div className="p-dot p-ok" />
                <div className="p-name">News API Ingestion</div>
                <div className="p-stat">Live</div>
              </div>
              <div className="p-step">
                <div className={`p-dot ${newsError ? "p-err" : "p-ok"}`} />
                <div className="p-name">MongoDB Vector Store</div>
                <div className="p-stat">
                  {newsLoading ? "…" : `${totalArticles} docs`}
                </div>
              </div>
              <div className="p-step">
                <div className="p-dot p-ok" />
                <div className="p-name">BERT Classifier</div>
                <div className="p-stat">96.6% F1</div>
              </div>
              <div className="p-step">
                <div className="p-dot p-ok" />
                <div className="p-name">RAG Retrieval</div>
                <div className="p-stat">Top-K=5</div>
              </div>
              <div className="p-step">
                <div className="p-dot p-warn" />
                <div className="p-name">LLM Reasoning</div>
                <div className="p-stat">~1.4s avg</div>
              </div>
              <div className="p-step">
                <div className="p-dot p-ok" />
                <div className="p-name">Spring Boot API</div>
                <div className="p-stat">:8080</div>
              </div>
            </div>
          </div>
        </div>

        <div className="dash-bot">
          <div className="dash-card">
            <div className="dc-title">Classifier leaderboard</div>
            <table className="model-table">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>Type</th>
                  <th>Accuracy</th>
                  <th>F1</th>
                </tr>
              </thead>
              <tbody>
                <tr className="sel">
                  <td>BERT</td>
                  <td>Transformer</td>
                  <td>96.8%</td>
                  <td>96.6%</td>
                </tr>
                <tr>
                  <td>LSTM</td>
                  <td>Deep Learning</td>
                  <td>93.1%</td>
                  <td>93.0%</td>
                </tr>
                <tr>
                  <td>SVM</td>
                  <td>Classical ML</td>
                  <td>92.5%</td>
                  <td>92.5%</td>
                </tr>
                <tr>
                  <td>CNN</td>
                  <td>Deep Learning</td>
                  <td>91.8%</td>
                  <td>91.8%</td>
                </tr>
                <tr>
                  <td>Random Forest</td>
                  <td>Classical ML</td>
                  <td>91.4%</td>
                  <td>91.4%</td>
                </tr>
                <tr>
                  <td>Logistic Reg.</td>
                  <td>Classical ML</td>
                  <td>91.2%</td>
                  <td>91.2%</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="dash-card">
            <div className="dc-title">Recent DB Articles</div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {newsLoading ? (
                <div className="loading-row">
                  <span className="spin" />
                  Loading…
                </div>
              ) : (
                news.slice(0, 5).map((article, i) => (
                  <div key={i} className="feed-item">
                    <div
                      className="feed-pill"
                      style={{
                        background: "rgba(74,158,255,0.15)",
                        color: "var(--blu)",
                      }}
                    >
                      NEWS
                    </div>
                    <div className="feed-text">
                      {(article.title ?? "").slice(0, 60)}
                      {(article.title ?? "").length > 60 ? "…" : ""}
                    </div>
                    <div className="feed-time">
                      {timeAgo(article.publishedAt ?? article.createdAt)}
                    </div>
                  </div>
                ))
              )}
              {news.length === 0 && !newsLoading && (
                <div className="news-empty">No articles yet.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── HISTORY PAGE ──────────────────────────────────────────────────────────
function HistoryPage({ sessionId, recentVerifications }) {
  const {
    data: histData,
    loading,
    error,
  } = useFetch(endpoints.history(sessionId));
  const [search, setSearch] = useState("");
  const [activeFilters, setActiveFilters] = useState(
    new Set(["FAKE", "REAL", "UNVERIFIED"]),
  );

  const allItems = [
    ...(Array.isArray(histData) ? histData : []),
    ...recentVerifications,
  ];

  const filtered = allItems.filter((item) => {
    const lbl = verdictLabel(item.verdict);
    if (!activeFilters.has(lbl)) return false;
    if (
      search &&
      !(item.claim ?? item.message ?? item.content ?? "")
        .toLowerCase()
        .includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  const fakeCount = allItems.filter(
    (i) => verdictLabel(i.verdict) === "FAKE",
  ).length;
  const realCount = allItems.filter(
    (i) => verdictLabel(i.verdict) === "REAL",
  ).length;
  const unverifCount = allItems.filter(
    (i) => verdictLabel(i.verdict) === "UNVERF.",
  ).length;

  const toggleFilter = (v) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      next.has(v) ? next.delete(v) : next.add(v);
      return next;
    });
  };

  return (
    <div className="page show">
      <div className="hist-body">
        <div className="dash-header">
          <div>
            <div className="dash-title">Verification History</div>
            <div className="dash-sub">
              All past checks with verdicts, scores and timestamps
            </div>
          </div>
          <button
            className="export-btn"
            onClick={() => {
              const csv = [
                "Verdict,Claim,Confidence,Time",
                ...filtered.map(
                  (i) =>
                    `${verdictLabel(i.verdict)},"${(i.claim ?? i.message ?? "").replace(/"/g, '""')}",${i.confidence ?? "–"},${i.timestamp ?? "–"}`,
                ),
              ].join("\n");
              const a = document.createElement("a");
              a.href = "data:text/csv," + encodeURIComponent(csv);
              a.download = "factoscope_history.csv";
              a.click();
            }}
          >
            Export CSV
          </button>
        </div>

        <div className="hist-summary">
          <div className="hs-card">
            <div
              className="hs-icon"
              style={{ background: "rgba(255,69,69,0.12)" }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle
                  cx="9"
                  cy="9"
                  r="7"
                  stroke="#ff4545"
                  strokeWidth="1.5"
                />
                <path
                  d="M6 9l2 2 4-4"
                  stroke="#ff4545"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <div className="hs-num sv-red">{fakeCount}</div>
              <div className="hs-lbl">Fake detected</div>
            </div>
          </div>
          <div className="hs-card">
            <div
              className="hs-icon"
              style={{ background: "rgba(0,229,160,0.12)" }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle
                  cx="9"
                  cy="9"
                  r="7"
                  stroke="#00e5a0"
                  strokeWidth="1.5"
                />
                <path
                  d="M6 9l2 2 4-4"
                  stroke="#00e5a0"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <div className="hs-num sv-grn">{realCount}</div>
              <div className="hs-lbl">Confirmed real</div>
            </div>
          </div>
          <div className="hs-card">
            <div
              className="hs-icon"
              style={{ background: "rgba(245,166,35,0.12)" }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <circle
                  cx="9"
                  cy="9"
                  r="7"
                  stroke="#f5a623"
                  strokeWidth="1.5"
                />
                <path
                  d="M9 6v4M9 12v.5"
                  stroke="#f5a623"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div>
              <div className="hs-num sv-amb">{unverifCount}</div>
              <div className="hs-lbl">Unverified</div>
            </div>
          </div>
        </div>

        <div className="hist-toolbar">
          <input
            className="hist-search-inp"
            type="text"
            placeholder="Search claims..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {["FAKE", "REAL", "UNVERIFIED"].map((v) => (
            <button
              key={v}
              className={`filter-btn${activeFilters.has(v) ? " on" : ""}`}
              onClick={() => toggleFilter(v)}
            >
              {v}
            </button>
          ))}
        </div>

        <div className="hist-table-wrap">
          <div className="hist-th">
            <div className="hist-th-cell">Verdict</div>
            <div className="hist-th-cell">Claim</div>
            <div className="hist-th-cell">Confidence</div>
            <div className="hist-th-cell">Time</div>
          </div>
          {loading && (
            <div className="loading-row">
              <span className="spin" />
              Loading history…
            </div>
          )}
          {error && (
            <div className="error-row" style={{ margin: 12 }}>
              Could not fetch history: {error}
            </div>
          )}
          {!loading && filtered.length === 0 && (
            <div className="news-empty">
              No verifications match your filters.
            </div>
          )}
          {filtered.map((item, i) => {
            const lbl = verdictLabel(item.verdict);
            const vc = verdictClass(item.verdict);
            const col = colorClass(item.verdict);
            return (
              <div key={i} className="hist-tr">
                <div className="hist-td">
                  <span className={`hverd ${vc}`}>
                    {lbl === "UNVERIFIED" ? "UNVERF." : lbl}
                  </span>
                </div>
                <div className="hist-td claim">
                  {item.claim ?? item.message ?? item.content ?? "–"}
                </div>
                <div className={`hist-td mono sv-${col}`}>
                  {item.confidence ?? "–"}
                  {item.confidence ? "%" : ""}
                </div>
                <div className="hist-td mono">
                  {timeAgo(item.timestamp ?? item.createdAt)}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── ABOUT PAGE ────────────────────────────────────────────────────────────
function AboutPage() {
  return (
    <div className="page show">
      <div className="about-body">
        <div className="about-hero">
          <div className="about-logo-big" />
          <div>
            <div className="about-name">
              Facto<span>Scope</span>
            </div>
            <div className="about-tagline">
              // AI-powered fake news detection & verification system
            </div>
          </div>
        </div>

        <div className="metrics-row">
          <div className="mcard">
            <div className="mcard-val sv-grn">96.6%</div>
            <div className="mcard-lbl">BERT F1-Score</div>
          </div>
          <div className="mcard">
            <div className="mcard-val sv-blu">MongoDB</div>
            <div className="mcard-lbl">Vector Store</div>
          </div>
          <div className="mcard">
            <div className="mcard-val sv-amb">1.9s</div>
            <div className="mcard-lbl">Avg Response</div>
          </div>
          <div className="mcard">
            <div className="mcard-val sv-red">60%</div>
            <div className="mcard-lbl">Fake Detection Rate</div>
          </div>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <div className="about-card-title">
              <div
                className="about-card-icon"
                style={{ background: "rgba(0,229,160,0.12)" }}
              >
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <circle
                    cx="6"
                    cy="6"
                    r="5"
                    stroke="#00e5a0"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M4 6l1.5 1.5 3-3"
                    stroke="#00e5a0"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              End-to-end pipeline
            </div>
            <div className="pipeline-flow">
              {[
                ["1", "User submits claim", "Text input via React UI"],
                ["2", "Intent classification", "Chat vs. verification routing"],
                [
                  "3",
                  "BERT classification",
                  "96.6% F1 — fake/real prediction",
                  true,
                ],
                [
                  "4",
                  "RAG retrieval",
                  "Top-K articles via cosine similarity",
                  true,
                ],
                [
                  "5",
                  "LLM reasoning",
                  "Evidence-grounded verdict + citations",
                  true,
                ],
              ].map(([num, txt, sub, acc], i, arr) => (
                <div key={num}>
                  <div className="flow-step">
                    <div className={`flow-num${acc ? " acc" : ""}`}>{num}</div>
                    <div>
                      <div className="flow-txt">{txt}</div>
                      <div className="flow-sub">{sub}</div>
                    </div>
                  </div>
                  {i < arr.length - 1 && <div className="flow-line" />}
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
            <div className="about-card">
              <div className="about-card-title">
                <div
                  className="about-card-icon"
                  style={{ background: "rgba(74,158,255,0.12)" }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <rect
                      x="1"
                      y="1"
                      width="10"
                      height="10"
                      rx="2"
                      stroke="#4a9eff"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M4 6h4M6 4v4"
                      stroke="#4a9eff"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                Tech stack
              </div>
              <div className="tech-grid">
                {[
                  ["BERT", "#00e5a0", "Classifier"],
                  ["MongoDB", "#4a9eff", "Vector Store"],
                  ["Ollama", "#f5a623", "Embeddings"],
                  ["Spring Boot", "#00e5a0", "Java API"],
                  ["News API", "#ff4545", "Data Source"],
                  ["HuggingFace", "#7a8499", "Transformers"],
                  ["React.js", "#4a9eff", "Frontend"],
                  ["FastAPI", "#00e5a0", "ML Layer"],
                ].map(([name, col, role]) => (
                  <div key={name} className="tech-item">
                    <div className="tech-dot" style={{ background: col }} />
                    <div>
                      <div className="tech-name">{name}</div>
                      <div className="tech-role">{role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-card">
              <div className="about-card-title">
                <div
                  className="about-card-icon"
                  style={{ background: "rgba(245,166,35,0.12)" }}
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <circle
                      cx="6"
                      cy="4"
                      r="2.5"
                      stroke="#f5a623"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M1 11c0-2.76 2.24-5 5-5s5 2.24 5 5"
                      stroke="#f5a623"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                Mentor
              </div>
              <div className="guide-card" style={{ padding: "12px 14px" }}>
                <div className="guide-av">RK</div>
                <div>
                  <div className="guide-name">Dr. Rohitesh Kumar</div>
                  <div className="guide-sub">Data Science Cluster, SoCS</div>
                </div>
                <div className="guide-badge">Mentor</div>
              </div>
            </div>
          </div>
        </div>

        <div className="about-card">
          <div className="about-card-title">
            <div
              className="about-card-icon"
              style={{ background: "rgba(0,229,160,0.12)" }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <circle
                  cx="4"
                  cy="4"
                  r="2"
                  stroke="#00e5a0"
                  strokeWidth="1.2"
                />
                <circle
                  cx="8"
                  cy="4"
                  r="2"
                  stroke="#00e5a0"
                  strokeWidth="1.2"
                />
                <circle
                  cx="4"
                  cy="8"
                  r="2"
                  stroke="#00e5a0"
                  strokeWidth="1.2"
                />
                <circle
                  cx="8"
                  cy="8"
                  r="2"
                  stroke="#00e5a0"
                  strokeWidth="1.2"
                />
              </svg>
            </div>
            Team
          </div>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}
          >
            {[
              [
                "SK",
                "Sonakshi Kundu",
                "rgba(0,229,160,0.15)",
                "var(--acc)",
                null,
              ],
              ["RN", "Rohan Negi", "rgba(74,158,255,0.15)", "var(--blu)", null],
              [
                "MS",
                "Madhur Shrivastav",
                "rgba(245,166,35,0.15)",
                "var(--amb)",
                null,
              ],
              [
                "MB",
                "Mahi Bhardwaj",
                "rgba(255,69,69,0.15)",
                "var(--red)",
                null,
              ],
            ].map(([init, name, bg, col, role]) => (
              <div key={name} className="team-item">
                <div className="avatar" style={{ background: bg, color: col }}>
                  {init}
                </div>
                <div>
                  <div className="tm-name">{name}</div>
                </div>
                {role && <div className="tm-role">{role}</div>}
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: "center", padding: "8px 0 4px" }}>
          <div
            style={{
              fontSize: 11,
              color: "var(--mu2)",
              fontFamily: "'DM Mono',monospace",
            }}
          >
            FactoScope · 2026
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ROOT APP ──────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("verify");
  const [sessionId] = useState(1);
  const [recentVerifications, setRecentVerifications] = useState([]);

  const handleNewVerification = useCallback((result, claim) => {
    setRecentVerifications((prev) =>
      [
        {
          ...result,
          claim,
          timestamp: new Date().toISOString(),
        },
        ...prev,
      ].slice(0, 50),
    );
  }, []);

  const goPage = (p) => setPage(p);

  return (
    <>
      <style>{styles}</style>
      <div>
        <nav className="nav">
          <div className="logo" onClick={() => goPage("verify")}>
            <div className="logo-mark" />
            <span className="logo-name">
              Facto<span>Scope</span>
            </span>
          </div>
          <div className="nav-links">
            {["verify", "dashboard", "history", "about"].map((p) => (
              <button
                key={p}
                className={`nl${page === p ? " active" : ""}`}
                onClick={() => goPage(p)}
              >
                {p.charAt(0).toUpperCase() + p.slice(1)}
              </button>
            ))}
          </div>
          <button className="nav-cta">API Access</button>
        </nav>

        <div className="main">
          <aside className="sidebar">
            <div className="sb-sec">Workspace</div>
            <button
              className={`sb-item${page === "verify" ? " active" : ""}`}
              onClick={() => goPage("verify")}
            >
              <IconCheck /> Fact Checker
            </button>
            <button
              className={`sb-item${page === "dashboard" ? " active" : ""}`}
              onClick={() => goPage("dashboard")}
            >
              <IconGrid /> Dashboard
            </button>
            <button className="sb-item">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                <rect
                  x="2"
                  y="3"
                  width="12"
                  height="10"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M5 7h6M5 9.5h4"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
              Batch Analysis
              <span className="sb-badge a">Beta</span>
            </button>
            <button className="sb-item">
              <IconDB /> RAG Knowledge Base
              <span className="sb-badge g">DB</span>
            </button>
            <button className="sb-item">
              <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
                <circle
                  cx="8"
                  cy="8"
                  r="2.5"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <path
                  d="M8 2v1.5M8 12.5V14M2 8h1.5M12.5 8H14M3.5 3.5l1 1M11.5 11.5l1 1M11.5 3.5l-1 1M3.5 11.5l1-1"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
              Models
              <span className="sb-badge g">BERT</span>
            </button>
            <div
              style={{ height: 1, background: "var(--b1)", margin: "8px 0" }}
            />
            <div className="sb-sec">Analytics</div>
            <button
              className={`sb-item${page === "dashboard" ? " active" : ""}`}
              onClick={() => goPage("dashboard")}
            >
              <IconChart /> Performance
            </button>
            <button
              className={`sb-item${page === "history" ? " active" : ""}`}
              onClick={() => goPage("history")}
            >
              <IconClock /> History
            </button>
            <button
              className={`sb-item${page === "about" ? " active" : ""}`}
              onClick={() => goPage("about")}
            >
              <IconInfo /> About
            </button>
            <div style={{ flex: 1 }} />
            <div style={{ padding: "0 18px 10px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "8px 10px",
                  background: "var(--sur2)",
                  borderRadius: "var(--rads)",
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: "var(--acc)",
                    display: "inline-block",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: 11,
                    color: "var(--mu)",
                    fontFamily: "'DM Mono',monospace",
                  }}
                >
                  Pipeline live
                </span>
              </div>
            </div>
          </aside>

          <div className="content">
            {page === "verify" && (
              <VerifyPage
                sessionId={sessionId}
                recentVerifications={recentVerifications}
                onNewVerification={handleNewVerification}
              />
            )}
            {page === "dashboard" && <DashboardPage />}
            {page === "history" && (
              <HistoryPage
                sessionId={sessionId}
                recentVerifications={recentVerifications}
              />
            )}
            {page === "about" && <AboutPage />}
          </div>
        </div>
      </div>
    </>
  );
}
