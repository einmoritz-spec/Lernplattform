// Kleines Auswahlmenü am Knopf: Kategorien für Zufallsobjekte

let offen = null;

export function zufallsMenue(anker, kategorien, onWahl) {
  const nochmal = offen?.anker === anker; // zweiter Klick auf denselben Knopf schließt
  schliessen();
  if (nochmal) return;
  const m = document.createElement('div');
  m.className = 'zufall-menue';
  m.innerHTML = `<button data-k="">Beliebig</button>${kategorien.map((k) => `<button data-k="${k.id}"><span>${k.titel}</span>${k.bsp ? `<small>${k.bsp}</small>` : ''}</button>`).join('')}`;
  document.body.append(m);
  const r = anker.getBoundingClientRect();
  // auf die Seite mit mehr Platz, und nie über den Knopf selbst
  const unten = innerHeight - r.bottom - 14, oben = r.top - 14;
  const nachUnten = m.offsetHeight <= unten || unten >= oben;
  m.style.maxHeight = `${Math.max(160, Math.min(m.offsetHeight, nachUnten ? unten : oben))}px`;
  m.style.top = `${nachUnten ? r.bottom + 6 : Math.max(8, r.top - 6 - m.offsetHeight)}px`;
  m.style.left = `${Math.max(8, Math.min(innerWidth - m.offsetWidth - 8, r.left))}px`;
  m.addEventListener('click', (e) => {
    const b = e.target.closest('[data-k]');
    if (!b) return;
    const id = b.dataset.k || kategorien[Math.floor(Math.random() * kategorien.length)].id;
    schliessen();
    onWahl(id);
  });
  const weg = (e) => { if (!m.contains(e.target) && !anker.contains(e.target)) schliessen(); };
  const taste = (e) => { if (e.key === 'Escape') schliessen(); };
  setTimeout(() => { if (offen?.m !== m) return; document.addEventListener('pointerdown', weg); document.addEventListener('keydown', taste); });
  addEventListener('hashchange', schliessen); // beim Seitenwechsel nicht stehen bleiben
  offen = { m, anker, weg, taste };
}

export function schliessen() {
  if (!offen) return;
  offen.m.remove();
  document.removeEventListener('pointerdown', offen.weg);
  document.removeEventListener('keydown', offen.taste);
  removeEventListener('hashchange', schliessen);
  offen = null;
}
