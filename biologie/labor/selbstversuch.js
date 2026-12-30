// Labor „Selbstversuche“: Reaktionszeit, blinder Fleck, Stroop-Test, Puls und Nachbild
import { labor, $, chips, setzeChip, vollKnopf, aufgaben } from './rahmen.js';
import { CSS } from './selbstversuch-ui.js';
import reaktion from './selbstversuch-reaktion.js';
import fleck from './selbstversuch-fleck.js';
import stroop from './selbstversuch-stroop.js';
import puls from './selbstversuch-puls.js';
import nachbild from './selbstversuch-nachbild.js';

const V = { reaktion: { name: 'Reaktionszeit', ...reaktion }, fleck: { name: 'Blinder Fleck', ...fleck }, stroop: { name: 'Farben und Wörter', ...stroop }, puls: { name: 'Puls', ...puls }, nachbild: { name: 'Nachbild', ...nachbild } };

export default (el) => labor(el, CSS, (box, ctx) => {
  box.classList.add('sv');
  box.innerHTML = `${chips(V, 'reaktion')}
  <div class="lb-haupt">
    <div class="lb-kopf"><p class="sv-ziel"></p>${vollKnopf()}</div>
    <div class="lb-buehne"></div>
    <p class="sv-sag" role="status"></p>
    <div class="lb-regler"></div>
    <div class="lb-leiste"></div>
  </div>
  <div class="lb-zwei">
    <section class="lb-karte" aria-label="Ergebnis"><h3>Ergebnis</h3><div class="sv-diag"></div><div class="sv-befund"></div><details><summary>Was passiert da?</summary><div class="sv-erkl"></div></details></section>
    <section class="sv-aufgaben"></section>
  </div>
  <p class="sv-privat">Alles bleibt auf deinem Gerät. Nichts wird gespeichert oder gesendet.</p>`;
  const geloest = aufgaben($('.sv-aufgaben', box), [
    { id: 'reaktion', text: 'Miss Sehen und Hören mit je 5 Durchgängen. Wo ist der Median kleiner?', nach: 'Meist beim Hören, weil Haarzellen Reize schneller umwandeln als Lichtsinneszellen.' },
    { id: 'fleck', text: 'Finde deinen blinden Fleck und miss seine Lage.', nach: 'Er liegt etwa 15° neben der Blickrichtung. Dort verlässt der Sehnerv das Auge.' },
    { id: 'stroop', text: 'Schaffe alle 20 Wörter. Welche Art dauert länger?', nach: 'Meist die unpassenden, weil Lesen von selbst abläuft und stört.' },
    { id: 'puls', text: 'Miss deinen Puls in Ruhe und danach mindestens 40 s Erholung.', nach: 'Der Parasympathikus bremst das Herz wieder auf den Ruhewert zu.' },
  ]);
  const diag = $('.sv-diag', box), befund = $('.sv-befund', box);
  let v = null;
  const S = {
    F: ctx.F, ruhig: ctx.ruhig, daten: {}, geloest, haupt: $('.lb-haupt', box), buehne: $('.lb-buehne', box), regler: $('.lb-regler', box), leiste: $('.lb-leiste', box),
    sag: (t) => { $('.sv-sag', box).textContent = t; },
    neu: () => { if (v && !v.ergebnis(diag, befund)) { diag.innerHTML = ''; befund.innerHTML = '<p class="sv-leer">Hier erscheinen deine Messwerte.</p>'; } },
  };
  function zeige(k) {
    v?.weg(); v = null; S.buehne.innerHTML = S.regler.innerHTML = S.leiste.innerHTML = ''; setzeChip(box, k);
    $('.sv-ziel', box).textContent = V[k].ziel; $('.sv-erkl', box).innerHTML = V[k].erkl; $('details', box).open = false;
    v = V[k].bau(S); S.neu();
  }
  box.addEventListener('click', (e) => {
    const c = e.target.closest('[data-bsp]'); if (c) { zeige(c.dataset.bsp); return; }
    const s = e.target.closest('[data-seg] [data-k]'); if (s) { v.seg?.(s.closest('[data-seg]').dataset.seg, s.dataset.k); return; }
    const a = e.target.closest('[data-a]'); if (a) v.aktion?.(a.dataset.a);
  });
  box.addEventListener('input', (e) => { if (e.target.dataset.r) v.regler?.(e.target.dataset.r, +e.target.value); });
  zeige('reaktion');
  return {
    takt: (t, dt) => v?.takt?.(t, dt), taste: (e) => v?.taste?.(e),
    groesse() { v?.groesse?.(); S.neu(); }, farben: () => v?.farben?.(), weg() { v?.weg(); v = null; },
  };
});
