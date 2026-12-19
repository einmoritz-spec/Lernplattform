// Trainer: Würfelgebäude – Schrägbild lesen, Würfel zählen, Ansichten und Oberfläche
import { zufall, wahl, mischen, artZweig } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Würfelgebäude';
export const stufen = ['leicht', 'mittel', 'schwer'];

// h[d][c]: Höhe an Reihe d (0 = vorne) und Spalte c (0 = links)
function schraegbild(h) {
  const R = h.length, C = h[0].length, s = 34, dx = 13, dy = 13, maxH = Math.max(...h.flat());
  const B = C * s + R * dx + 24, H = maxH * s + R * dy + 24, y0 = H - 12;
  let o = '';
  for (let d = R - 1; d >= 0; d--) for (let c = 0; c < C; c++) for (let z = 0; z < h[d][c]; z++) {
    const x = 12 + c * s + d * dx, y = y0 - z * s - d * dy;
    o += `<polygon points="${x},${y - s} ${x + s},${y - s} ${x + s},${y} ${x},${y}" fill="#bfdbfe" stroke="#1e3a8a" stroke-width="1.5" stroke-linejoin="round"/>`
      + `<polygon points="${x},${y - s} ${x + dx},${y - s - dy} ${x + s + dx},${y - s - dy} ${x + s},${y - s}" fill="#eff6ff" stroke="#1e3a8a" stroke-width="1.5" stroke-linejoin="round"/>`
      + `<polygon points="${x + s},${y} ${x + s + dx},${y - dy} ${x + s + dx},${y - s - dy} ${x + s},${y - s}" fill="#93c5fd" stroke="#1e3a8a" stroke-width="1.5" stroke-linejoin="round"/>`;
  }
  return `<svg viewBox="0 0 ${B} ${H}" width="100%" role="img" aria-label="Würfelgebäude" style="display:block;max-width:${Math.min(380, B * 1.5)}px;margin:10px auto 0;font-family:Inter,system-ui,sans-serif">${o}</svg>`;
}
// Höhenplan als Zahlentabelle (Draufsicht: oben = hinten)
function plan(h) {
  const R = h.length, C = h[0].length, s = 40;
  let o = '';
  for (let d = R - 1; d >= 0; d--) for (let c = 0; c < C; c++) {
    const x = 10 + c * s, y = 10 + (R - 1 - d) * s;
    o += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${h[d][c] ? '#eff6ff' : '#f8fafc'}" stroke="#1e3a8a" stroke-width="1.5"/><text x="${x + s / 2}" y="${y + s / 2 + 7}" text-anchor="middle" font-size="20" font-weight="700" fill="#0f172a">${h[d][c] || ''}</text>`;
  }
  return `<svg viewBox="0 0 ${C * s + 20} ${R * s + 40}" width="100%" role="img" aria-label="Höhenplan" style="display:block;max-width:${C * s * 2}px;margin:10px auto 0;font-family:Inter,system-ui,sans-serif">${o}<text x="${(C * s + 20) / 2}" y="${R * s + 32}" text-anchor="middle" font-size="13" fill="#64748b">vorne</text></svg>`;
}
// Ansicht als Reihe von Säulen
function ansicht(werte) {
  const n = werte.length, s = 22, m = 4;
  let o = '';
  werte.forEach((v, i) => { for (let z = 0; z < v; z++) o += `<rect x="${8 + i * s}" y="${8 + (m - 1 - z) * s}" width="${s}" height="${s}" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.5"/>`; });
  return `<svg class="zs-bild" viewBox="0 0 ${n * s + 16} ${m * s + 16}" width="100%" style="display:block;max-width:${n * s * 1.6}px;margin:0 auto">${o}<line x1="4" y1="${8 + m * s}" x2="${n * s + 12}" y2="${8 + m * s}" stroke="#475569" stroke-width="2.5"/></svg>`;
}
const vorn = (h) => h[0].map((_, c) => Math.max(...h.map((r) => r[c])));
const seite = (h) => h.map((r) => Math.max(...r));          // von rechts gesehen: links = vorne
const summe = (h) => h.flat().reduce((a, b) => a + b, 0);
function oberflaeche(h) {
  let kontakt = 0;
  h.forEach((r, d) => r.forEach((v, c) => { if (v) kontakt += v - 1; if (c + 1 < r.length) kontakt += Math.min(v, r[c + 1]); if (d + 1 < h.length) kontakt += Math.min(v, h[d + 1][c]); }));
  return 6 * summe(h) - 2 * kontakt;
}
function gebaeude(R, C, maxH) {
  for (;;) {
    const h = Array.from({ length: R }, () => Array.from({ length: C }, () => (Math.random() < 0.2 ? 0 : zufall(1, maxH))));
    const n = summe(h);
    if (n >= 5 && n <= 16 && h[0].some(Boolean) && h.every((r) => r.some(Boolean)) && Math.max(...h.flat()) >= 2) return h;
  }
}
function ansichtWahl(id, titelText, werte, frage, andere) {
  const gleich = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const kand = [werte];
  const probiere = (w) => { if (w.every((x) => x >= 0) && w.some(Boolean) && !kand.some((k) => gleich(k, w))) kand.push(w); };
  andere.forEach(probiere); probiere([...werte].reverse());
  for (let i = 0; i < 60 && kand.length < 4; i++) { const w = [...werte]; w[zufall(0, w.length - 1)] += wahl([-1, 1]); probiere(w); }
  const opt = mischen(kand.slice(0, 4)).map((w, i) => ({ id: w.join(''), text: ansicht(w) }));
  return auswahlSchritt({ id, titel: titelText, frage, optionen: opt, soll: werte.join(''),
    tipps: ['Zähle für jede Spalte (bzw. Reihe), wie hoch der höchste Turm ist – verdeckte Würfel zählen nicht extra.'], loesung: `Höhen der Säulen von links nach rechts: ${werte.join(', ')}.` });
}

