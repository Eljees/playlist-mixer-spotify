# Playlist Mixer – Installation (am einfachsten per Doppelklick auf "Installieren.cmd")
# Spotifys Aussehen bleibt unverändert; es kommen nur die Mixer-Funktionen und der Visualizer dazu.
$ErrorActionPreference = "Stop"
$here = $PSScriptRoot

function Say($t, $c = "Gray") { Write-Host $t -ForegroundColor $c }
function Stop-Install($t) { Say ""; Say $t Red; Say ""; exit 1 }

Say ""
Say "  Playlist Mixer für Spotify – Installation" Cyan
Say "  ------------------------------------------" Cyan
Say ""

# 1) Spotify: nur die Desktop-Version von spotify.com funktioniert (nicht die aus dem Microsoft Store)
$desktop = Test-Path (Join-Path $env:APPDATA "Spotify\Spotify.exe")
$store = Get-AppxPackage -Name "SpotifyAB.SpotifyMusic" -ErrorAction SilentlyContinue
if (-not $desktop) {
    if ($store) {
        Stop-Install ("Du hast die Spotify-Version aus dem Microsoft Store – damit gehen keine Erweiterungen.`n" +
            "Bitte diese Version deinstallieren, Spotify von https://www.spotify.com/download installieren,`n" +
            "einmal starten und anmelden – dann diese Installation nochmal starten.")
    }
    Stop-Install ("Spotify wurde nicht gefunden. Bitte Spotify von https://www.spotify.com/download installieren,`n" +
        "einmal starten und anmelden – dann diese Installation nochmal starten.")
}
Say "[1/3] Spotify gefunden." Green

# 2) Spicetify (Werkzeug zum Einbinden von Spotify-Erweiterungen, https://spicetify.app)
function Find-Spicetify {
    $c = Get-Command spicetify -ErrorAction SilentlyContinue
    if ($c) { return $c.Source }
    $p = Join-Path $env:LOCALAPPDATA "spicetify\spicetify.exe"
    if (Test-Path $p) { return $p }
    return $null
}
$sp = Find-Spicetify
if (-not $sp) {
    Say ""
    Say "Für Erweiterungen wird Spicetify gebraucht (kostenlos, Open Source, https://spicetify.app)." Yellow
    $a = Read-Host "Spicetify jetzt installieren? (j/n)"
    if ($a -notmatch '^[jJyY]') { Stop-Install "Abgebrochen – ohne Spicetify geht es nicht." }
    Say "Spicetify wird installiert ... (Frage nach dem 'Marketplace' kannst du mit n beantworten)" Yellow
    Invoke-WebRequest -UseBasicParsing "https://raw.githubusercontent.com/spicetify/cli/main/install.ps1" | Invoke-Expression
    $sp = Find-Spicetify
    if (-not $sp) { Stop-Install "Spicetify konnte nicht installiert werden. Bitte https://spicetify.app → Installation von Hand ausführen." }
}
Say "[2/3] Spicetify bereit." Green

# 3) Erweiterung und eigene Seite "Playlist Mixer" einspielen
$cfgDir = Split-Path (& $sp -c)
$extDir = Join-Path $cfgDir "Extensions"
$appDir = Join-Path $cfgDir "CustomApps\playlist-mixer"
New-Item -ItemType Directory -Force $extDir, $appDir | Out-Null
Copy-Item (Join-Path $here "playlistMixer.js") $extDir -Force
Copy-Item (Join-Path $here "CustomApps\playlist-mixer\*") $appDir -Force

# Spicetify schreibt Fortschritt nach stderr – das soll das Skript nicht abbrechen
$ErrorActionPreference = "Continue"
& $sp config extensions playlistMixer.js 2>&1 | Out-Null
& $sp config custom_apps playlist-mixer 2>&1 | Out-Null

Say "[3/3] Spotify wird angepasst und neu gestartet ..." Green
$out = & $sp apply 2>&1 | Out-String
if ($out -match "backup apply") {
    # erste Nutzung oder Spotify wurde aktualisiert: Sicherung anlegen und anwenden
    $out = & $sp backup apply 2>&1 | Out-String
}
if ($out -match "(?m)^\s*error\s") {
    Say $out
    Stop-Install ("Anwenden fehlgeschlagen (Meldungen oben). Häufige Ursache: Spotify wurde noch nie gestartet/angemeldet.`n" +
        "Spotify einmal öffnen, anmelden, schließen – dann nochmal installieren.")
}

Say ""
Say "Fertig! Spotify startet neu." Green
Say "  • Linke Leiste: 'Playlist Mixer'"
Say "  • Rechtsklick auf Playlists/Songs/Künstler: 'Playlist Mixer'"
Say "  • Visualizer: Balken-Symbol unten rechts in der Wiedergabeleiste"
Say "Mehr dazu in ANLEITUNG.md. Nach Spotify-Updates einfach nochmal 'Installieren.cmd' starten."
Say ""
