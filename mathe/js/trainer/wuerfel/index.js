// Trainer: Würfelgebäude – Schrägbild lesen, Würfel zählen, Ansichten und Oberfläche
import { zufall, wahl, mischen } from '../gemeinsam.js';
import { folge, zahlSchritt, auswahlSchritt } from '../funktionsklassen/gemeinsam.js';

export const titel = 'Würfelgebäude';
export const stufen = ['leicht', 'mittel', 'schwer'];

// h[d][c]: Höhe an Reihe d (0 = vorne) und Spalte c (0 = links)
const S = 34, DX = 15, DY = 17;
// alle Flächen des Schrägbilds in Zeichenreihenfolge (hinten zuerst); oben: Deckfläche des obersten Würfels oder Bodenfeld
function flaechen(h) {
  const R = h.length, C = h[0].length, y0 = Math.max(...h.flat()) * S + R * DY + 12;
  const l = [];
  for (let d = R - 1; d >= 0; d--) for (let c = 0; c < C; c++) {
    const x = 12 + c * S + d * DX, boden = y0 - d * DY;
    if (!h[d][c]) l.push({ d, c, oben: true, farbe: '#f1f5f9', p: [[x, boden], [x + DX, boden - DY], [x + S + DX, boden - DY], [x + S, boden]] });
    for (let z = 0; z < h[d][c]; z++) {
      const y = boden - z * S;
      l.push({ d, c, farbe: '#bfdbfe', p: [[x, y - S], [x + S, y - S], [x + S, y], [x, y]] });
      l.push({ d, c, oben: z === h[d][c] - 1, farbe: '#eff6ff', p: [[x, y - S], [x + DX, y - S - DY], [x + S + DX, y - S - DY], [x + S, y - S]] });
      l.push({ d, c, farbe: '#93c5fd', p: [[x + S, y], [x + S + DX, y - DY], [x + S + DX, y - S - DY], [x + S, y - S]] });
    }
  }
  return { l, B: C * S + R * DX + 24, H: y0 + 12 };
}
const innen = ([x, y], p) => p.reduce((in_, a, i) => { const b = p[(i + p.length - 1) % p.length]; return (a[1] > y) !== (b[1] > y) && x < ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]) + a[0] ? !in_ : in_; }, false);
// Ist von jedem Turm (und jedem leeren Feld) oben genug zu sehen? Sonst wäre das Gebäude nicht eindeutig.
function eindeutig(h) {
  const { l } = flaechen(h);
  return l.every((f, i) => {
    if (!f.oben) return true;
    const [a, b, , d] = f.p;
    let frei = 0, alle = 0;
    for (let u = 0.1; u < 1; u += 0.2) for (let v = 0.1; v < 1; v += 0.2) {
      const q = [a[0] + u * (d[0] - a[0]) + v * (b[0] - a[0]), a[1] + u * (d[1] - a[1]) + v * (b[1] - a[1])];
      alle++; if (!l.slice(i + 1).some((g) => innen(q, g.p))) frei++;
    }
    return frei >= 0.3 * alle;
  });
}
function schraegbild(h) {
  const { l, B, H } = flaechen(h);
  const o = l.map((f) => `<polygon points="${f.p.map((q) => q.join(',')).join(' ')}" fill="${f.farbe}" stroke="${f.farbe === '#f1f5f9' ? '#94a3b8' : '#1e3a8a'}" stroke-width="1.5" stroke-linejoin="round"/>`).join('');
  return `<svg viewBox="0 0 ${B} ${H}" width="100%" role="img" aria-label="Schrägbild eines Würfelgebäudes" style="display:block;max-width:${Math.min(380, B * 1.5)}px;margin:10px auto 0;font-family:Inter,system-ui,sans-serif">${o}</svg>`;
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
  return `<svg class="zs-bild" viewBox="0 0 ${n * s + 16} ${m * s + 16}" width="100%" role="img" aria-label="Säulen mit den Höhen ${werte.join(', ')}" style="display:block;max-width:${n * s * 1.6}px;margin:0 auto">${o}<line x1="4" y1="${8 + m * s}" x2="${n * s + 12}" y2="${8 + m * s}" stroke="#475569" stroke-width="2.5"/></svg>`;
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
  for (let i = 0; i < 4000; i++) {
    const h = Array.from({ length: R }, () => Array.from({ length: C }, () => (Math.random() < 0.15 ? 0 : zufall(1, maxH))));
    const n = summe(h);
    if (n >= R + C && n <= 3 * R * C - 6 && h[0].some(Boolean) && h.every((r) => r.some(Boolean)) && h[0].map((_, c) => h.some((r) => r[c])).every(Boolean) && Math.max(...h.flat()) >= 2 && eindeutig(h)) return h;
  }
  // sichere Rückfallform: Treppe, nach hinten ansteigend
  return Array.from({ length: R }, (_, d) => Array.from({ length: C }, () => Math.min(maxH, d + 1)));
}
function ansichtWahl(id, titelText, werte, frage, andere) {
  const gleich = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
  const kand = [werte];
  const probiere = (w) => { if (w.length === werte.length && w.every((x) => x >= 0) && w.some(Boolean) && !kand.some((k) => gleich(k, w))) kand.push(w); };
  andere.forEach(probiere); probiere([...werte].reverse());
  for (let i = 0; i < 60 && kand.length < 4; i++) { const w = [...werte]; w[zufall(0, w.length - 1)] += wahl([-1, 1]); probiere(w); }
  const opt = mischen(kand.slice(0, 4)).map((w) => ({ id: w.join(''), text: ansicht(w) }));
  return auswahlSchritt({ id, titel: titelText, frage, optionen: opt, soll: werte.join(''),
    tipps: ['Zähle für jede Spalte (bzw. Reihe), wie hoch der höchste Turm ist. Verdeckte Würfel zählen nicht extra.'], loesung: `Höhen der Säulen von links nach rechts: ${werte.join(', ')}.` });
}
const zaehlSchritt = (h, tipps = ['Zähle Turm für Turm, von hinten nach vorne.', 'Ein Turm besteht aus allen Würfeln vom Boden bis zu seiner Oberseite.']) =>
  zahlSchritt({ id: 'n', titel: 'Würfel zählen', frage: 'Aus wie vielen Würfeln besteht das Gebäude?', felder: [{ label: '\\text{Anzahl} =', soll: summe(h) }], tipps, loesung: `\\(${h.flat().filter(Boolean).join(' + ')} = ${summe(h)}\\) Würfel` });
