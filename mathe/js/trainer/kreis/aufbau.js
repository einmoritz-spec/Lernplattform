// Kreis-Aufgabe mit Skizze, die mit den gelösten Schritten wächst

import { folge } from '../funktionsklassen/gemeinsam.js';
import { zahlSchritt } from '../funktionsklassen/gemeinsam.js';
import { BLAU, ROT, GRUEN, kreisLinie, winkel, winkelText, name, punkt, gr } from './skizze.js';

const versatz = (w, t) => ({ ...t, y: t.y + (w.dy || 0) });

// winkel: [{ S, P, Q, sym, wert, schritt (Id des Schritts, der ihn liefert; leer = gegeben), recht, abstand, nurNach }]
export function kreisAufgabe({ text, tex, R = 4, mitte = [0, 0], punkte, linien = [], winkelListe = [], schritte, extra = () => ({}), ansicht, zentrum }) {
  const gez = new Set();
  const bild = () => {
    const boegen = [], texte = [];
    for (const w of winkelListe) {
      const fertig = !w.schritt || gez.has(w.schritt);
      if (w.nurNach && !fertig) continue;
      const farbe = !w.schritt ? BLAU : fertig ? GRUEN : ROT;
      boegen.push(winkel(w.S, w.P, w.Q, farbe, w.recht && fertig, w.r));
      if (!(w.recht && fertig) || w.zeigeWert) texte.push(versatz(w, winkelText(w.S, w.P, w.Q, fertig ? `${w.sym ? `${w.sym} = ` : ''}${w.text ?? gr(w.wert)}` : w.sym ? `${w.sym} = ?` : '?', farbe, w.abstand ?? 1.15)));
    }
    const x = extra(gez);
    return {
      raster: false, funktionen: [],
      polygone: [kreisLinie(R, mitte), ...linien.filter((l) => !l.nach || gez.has(l.nach)), ...(x.polygone || [])],
      boegen, texte: [...punkte.map(([t, p, d]) => (d ? { ...name(t, p, mitte), x: p[0] + d[0], y: p[1] + d[1] } : name(t, p, mitte))), ...texte, ...(x.texte || [])],
      punkte: punkte.map(([, p]) => punkt(p)),
    };
  };
  const a = folge({ text, tex, schritte, grafik: { ...bild(), mitte: { x: (zentrum || mitte)[0], y: (zentrum || mitte)[1] }, einheiten: ansicht || { x: 2 * R + 3.4, y: 2 * R + 2.6 } } });
  a.nachSchritt = (sid) => { gez.add(sid); const b = bild(); return { polygone: b.polygone, boegen: b.boegen, texte: b.texte, punkte: b.punkte }; };
  return a;
}

// Schritt mit einem Winkel in Grad als Ergebnis
export const gradSchritt = ({ id, titel, frage, label, soll, tipps, loesung, falsch = [] }) =>
  zahlSchritt({ id, titel, frage, felder: [{ label, soll, nach: '^\\circ' }], tipps, loesung, tol: 0.05, falsch: falsch.map(([w, hinweis]) => ({ werte: [w], hinweis })) });

export { ROT };
