# Playlist Mixer — Spicetify extension

Playlist Mixer does not change Spotify's appearance. Look for it in these places:

- **Left sidebar:** the "Playlist Mixer" page has three tabs: "Neue Playlist" (new playlist), "Bestehende Playlist" (existing playlist), and "Neue Songs" (new songs).
- **Playlist pages:** the Mixer button next to Shuffle opens the playlist in the Mixer.
- **Right-click a playlist → "Playlist Mixer":** improve transitions, reorder and mix, add matching songs, or suggest new songs from the artists and stop watching them later.
- **Right-click an artist or song:** create a new playlist based on it.
- **Top-right button:** opens the Mixer. The number shows how many new songs it found.
- **Spotify's Mix view:** "Mit Mixer verbessern" (improve with Mixer), next to "Mixen" (mix), replaces all automatic transitions without changing the track order or your own transitions. The ✨ button on a transition row recalculates just that transition; click again for another version.

## Add or remove individual songs

In "Bestehende Playlist", start typing a song or artist to see results. Expand an artist to see their popular songs. Clicking a song inserts it immediately at the position with the best transitions. Only the two affected transitions are recalculated. Click ✕ twice to remove a song and recalculate the transition between its neighbors.

"Passende Songs vorschlagen" (suggest matching songs) has three modes: "Ähnlich wie die Playlist" (similar to the playlist), "Neue Künstler, gleicher Stil" (new artists, same style), and "Andere Sprachen/Länder, gleicher Stil" (other languages/countries, same style). The last mode identifies the genre, searches in other languages, and checks where the artists are from. "Andere Vorschläge" (other suggestions) shows a different set without repeating tracks.

**Music videos and transitions.** If Spotify plays the music video, the song starts at 0:00 and neither the transition nor its preview works. The Mixer temporarily turns off "Musikvideos" (music videos) under "Einstellungen → Videos und Canvas" (settings → videos and Canvas) when a mixed playlist is open or playing. It restores the setting afterward, unless you had already turned music videos off.

## Installation

You need Windows and the Spotify desktop app from spotify.com, not the Microsoft Store. Open Spotify and sign in at least once. Mixed playlists require Spotify Premium.

1. Extract the ZIP (right-click it and choose **Extract all**).
2. Double-click `Installieren.cmd` and follow the prompts. If Spicetify is missing, the script asks whether to install it. Spotify then restarts.

To remove the Mixer, run `Deinstallieren.cmd`. To restore Spotify without any Spicetify changes, run `spicetify restore`.

## Create a mixed playlist

1. Enter a "Thema" (theme), for example "herbst" (autumn), and optionally "Künstler/Songs" (artists/songs). Pick suggestions as you type.
2. Set "Mischung" (blend) between songs common in playlists for the theme and songs that fit your example artists. The artist side uses radio, top songs, related artists, and audio features for mood. On each example artist's chip, choose how many songs to include (3–20). "Max. pro Künstler" (maximum per artist) limits the other artists; "Anzahl Songs" (number of songs) sets the playlist length.
3. Review the suggestions: ▶ previews, ✓ keeps, and ✕ rejects a song. Use "Abgelehnte ersetzen" (replace rejected songs) for replacements.
4. Start the mix. It takes around 10–60 seconds depending on "Gründlichkeit" (thoroughness). The Mixer compares hundreds of options per pair using:
   - Spotify's vocal detection, to avoid overlapping voices, cutting a sentence, or starting halfway through one.
   - Spotify's beat and phrase grid, bass overlap, Camelot key, and the energy curve.
   - Transition points listeners used in their mixes for the same songs.
   - "Übergangslänge" (preferred transition length).

   The Mixer then orders the songs to improve the mix as a whole. Options include echo or reverb exits, 8-bar phrase loops, a late loop that lets the song continue first, a loop build from 16 to 2 beats, and a chorus loop over the next song's intro. Special transitions marked ✦ include a drop landing, an echo cut, a reverb exit, and separate bass/mid swaps.

   With vocal-aware volume (♪), a track that is singing alone briefly gets louder and the other quieter, where this improves the mix without overlapping voices. Plain volume fades are used when nothing else fits better.

   "Extrem gründlich" (extremely thorough) evaluates full transitions, including loops and drops, while searching for an order for three minutes. Under "Tempo (BPM)" (tempo), "Möglichst alles im Takt" (match the beat whenever possible) chooses and orders songs so that most transitions are on beat; Spotify can beat-match up to about an 8% tempo difference. You can adjust the template, length, effect, and loop for each transition. Similar tempos allow more long, beat-matched transitions.