const vorneSchritt = (h) => ansichtWahl('v', 'Vorderansicht', vorn(h), 'Welches Bild zeigt die Vorderansicht (von vorne gesehen)?', [seite(h)]);
const seiteSchritt = (h) => ansichtWahl('s', 'Seitenansicht', seite(h), 'Welches Bild zeigt die Ansicht von rechts? (Links im Bild ist vorne.)', [vorn(h)]);
const BILD = 'Das Schrägbild zeigt ein Gebäude aus gleich großen Würfeln ohne Hohlräume. Graue Felder am Boden sind leer.';
const quaderSchritt = (h) => {
  const B = h[0].length, T = h.length, H = Math.max(...h.flat()), n = B * T * H - summe(h);
  return zahlSchritt({ id: 'q', titel: 'Zum Quader auffüllen', frage: 'Wie viele Würfel fehlen mindestens, bis ein vollständiger Quader entsteht?', felder: [{ label: '\\text{Würfel} =', soll: n }], tipps: ['Wie breit, wie tief und wie hoch muss der kleinste Quader sein?', 'Berechne alle Würfel des Quaders und ziehe die vorhandenen ab.'], loesung: `\\(${B} \\cdot ${T} \\cdot ${H} - ${summe(h)} = ${n}\\)` });
};
const malSchritt = (h) => zahlSchritt({ id: 'o', titel: 'Oberfläche', frage: 'Das Gebäude wird komplett angestrichen, auch die Unterseite. Wie viele Würfelflächen werden angemalt?', felder: [{ label: '\\text{Flächen} =', soll: oberflaeche(h) }], tipps: ['Alle Würfel haben zusammen \\(6 \\cdot n\\) Flächen. Jede Stelle, an der zwei Würfel zusammenstoßen, verdeckt zwei Flächen.', 'Zähle die Berührstellen: nebeneinander, hintereinander und übereinander.'], loesung: `\\(6 \\cdot ${summe(h)} - 2 \\cdot ${(6 * summe(h) - oberflaeche(h)) / 2} = ${oberflaeche(h)}\\)` });

