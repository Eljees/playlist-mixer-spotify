# Playlist Mixer – Spicetify-Erweiterung

Spotifys Aussehen bleibt unverändert. Der Mixer ist an diesen Stellen eingebaut:
- **Linke Leiste:** eigene Seite „Playlist Mixer“ (Neue Playlist · Bestehende Playlist · Neue Songs)
- **Playlist-Seiten:** Mixer-Button neben Shuffle – öffnet die Playlist direkt im Mixer
- **Rechtsklick auf eine Playlist → „Playlist Mixer“:** Übergänge verbessern · Neu sortieren & mixen ·
  Passende Songs hinzufügen · Neue Songs der Künstler vorschlagen / Beobachtung beenden
- **Rechtsklick auf Künstler oder Song:** neue Playlist daraus erstellen
- **Button oben rechts:** öffnet den Mixer, Zähler = gefundene neue Songs
- **In Spotifys Mix-Ansicht:** „Mit Mixer verbessern“ neben „Mixen“ ersetzt alle automatischen Übergänge
  (deine eigenen und die Reihenfolge bleiben); ✨ an jeder Übergangs-Zeile berechnet nur diesen Übergang neu
  (nochmal klicken = andere Variante)

## Einzelne Songs hinzufügen oder entfernen

Unter „Bestehende Playlist“: Song oder Künstler eintippen → Songs und Künstler erscheinen sofort; ein Künstler klappt
seine beliebten Songs auf. Ein Klick fügt den Song **sofort an der Stelle mit den besten Übergängen** ein – nur die zwei
betroffenen Übergänge werden neu gesetzt, der Rest bleibt. ✕ (zweimal klicken) entfernt einen Song und setzt den
Übergang zwischen seinen Nachbarn neu.

„Passende Songs vorschlagen“ gibt es in drei Varianten: *Ähnlich wie die Playlist*, *Neue Künstler, gleicher Stil*,
*Andere Sprachen/Länder, gleicher Stil* (Genre wird erkannt und in anderen Sprachen gesucht, Herkunft der Künstler
geprüft). „Andere Vorschläge“ zeigt nie dieselben Songs zweimal.
Benötigt Spotify Premium (für gemixte Playlists) und die Desktop-Version von spotify.com (nicht Microsoft Store).

**Musikvideos und Übergänge:** Bei Songs mit Musikvideo spielt Spotify sonst das Video ab. Darin funktionieren
Übergänge und die Übergangs-Vorschau nicht: Der Song startet bei 0:00, der Mix fällt weg. Der Mixer schaltet deshalb
„Einstellungen → Videos und Canvas → Musikvideos“ automatisch aus, solange eine gemixte Playlist läuft oder geöffnet
ist, und danach wieder ein. Hast du Musikvideos selbst ausgeschaltet, bleiben sie aus.

## Installation

1. ZIP entpacken (Rechtsklick → „Alle extrahieren“).
2. **„Installieren.cmd“** doppelklicken und den Hinweisen folgen. Fehlt Spicetify, fragt das Skript, ob es
   installiert werden soll. Spotify startet danach neu.

Voraussetzungen: Windows, Spotify-Desktop-Version von spotify.com (nicht aus dem Microsoft Store), einmal gestartet
und angemeldet; für gemixte Playlists Spotify Premium.

Entfernen: „Deinstallieren.cmd“. Original-Spotify ganz ohne Spicetify-Änderungen: `spicetify restore`.

## Ablauf

1. **Thema** (z. B. „herbst“) und optional **Künstler/Songs** eingeben – beim Tippen erscheinen Vorschläge zum Anklicken.
2. **Mischung** einstellen: typische Songs zum Thema (Songs, die in vielen Themen-Playlists vorkommen) ↔ Songs passend zu deinen Künstlern
   (Radio, Top-Songs, ähnliche Künstler, gleiche Stimmung laut Audio-Merkmalen).
   **Mehr von einem Künstler:** Im Chip eines Vorlage-Künstlers wählst du, wie viele Songs von ihm rein sollen (3–20);
   „Max. pro Künstler“ begrenzt alle anderen, „Anzahl Songs“ die Länge der Playlist.