5. Choose "Playlist mit Mix erstellen" (create a playlist with the mix). Spotify saves the transitions as "Benutzerdefiniert" (custom); you can keep editing them in the Mix editor.

## Reorder and mix an existing playlist

Open "Bestehende Playlist" and choose one of your playlists (up to 150 songs). The Mixer shows which transitions are yours, which were written by the extension, which are automatic, and which are broken.

- 📌 keeps the song in its position.
- 🔗 keeps two songs together and leaves their transition as is. Your own transitions are preselected.
- ✕ removes a song. Use search or "Passende Songs vorschlagen" to add songs.
- Under "Ergebnis" (result), "Reihenfolge behalten – nur Übergänge verbessern" (keep the order and improve transitions) replaces automatic or broken transitions; new songs go in the position with the best transition. The alternatives are "Neu sortieren und mixen" (reorder and mix) and "Neu sortiert als neue Playlist" (save the reordered result as a new playlist).
- The Mixer reads back every written transition and tries again if necessary.
- "Vorherigen Stand wiederherstellen" (restore previous state) restores the order, additions/removals, and your old transitions.

## Watch for new songs

In "Bestehende Playlist", open "Neue Songs der Künstler" (new songs from these artists). Choose "Vorschlagen" (suggest) or "Automatisch hinzufügen" (add automatically). While Spotify is running, the Mixer checks every six hours for new releases from artists in the playlist and checks whether they fit the sound. Suggestions appear in "Neue Songs"; ✓ adds a song in the position with suitable transitions.

## Get artist suggestions

When creating a playlist, open "Vorschlagen" and choose "Alle passenden" (all matching artists), "Nur neue Künstler" (only new artists), or "Aus meinem Geschmack" (based on my tastes, from followed artists and your playlists). Select an artist to add them as an example.

## Visualizer

Click the bar-chart button at the bottom right of the playback bar. The visualizer runs in the content area, leaving the playback bar, volume, and sidebar usable. "Fenster" (window) fills the Spotify window and leaves the taskbar visible; "Vollbild" (full screen) fills the display.

- Visuals respond to bass, mids, treble, beats, downbeats, vocals, song sections such as drops, and keywords and mood in the lyrics.
- Lyrics are highlighted like in Spotify. The current line is bright, upcoming lines are dimmed, and words fill in when syllable timing is available. Adjust "Lyrics-Sync" (lyric sync) in 0.1-second steps if needed.
- Colors use the mood, theme, and cover art. The theme can come from the song or playlist name, for example "herbst mix". The cover appears next to the title.
- Title animations react to the song: falling letters for rain or tears, flickering letters for fire, pulsating letters for love, decoding for night or numbers, and floating letters for sky or stars. Other songs get their own animation.
- Styles include "Chrom-Skulptur" (chrome sculpture with a song-specific shape over a reflective floor, a frequency ring, and a bass trace), Neon, Lava, "Regen am Fenster" (rain on a window, up to 4K), "Glut-Wellen" (ember waves), "Feuer" (fire), "Retro-Equalizer" (retro equalizer), and "3D-Räume" (3D rooms). "Auto" chooses based on the cover and song, subject to the style rules below.
- The visualizer's playback bar has play/pause, previous/next, shuffle, repeat, like, volume, a seek bar with song sections and mix transitions (dashes mark Spotify's automatic transitions), and "Als Nächstes" (up next; select a track to skip to it).
- "✦ Übergang" (transition) improves the transition to the next song in your own playlists. Click again for another version.
- "Optionen" (options) expands or collapses the controls for styles, modes, scenes, themes, lyrics, window, and full screen.
- Modes are "Voll" (full), "Ruhig" (calm, with slow motion, coordinated colors, and no flashes), and "Leiste unten" (a narrow band above the playback bar).

## Learn from existing transitions

"Aus Mixen lernen" (learn from mixes) reads your own and saved mixed playlists in your library. It remembers which templates, lengths, EQ/filter curves, and start points people used at different keys, tempos, and energy levels. The Mixer then bases new transitions on similar existing ones.

- Your mixes count twice. Transitions you adjust in Spotify's Mix editor after creation count three times.
- More mixed playlists in the library give the Mixer more examples. Turn on "auch öffentliche Mixe" (include public mixes) to look for more.
- After adjusting a mix in Spotify's editor, click "Aus Mixen lernen" again.

## Visualizer: newer features