function neueAufgabeStufe(stufe) {
  if (stufe === 'leicht') {
    const h = gebaeude(2, 3, 2);
    return folge({ text: `Das Schrägbild zeigt ein Gebäude aus gleich großen Würfeln. Es gibt keine Hohlräume.${schraegbild(h)}`, schritte: [
      zahlSchritt({ id: 'n', titel: 'Würfel zählen', frage: 'Aus wie vielen Würfeln besteht das Gebäude?', felder: [{ label: '\\text{Anzahl} =', soll: summe(h) }], tipps: ['Zähle Turm für Turm. Die Türme hinten sind oft teilweise verdeckt.', 'Ein Turm hinten hat mindestens so viele Würfel, wie du von seiner Oberseite aus sehen kannst.'], loesung: `\\(${summe(h)}\\) Würfel` }),
      ansichtWahl('v', 'Vorderansicht', vorn(h), 'Welches Bild zeigt die Vorderansicht (von vorne gesehen)?', [seite(h)]),
    ] });
  }
  if (stufe === 'mittel') {
    const h = gebaeude(3, 3, 3);
    return folge({ text: `Das Schrägbild zeigt ein Gebäude aus gleich großen Würfeln.${schraegbild(h)}`, schritte: [
      zahlSchritt({ id: 'n', titel: 'Würfel zählen', frage: 'Aus wie vielen Würfeln besteht das Gebäude?', felder: [{ label: '\\text{Anzahl} =', soll: summe(h) }], tipps: ['Zähle Turm für Turm, von hinten nach vorne.'], loesung: `\\(${summe(h)}\\) Würfel` }),
      ansichtWahl('v', 'Vorderansicht', vorn(h), 'Welches Bild zeigt die Vorderansicht?', [seite(h)]),
      ansichtWahl('s', 'Seitenansicht', seite(h), 'Welches Bild zeigt die Ansicht von rechts? (Links im Bild ist vorne.)', [vorn(h)]),
    ] });
  }
  const h = gebaeude(3, 3, 3);
  return folge({ text: `Der Höhenplan zeigt von oben, aus wie vielen Würfeln jeder Turm besteht.${plan(h)}`, schritte: [
    zahlSchritt({ id: 'n', titel: 'Würfel zählen', frage: 'Aus wie vielen Würfeln besteht das Gebäude?', felder: [{ label: '\\text{Anzahl} =', soll: summe(h) }], tipps: ['Addiere alle Zahlen des Plans.'], loesung: `\\(${h.flat().filter(Boolean).join(' + ')} = ${summe(h)}\\)` }),
    ansichtWahl('s', 'Seitenansicht', seite(h), 'Welches Bild zeigt die Ansicht von rechts? (Links im Bild ist vorne.)', [vorn(h)]),
    zahlSchritt({ id: 'o', titel: 'Oberfläche', frage: 'Das Gebäude wird komplett angestrichen, auch die Unterseite. Wie viele Würfelflächen werden angemalt?', felder: [{ label: '\\text{Flächen} =', soll: oberflaeche(h) }], tipps: ['Alle Würfel haben zusammen \\(6 \\cdot n\\) Flächen. Jede Stelle, an der zwei Würfel zusammenstoßen, verdeckt zwei Flächen.', 'Zähle die Berührstellen: nebeneinander und übereinander.'], loesung: `\\(6 \\cdot ${summe(h)} - 2 \\cdot ${(6 * summe(h) - oberflaeche(h)) / 2} = ${oberflaeche(h)}\\)` }),
  ] });
}

// Aufgabenarten: jede Art entspricht einem Aufgabentyp (bisher über die Stufe gewählt)
export const arten = [
  { id: 'vorderansicht', titel: 'Würfel zählen, Vorderansicht' },
  { id: 'ansichten', titel: 'Mehrere Ansichten' },
  { id: 'hoehenplan', titel: 'Höhenplan' },
];
export function neueAufgabe(stufe, art) {
  ({ stufe } = artZweig(art, { vorderansicht: 'leicht', ansichten: 'mittel', hoehenplan: 'schwer' }, stufe));
  return neueAufgabeStufe(stufe);
}
