// Baut dist/Playlist-Mixer.zip mit allem, was zum Installieren gebraucht wird (ohne Abhängigkeiten).
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import { joined } from "./build.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
// Name im ZIP → Datei im Repo
const FILES = {
  "Installieren.cmd": "Installieren.cmd",
  "Deinstallieren.cmd": "Deinstallieren.cmd",
  "install.ps1": "install.ps1",
  "uninstall.ps1": "uninstall.ps1",
  "LIES MICH.txt": "LIES MICH.txt",
  "ANLEITUNG.md": "docs/ANLEITUNG.md",
  "LICENSE": "LICENSE",
  "playlistMixer.js": "playlistMixer.js",
  "CustomApps/playlist-mixer/index.js": "CustomApps/playlist-mixer/index.js",
  "CustomApps/playlist-mixer/manifest.json": "CustomApps/playlist-mixer/manifest.json",
};

fs.writeFileSync(path.join(ROOT, "playlistMixer.js"), joined());

const local = [], central = [];
let offset = 0;
for (const [name, from] of Object.entries(FILES)) {
  let data = fs.readFileSync(path.join(ROOT, from));
  // Windows-Skripte brauchen CRLF, auch wenn das ZIP auf Linux gebaut wird
  if (/\.(cmd|ps1|txt)$/.test(name)) data = Buffer.from(data.toString("utf8").replace(/\r?\n/g, "\r\n"), "utf8");
  const packed = zlib.deflateRawSync(data, { level: 9 }), file = Buffer.from(name, "utf8");
  // gemeinsame Felder: Version, Flag UTF-8, Deflate, Zeit 0, Datum 1.1.2026, CRC, Größen, Namenslänge
  const meta = Buffer.alloc(26);
  meta.writeUInt16LE(20, 0);
  meta.writeUInt16LE(0x0800, 2);
  meta.writeUInt16LE(8, 4);
  meta.writeUInt16LE(((2026 - 1980) << 9) | (1 << 5) | 1, 8);
  meta.writeUInt32LE(zlib.crc32(data), 10);
  meta.writeUInt32LE(packed.length, 14);
  meta.writeUInt32LE(data.length, 18);
  meta.writeUInt16LE(file.length, 22);
  local.push(Buffer.from([0x50, 0x4b, 3, 4]), meta, file, packed);
  const rest = Buffer.alloc(14); // Kommentar, Datenträger, Attribute, Position
  rest.writeUInt32LE(offset, 10);
  central.push(Buffer.from([0x50, 0x4b, 1, 2, 20, 0]), meta, rest, file);
  offset += 30 + file.length + packed.length;
}
const dir = Buffer.concat(central), end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0);
end.writeUInt16LE(Object.keys(FILES).length, 8);
end.writeUInt16LE(Object.keys(FILES).length, 10);
end.writeUInt32LE(dir.length, 12);
end.writeUInt32LE(offset, 16);

fs.mkdirSync(path.join(ROOT, "dist"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "dist", "Playlist-Mixer.zip"), Buffer.concat([...local, dir, end]));
console.log(`dist/Playlist-Mixer.zip: ${Object.keys(FILES).length} Dateien`);
