  // ---------------------------------------------------------------------------
  // Musikalische Bewertung
  // ---------------------------------------------------------------------------
  const KEY_NAMES = ["C", "C♯", "D", "E♭", "E", "F", "F♯", "G", "A♭", "A", "B♭", "B"];

  function keyCost(a, b) {
    if (!a.cam || !b.cam) return 1.5;
    const d = Math.min(Math.abs(a.cam.num - b.cam.num), 12 - Math.abs(a.cam.num - b.cam.num));
    if (a.cam.letter === b.cam.letter) return d === 0 ? 0 : d === 1 ? 0.5 : d === 2 ? 2 : 3 + d * 0.3;
    return d === 0 ? 0.5 : d === 1 ? 2.5 : 3.5;
  }

  function bpmDiff(a, b) {
    if (!a.bpm || !b.bpm) return { pct: 6, ratio: 1 };
    let best = { pct: Infinity, ratio: 1 };
    for (const r of [1, 2, 0.5]) {
      const pct = (Math.abs(a.bpm - b.bpm * r) / a.bpm) * 100;
      if (pct < best.pct) best = { pct, ratio: r };
    }
    return best;
  }

  // ---------------------------------------------------------------------------
  // Zustand
  // ---------------------------------------------------------------------------
  const state = {
    step: "setup", // setup | review | mix
    theme: "",
    name: "",
    count: 30,
    maxPerArtist: 3, // max. Songs pro Künstler (99 = egal)
    energyMode: "rise",
    depth: 20, // Sekunden für die Suche nach der besten Reihenfolge (180 = extrem gründlich)
    bpmMode: "fit", // fit = im Takt, wenn es passt · strict = möglichst alles im Takt
    lenPref: "long", // Vorliebe für die Übergangslänge
    mode: "new", // new | existing
    target: "keep", // keep | inplace | copy (bestehende Playlist)
    artistFilter: "all",
    suggMode: "similar",
    artistSugg: null,
    songSugg: null,
    src: null,
    ownLists: null,
    themeMix: 50, // Anteil typischer Themen-Songs in %, wenn auch Vorlagen gewählt sind
    seeds: [], // {type, uri, id, name, sub, image}
    candidates: [], // {track, score, reasons:Set, accepted}
    rejected: new Set(),
    pool: [],
    ordered: [],
    plan: [],
    busy: "",
  };

