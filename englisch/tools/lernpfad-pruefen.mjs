// Prüft data/lernpfad.json: jeder Eintrag einer Klasse kommt genau einmal in ihrem Lernpfad vor.  Aufruf:  node tools/lernpfad-pruefen.mjs
import fs from 'fs';
const ROOT = new URL('../data/', import.meta.url);
const manifest = JSON.parse(fs.readFileSync(new URL('manifest.json', ROOT)));
const pfad = JSON.parse(fs.readFileSync(new URL('lernpfad.json', ROOT)));
const alle = new Map();
manifest.tabs.forEach(t => t.areas.forEach(a => a.entries.forEach(e => alle.set(`${t.id}/${a.id}/${e.id}`, e))));
let fehler = 0;
const melde = m => { fehler++; console.log('✗ ' + m); };
const gesehen = new Map();
for(const [k, etappen] of Object.entries(pfad)){
  if(k.startsWith('_')) continue;
  etappen.forEach((s, i) => s.eintraege.forEach(key => {
    const e = alle.get(key);
    if(!e) return melde(`Klasse ${k}, Etappe ${i + 1}: unbekannter Eintrag ${key}`);
    if(e.grade && e.grade !== +k) melde(`Klasse ${k}, Etappe ${i + 1}: ${key} gehört zu Klasse ${e.grade}`);
    if(gesehen.has(key)) melde(`${key} doppelt (Klasse ${gesehen.get(key)} und ${k})`);
    gesehen.set(key, k);
  }));
}
// jeder Eintrag mit Klasse (außer reinen Erklärseiten) muss im Lernpfad stehen
for(const [key, e] of alle) if(e.grade && e.type !== 'guide' && !gesehen.has(key)) melde(`fehlt im Lernpfad Klasse ${e.grade}: ${key}`);
console.log(fehler ? `\n${fehler} Problem(e).` : `✓ Lernpfad vollständig: ${gesehen.size} Einträge in ${Object.keys(pfad).filter(k => !k.startsWith('_')).length} Klassen.`);
process.exit(fehler ? 1 : 0);