function vorderansicht(stufe) {
  if (stufe === 'leicht') { const h = gebaeude(2, 2, 2); return folge({ text: `${BILD}${schraegbild(h)}`, schritte: [zaehlSchritt(h), vorneSchritt(h)] }); }
  if (stufe === 'mittel') { const h = gebaeude(2, 3, 3); return folge({ text: `${BILD}${schraegbild(h)}`, schritte: [zaehlSchritt(h), vorneSchritt(h)] }); }
  const h = gebaeude(3, 4, 3);
  return folge({ text: `${BILD}${schraegbild(h)}`, schritte: [zaehlSchritt(h), vorneSchritt(h), quaderSchritt(h)] });
}
function ansichten(stufe) {
  if (stufe === 'leicht') { const h = gebaeude(2, 2, 3); return folge({ text: `${BILD}${schraegbild(h)}`, schritte: [vorneSchritt(h), seiteSchritt(h)] }); }
  if (stufe === 'mittel') { const h = gebaeude(3, 3, 3); return folge({ text: `${BILD}${schraegbild(h)}`, schritte: [zaehlSchritt(h), vorneSchritt(h), seiteSchritt(h)] }); }
  // rückwärts: aus zwei Ansichten auf die Anzahl schließen
  let v, s;
  do { v = [zufall(1, 3), zufall(1, 3), zufall(1, 3)]; s = [zufall(1, 3), zufall(1, 3), zufall(1, 3)]; } while (Math.max(...v) !== Math.max(...s));
  const max = s.reduce((sum, t) => sum + v.reduce((u, w) => u + Math.min(t, w), 0), 0);
  const beide = `<div style="display:flex;gap:18px;justify-content:center;align-items:flex-end;flex-wrap:wrap">${[['von vorne', v], ['von rechts (links ist vorne)', s]].map(([n, w]) => `<div style="text-align:center;width:130px">${ansicht(w)}<small>${n}</small></div>`).join('')}</div>`;
  return folge({ text: `Ein Würfelgebäude steht auf einer Grundfläche aus 3 × 3 Feldern. Hier sind zwei seiner Ansichten.${beide}`, schritte: [
    zahlSchritt({ id: 'h', titel: 'Ein Feld', frage: `Wie viele Würfel dürfen höchstens im Turm vorne links stehen?`, felder: [{ label: '\\text{Würfel} =', soll: Math.min(v[0], s[0]) }], tipps: ['Der Turm darf weder in der Vorderansicht noch in der Seitenansicht über die Säule hinausragen.', 'Vorne links gehört zur linken Säule beider Ansichten.'], loesung: `Vorne: höchstens ${v[0]}, von rechts: höchstens ${s[0]}. Also \\(${Math.min(v[0], s[0])}\\).` }),
    zahlSchritt({ id: 'm', titel: 'Größtmögliche Anzahl', frage: 'Aus wie vielen Würfeln kann das Gebäude höchstens bestehen?', felder: [{ label: '\\text{Würfel} =', soll: max }], tipps: ['Fülle jedes der 9 Felder so hoch wie erlaubt.', 'In jedem Feld zählt die kleinere der beiden Säulenhöhen.'], loesung: `Reihe für Reihe die kleinere Höhe: ${s.map((t) => v.map((w) => Math.min(t, w)).join(' + ')).join(' | ')}, zusammen \\(${max}\\).` }),
  ] });
}
function hoehenplan(stufe) {
  const text = (h) => `Der Höhenplan zeigt von oben, wie viele Würfel in jedem Turm stehen. Ein leeres Feld bedeutet: kein Würfel.${plan(h)}`;
  if (stufe === 'leicht') { const h = gebaeude(2, 3, 2); return folge({ text: text(h), schritte: [zaehlSchritt(h, ['Addiere alle Zahlen des Plans.']), vorneSchritt(h)] }); }
  if (stufe === 'mittel') { const h = gebaeude(3, 3, 3); return folge({ text: text(h), schritte: [zaehlSchritt(h, ['Addiere alle Zahlen des Plans.']), vorneSchritt(h), seiteSchritt(h)] }); }
  const h = gebaeude(3, 3, 3);
  return folge({ text: text(h), schritte: [seiteSchritt(h), quaderSchritt(h), malSchritt(h)] });
}

const GEN = { vorderansicht, ansichten, hoehenplan };
export const arten = [
  { id: 'vorderansicht', titel: 'Würfel zählen, Vorderansicht' },
  { id: 'ansichten', titel: 'Mehrere Ansichten' },
  { id: 'hoehenplan', titel: 'Höhenplan' },
];
export function neueAufgabe(stufe, art) {
  const id = GEN[art] ? art : wahl(arten).id;
  return GEN[id](stufe);
}
