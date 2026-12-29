// Translation am Ribosom, Codon für Codon
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const CODE = { AUG: 'Met', GAG: 'Glu', GUG: 'Val', CCU: 'Pro', AAA: 'Lys', UCU: 'Ser', UAA: 'Stopp', GGC: 'Gly', CUA: 'Leu', AAU: 'Asn', CUU: 'Leu', AAG: 'Lys', UAG: 'Stopp', CUC: 'Leu' };
const RNA = { normal: 'AUGGAGCCUAAAUCUUAA', subst: 'AUGGUGCCUAAAUCUUAA', dele: 'AUGGGCCUAAAUCUUAA', stopp: 'AUGUAGCCUAAAUCUUAA' }, KOMP = { A: 'U', U: 'A', G: 'C', C: 'G' };
const kod = (s) => RNA[s.r].match(/.{3}/g), ende = (s) => { const k = kod(s).findIndex((x) => CODE[x] === 'Stopp'); return k < 0 ? kod(s).length : k; };
export default (el) => sim(el, {
  alt: 'Ribosom liest eine mRNA und bildet eine Aminosäurekette', hoehe: 330,
  wahl: [{ id: 'r', name: 'mRNA', werte: { normal: 'normal', subst: 'Base getauscht', dele: 'Base fehlt', stopp: 'früher Stopp' }, wert: 'normal' }], regler: [{ id: 'i', name: 'Codon', min: 1, max: 6, schritt: 1, wert: 2, text: (v) => `${v}.` }],
  zeichne(c, s) {
    const F = c.F, K = kod(s), e = ende(s), i = Math.min(s.i - 1, e), w = Math.min(24, c.b / 15), mx = c.b / 2, y = 232, X = (n) => mx + (n - i * 3 - 1) * w, stopp = i >= e;
    c.kasten(mx - w * 3.1, y - 86, w * 6.2, 82, F.himmel, { r: 34 }); c.kasten(mx - w * 3.6, y - 16, w * 7.2, 62, F.himmel, { r: 28 }); c.text('Ribosom', mx, y + 58, { farbe: F.grau, fett: true });
    c.linie(Math.max(0, X(-0.7)), y + 16, Math.min(c.b, X(RNA[s.r].length - 0.3)), y + 16, F.orange, 5);
    [...RNA[s.r]].forEach((b, n) => { const x = X(n), jetzt = Math.floor(n / 3) === i; if (x < -20 || x > c.b + 20) return; c.kasten(x - w / 2 + 1.5, y - 10, w - 3, 24, jetzt ? F.orange : F.karte, { r: 5, rand: F.orange, dicke: 1.5 }); c.text(b, x, y + 2.5, { fett: true, gr: 14, farbe: jetzt ? F.karte : F.text }); });
    c.text('5′', Math.max(12, X(-1.4)), y + 16, { fett: true, farbe: F.orange, grund: true });
    if (!stopp && K[i]) { [...K[i]].forEach((b, n) => { c.kasten(X(i * 3 + n) - w / 2 + 1.5, y - 37, w - 3, 24, F.violett, { r: 5 }); c.text(KOMP[b], X(i * 3 + n), y - 24.5, { fett: true, gr: 14, farbe: F.karte }); }); c.linie(mx, y - 38, mx, y - 92, F.violett, 6); c.text('tRNA', mx + 12, y - 62, { aus: 'left', fett: true, farbe: F.violett }); }
    else c.text('Stoppcodon: Kette löst sich', mx, y - 50, { fett: true, farbe: F.rot });
    const kette = K.slice(0, stopp ? e : i + 1), o = stopp ? 80 : 118, normal = kod({ r: 'normal' }); const px = (n) => mx - (kette.length - 1 - n) * 41; if (kette.length > 1) c.linie(px(0), o, mx, o, F.grau, 4); kette.forEach((k, n) => { const x = px(n), f = CODE[k] === CODE[normal[n]] ? F.gruen : F.rot; c.kreis(x, o, 18, f); c.text(CODE[k], x, o + 1, { fett: true, gr: 12.5, farbe: F.karte }); });
    c.text('Aminosäurekette', 8, 16, { aus: 'left', fett: true, farbe: F.gruen }); c.text('rot: anders als normal', 8, 36, { aus: 'left', farbe: F.rot, gr: 12.5 });
  },
  anzeige: (s) => { const i = Math.min(s.i - 1, ende(s)), k = kod(s)[i]; return [['Codon', k || 'Ende'], ['Anticodon', CODE[k] === 'Stopp' || !k ? 'keins' : [...k].map((b) => KOMP[b]).join('')], ['Bedeutung', CODE[k] || 'mRNA zu Ende']]; },
});
