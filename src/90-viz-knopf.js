  // ---------------------------------------------------------------------------
  // Visualizer: Knopf in der Wiedergabeleiste
  // ---------------------------------------------------------------------------
  const VIZ_ICON = `<svg role="img" height="16" width="16" viewBox="0 0 16 16" fill="currentColor"><path d="M1 9h2v5H1zm3-4h2v9H4zm3-3h2v12H7zm3 5h2v7h-2zm3-3h2v10h-2z"/></svg>`;
  let vizBtn = null;
  // Prüfhaken (nur mit localStorage "playlistMixer:debug" = true): misst das gerade gezeichnete Bild.
  // Muss im selben Bild wie das Zeichnen laufen, danach ist der Puffer leer.
  function vizProbe() {
    const gl = viz.gl, W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, N = 16, px = new Uint8Array(4), lum = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      gl.readPixels(((x + 0.5) / N * W) | 0, ((y + 0.5) / N * H) | 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
      lum.push((px[0] + px[1] + px[2]) / 3);
    }
    const varOf = (a) => { const m = a.reduce((q, v) => q + v, 0) / a.length; return a.reduce((q, v) => q + (v - m) ** 2, 0) / a.length; };
    const rows = [...Array(N)].map((_, y) => lum.slice(y * N, y * N + N));
    const cols = [...Array(N)].map((_, x) => rows.map((r) => r[x]));
    const r1 = (v) => Math.round(v * 10) / 10;
    return {
      err: gl.getError(), fbo: !!viz.targets && gl.isFramebuffer(viz.targets[0].fb) && gl.isFramebuffer(viz.targets[1].fb),
      mean: r1(lum.reduce((q, v) => q + v, 0) / lum.length), varAll: r1(varOf(lum)),
      varInRows: r1(rows.reduce((q, r) => q + varOf(r), 0) / N), // 0 = waagerechte Streifen
      varInCols: r1(cols.reduce((q, c) => q + varOf(c), 0) / N), // 0 = senkrechte Streifen
      style: viz.style, theme: viz.themeKey || null, q: viz.q, w: W, h: H,
    };
  }
  if (store("debug")) window.__pmx = { viz, vizOpen, vizClose, vizSetStyle, vizApplyTrack, VIZ_STYLES, VIZ_THEMES, store,
    mix: { MIX, state, at, meanOf, loadSource, features, analyzeTracks, keepOrder, optimizeMix, trackFromItem, search, camCost, RECIPE, anchorOptions, autoAnchors, openMixer, render, planAll, planPair, pairEval, evalCand, compose, applyToExisting, writeAll, templateFor, presetName, pool, FX, LOOPS } };

  function vizToggle() {
    viz.open ? vizClose() : vizOpen();
    if (vizBtn) vizBtn.active = viz.open;
  }
  if (Spicetify.Playbar?.Button) {
    vizBtn = new Spicetify.Playbar.Button("Visualizer", VIZ_ICON, vizToggle, false, false);
    vizBtn.element?.setAttribute("aria-label", "Visualizer");
  }
  Spicetify.Player.addEventListener("songchange", () => viz.open && vizSongChange());
  window.PlaylistMixerViz = { toggle: vizToggle, state: viz };

