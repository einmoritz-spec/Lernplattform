// Setzt Symbol und Programm-Infos der Lernplattform.exe ohne Wine (läuft auch beim Bauen unter Linux).
const fs = require('fs');
const path = require('path');
const ResEdit = require('resedit');

exports.default = async function (ctx) {
  if (ctx.electronPlatformName !== 'win32') return;
  const name = ctx.packager.appInfo.productFilename;
  const exe = path.join(ctx.appOutDir, name + '.exe');
  const version = ctx.packager.appInfo.version;
  const exeNeu = ResEdit.NtExecutable.from(fs.readFileSync(exe), { ignoreCert: true });
  const r = ResEdit.NtExecutableResource.from(exeNeu);

  const ico = ResEdit.Data.IconFile.from(fs.readFileSync(path.join(__dirname, 'res', 'icon.ico')));
  const gruppen = ResEdit.Resource.IconGroupEntry.fromEntries(r.entries);
  const id = gruppen.length ? gruppen[0].id : 1;
  const sprache = gruppen.length ? gruppen[0].lang : 1033;
  ResEdit.Resource.IconGroupEntry.replaceIconsForResource(r.entries, id, sprache, ico.icons.map((i) => i.data));

  const vi = ResEdit.Resource.VersionInfo.fromEntries(r.entries)[0];
  const [a, b, c] = version.split('.').map(Number);
  vi.setFileVersion(a, b, c, 0, 1033);
  vi.setProductVersion(a, b, c, 0, 1033);
  vi.setStringValues({ lang: 1033, codepage: 1200 }, {
    FileDescription: 'Lernplattform',
    ProductName: 'Lernplattform',
    CompanyName: 'Moritz',
    LegalCopyright: 'Moritz',
    OriginalFilename: name + '.exe',
    InternalName: 'Lernplattform',
  });
  vi.outputToResourceEntries(r.entries);
  r.outputResource(exeNeu);
  fs.writeFileSync(exe, Buffer.from(exeNeu.generate()));
};
