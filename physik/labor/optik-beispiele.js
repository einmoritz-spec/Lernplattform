// Fertige Aufbauten und kleine Aufträge für die optische Bank. Längen in cm, y nach unten.
import { flaechen, lokal } from './optik-rechnen.js';

const laser = (x, y, w, farbe = 'weiss', mehr) => ({ typ: 'laser', x, y, w, farbe, nm: 589, ...mehr });
const buendel = (x, y, w, farbe, breite, anz) => ({ typ: 'buendel', x, y, w, farbe, nm: 589, breite, anz });
const linse = (x, y, r, h, stoff = 'kron', typ = 'sammel') => ({ typ, x, y, w: 0, r, h, stoff, n: 1.5 });
const prisma = (x, y, w, s, g, stoff) => ({ typ: 'prisma', x, y, w, s, g, stoff, n: 1.5 });
const schirm = (x, y, w, l) => ({ typ: 'schirm', x, y, w, l });

export const BEISPIELE = [
  { id: 'prisma', name: 'Prisma', text: 'Flintglas bricht Blau stärker als Rot. So wird aus weißem Licht ein Spektrum.', sicht: [5, 12, 96, 64],
    teile: [laser(8.2, 42.7, -29.8), prisma(38, 32, 0, 22, 60, 'flint'), schirm(88.6, 54.6, 30, 18)], mess: { teil: 1, fl: 2, x: -5.5, y: -3.2 } },
  { id: 'regenbogen', name: 'Regenbogen', text: 'Einmal im Tropfen gespiegelt: Rot kommt unter 42° zurück, Violett unter 41°. Genau so steht der Regenbogen am Himmel.', sicht: [3, 6, 80, 82],
    teile: [laser(5, 14.52, 0), { typ: 'kreis', x: 55, y: 30, w: 0, r: 18, stoff: 'wasser', n: 1.33 }, schirm(29.3, 74.2, -42, 16)], mess: { teil: 1, fl: 0, x: 3.55, y: 17.65 }, teilreflexe: true },
  { id: 'leiter', name: 'Lichtleiter', text: 'Das Licht trifft die Wand so flach, dass nichts hinauskommt: Totalreflexion, Zickzack bis zum Ende.', sicht: [3, 8, 97, 60],
    teile: [laser(5.6, 55.8, -52, 'gruen'), { typ: 'leiter', x: 50, y: 25, w: 0, l: 90, d: 7, bieg: 120, stoff: 'kron', n: 1.5 }] },
  { id: 'brennpunkt', name: 'Brennpunkt', text: 'Parallele Strahlen treffen sich hinter der Sammellinse im Brennpunkt F. Randstrahlen ein wenig früher.', sicht: [3, 14, 82, 50],
    teile: [buendel(6, 32, 0, 'gruen', 18, 9), linse(34, 32, 32, 13), schirm(65, 32, 0, 18)], marken: true, teilreflexe: false },
  { id: 'fernrohr', name: 'Fernrohr', text: 'Zwei Sammellinsen: Das Bündel kommt schmaler und dreimal so schräg wieder heraus. Darum wirkt Fernes näher.', sicht: [2, 12, 112, 52],
    teile: [buendel(5, 29.4, 4, 'gruen', 12, 5), linse(27, 32, 40, 12.5), linse(80.6, 32, 14, 8)], teilreflexe: false },
  { id: 'hohlspiegel', name: 'Hohlspiegel', text: 'Der Hohlspiegel sammelt bei halbem Radius. Die äußeren Strahlen verfehlen den Punkt und bilden eine Brennlinie.', sicht: [8, 4, 84, 60],
    teile: [buendel(12, 32, 0, 'licht', 44, 15), { typ: 'hohl', x: 76, y: 32, w: 0, r: 52, h: 25 }], marken: true, teilreflexe: false },
  { id: 'umlenk', name: 'Umlenkprisma', text: 'Zweimal Totalreflexion: Das Licht kehrt um, und oben und unten sind vertauscht. So arbeiten Ferngläser.', sicht: [6, 8, 84, 56],
    teile: [laser(10, 19, 0, 'rot'), laser(10, 27, 0, 'blau'), prisma(56, 32, 90, 27, 90, 'kron')], mess: { teil: 2, fl: 0, x: 8, y: -5 } },
  { id: 'farbfehler', name: 'Farbfehler', text: 'Eine einfache Linse hat für jede Farbe einen eigenen Brennpunkt. Blau liegt näher als Rot.', sicht: [20, 20, 68, 44],
    teile: [buendel(23, 32, 0, 'weiss', 12, 2), linse(32, 32, 36, 11, 'flint'), schirm(57.3, 32, 0, 14)], marken: true, teilreflexe: false },
];

