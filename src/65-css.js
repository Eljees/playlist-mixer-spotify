  // ---------------------------------------------------------------------------
  // Styles
  // ---------------------------------------------------------------------------
  const style = document.createElement("style");
  style.textContent = `
  .pmx { width:min(860px, 100%); box-sizing:border-box; overflow-x:hidden; font-size:14px; color:var(--spice-text);
    display:flex; flex-direction:column; gap:14px; }
  .pmx * { box-sizing:border-box; }
  .pmx label { font-weight:700; display:block; margin-bottom:4px; }
  .pmx input[type=text], .pmx input[type=number], .pmx select {
    width:100%; padding:8px 10px; border-radius:6px; border:1px solid var(--spice-button-disabled);
    background:var(--spice-main-elevated, #242424); color:var(--spice-text); font-size:14px; }
  .pmx .grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(170px, 1fr)); gap:12px; }
  .pmx .hint, .pmx .muted { color:var(--spice-subtext); font-size:12px; }
  .pmx .hint { margin-top:3px; }
  .pmx .ac { position:relative; }
  .pmx .drop { position:absolute; left:0; right:0; top:100%; z-index:10; margin-top:4px; border-radius:8px; max-height:300px; overflow:auto;
    background:var(--spice-main-elevated, #282828); box-shadow:0 8px 24px rgba(0,0,0,.5); }
  .pmx .drop:empty { display:none; }
  .pmx .drop h4 { margin:8px 10px 2px; font-size:11px; text-transform:uppercase; color:var(--spice-subtext); letter-spacing:.05em; }
  .pmx .res { display:flex; gap:10px; align-items:center; padding:6px 10px; cursor:pointer; }
  .pmx .res:hover, .pmx .res.sel { background:var(--spice-highlight, rgba(255,255,255,.1)); }
  .pmx .res .round { border-radius:50%; }
  .pmx .chips { display:flex; flex-wrap:wrap; gap:6px; margin-top:8px; }
  .pmx .chip { background:var(--spice-button-disabled); border-radius:999px; padding:3px 6px 3px 3px; display:flex; gap:6px; align-items:center; max-width:100%; }
  .pmx .chip img { width:22px; height:22px; border-radius:50%; object-fit:cover; }
  .pmx .chip span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .pmx .chip select.want { width:auto; min-width:0; height:auto; padding:0 2px; font-size:11px; border-radius:999px; background:transparent; color:inherit; border:1px solid var(--spice-button-disabled, #666); cursor:pointer; }
  .pmx .chip button { background:none; border:none; color:inherit; cursor:pointer; font-size:13px; padding:0 4px; }
  .pmx img.cov { width:40px; height:40px; border-radius:4px; object-fit:cover; flex:none; background:#333; }
  .pmx .btn { background:var(--spice-button, #1db954); color:var(--spice-main, #000); border:none; border-radius:999px;
    padding:9px 18px; font-weight:700; cursor:pointer; font-size:14px; white-space:nowrap; }
  .pmx .btn.sec { background:transparent; color:var(--spice-text); border:1px solid var(--spice-subtext); }
  .pmx .btn:disabled { opacity:.5; cursor:default; }
  .pmx .actions { display:flex; gap:8px; justify-content:flex-end; flex-wrap:wrap; }
  .pmx .list { display:flex; flex-direction:column; gap:2px; max-height:50vh; overflow-y:auto; overflow-x:hidden; }
  .pmx .trk { display:flex; gap:10px; align-items:center; padding:6px 8px; border-radius:6px; min-width:0; }
  .pmx .trk:hover { background:var(--spice-highlight, rgba(255,255,255,.05)); }
  .pmx .trk.off { opacity:.4; }
  .pmx .meta { flex:1; min-width:0; }
  .pmx .meta div { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .pmx .side { text-align:right; flex:none; font-size:12px; color:var(--spice-subtext); }
  .pmx .ib { background:none; border:1px solid var(--spice-button-disabled); color:var(--spice-text); border-radius:6px;
    width:30px; height:30px; cursor:pointer; flex:none; font-size:13px; padding:0; }
  .pmx .ib.yes { background:var(--spice-button, #1db954); color:var(--spice-main, #000); border-color:transparent; }
  .pmx .ib.no { background:#e2554f; color:#fff; border-color:transparent; }
  .pmx .ib:disabled { opacity:.3; cursor:default; }
  .pmx .tag { display:inline-block; font-size:11px; padding:1px 6px; border-radius:4px; background:var(--spice-button-disabled); margin:2px 4px 0 0; }
  .pmx .tr { margin:2px 0 6px 28px; padding:8px 10px; border-left:3px solid var(--q); border-radius:0 6px 6px 0;
    background:var(--spice-main-elevated, rgba(255,255,255,.04)); font-size:12.5px; display:flex; flex-direction:column; gap:6px; }
  .pmx .tr .ctl { display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
  .pmx .tr select { width:auto; padding:4px 8px; font-size:12.5px; }
  .pmx .bar { display:inline-block; width:36px; height:5px; border-radius:3px; background:var(--spice-button-disabled); vertical-align:middle; }
  .pmx .bar i { display:block; height:100%; border-radius:3px; background:var(--spice-button, #1db954); }
  .pmx .busy { padding:40px 20px; text-align:center; color:var(--spice-subtext); }
  .pmx .note { background:var(--spice-main-elevated, rgba(255,255,255,.05)); border-radius:8px; padding:10px 12px; font-size:12.5px; line-height:1.45; }
  .pmx .learn { display:flex; gap:12px; align-items:center; flex-wrap:wrap; justify-content:space-between; }
  .pmx .tabs { display:flex; gap:6px; }
  .pmx .tab { background:transparent; border:1px solid var(--spice-button-disabled); color:var(--spice-text); border-radius:999px; padding:6px 14px; cursor:pointer; font-size:13px; }
  .pmx .tab.on { background:var(--spice-text); color:var(--spice-main, #000); border-color:transparent; font-weight:700; }
  .pmx .lnk { display:flex; gap:8px; align-items:center; margin:-2px 0 -2px 34px; }
  .pmx .lb { background:none; border:1px dashed var(--spice-button-disabled); color:var(--spice-subtext); border-radius:999px; padding:1px 10px; cursor:pointer; font-size:12px; }
  .pmx .lb.on { border-style:solid; border-color:var(--spice-button, #1db954); color:var(--spice-text); }
  .pmx .trk.rm .meta { text-decoration:line-through; opacity:.45; }
  .pmx .badge { background:var(--spice-button, #1db954); color:var(--spice-main, #000); border-radius:999px; padding:0 6px; font-size:11px; margin-left:4px; }
  .pmx .achip { border:none; cursor:pointer; color:var(--spice-text); font-size:13px; }
  .pmx .achip:hover { background:var(--spice-highlight, rgba(255,255,255,.15)); }
  .pmx .achip .tag { margin:0; }
  .pmx-page { padding:24px 32px 80px; }
  .pmx-head { display:flex; gap:16px; align-items:center; margin-bottom:20px; color:var(--spice-text); }
  .pmx-head h1 { font-size:2rem; font-weight:800; margin:0; }
  .pmx-sub { color:var(--spice-subtext); font-size:14px; }
  .pmx.page { width:100%; max-width:1100px; }
  .pmx.page .list { max-height:none; }
  .pmx.page .grid { grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); }
  .pmx-bar-btn svg { display:block; }
  .pmx-top { position:relative; }
  .pmx-top[data-pmx-count]:not([data-pmx-count=""])::after { content:attr(data-pmx-count); position:absolute; top:-2px; right:-2px; min-width:16px; height:16px;
    border-radius:8px; background:var(--spice-button, #1db954); color:var(--spice-main, #000); font-size:10px; font-weight:700; line-height:16px; text-align:center; padding:0 3px; }
  .pmx-viz { position:fixed; top:0; left:0; width:100%; height:100%; z-index:100; background:#000; cursor:default; color:#f2efe9; overflow:hidden; border-radius:8px;
    font-family:"Spotify Mix","CircularSp",system-ui,sans-serif; --mono:ui-monospace,"JetBrains Mono","SF Mono",Menlo,Consolas,monospace; }
  .pmx-viz .pmx-viz-gl { position:absolute; inset:0; width:100%; height:100%; display:block; }
  .pmx-viz-grain { position:absolute; inset:-50%; pointer-events:none; opacity:.09; mix-blend-mode:overlay; animation:pmxGrain 1s steps(6) infinite;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>"); }
  @keyframes pmxGrain { 0%{transform:translate(0,0)} 20%{transform:translate(-4%,3%)} 40%{transform:translate(3%,-2%)} 60%{transform:translate(-2%,-4%)} 80%{transform:translate(4%,2%)} 100%{transform:translate(0,0)} }
  .pmx-viz-lines i { position:absolute; background:rgba(242,239,233,.07); pointer-events:none; }
  .pmx-viz-lines i:nth-child(1) { left:33.333%; top:0; bottom:0; width:1px; }
  .pmx-viz-lines i:nth-child(2) { left:66.666%; top:0; bottom:0; width:1px; }
  .pmx-viz-lines i:nth-child(3) { top:96px; left:0; right:0; height:1px; }
  .pmx-viz-lines i:nth-child(4) { display:none; } /* lief quer über Zeitangabe und Fortschrittsleiste */
  .pmx-viz-top { position:absolute; top:0; left:0; right:0; padding:30px 40px; display:grid; grid-template-columns:1fr auto 1fr; align-items:start;
    font:500 11px/1.3 var(--mono); letter-spacing:.14em; text-transform:uppercase; text-shadow:0 1px 12px rgba(0,0,0,.7); pointer-events:none;
    background:linear-gradient(rgba(0,0,0,.35), transparent); }
  .pmx-viz-brand span { display:block; }
  .pmx-viz-dim { opacity:.5; }
  .pmx-viz-scene { text-align:center; font-size:12px; }
  .pmx-viz-num { opacity:.5; margin-right:12px; }
  .pmx-viz-sname { display:inline-block; }
  .pmx-viz-sname.in { animation:pmxIn .9s cubic-bezier(.2,.8,.2,1); }
  @keyframes pmxIn { from { opacity:0; transform:translateY(8px); letter-spacing:.4em; } }
  .pmx-viz-stats { justify-self:end; display:flex; gap:24px; align-items:flex-end; }
  .pmx-viz-stats b { display:block; font-size:20px; font-weight:500; letter-spacing:.02em; margin-top:4px; font-variant-numeric:tabular-nums; }
  .pmx-viz-meter { display:flex; gap:3px; height:30px; align-items:flex-end; }
  .pmx-viz-meter i { width:3px; height:100%; background:#f2efe9; transform-origin:bottom; transform:scaleY(.05); transition:transform .05s linear; }
  .pmx-viz-lyrics { position:absolute; left:6%; right:26%; top:15%; bottom:38%; overflow:hidden; pointer-events:none; text-align:left;
    -webkit-mask-image:linear-gradient(transparent, #000 16%, #000 80%, transparent); mask-image:linear-gradient(transparent, #000 16%, #000 80%, transparent); transition:opacity .5s; }
  .pmx-viz.nolyrics .pmx-viz-lyrics { opacity:0; }
  /* weicher, dunkler Verlauf hinter den Lyrics (nur so stark wie nötig, je Stil) */
  .pmx-viz-lyshade { position:absolute; left:0; right:14%; top:8%; bottom:32%; pointer-events:none; transition:opacity .6s;
    background:radial-gradient(ellipse 85% 75% at 28% 50%, rgba(0,0,0,var(--sh,.34)), rgba(0,0,0,calc(var(--sh,.34) * .45)) 45%, transparent 78%); }
  .pmx-viz.nolyrics .pmx-viz-lyshade, .pmx-viz.dock .pmx-viz-lyshade { opacity:0; }
  .pmx-viz[data-style="lava"] { --sh:.62; } .pmx-viz[data-style="retro"] { --sh:.66; } .pmx-viz[data-style="mosaik"] { --sh:.5; }
  .pmx-viz[data-style="regen"] { --sh:.4; } .pmx-viz[data-style="glut"], .pmx-viz[data-style="feuer"] { --sh:.42; }
  .pmx-viz[data-style="lava"] .pv-lines .ly, .pmx-viz[data-style="retro"] .pv-lines .ly { text-shadow:0 2px 18px rgba(0,0,0,.7); color:rgba(242,239,233,.55); }
  .pmx-viz[data-style="lava"] .pv-lines .ly.past, .pmx-viz[data-style="retro"] .pv-lines .ly.past { color:rgba(242,239,233,.68); }
  .pmx-viz[data-style="mosaik"] .pmx-viz-lyrics { right:48%; }
  /* Hinweis auf den nächsten Titel beim Mix-Übergang */
  .pmx-viz-next { position:absolute; left:50%; top:74px; transform:translate(-50%,-16px); opacity:0; pointer-events:none; z-index:2; display:flex; align-items:center; gap:12px;
    padding:7px 20px 7px 7px; border:1px solid rgba(242,239,233,.3); border-radius:999px; background:rgba(8,8,8,.58); backdrop-filter:blur(14px);
    font:500 10px/1.35 var(--mono); letter-spacing:.14em; text-transform:uppercase; max-width:min(680px,88%);
    transition:opacity .7s, transform .9s cubic-bezier(.2,.8,.2,1); }
  .pmx-viz-next.on { opacity:1; transform:translate(-50%,0); }
  .pmx-viz-next img { width:38px; height:38px; border-radius:50%; object-fit:cover; flex:none; }
  .pmx-viz-next .pn-t { min-width:0; display:flex; flex-direction:column; gap:1px; }
  .pmx-viz-next .pn-t b { font:700 14px "Spotify Mix","CircularSp",system-ui,sans-serif; letter-spacing:0; text-transform:none; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .pmx-viz-next .pn-t span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .pmx-viz-next .pn-cd { flex:none; font-size:13px; font-variant-numeric:tabular-nums; padding-left:14px; border-left:1px solid rgba(242,239,233,.3); }
  .pmx-viz.dock .pmx-viz-next { display:none; }
  .pmx-viz-toast { position:absolute; left:50%; bottom:150px; transform:translate(-50%,10px); opacity:0; pointer-events:none; z-index:4; padding:9px 18px; border-radius:999px;
    background:rgba(8,8,8,.62); backdrop-filter:blur(12px); border:1px solid rgba(242,239,233,.28); font:500 11px var(--mono); letter-spacing:.14em; text-transform:uppercase;
    transition:opacity .3s, transform .4s cubic-bezier(.2,.8,.2,1); }
  .pmx-viz-toast.on { opacity:1; transform:translate(-50%,0); }
  .pmx-viz-help { position:absolute; inset:0; z-index:6; display:flex; align-items:center; justify-content:center; background:rgba(0,0,0,.55); backdrop-filter:blur(10px);
    opacity:0; pointer-events:none; transition:opacity .35s; }
  .pmx-viz.help .pmx-viz-help { opacity:1; pointer-events:auto; cursor:pointer; }
  .pmx-viz-help .ph-box { min-width:min(420px,86%); padding:28px 34px; border:1px solid rgba(242,239,233,.3); border-radius:18px; background:rgba(10,10,10,.7); }
  .pmx-viz-help h2 { margin:0 0 18px; font:900 34px/1 "Spotify Mix","CircularSp",system-ui,sans-serif; letter-spacing:-.03em; text-transform:uppercase; }
  .pmx-viz-help dl { display:grid; grid-template-columns:auto 1fr; gap:10px 28px; margin:0; font:500 11px var(--mono); letter-spacing:.12em; text-transform:uppercase; }
  .pmx-viz-help dt { opacity:.95; border:1px solid rgba(242,239,233,.4); border-radius:6px; padding:3px 9px; justify-self:start; }
  .pmx-viz-help dd { margin:0; align-self:center; opacity:.75; }
  .pmx-viz-coverwrap { will-change:transform; }
  @media (prefers-reduced-motion: reduce) { .pmx-viz-next, .pmx-viz-toast { transition:opacity .2s; } .pmx-viz-grain { animation:none; } }
  .pv-lines { position:absolute; left:0; right:0; top:0; transition:transform .75s cubic-bezier(.2,.8,.2,1); will-change:transform; }
  .pv-lines .ly { font-size:clamp(22px,3.7cqw,74px); font-weight:800; letter-spacing:-.025em; line-height:1.1; margin:0 0 .5em; color:rgba(242,239,233,.42);
    opacity:var(--o,.5); filter:blur(var(--b,0px)); transform-origin:left center; transform:scale(.97);
    transition:opacity .55s, filter .55s, color .45s, transform .7s cubic-bezier(.2,.8,.2,1); text-shadow:0 2px 24px rgba(0,0,0,.35); }
  .pv-lines .ly .w { display:inline-block; transform:translateY(.06em); transition:transform .5s cubic-bezier(.2,.8,.2,1), text-shadow .5s; }
  .pv-lines .ly.cur .w.on { transform:none; text-shadow:0 0 26px rgba(255,255,255,.28), 0 0 2px rgba(255,255,255,.35); }
  .pv-lines .ly:not(.cur) .w { transform:none; }
  .pv-lines .ly.cur { transform:scale(1.02); text-shadow:none; filter:drop-shadow(0 6px 30px rgba(0,0,0,.35)); }
  .pv-lines .ly.past { transform:scale(.96) translateY(-.05em); }
  .pv-lines .ly.cur .w { color:transparent; -webkit-background-clip:text; background-clip:text;
    background-image:linear-gradient(90deg, #fff calc(var(--p,0%) - 6%), rgba(242,239,233,.38) calc(var(--p,0%) + 6%)); }
  .pv-lines .ly.cur.done .w { --p:112%; }
  .pv-lines .ly.past { color:rgba(242,239,233,.55); }
  .pmx-viz.calm .pv-lines .ly { font-weight:650; letter-spacing:-.015em; }
  .pmx-viz-bottom { position:absolute; left:0; right:0; bottom:118px; padding:0 40px; display:flex; justify-content:space-between; align-items:flex-end; gap:24px;
    text-shadow:0 2px 40px rgba(0,0,0,.6); pointer-events:none; }
  .pmx-viz-titlewrap { min-width:0; flex:1; filter:drop-shadow(0 4px 26px rgba(0,0,0,.45)); }
  .pmx-viz-coverwrap { flex:none; align-self:flex-end; perspective:800px; }
  .pmx-viz-cover { display:block; width:clamp(84px,11cqw,190px); aspect-ratio:1; object-fit:cover; border-radius:6px; margin-right:6px;
    box-shadow:0 18px 50px rgba(0,0,0,.55), 0 0 0 1px rgba(242,239,233,.12); opacity:0; transform:translateY(16px) rotateX(8deg) scale(.96); }
  .pmx-viz-cover.in { animation:pmxCover 1.1s cubic-bezier(.2,.8,.2,1) forwards; }
  @keyframes pmxCover { to { opacity:1; transform:none; } }
  .pmx-viz.calm .pmx-viz-cover { opacity:.9; }
  .pmx-viz-title { margin:0; font-weight:900; line-height:.95; letter-spacing:-.04em; text-transform:uppercase; white-space:normal; text-wrap:balance; }
  .pmx-viz-title .w { text-shadow:none; display:inline-block; white-space:nowrap; overflow:hidden; vertical-align:top; padding:.08em .02em .06em 0; margin:-.08em 0 -.06em; }
  .pmx-viz-title .w span { display:inline-block; transform:translateY(110%); animation:pmxUp 1s cubic-bezier(.2,.8,.2,1) forwards; }
  .pmx-viz-title:not([data-anim="rise"]) .w { overflow:visible; }
  .pmx-viz-title[data-anim="blur"] .w span { opacity:0; filter:blur(18px); transform:scale(1.5); animation:pmxBlur 1.3s cubic-bezier(.2,.8,.2,1) forwards; }
  @keyframes pmxBlur { to { opacity:1; filter:none; transform:none; } }
  .pmx-viz-title[data-anim="wave"] .w span { opacity:0; transform:translateY(.6em) rotate(8deg); animation:pmxSet 1.1s cubic-bezier(.3,1.4,.4,1) forwards; }
  .pmx-viz-title[data-anim="split"] .w span { opacity:0; transform:translateY(-.8em); animation:pmxSet 1s cubic-bezier(.2,.8,.2,1) forwards; }
  .pmx-viz-title[data-anim="split"] .w span.odd { transform:translateY(.8em); }
  @keyframes pmxSet { to { opacity:1; transform:none; } }
  .pmx-viz-title[data-anim="drop"] .w span { opacity:0; transform:translateY(-1.6em); animation:pmxDrop 1.4s cubic-bezier(.3,0,.3,1) forwards; }
  @keyframes pmxDrop { 0% { opacity:0; transform:translateY(-1.6em) scaleY(1.25); } 55% { opacity:1; transform:translateY(.06em) scaleY(.92); } 75% { transform:translateY(-.03em); } 100% { opacity:1; transform:none; } }
  .pmx-viz-title[data-anim="flicker"] .w span { opacity:0; transform:none; animation:pmxFlick 1.7s steps(1) forwards; }
  @keyframes pmxFlick { 0% { opacity:0; } 10% { opacity:.85; text-shadow:0 0 34px rgba(255,170,90,.9); } 16% { opacity:.1; } 24% { opacity:1; } 32% { opacity:.3; } 40% { opacity:1; text-shadow:0 0 44px rgba(255,140,60,.8); } 100% { opacity:1; text-shadow:0 0 22px rgba(255,150,80,.3); } }
  .pmx-viz-title[data-anim="pulse"] .w span { opacity:0; transform:scale(.3); animation:pmxPulse 1.25s cubic-bezier(.2,1.6,.4,1) forwards; }
  @keyframes pmxPulse { 60% { opacity:1; transform:scale(1.14); } 100% { opacity:1; transform:none; } }
  .pmx-viz-title[data-anim="float"] .w span { opacity:0; transform:translateY(.5em); filter:blur(6px); animation:pmxFloat 2.1s cubic-bezier(.2,.8,.2,1) forwards; }
  @keyframes pmxFloat { to { opacity:1; transform:none; filter:none; } }
  .pmx-viz-title[data-anim="decode"] .w span { transform:none; animation:none; font-variant-numeric:tabular-nums; }
  .pmx-viz[data-style="skulptur"] .pmx-viz-lyrics { right:47%; }
  @keyframes pmxUp { to { transform:translateY(0); } }
  .pmx-viz-artist { font:500 12px var(--mono); letter-spacing:.16em; text-transform:uppercase; margin-top:16px; opacity:.85; }
  .pmx-viz-mood { display:flex; flex-direction:column; align-items:flex-end; gap:6px; font:500 11px var(--mono); letter-spacing:.14em; text-transform:uppercase; flex:none; }
  .pmx-viz-mood span { border:1px solid currentColor; border-radius:999px; padding:5px 11px; background:rgba(0,0,0,.25); backdrop-filter:blur(8px); }
  .pmx-viz-mood .acc { background:#f2efe9; color:#000; border-color:#f2efe9; }
  .pmx-viz-mood .dim { opacity:.5; border-style:dashed; }
  .pmx-hidebar [data-testid="now-playing-bar"], .pmx-hidebar .Root__now-playing-bar { display:none !important; }
  .pmx-viz-player { position:absolute; left:0; right:0; bottom:0; padding:14px 40px 18px; z-index:3;
    background:linear-gradient(transparent, rgba(0,0,0,.55) 45%); font:500 11px var(--mono); letter-spacing:.08em; }
  .pv-time { display:flex; align-items:center; gap:14px; font-variant-numeric:tabular-nums; }
  .pv-track { position:relative; flex:1; height:22px; cursor:pointer; }
  .pv-track::before { content:""; position:absolute; left:0; right:0; top:10px; height:2px; background:rgba(242,239,233,.22); border-radius:2px; }
  .pv-fill { position:absolute; left:0; right:0; top:10px; height:2px; background:#f2efe9; transform-origin:left; transform:scaleX(0); border-radius:2px; }
  .pv-knob { position:absolute; top:6px; width:10px; height:10px; margin-left:-5px; border-radius:50%; background:#f2efe9; opacity:0; transition:opacity .2s; }
  .pv-track:hover .pv-knob { opacity:1; }
  .pv-sections i { position:absolute; top:5px; width:1px; height:12px; background:#f2efe9; opacity:.55; }
  .pv-trans { position:absolute; inset:0; overflow:hidden; pointer-events:none; }
  .pv-trans i { pointer-events:auto; position:absolute; top:7px; height:8px; border-radius:4px; background:linear-gradient(90deg, rgba(242,239,233,.15), rgba(242,239,233,.55)); }
  .pv-trans i.in { background:linear-gradient(90deg, rgba(242,239,233,.55), rgba(242,239,233,.15)); }
  .pv-trans i.auto { background:repeating-linear-gradient(90deg, rgba(242,239,233,.35) 0 3px, transparent 3px 6px); }
  .pv-row { display:grid; grid-template-columns:1fr auto 1fr; align-items:center; gap:16px; margin-top:6px; }
  .pv-next { display:flex; align-items:center; gap:10px; min-width:0; cursor:pointer; opacity:.85; }
  .pv-next:hover { opacity:1; }
  .pv-nimg { width:40px; height:40px; border-radius:4px; object-fit:cover; flex:none; }
  .pv-ntext { display:flex; flex-direction:column; min-width:0; gap:2px; }
  .pv-ntext b, .pv-ntext span { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .pv-ntext b { font:700 13px "Spotify Mix","CircularSp",system-ui,sans-serif; letter-spacing:0; }
  .pv-ctl { display:flex; align-items:center; gap:14px; }
  .pv-ctl button, .pv-right button { background:none; border:none; color:#f2efe9; opacity:.75; cursor:pointer; padding:4px; display:flex; align-items:center; gap:6px; font:inherit; }
  .pv-ctl button:hover, .pv-right button:hover, .pv-ctl button.on, .pv-right button.on { opacity:1; }
  .pv-ctl button.on svg, .pv-right button.on svg { fill:#1ed760; }
  .pv-ctl button.one::after { content:"1"; font-size:9px; margin-left:-6px; color:#1ed760; }
  .pv-ctl svg, .pv-right svg { width:20px; height:20px; fill:#f2efe9; }
  .pv-ctl .pv-play { width:44px; height:44px; border-radius:50%; background:#f2efe9; justify-content:center; opacity:1; }
  .pv-ctl .pv-play svg { fill:#000; width:22px; height:22px; }
  .pv-ctl .pv-play:hover { transform:scale(1.05); }
  .pv-right { display:flex; align-items:center; justify-content:flex-end; gap:10px; }
  .pv-improve { border:1px solid rgba(242,239,233,.3) !important; border-radius:999px; padding:5px 11px 5px 8px !important; text-transform:uppercase; letter-spacing:.1em; }
  .pv-improve.off { display:none !important; }
  .pv-improve.busy { opacity:.4 !important; pointer-events:none; }
  .pv-improve svg { width:14px; height:14px; }
  .pv-vol { width:90px; accent-color:#f2efe9; cursor:pointer; }
  .pmx-viz.opts-closed .pmx-viz-ctl > :not(.pmx-viz-opt) { display:none; }
  .pmx-viz.dock .pmx-viz-player { display:none; }
  .pmx-viz-ctl { position:absolute; top:112px; right:40px; display:flex; gap:8px; flex-wrap:wrap; justify-content:flex-end; opacity:.35;
    transition:opacity .35s; pointer-events:auto; z-index:2; }
  .pmx-viz.ui .pmx-viz-ctl, .pmx-viz-ctl:hover, .pmx-viz-ctl:focus-within { opacity:1; }
  .pmx-viz-pill, .pmx-viz-sel { font:500 11px var(--mono); letter-spacing:.12em; text-transform:uppercase; color:#f2efe9; background:rgba(10,10,10,.5);
    backdrop-filter:blur(12px); border:1px solid rgba(242,239,233,.25); border-radius:999px; padding:9px 15px; cursor:pointer; }
  .pmx-viz-pill:hover, .pmx-viz-sel:hover { border-color:#f2efe9; }
  .pmx-viz-pill.on { background:#f2efe9; color:#000; }
  .pmx-viz-sel option { background:#111; color:#f2efe9; }
  .pmx-viz-ctl, .pmx-viz-ctl * { cursor:pointer; }
  .pmx-viz:not(.style3d) [data-c="scene"] { display:none; }
  .pmx-viz:fullscreen, .pmx-viz.win { border-radius:0; }
  .pmx-viz.win { z-index:9999; }
  .pmx-viz.dock [data-c="win"] { display:none; }
  .pmx-viz { container-type:size; }
  @container (max-width: 900px) {
    .pmx-viz-top { padding:22px 24px; }
    .pmx-viz-bottom { padding:0 24px; flex-direction:column; align-items:flex-start; gap:12px; }
    .pmx-viz-mood { flex-direction:row; flex-wrap:wrap; align-items:flex-start; }
    .pmx-viz-player { padding:12px 24px 14px; }
    .pv-row { grid-template-columns:auto 1fr; }
    .pv-next { display:none; }
    .pv-right { justify-content:flex-end; }
    .pv-vol { width:64px; }
    .pmx-viz-ctl { top:96px; right:24px; left:24px; justify-content:flex-start; }
    .pmx-viz-pill, .pmx-viz-sel { padding:7px 11px; font-size:10px; }
    .pmx-viz-stats { gap:14px; }
    .pmx-viz-stats b { font-size:16px; }
    .pmx-viz-lyrics { left:5%; right:5%; top:20%; bottom:42%; }
  }
  .pmx-viz .pmx-viz-gl { cursor:default; }
  .pmx-viz.dock { border-radius:0; pointer-events:none; background:transparent;
    -webkit-mask-image:linear-gradient(transparent, #000 45%); mask-image:linear-gradient(transparent, #000 45%); }
  .pmx-viz.dock .pmx-viz-top, .pmx-viz.dock .pmx-viz-bottom, .pmx-viz.dock .pmx-viz-lyrics, .pmx-viz.dock .pmx-viz-lines,
  .pmx-viz.dock .pmx-viz-grain { display:none; }
  .pmx-viz.dock .pmx-viz-ctl { top:auto; bottom:10px; right:16px; opacity:.25; pointer-events:auto; }
  .pmx-viz.dock .pmx-viz-ctl:hover { opacity:1; }
  .pmx-viz.dock .pmx-viz-ctl .pmx-viz-sel[data-c="scene"], .pmx-viz.dock .pmx-viz-ctl .pmx-viz-sel[data-c="theme"], .pmx-viz.dock [data-c="lyrics"], .pmx-viz.dock [data-c="fs"] { display:none; }
  .pmx-viz:not(.haslyrics) [data-c="sync"] { display:none; }
  .pmx-viz.calm .pmx-viz-title { opacity:.85; }
  .pmx .ib.wide { width:auto; padding:0 8px; font-size:12px; }
  .pmx-tr-btn { background:none; border:1px solid var(--spice-button-disabled, #535353); color:var(--spice-text, #fff); border-radius:999px;
    font-size:12px; line-height:18px; padding:0 6px; margin-left:6px; cursor:pointer; opacity:.75; }
  .pmx-tr-btn:hover { opacity:1; border-color:var(--spice-button, #1db954); }
  .pmx-mixall { margin-left:8px; display:inline-flex; align-items:center; gap:6px; }
  .pmx-mixall-ic svg { display:block; }
  .pmx .chk { display:flex; gap:6px; align-items:center; font-weight:400; margin:0; font-size:12.5px; }
  `;
  document.head.appendChild(style);

