// Formeln mit KaTeX setzen. Im Text: \( … \) für Formeln.

export function formel(tex, { block = false } = {}) {
  try {
    return window.katex.renderToString(tex, { displayMode: block, throwOnError: false, strict: false });
  } catch {
    return String(tex).replace(/[&<>]/g, (c) => `&#${c.charCodeAt(0)};`);
  }
}

// Text mit eingebetteten \( … \) in HTML umwandeln
export function mitFormeln(html) {
  return String(html).replace(/\\\((.+?)\\\)/g, (_, t) => formel(t));
}
