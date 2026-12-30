// Blinder Fleck: Maßstab mit der Scheckkarte, wandernder Punkt, ergänzte Linie
import { $, de, seg, setzeSeg, knopf, regler, leinwand } from './rahmen.js';

const KARTE = [85.6, 53.98], RAD = Math.PI / 180;

export default {
  ziel: 'Wo in deinem Auge siehst du nichts?',
  erkl: `<p>An einer Stelle der Netzhaut verlässt der Sehnerv das Auge. Dort sitzen keine Zapfen und keine Stäbchen. Ein Bild, das genau darauf fällt, siehst du nicht.</p>
    <p>Diese Stelle liegt im Auge auf der Seite der Nase. Die Linse dreht das Bild um. Darum fehlt der Punkt außen, beim rechten Auge also rechts vom Kreuz, etwa 15° neben der Blickrichtung.</p>
    <p>Im Alltag merkst du das nicht. Das andere Auge sieht die fehlende Stelle, und das Gehirn ergänzt sie aus der Umgebung. Deshalb wirkt der Balken mit Lücke durchgehend.</p>
    <p>Bei Tintenfischen liegen die Nervenfasern hinter den Sinneszellen. Sie haben keinen blinden Fleck.</p>
    <p class="lb-klein">Winkel = arctan (Abstand des Punktes vom Kreuz : Abstand des Auges vom Bildschirm)</p>`,
  bau(S) {
    const D = S.daten.fleck ??= { px: S.buehne.clientWidth < 560 ? 6 : 3.78, d: S.buehne.clientWidth < 560 ? 15 : 40, rechts: null, links: null };
    let modus = 'masstab', auge = 'rechts', phase = 'bereit', laeuft = false, w = 6, weg = 0, alt = '';
    S.buehne.innerHTML = '<canvas class="sv-canvas" role="img"></canvas>'; const cv = $('canvas', S.buehne), male = leinwand(cv);
    S.regler.innerHTML = regler('px', 'Größe der Karte', 2, 9, 0.02, D.px) + regler('d', 'Abstand Auge zum Bildschirm', 10, 70, 1, D.d) + regler('w', 'Winkel des Punktes', 4, 25, 0.1, w);
    S.leiste.innerHTML = seg('Schritt', { masstab: 'Maßstab', punkt: 'Messen', linie: 'Balken' }, modus) + `<span data-o="auge">${seg('Auge', { rechts: 'Rechtes Auge', links: 'Linkes Auge' }, auge)}</span><span data-o="haupt"></span>`;
    const o = (n) => $(`[data-o="${n}"]`, S.haupt), lab = (n) => $(`[data-r="${n}"]`, S.haupt).parentElement;
    const maxW = () => Math.min(25, Math.atan((cv.clientWidth - 36) / D.px / 10 / D.d) / RAD), px = (g) => Math.tan(g * RAD) * D.d * 10 * D.px;
    const mitte = () => (D[auge] ? (D[auge][0] + D[auge][1]) / 2 : 15.5);
    function zeig() {
      const m = modus === 'masstab';
      lab('px').hidden = !m; lab('d').hidden = m; lab('w').hidden = m; o('auge').hidden = m;
      w = Math.min(w, maxW()); const r = $('[data-r="w"]', S.haupt); r.max = maxW().toFixed(1); r.value = w;
      o('px').textContent = `${de(D.px, 2)} Pixel je mm`; o('d').textContent = `${D.d} cm`; o('w').textContent = `${de(w, 1)}°`;
      const h = m ? ['weiter', 'Karte passt'] : modus === 'linie' ? null : { bereit: ['los', 'Punkt loslaufen lassen'], suche: ['weg', 'Punkt ist weg'], weg: ['da', 'Punkt ist wieder da'], fertig: ['los', 'Noch einmal'] }[phase];
      const html = h ? knopf(h[0], h[1], 'haupt') + (phase === 'suche' || phase === 'weg' ? ' ' + knopf('halt', laeuft ? 'Anhalten' : 'Weiter') : '') : '';
      if (html !== alt) { alt = html; o('haupt').innerHTML = html; }
      const zu = auge === 'rechts' ? 'linke' : 'rechte', eng = maxW() < 18.5;
      S.sag(m ? `Halte eine Scheckkarte auf den Bildschirm. Stelle den Regler ein, bis der Rahmen genauso groß ist.`
        : modus === 'linie' ? `Halte das ${zu} Auge zu und schau nur auf das Kreuz. Fällt die Lücke auf den blinden Fleck, wirkt der Balken ganz.`
        : phase === 'bereit' ? `Halte das ${zu} Auge zu. Schau nur auf das Kreuz, ${D.d} cm vor dem Bildschirm.${eng ? ' Geh näher heran, damit der Platz reicht.' : ''}`
        : phase === 'suche' ? 'Schau auf das Kreuz. Tippe, sobald der Punkt verschwindet.' : phase === 'weg' ? 'Bleib beim Kreuz. Tippe, sobald der Punkt wieder auftaucht.'
        : `Der Punkt war von ${de(D[auge][0], 1)}° bis ${de(D[auge][1], 1)}° verschwunden.`);
      cv.setAttribute('aria-label', m ? 'Rahmen in der Größe einer Scheckkarte' : `Kreuz und ${modus === 'linie' ? 'Balken mit Lücke' : 'Punkt'} im Winkel von ${de(w, 1)} Grad`);
      mal();
    }
    function mal() {
      const { x, b, h } = male(), F = S.F;
      if (modus === 'masstab') {
        // auf schmalen Bildschirmen zählt die kurze Seite, die Karte darf unten hinausragen
        const hoch = b < 560, B = (hoch ? KARTE[1] : KARTE[0]) * D.px, H = (hoch ? KARTE[0] : KARTE[1]) * D.px, l = (b - B) / 2, o = Math.max(34, (h - H) / 2);
        x.fillStyle = F.hell; x.strokeStyle = F.fach; x.lineWidth = 2.5; x.beginPath(); x.roundRect(l, o, B, H, 3.2 * D.px); x.fill(); x.stroke();
        x.fillStyle = F.stark; x.beginPath(); if (hoch) x.roundRect(l + B * 0.42, o + 10 * D.px, 9 * D.px, 11 * D.px, 6); else x.roundRect(l + 10 * D.px, o + H * 0.36, 11 * D.px, 9 * D.px, 6); x.fill();
        x.strokeStyle = F.grau; x.lineWidth = 1.5; x.beginPath(); x.moveTo(l, o - 13); x.lineTo(l + B, o - 13); x.moveTo(l, o - 18); x.lineTo(l, o - 8); x.moveTo(l + B, o - 18); x.lineTo(l + B, o - 8); x.stroke();
        const t = hoch ? 'kurze Seite 54,0 mm' : '85,6 mm'; x.font = '600 14px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; const tb = x.measureText(t).width + 14;
        x.fillStyle = F.karte; x.fillRect(b / 2 - tb / 2, o - 23, tb, 20); x.fillStyle = F.text; x.fillText(t, b / 2, o - 13);
        return;
      }
      const s = auge === 'rechts' ? 1 : -1, spanne = px(Math.min(22, maxW())), kx = b / 2 - s * Math.min(spanne / 2, b / 2 - 18), y = h / 2, X = kx + s * px(w);
      x.strokeStyle = F.text; x.lineWidth = 3.5; x.beginPath(); x.moveTo(kx - 11, y); x.lineTo(kx + 11, y); x.moveTo(kx, y - 11); x.lineTo(kx, y + 11); x.stroke();
      if (modus === 'linie') { const L = px(1.6), br = Math.max(7, px(0.8)); x.fillStyle = F.blau; x.fillRect(X - br / 2, 0, br, y - L); x.fillRect(X - br / 2, y + L, br, h); }
      else { x.fillStyle = F.orange; x.beginPath(); x.arc(X, y, Math.max(6, px(0.55)), 0, 7); x.fill(); }
    }
    const setzen = (p, l = false) => { phase = p; laeuft = l; zeig(); };
    function aktion(a) {
      if (a === 'weiter') { modus = 'punkt'; setzeSeg(S.haupt, 'Schritt', modus); w = 6; setzen('bereit'); }
      else if (a === 'los') { w = 6; setzen('suche', true); }
      else if (a === 'halt') { laeuft = !laeuft; zeig(); }
      else if (a === 'weg') { weg = w; setzen('weg', laeuft); }
      else if (a === 'da') {
        if (w - weg < 0.5) { S.sag('Lass den Punkt erst ein Stück weiterlaufen.'); return; }
        D[auge] = [weg, w]; setzen('fertig'); S.neu(); if (mitte() >= 11 && mitte() <= 19) S.geloest('fleck');
      }
    }
    const haupt = () => { const k = $('[data-o="haupt"] button', S.haupt); if (k) aktion(k.dataset.a); };
    const tipp = () => { if (phase === 'suche' || phase === 'weg') haupt(); };
    cv.addEventListener('click', tipp); zeig();
    return {
      aktion,
      seg(n, k) { if (n === 'Schritt') modus = k; else auge = k; setzeSeg(S.haupt, n, k); w = modus === 'linie' ? mitte() : 6; setzen('bereit'); },
      regler(id, v) { if (id === 'w') { w = v; laeuft = false; if (modus === 'punkt' && (phase === 'bereit' || phase === 'fertig')) phase = 'suche'; } else D[id] = v; zeig(); },
      takt(t, dt) {
        if (!laeuft || modus !== 'punkt') return;
        w += 1.1 * dt; if (w >= maxW()) { w = maxW(); setzen('bereit'); S.sag('Der Punkt ist am Rand angekommen. Geh etwas näher heran und miss noch einmal.'); return; }
        o('w').textContent = `${de(w, 1)}°`; $('[data-r="w"]', S.haupt).value = w; mal();
      },
      taste(e) { if (e.key === ' ' || e.key === 'Enter') { if (!e.repeat) haupt(); return true; } return false; },
      groesse: zeig, farben: mal,
      ergebnis(diag, text) {
        const da = ['rechts', 'links'].filter((k) => D[k]); if (!da.length) return false;
        const B = Math.max(260, diag.clientWidth), L = 104, Z = 50, H = da.length * Z + 62, X = (g) => L + (g / 25) * (B - L - 14);
        let t = `<rect x="${X(12)}" y="4" width="${X(18) - X(12)}" height="${H - 46}" rx="6" style="fill:var(--hell)"/>`;
        for (let g = 0; g <= 25; g += 5) t += `<path d="M${X(g)} 4V${H - 40}" style="stroke:var(--linie)"/><text x="${X(g)}" y="${H - 23}" text-anchor="middle">${g}°</text>`;
        da.forEach((k, i) => { const [a, e] = D[k], y = i * Z + 32, m = (a + e) / 2; t += `<text class="st" x="0" y="${y - 3}">${k === 'rechts' ? 'Rechtes Auge' : 'Linkes Auge'}</text><text x="0" y="${y + 15}">Mitte ${de(m, 1)}°</text><path d="M${X(a)} ${y}H${X(e)}" stroke-width="14" stroke-linecap="round" style="stroke:var(--z-orange)"/><path d="M${X(m)} ${y - 13}V${y + 13}" stroke-width="3.500" stroke-linecap="round" style="stroke:var(--text)"/>`; });
        diag.innerHTML = `<svg viewBox="0 0 ${B} ${H}" height="${H}" role="img" aria-label="Lage des blinden Flecks: ${da.map((k) => `${k} ${de(D[k][0], 1)} bis ${de(D[k][1], 1)} Grad`).join(', ')}">${t}<text x="${B - 14}" y="${H - 4}" text-anchor="end">Winkel neben dem Kreuz</text></svg>`;
        text.innerHTML = '<p>Orange ist der Bereich, in dem der Punkt verschwunden war.</p><p class="lb-klein">Der graue Streifen zeigt, wo der blinde Fleck meistens liegt: etwa 12° bis 18°, Mitte um 15°. Abweichungen kommen vor allem vom geschätzten Abstand und davon, dass der Blick wandert.</p>'; return true;
      },
      weg() { cv.removeEventListener('click', tipp); },
    };
  },
};