3. **Vorschläge prüfen**: ▶ reinhören, ✓ behalten, ✕ rauswerfen, „Abgelehnte ersetzen“.
4. **Mix** (dauert je nach „Gründlichkeit“ 10–60 s): Für jedes Song-Paar werden hunderte Varianten durchgerechnet und bewertet nach
   - Gesang/Sprache: keine zwei Stimmen gleichzeitig, kein abgeschnittener Satz, kein Einstieg mitten im Satz (Spotifys Gesangserkennung)
   - Takt und Phrasen (Spotifys Beat-Raster), Bass-Überlagerung, Tonart (Camelot), Energieverlauf
   - Punkte, die echte Nutzer für diese Songs in ihren Mixen gewählt haben
   - deine Längen-Vorliebe („Übergangslänge“)
   Danach wird die Reihenfolge so optimiert, dass die Summe aller Übergänge möglichst gut ist. Passend eingesetzt werden auch
   **Effekte** (Echo-/Hall-Out, z. B. wenn das Tempo nicht passt) und **Loops**: ganze 8-Takt-Phrasen, ein später Loop
   (der Song läuft erst weiter), ein Loop-Aufbau 16 → 2 Beats oder ein **Refrain-Loop**, bei dem der Refrain über das Intro des
   neuen Songs weiterläuft. Für passende Song-Paare gibt es **besondere Übergänge** (mit ✦ markiert): Drop-Landung (der neue Song
   setzt genau im Drop ein), Echo-Schnitt, Hall-Abgang, getrennter Bass-/Mitten-Wechsel u. a.
   **Lautstärke folgt dem Gesang** (♪): Singt während des Übergangs nur einer der beiden Songs, wird er kurz lauter und der
   andere etwas leiser – nur dort, wo es hörbar etwas bringt und sich keine Stimmen überlagern. Reine Lautstärke-Blenden
   werden nur noch gewählt, wenn nichts anderes besser passt.
   **Gründlichkeit „Extrem gründlich“:** bewertet für die Reihenfolge jeden Übergang komplett (mit Loops und Drops) und sucht
   3 Minuten lang. **Tempo (BPM) „Möglichst alles im Takt“:** wählt und sortiert Songs so, dass fast alle Übergänge im Takt
   laufen (Spotify mischt im Takt bis ca. 8 % Tempo-Unterschied). Vorlage, Länge, Effekt und Loop sind pro Übergang änderbar.
   Tipp: Je ähnlicher das Tempo der Songs, desto mehr lange Übergänge im Takt sind möglich.
5. **Playlist mit Mix erstellen**: Die Übergänge werden direkt als „Benutzerdefiniert“ in Spotifys Mix gespeichert und lassen sich
   im Mix-Editor weiter anpassen.

## Bestehende Playlist neu sortieren und mixen

Reiter **„Bestehende Playlist“** → eigene Playlist wählen (bis 150 Songs). Angezeigt wird, welche Übergänge von dir,
von der Erweiterung oder von Spotifys Automatik stammen (bzw. kaputt sind).
- 📌 neben einem Song: Er bleibt auf seinem Platz.
- 🔗 zwischen zwei Songs: Die beiden bleiben zusammen, ihr Übergang wird nicht verändert (deine eigenen Übergänge sind vorausgewählt).
- ✕ entfernt einen Song; über die Suche oder „Passende Songs vorschlagen“ kommen neue dazu.
- **Ergebnis**:
  - „Reihenfolge behalten – nur Übergänge verbessern“: ersetzt alle automatischen/kaputten Übergänge durch eigene,
    neue Songs landen an der Stelle mit dem besten Übergang.
  - „Neu sortieren und mixen“ oder „Neu sortiert als neue Playlist“.
- Jeder geschriebene Übergang wird zurückgelesen und notfalls erneut geschrieben.
- „Vorherigen Stand wiederherstellen“ setzt Reihenfolge, entfernte/hinzugefügte Songs und deine alten Übergänge zurück.

## Neue Songs beobachten

Unter „Bestehende Playlist“ → „Neue Songs der Künstler“: *Vorschlagen* oder *Automatisch hinzufügen*. Solange Spotify läuft,
wird alle 6 Stunden geprüft, ob Künstler der Playlist neue Songs veröffentlicht haben und ob diese vom Klang her passen.
Vorschläge erscheinen im Reiter **„Neue Songs“** (✓ fügt sie an der besten Stelle mit passenden Übergängen ein).

## Künstler-Vorschläge

Beim Erstellen einer neuen Playlist: „Vorschlagen“ mit *Alle passenden*, *Nur neue Künstler* oder *Aus meinem Geschmack*
(basierend auf gefolgten Künstlern und deinen Playlists). Anklicken übernimmt den Künstler als Vorlage.

## Visualizer

