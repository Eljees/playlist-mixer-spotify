// Baut playlistMixer.js aus den Teilen in src/ (Spicetify braucht eine einzelne Datei).
//   node tools/build.mjs           src/*.js der Reihe nach zusammenfügen → playlistMixer.js
//   node tools/build.mjs --check   nur prüfen, ob playlistMixer.js zu src/ passt (Exitcode 1, wenn nicht)
// Die Teile sind Ausschnitte einer einzigen großen Funktion, keine eigenständigen Module:
// Reihenfolge = Dateiname. Geändert wird nur in src/, nie direkt in playlistMixer.js.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const SRC = path.join(ROOT, "src"), OUT = path.join(ROOT, "playlistMixer.js");

export const files = () => fs.readdirSync(SRC).filter((f) => /^\d\d-.*\.js$/.test(f)).sort();
export const joined = () => files().map((f) => fs.readFileSync(path.join(SRC, f), "utf8")).join("");

if (import.meta.url === pathToFileURL(process.argv[1] || "").href) {
  if (process.argv.includes("--check")) {
    const same = fs.existsSync(OUT) && joined() === fs.readFileSync(OUT, "utf8");
    console.log(same ? "playlistMixer.js passt zu src/" : "playlistMixer.js weicht von src/ ab (direkt bearbeitet?)");
    process.exit(same ? 0 : 1);
  }
  const out = joined();
  fs.writeFileSync(OUT, out);
  console.log(`playlistMixer.js gebaut: ${files().length} Teile, ${out.split("\n").length - 1} Zeilen`);
}