// Aufträge: eigener Aufbau und eine Prüfung am Ergebnis der Strahlverfolgung
const unbewegt = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < 0.6;
export const AUFTRAEGE = [
  { id: 'umweg', name: 'Um die Wand', text: 'Bring den Laser mit zwei Spiegeln auf den Schirm. Wand, Laser und Schirm bleiben, wo sie sind.', sicht: [3, 4, 97, 60],
    teile: [laser(10, 44, 0, 'rot'), { typ: 'blende', x: 50, y: 42, w: 0, l: 34, o: 0, fest: true }, schirm(90, 44, 0, 8), { typ: 'spiegel', x: 30, y: 14, w: 20, l: 16 }, { typ: 'spiegel', x: 70, y: 14, w: -20, l: 16 }],
    geloest: (r, t) => {
      const [q, wand, s] = t; if (!q || !wand || !s || q.typ !== 'laser' || wand.typ !== 'blende' || s.typ !== 'schirm') return false;
      const orig = AUFTRAEGE[0].teile;
      return t.filter((e) => e.typ === 'spiegel').length >= 2 && [0, 1, 2].every((i) => unbewegt(t[i], orig[i])) && (r.treffer.get(s.id) || []).some((h) => h.spiegel >= 2);
    } },
  { id: 'tir', name: 'Gefangen', text: 'Dreh den Halbkreis, bis an der geraden Seite kein Licht mehr austritt.', sicht: [20, 6, 80, 66],
    teile: [laser(34.8, 60.6, -65, 'rot'), { typ: 'halbkreis', x: 50, y: 28, w: 0, r: 16, stoff: 'kron', n: 1.5 }],
    geloest: (r, t) => r.knicke.some((k) => k.total && k.I > 0.5 && t.find((e) => e.id === k.el)?.typ === 'halbkreis' && k.fl === 1) },
  { id: 'fokus', name: 'Scharf stellen', text: 'Schieb den Schirm dorthin, wo das Bild zum Punkt wird.', sicht: [3, 14, 92, 50],
    teile: [buendel(6, 32, 0, 'gruen', 10, 7), linse(30, 32, 34, 12), schirm(84, 32, 0, 22)],
    geloest: (r, t) => {
      const s = t.find((e) => e.typ === 'schirm'), l = t.find((e) => e.typ === 'sammel'); if (!s || !l) return false;
      const h = r.treffer.get(s.id) || []; if (h.length < 7) return false;
      const u = h.filter((a) => a.I > 0.5).map((a) => a.u); return u.length >= 7 && Math.max(...u) - Math.min(...u) < 0.6;
    } },
  { id: 'gelb', name: 'Gelb mischen', text: 'Lenk den roten und den grünen Laser auf dieselbe Stelle des Schirms.', sicht: [3, 4, 92, 60],
    teile: [laser(10, 16, 4, 'rot'), laser(10, 48, -4, 'gruen'), schirm(82, 32, 0, 40)],
    geloest: (r, t) => {
      for (const s of t.filter((e) => e.typ === 'schirm')) {
        const h = (r.treffer.get(s.id) || []).filter((a) => a.I > 0.3), farbe = (a) => r.farben[a.f].rgb;
        const rot = h.filter((a) => farbe(a)[0] > 0.9 && farbe(a)[1] < 0.5), gruen = h.filter((a) => farbe(a)[1] > 0.9 && farbe(a)[0] < 0.6);
        if (rot.some((a) => gruen.some((b) => Math.abs(a.u - b.u) < 0.8))) return true;
      }
      return false;
    } },
];

// Umschließendes Rechteck aller Teile
export function rahmen(teile) {
  const p = [];
  for (const e of teile) {
    const fl = flaechen(e);
    if (!fl.length) p.push([e.x, e.y]);
    for (const f of fl) { if (f.s) p.push(f.a, f.b); else for (let i = -1; i <= 1; i += 0.25) { const w = ((f.mitte + i * f.halb) * Math.PI) / 180; p.push([f.m[0] + f.r * Math.cos(w), f.m[1] + f.r * Math.sin(w)]); } }
  }
  const x = p.map((q) => q[0]), y = p.map((q) => q[1]);
  return [Math.min(...x) - 6, Math.min(...y) - 6, Math.max(...x) + 6, Math.max(...y) + 6];
}
export { lokal };