Button mit Balken-Symbol in der Wiedergabeleiste (unten rechts). Läuft im Inhaltsbereich – Wiedergabeleiste, Lautstärke
und Seitenleiste bleiben bedienbar. **„Fenster“** füllt das ganze Spotify-Fenster (Taskleiste bleibt sichtbar),
**„Vollbild“** den ganzen Bildschirm.
- Reagiert auf Bass/Mitten/Höhen, Beats und Taktanfänge, Gesang, Songteile (Drops) und Lyrics (Schlüsselwörter, Stimmung).
- **Lyrics wie in Spotify:** aktuelle Zeile hell, kommende abgedunkelt; bei Songs mit Silben-Zeiten füllen sich die Wörter
  einzeln. Optionen → **Lyrics-Sync** verschiebt sie in 0,1-s-Schritten, falls nötig.
- Farben aus Stimmung, Thema (aus Playlist-/Songname, z. B. „herbst mix“) und Cover; Cover groß neben dem Titel.
- **Titel-Animation passend zum Song:** Regen/Tränen → Buchstaben fallen, Feuer → flackern, Liebe → pulsieren,
  Nacht/Zahlen → entschlüsseln sich, Himmel/Sterne → schweben; sonst eine eigene Choreografie pro Titel.
- **Stile:** **Chrom-Skulptur** (flüssige Chromform über spiegelndem Boden, Form pro Song verschieden, Frequenzring und
  Bass-Spur ringsum), Neon, Lava, Regen am Fenster (bis 4K), Glut-Wellen, Feuer, Retro-Equalizer, 3D-Räume –
  oder „Auto“ passend zu Cover und Song.
- **Eigene Wiedergabeleiste:** Play/Pause, Vor/Zurück, Shuffle, Wiederholen, Herz, Lautstärke, Spur zum Spulen mit
  Songteilen und den Mix-Übergängen (gestrichelt = Spotify-Automatik), „Als Nächstes“ (anklicken = überspringen).
- **„✦ Übergang“** in der Leiste verbessert den Übergang zum nächsten Song (nur eigene Playlists); mehrmals klicken = andere Variante.
- **Optionen** (Stil, Modus, Szene, Thema, Lyrics, Fenster, Vollbild) lassen sich über „Optionen“ ein- und ausklappen.
- **Modi:** Voll · Ruhig (langsam, abgestimmte Farben, keine Blitze) · Leiste unten (schmales Band über der Wiedergabeleiste).

## Lernen aus echten Übergängen

„Aus Mixen lernen“ liest alle gemixten Playlists in deiner Bibliothek (eigene und gespeicherte) und merkt sich, welche Vorlage, Länge,
EQ-/Filter-Kurven und Startpunkte Menschen in welcher Situation (Tonart, Tempo, Energie) gewählt haben. Neue Übergänge werden dann aus
den ähnlichsten echten Übergängen übernommen.

- Deine eigenen Mixe zählen doppelt, Übergänge, die du nach dem Erstellen im Mix-Editor korrigierst, dreifach.
- Mehr gemixte Playlists in der Bibliothek = mehr Lernmaterial. Mit „auch öffentliche Mixe“ werden zusätzlich welche gesucht.
- Nach dem Nachbessern im Mix-Editor einfach erneut „Aus Mixen lernen“ klicken.

## Visualizer: neue Funktionen

- **Mix-Übergänge sichtbar:** Kurz vor einem Übergang fährt oben ein Hinweis „→ Nächster Titel“ mit Übergangsname und Countdown ein.
  Während der Überblendung werden Musik, Farben und der Stil von Titel A und B weich gemischt (nur dann wird doppelt gerechnet).
- **Stilwechsel bei Drops** (Knopf in den Optionen, Standard an, nur bei „Stil · Auto“): bei einem Drop oder Refrain wechselt der Stil
  weich, frühestens 30 s nach dem letzten Wechsel.
- **Neue Stile:** Cover-Mosaik (Albumcover als Kacheln, die auf Beats auseinanderrücken), Lava mit Tiefe, Glut-Wellen in Coverfarben,
  Neon in vier Varianten (Röhren, Laser-Gitter, Zeichen, Kreise; „Neon · Auto“ wählt pro Song). Chrom-Skulptur und 3D-Räume gibt es nur noch
  per Hand im Stil-Menü, nie automatisch.
- **Effekte:** Lichtblitz-Streifen bei Drops, Funken auf Downbeats (Neon, Glut, Feuer), Farbverschiebung über die Songteile (Neon).
- **Tastenkürzel** (nicht, wenn ein Eingabefeld oder Auswahlmenü den Fokus hat): Leertaste Abspielen/Pause, ← → 10 s zurück/vor,
  ↑ ↓ Lautstärke, S nächster Stil, L Lyrics an/aus, F Vollbild, M Modus wechseln, ? Übersicht, Esc schließen.