- Shortly before a mix transition, "→ Nächster Titel" (next track) shows its name and a countdown. The two tracks' music, colors, and styles blend during the transition; only then does the visualizer render both.
- "Stilwechsel bei Drops" (change style at drops) is on by default and applies only to "Stil · Auto" (automatic style). The style can crossfade at a drop or chorus, no sooner than 30 seconds after the last switch.
- New options include "Cover-Mosaik" (cover art tiles that spread on beats), Lava with depth, "Glut-Wellen" in cover colors, and four Neon variants (tubes, laser grid, signs, and circles). "Neon · Auto" picks a variant for each song. Select "Chrom-Skulptur" and "3D-Räume" manually; Auto never chooses them.
- Effects include flashes at drops, sparks on downbeats in Neon, "Glut" (embers), and "Feuer", and color changes across song sections in Neon.
- Shortcuts are inactive while a text input or menu has focus: Space toggles playback, ←/→ seek back/forward 10 seconds, ↑/↓ control volume, S selects the next style, L toggles lyrics, F toggles full screen, M changes mode, ? shows shortcuts, and Esc closes.
- The cover at lower left pulses with the beat and tilts toward the cursor. The system's reduced-motion setting turns off those effects, sparks, and streaks.

## Visualizer: themes

Each theme mixes its palette with the cover colors, offers a pool of flat styles, and adds a layer of effects:

| Theme | Effects |
| --- | --- |
| "Herbst" (autumn) | Falling leaves and gusts at drops |
| "Winter" | Snow with depth blur and frost at the edges |
| "Sommer" (summer) | Sun reflections and shimmer |
| "Frühling" (spring) | Petals rise on beats |
| "Nacht" (night) | Stars, shimmer on highs, and a shooting star at drops |
| "Regen" (rain) | Rain streaks |
| "Party" | Laser fans and a strobe on downbeats |
| "Liebe" (love) | Soft bokeh hearts |
| "Chill" | Dust and bokeh |
| "Meer" (sea) | Wave lights and bubbles |
| "Stadt" (city) | Passing lights and neon bokeh |
| "Wald" (forest) | Fireflies and fog |
| "Weltraum" (space) | Nebulae, stars, and a ringed planet |
| "Wut & Feuer" (anger and fire) | Glowing sparks |
| "Retro 80er" (retro '80s) | Scanlines and a striped sun |

"Thema · Auto" (automatic theme) uses the playlist name most heavily, then the title, artist genres, album, and lyrics. The effects layer crossfades during a mix transition. Choose a theme manually to override Auto. "Thema-Effekte" (theme effects) toggles the effects layer and saves the setting.

## Visualizer: newer styles (light, signal, journey)

The style menu groups options under "Neon", "Stimmung" (mood), "Licht & Partikel" (light and particles), "Signal", "Reise" (journey), and "Experimentell" (experimental). These seven styles take inspiration from VZX Player and use separately written shaders:

| Style | Group | What you see |
| --- | --- | --- |
| "Sternwirbel" (star whirl) | Licht & Partikel | Glowing particles spiral around a bright core that blooms with the bass. |
| "Lichtsturm" (light storm) | Licht & Partikel | Streaks shoot out from the center, with flashes on strong hits. |
| "Sternennetz" (star network) | Licht & Partikel | Drifting lights connect with fine lines, and each point responds to a different frequency band. |
| "Ring-Oszilloskop" (ring oscilloscope) | Signal | The spectrum forms a glowing ring, with a trail of the last few seconds of bass inside it. |
| "Spektrum" (spectrum) | Signal | Bright-tipped bars reflect at the bottom, with bass in the middle. |
| "Neon-Tunnel" (neon tunnel) | Reise | Fly through rings of light as each beat travels into the tunnel. |
| "Horizont" (horizon) | Reise | A sun above a light grid with mountains shaped by the spectrum. |

Auto adds "Lichtsturm" and "Neon-Tunnel" for high-energy music, "Spektrum" and "Ring-Oszilloskop" for danceable tracks, and "Sternwirbel" and "Sternennetz" otherwise. "Horizont" can appear for the Retro, "Stadt", and "Nacht" themes.

## Visualizer: dream style

"Traum" (dream) uses a small neural network (8 neurons wide, 3 layers) to draw flowing, marbled shapes in the cover colors. The weights come from the song and drift slowly, giving each track a different look. It requires no training or download.

## Visualizer: rate styles and switch on a timer

- Use `+` or `−` to see the current style more or less often. `−` immediately switches styles. After three `−` ratings, Auto no longer picks that style, but you can still select it manually.
- Press `T` to cycle timed style switching: off, 2, 5, or 10 minutes. This applies only to "Stil · Auto".

## After a Spotify update

Run `Installieren.cmd` again, or run `spicetify backup apply` in PowerShell. Because the Mixer uses Spotify's internal interfaces, the extension may need an update before it works again.
