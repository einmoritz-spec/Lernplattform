// Kreuzungsquadrat für ein Merkmal, intermediär, Blutgruppen und zwei Merkmale
const E = {
  einfach: { name: 'Dominant und rezessiv', g: ['AA', 'Aa', 'aa'], wert: ['Aa', 'Aa'], ph: (x) => x.includes('A') ? ['gelb', 'var(--z-gelb)'] : ['grün', 'var(--z-gruen)'] },
  mitte: { name: 'Intermediär', g: ['rr', 'rw', 'ww'], wert: ['rw', 'rw'], ph: (x) => x === 'rr' ? ['rot', 'var(--z-rot)'] : x === 'ww' ? ['weiß', 'var(--flaeche)'] : ['rosa', 'color-mix(in srgb, var(--z-rot) 40%, var(--flaeche))'] },
  blut: { name: 'Blutgruppen', g: ['AA', 'A0', 'BB', 'B0', 'AB', '00'], wert: ['A0', 'B0'], ph: (x) => x === 'AB' ? ['AB', 'var(--z-violett)'] : x.includes('A') ? ['A', 'var(--z-rot)'] : x.includes('B') ? ['B', 'var(--z-blau)'] : ['0', 'var(--z-gelb)'] },
  zwei: { name: 'Zwei Merkmale', g: ['AABB', 'AaBb', 'aabb', 'Aabb', 'aaBb'], wert: ['AaBb', 'AaBb'], ph: (x) => { const a = x.slice(0, 2).includes('A'), b = x.slice(2).includes('B'); return [`${a ? 'gelb' : 'grün'}, ${b ? 'rund' : 'runzlig'}`, a ? (b ? 'var(--z-gelb)' : 'var(--z-orange)') : b ? 'var(--z-gruen)' : 'var(--z-tuerkis)']; } },
};
const ordne = (a, b) => { const r = { A: 0, B: 1, r: 0, w: 2, a: 2, b: 2, 0: 3 }; return r[a] <= r[b] ? a + b : b + a; };
const keim = (g) => g.length === 2 ? [...g] : [0, 1].flatMap((i) => [2, 3].map((j) => g[i] + g[j])), kombi = (a, b) => a.length === 1 ? ordne(a, b) : ordne(a[0], b[0]) + ordne(a[1], b[1]);
export default (el, eintrag = {}) => {
  let m = /blut/i.test(`${eintrag.titel} ${eintrag.start || ''}`) ? 'blut' : 'einfach', p = [...E[m].wert], n = null; const box = document.createElement('div'); el.append(box);
  const wahl = (i, t) => `<label style="display:grid;gap:4px;font-weight:600;font-size:14px;flex:1 1 120px">${t}<select data-p="${i}" style="font:inherit;font-size:16px;padding:9px 10px;border-radius:9px;border:1px solid var(--linie-stark);background:var(--flaeche);color:var(--text)">${E[m].g.map((g) => `<option${g === p[i] ? ' selected' : ''}>${g}</option>`).join('')}</select></label>`;
  const male = () => {
    const X = E[m], a = keim(p[0]), b = keim(p[1]), alle = b.flatMap((y) => a.map((x) => kombi(x, y))), z = {}, gz = {}; for (const k of alle) { const f = X.ph(k); (z[f[0]] ??= [0, f[1]])[0]++; gz[k] = (gz[k] || 0) + 1; }
    const l = Object.entries(z).sort((x, y) => y[1][0] - x[1][0]), ggt = (x, y) => y ? ggt(y, x % y) : x, t = l.reduce((x, y) => ggt(x, y[1][0]), 0), kopf = 'font-weight:700;text-align:center;padding:6px 2px', gr = a.length > 2 ? 13 : 17;
    box.innerHTML = `<div role="radiogroup" aria-label="Art der Vererbung" style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">${Object.entries(E).map(([k, e]) => `<button type="button" role="radio" aria-checked="${k === m}" class="knopf ${k === m ? 'haupt' : 'leise'}" data-m="${k}">${e.name}</button>`).join('')}</div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:12px">${wahl(0, 'Mutter')}${wahl(1, 'Vater')}</div>
      <div style="display:grid;grid-template-columns:44px repeat(${a.length},minmax(0,1fr));gap:4px;max-width:440px"><span></span>${a.map((x) => `<span style="${kopf}">${x}</span>`).join('')}${b.map((y) => `<span style="${kopf};align-self:center">${y}</span>${a.map((x) => { const k = kombi(x, y), f = X.ph(k); return `<span style="border:1px solid var(--linie-stark);border-radius:8px;background:color-mix(in srgb, ${f[1]} 38%, var(--flaeche));text-align:center;padding:${a.length > 2 ? '9px 1px' : '14px 2px'};font-weight:700;font-size:${gr}px">${k}${a.length > 2 ? '' : `<br><small style="font-weight:500">${f[0]}</small>`}</span>`; }).join('')}`).join('')}</div>
      <p style="margin:12px 0 6px"><b>Phänotyp:</b> ${l.map(([k, v]) => `<span style="display:inline-block;width:13px;height:13px;border-radius:4px;border:1px solid var(--linie-stark);vertical-align:-1px;background:color-mix(in srgb, ${v[1]} 60%, var(--flaeche))"></span> ${v[0] / t} ${k}`).join(' : ')}</p>
      ${a.length === 2 ? `<p style="margin:0 0 10px"><b>Genotyp:</b> ${Object.entries(gz).map(([k, v]) => `${v / Object.values(gz).reduce(ggt, 0)} ${k}`).join(' : ')}</p>` : ''}
      <button type="button" class="knopf leise" data-n>100 Nachkommen auslosen</button>${n ? `<p style="margin:10px 0 0">${n.map(([k, v, e]) => `${k}: <b>${v}</b> (erwartet ${String(e).replace('.', ',')})`).join('<br>')}</p>` : ''}`;
    male.los = () => { const c = {}; for (let i = 0; i < 100; i++) { const f = X.ph(alle[Math.floor(Math.random() * alle.length)])[0]; c[f] = (c[f] || 0) + 1; } n = l.map(([k, v]) => [k, c[k] || 0, Math.round(v[0] / alle.length * 1000) / 10]); };
  };
  box.addEventListener('click', (e) => { const k = e.target.closest('button'); if (!k) return; if (k.dataset.m) { m = k.dataset.m; p = [...E[m].wert]; n = null; } else male.los(); male(); });
  box.addEventListener('change', (e) => { p[+e.target.dataset.p] = e.target.value; n = null; male(); });
  male(); return () => box.remove();
};
