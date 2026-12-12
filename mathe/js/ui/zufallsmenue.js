// Kleines Auswahlmenü am Knopf: Kategorien für Zufallsobjekte

let offen = null;

export function zufallsMenue(anker, kategorien, onWahl) {
  schliessen();
  const m = document.createElement('div');
  m.className = 'zufall-menue';
  m.innerHTML = `<button data-k="">Beliebig</button>${kategorien.map((k) => `<button data-k="${k.id}"><span>${k.titel}</span>${k.bsp ? `<small>${k.bsp}</small>` : ''}</button>`).join('')}`;
  document.body.append(m);
  const r = anker.getBoundingClientRect();
  const h = m.offsetHeight, w = m.offsetWidth;
  const unten = r.bottom + 6 + h < innerHeight;
  m.style.top = `${Math.max(8, unten ? r.bottom + 6 : r.top - 6 - h)}px`;
  m.style.left = `${Math.min(innerWidth - w - 8, Math.max(8, r.left))}px`;
  m.addEventListener('click', (e) => {
    const b = e.target.closest('[data-k]');
    if (!b) return;
    const id = b.dataset.k || kategorien[Math.floor(Math.random() * kategorien.length)].id;
    schliessen();
    onWahl(id);
  });
  const weg = (e) => { if (!m.contains(e.target) && !anker.contains(e.target)) schliessen(); };
  const taste = (e) => { if (e.key === 'Escape') schliessen(); };
  setTimeout(() => { document.addEventListener('pointerdown', weg); document.addEventListener('keydown', taste); });
  offen = { m, weg, taste };
}

export function schliessen() {
  if (!offen) return;
  offen.m.remove();
  document.removeEventListener('pointerdown', offen.weg);
  document.removeEventListener('keydown', offen.taste);
  offen = null;
}