- Das Cover links unten pulsiert leicht auf Beats und neigt sich zur Maus. Bei „reduzierter Bewegung“ im System sind Pulsieren, Neigung,
  Funken und Streifen aus.

## Visualizer: Themen

- Jedes Thema hat eine Farbstimmung (mit den Coverfarben gemischt), einen Pool flacher Stile und eine eigene Effekt-Ebene über dem Bild:
  Herbst (fallende Blätter, Böen auf Drops), Winter (Schnee mit Tiefenunschärfe, Frost am Rand), Sommer (Sonnenreflexe, Flimmern),
  Frühling (Blütenblätter steigen auf Beats), Nacht (Sterne, Funkeln auf Höhen, Sternschnuppe auf Drops), Regen (Regenstreifen),
  Party (Laser-Fächer, Strobe auf Downbeats), Liebe (weiche Bokeh-Herzen), Chill (Staub und Bokeh), Meer (Wellenlicht, Blasen),
  Stadt (vorbeiziehende Lichter, Neon-Bokeh), Wald (Glühwürmchen, Nebel), Weltraum (Nebel, Sterne, Planet mit Ring),
  Wut & Feuer (Glut-Funken), Retro 80er (Scanlines, Streifen-Sonne).
- „Thema · Auto“ erkennt das Thema pro Song aus Playlistname (stärkstes Gewicht), Titel, Künstler-Genres, Album und den Lyrics.
  Beim Mix-Übergang blendet die Ebene weich über. Im Thema-Menü lässt sich jedes Thema erzwingen.
- Der Knopf „Thema-Effekte“ in den Optionen schaltet die Effekt-Ebene ein und aus (wird gespeichert).

## Visualizer: neue Stile (Licht, Signal, Reise)

Das Stil-Menü ist jetzt in Gruppen gegliedert: Neon, Stimmung, Licht & Partikel, Signal, Reise, Experimentell.
Sieben Stile sind neu. Die Ideen stammen aus VZX Player, die Shader sind selbst geschrieben.

| Stil | Gruppe | Was man sieht |
|---|---|---|
| Sternwirbel | Licht & Partikel | Leuchtende Teilchen auf Spiralarmen um einen hellen Kern; der Bass lässt den Kern aufblühen |
| Lichtsturm | Licht & Partikel | Lichtbahnen schießen aus der Mitte nach außen, bei harten Schlägen zucken Blitze |
| Sternennetz | Licht & Partikel | Treibende Lichtpunkte mit feinen Verbindungslinien; jeder Punkt hört auf ein eigenes Frequenzband |
| Ring-Oszilloskop | Signal | Das Spektrum als leuchtender Ring, innen läuft der Bass der letzten Sekunden nach |
| Spektrum | Signal | Gespiegelte Balken mit hellen Kappen und Spiegelung am Boden, Bass in der Mitte |
| Neon-Tunnel | Reise | Flug durch Lichtringe; jeder Beat läuft als Welle in die Tiefe |
| Horizont | Reise | Sonne über einem Lichtgitter, die Berge am Horizont sind das Spektrum |

Die Auto-Auswahl nimmt die neuen Stile je nach Stimmung dazu: bei viel Energie Lichtsturm und Neon-Tunnel,
bei tanzbaren Titeln Spektrum und Ring-Oszilloskop, sonst Sternwirbel und Sternennetz. Horizont kommt bei den
Themen Retro, Stadt und Nacht.

## Visualizer: Traum-Stil

**Traum** – ein kleines neuronales Netz (8 Neuronen breit, 3 Schichten) malt fließende, marmorierte Formen in den
Coverfarben. Die Gewichte entstehen aus dem Song und wandern langsam, jedes Lied sieht anders aus. Kein Training,
kein Download.

## Visualizer: Stile bewerten und nach Zeit wechseln

- `+` und `−`: den gezeigten Stil öfter oder seltener zeigen. `−` wechselt sofort zu einem anderen Stil.
  Nach drei Mal `−` kommt ein Stil nicht mehr von selbst (von Hand wählbar bleibt er).
- `T`: Stilwechsel nach Zeit – aus, 2, 5 oder 10 Minuten (nur bei Stil · Auto).

## Nach einem Spotify-Update

Einfach nochmal „Installieren.cmd“ starten (oder in PowerShell `spicetify backup apply`). Der Mixer nutzt interne
Schnittstellen von Spotify; nach einem Update kann es sein, dass er erst angepasst werden muss.
