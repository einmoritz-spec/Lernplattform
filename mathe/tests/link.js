// Link-Kodierung des Grafik-Zustands (ohne Browser)
globalThis.location = { origin: 'https://x', pathname: '/', hash: '' };
const { leer, alsLink, ausLink } = await import('../js/werkzeuge/grafik/zustand.js');
const z = leer(); z.striche = [[{ x: 1.234, y: 2 }, { x: 3, y: -4.5 }]]; z.funktionen[0].term = 'x² − √2·ä';
const l = alsLink(z);
const r = ausLink(l.slice(l.indexOf('#')));
const ok = r && r.funktionen[0].term === z.funktionen[0].term && r.striche[0][1].y === -4.5 && r.parameter.a.wert === -0.5;
console.log(ok ? 'Link: alles richtig' : 'Link: Fehler');
if (!ok) process.exitCode = 1;
