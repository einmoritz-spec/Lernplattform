// Windows-Fassung der Lernplattform (Mathe, Englisch, Grundschule).
// Alle Inhalte liegen in der App (Ordner web/) und werden über app://lernplattform/ geladen –
// so funktionieren fetch, Module, PDFs und gespeicherte Daten wie auf der Website, ganz ohne Netz.
const { app, BrowserWindow, protocol, net, shell, Menu, session } = require('electron');
const path = require('path');
const fs = require('fs');
const { pathToFileURL } = require('url');

// Installiert: Inhalte liegen neben dem Programm in resources/web (die Bilder entpackt der Installer dorthin)
const WEB = app.isPackaged ? path.join(process.resourcesPath, 'web') : path.join(__dirname, 'web');
const START = 'app://lernplattform/';
const PAGES = 'https://einmoritz-spec.github.io/Lernplattform/';

// Vorgaben aus der ersten exe: echtes Vollbild ohne Titelleiste, nirgends sichtbare Scrollleisten.
// Der Menüpunkt „Offline“ entfällt, weil hier ohnehin alles auf dem Rechner liegt.
const CSS = `
  ::-webkit-scrollbar { width: 0 !important; height: 0 !important; display: none !important; }
  * { scrollbar-width: none !important; }
  #kOffline { display: none !important; }
`;
// Geteilte Links zeigen auf die Website statt auf app://, damit andere sie öffnen können.
const JS = `(() => {
  if (window.__lpDesktop) return; window.__lpDesktop = true;
  const zuWeb = (t) => typeof t === 'string' ? t.split(${JSON.stringify(START)}).join(${JSON.stringify(PAGES)}) : t;
  const c = navigator.clipboard;
  if (c && c.writeText) { const w = c.writeText.bind(c); c.writeText = (t) => w(zuWeb(t)); }
  window.prompt = (msg, wert) => { if (wert && c) c.writeText(wert).catch(() => {}); return null; };
})();`;

protocol.registerSchemesAsPrivileged([{
  scheme: 'app',
  privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true, codeCache: true },
}]);

if (!app.requestSingleInstanceLock()) { app.quit(); }
app.on('second-instance', () => {
  const w = BrowserWindow.getAllWindows()[0];
  if (w) { if (w.isMinimized()) w.restore(); w.focus(); }
});

function dateiFuer(urlText) {
  const u = new URL(urlText);
  let p = decodeURIComponent(u.pathname);
  const voll = path.normalize(path.join(WEB, p));
  if (!voll.startsWith(WEB)) return null;
  try {
    if (fs.statSync(voll).isDirectory()) return path.join(voll, 'index.html');
  } catch { /* gibt es nicht – unten 404 */ }
  return voll;
}

function einrichten(w) {
  const wc = w.webContents;
  wc.on('did-finish-load', () => { wc.insertCSS(CSS).catch(() => {}); wc.executeJavaScript(JS).catch(() => {}); });
  wc.on('did-frame-finish-load', () => { wc.insertCSS(CSS).catch(() => {}); });
  // Links ins Internet im normalen Browser öffnen, eigene Seiten (z. B. PDFs, Druckansichten) in der App
  wc.setWindowOpenHandler(({ url }) => {
    if (/^https?:|^mailto:/.test(url)) { shell.openExternal(url); return { action: 'deny' }; }
    return {
      action: 'allow',
      overrideBrowserWindowOptions: { autoHideMenuBar: true, backgroundColor: '#ffffff', webPreferences: webPrefs() },
    };
  });
  wc.on('did-create-window', (kind) => einrichten(kind));
  wc.on('will-navigate', (e, url) => {
    if (/^https?:/.test(url)) { e.preventDefault(); shell.openExternal(url); }
  });
  // Tasten wie im Browser (es gibt kein Menü): F5 neu laden, Strg +/−/0 Zoom; Schließen mit Alt+F4
  wc.on('before-input-event', (e, k) => {
    if (k.type !== 'keyDown') return;
    const strg = k.control || k.meta;
    if (k.key === 'F5' || (strg && k.key.toLowerCase() === 'r')) { wc.reload(); e.preventDefault(); }
    else if (strg && (k.key === '+' || k.key === '=')) { wc.setZoomLevel(wc.getZoomLevel() + 0.5); e.preventDefault(); }
    else if (strg && k.key === '-') { wc.setZoomLevel(wc.getZoomLevel() - 0.5); e.preventDefault(); }
    else if (strg && k.key === '0') { wc.setZoomLevel(0); e.preventDefault(); }
  });
}

function webPrefs() {
  return { contextIsolation: true, sandbox: true, nodeIntegration: false, plugins: true, spellcheck: false, backgroundThrottling: true };
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  protocol.handle('app', (req) => {
    const datei = dateiFuer(req.url);
    if (!datei) return new Response('Nicht gefunden', { status: 404 });
    return net.fetch(pathToFileURL(datei).toString(), { headers: req.headers });
  });
  // Downloads (PDF/Word-Export) mit Speichern-Dialog, Vorschlag: Ordner „Downloads“
  session.defaultSession.on('will-download', (e, item) => {
    item.setSaveDialogOptions({ defaultPath: path.join(app.getPath('downloads'), item.getFilename()) });
  });

  const w = new BrowserWindow({
    width: 1400, height: 900,
    frame: false,
    fullscreen: true,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: '#f5f7fa',
    title: 'Lernplattform',
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: webPrefs(),
  });
  einrichten(w);
  w.once('ready-to-show', () => { w.show(); w.setFullScreen(true); });
  w.loadURL(START);
});

app.on('window-all-closed', () => app.quit());
