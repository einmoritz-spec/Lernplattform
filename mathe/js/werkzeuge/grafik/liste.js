// Kleine Bausteine für die Seitenliste von Grafik und 3D.

// Auf dem Handy lässt sich die Liste wegklappen, damit die Zeichnung groß wird.
export function listenSchalter(werkzeug, liste) {
  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'liste-schalter';
  const zeige = (zu) => {
    werkzeug.classList.toggle('liste-zu', zu);
    b.textContent = zu ? 'Eingaben zeigen ▾' : 'Zeichnung vergrößern ▴';
    b.setAttribute('aria-expanded', String(!zu));
  };
  b.onclick = () => zeige(!werkzeug.classList.contains('liste-zu'));
  zeige(false);
  liste.after(b);
}

// Meldung oben in der Liste mit einem Knopf, z. B. „Rückgängig“
export function hinweisLeiste(liste) {
  const el = document.createElement('div');
  el.className = 'g-meldung';
  el.setAttribute('role', 'status');
  el.hidden = true;
  liste.prepend(el);
  let timer = 0;
  return {
    zeige(text, knopf, tun) {
      clearTimeout(timer);
      el.innerHTML = '<span></span>';
      el.firstChild.textContent = text;
      if (knopf) {
        const b = document.createElement('button');
        b.type = 'button';
        b.textContent = knopf;
        b.onclick = () => { el.hidden = true; tun(); };
        el.append(b);
      }
      el.hidden = false;
      timer = setTimeout(() => { el.hidden = true; }, 15000);
    },
  };
}
