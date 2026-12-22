// Seite "Playlist Mixer" in der linken Leiste von Spotify.
// Die eigentliche Oberfläche kommt aus der Erweiterung playlistMixer.js (window.PlaylistMixer).
function render() {
  return Spicetify.React.createElement(PlaylistMixerPage, null);
}

function PlaylistMixerPage() {
  const ref = Spicetify.React.useRef(null);
  Spicetify.React.useEffect(() => {
    let alive = true;
    let timer;
    const tryMount = () => {
      if (!alive) return;
      if (window.PlaylistMixer && ref.current) window.PlaylistMixer.mount(ref.current);
      else timer = setTimeout(tryMount, 200);
    };
    tryMount();
    return () => {
      alive = false;
      clearTimeout(timer);
      if (window.PlaylistMixer) window.PlaylistMixer.unmount();
    };
  }, []);
  return Spicetify.React.createElement("div", { ref, className: "pmx-page" });
}
