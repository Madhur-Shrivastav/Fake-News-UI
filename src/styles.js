export const styles = `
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
