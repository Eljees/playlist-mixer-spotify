# Playlist Mixer – Entfernen (per Doppelklick auf "Deinstallieren.cmd"). Spicetify selbst bleibt installiert.
$ErrorActionPreference = "Continue"
$sp = (Get-Command spicetify -ErrorAction SilentlyContinue).Source
if (-not $sp) { $sp = Join-Path $env:LOCALAPPDATA "spicetify\spicetify.exe" }
if (-not (Test-Path $sp)) { Write-Host "Spicetify nicht gefunden – nichts zu entfernen." -ForegroundColor Yellow; exit 0 }

& $sp config extensions playlistMixer.js- 2>&1 | Out-Null
& $sp config custom_apps playlist-mixer- 2>&1 | Out-Null
$cfgDir = Split-Path (& $sp -c)
Remove-Item (Join-Path $cfgDir "Extensions\playlistMixer.js") -ErrorAction SilentlyContinue
Remove-Item (Join-Path $cfgDir "CustomApps\playlist-mixer") -Recurse -ErrorAction SilentlyContinue
& $sp apply 2>&1 | Out-Null
Write-Host ""
Write-Host "Playlist Mixer wurde entfernt. Spotify startet neu." -ForegroundColor Green
Write-Host "Spotify ganz ohne Spicetify-Änderungen: in PowerShell 'spicetify restore' ausführen."
Write-Host ""
