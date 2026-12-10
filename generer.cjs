// Génère index.html (QR codes en SVG intégrés, aucune dépendance au chargement).
// Usage : node generer.cjs   (après modification de liens.json)
// Première fois sur un PC : lancer « npm install » dans ce dossier.
const fs = require('fs');
const path = require('path');
const qrcode = require('qrcode-generator');

const data = JSON.parse(fs.readFileSync(path.join(__dirname, 'liens.json'), 'utf8'));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function qrSvg(text) {
  const qr = qrcode(0, 'M');
  qr.addData(text);
  qr.make();
  const n = qr.getModuleCount();
  let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + 4},${r + 4}h1v1h-1z`;
  const s = n + 8;
  return `<svg class="qr" viewBox="0 0 ${s} ${s}" role="img" aria-label="QR code"><rect width="${s}" height="${s}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}

const card = (l) => `
      <article class="card">
        ${qrSvg(l.url)}
        <div class="info">
          <h3>${esc(l.nom)}</h3>
          ${l.detail ? `<p>${esc(l.detail)}</p>` : ''}
          <a href="${esc(l.url)}">${l.url.endsWith('.apk') ? 'Télécharger' : 'Ouvrir'}</a>
          <code>${esc(l.url.replace(/^https:\/\//, ''))}</code>
        </div>
      </article>`;

const html = `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(data.titre)}</title>
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; font: 16px/1.4 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; background: #f3f4f6; color: #111827; }
  header { display: flex; align-items: center; gap: 20px; padding: 20px 24px; background: #111827; color: #fff; }
  header h1 { margin: 0; font-size: 28px; }
  header p { margin: 4px 0 0; color: #cbd5e1; font-size: 14px; }
  header .qr { width: 96px; height: 96px; flex: none; border-radius: 6px; }
  header .grow { flex: 1; }
  header button { font: inherit; padding: 8px 14px; border-radius: 8px; border: 0; background: #ffd23f; color: #111; font-weight: 700; cursor: pointer; }
  main { max-width: 1100px; margin: 0 auto; padding: 8px 16px 40px; }
  h2 { margin: 28px 4px 4px; font-size: 20px; }
  .note { margin: 0 4px 12px; color: #4b5563; font-size: 14px; }
  .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 12px; }
  .card { display: flex; gap: 14px; align-items: center; background: #fff; border: 1px solid #e5e7eb; border-radius: 12px; padding: 12px; break-inside: avoid; }
  .card .qr { width: 132px; height: 132px; flex: none; }
  .info { min-width: 0; }
  .info h3 { margin: 0; font-size: 18px; }
  .info p { margin: 2px 0 8px; color: #4b5563; font-size: 14px; }
  .info a { display: inline-block; padding: 6px 12px; border-radius: 8px; background: #2563eb; color: #fff; text-decoration: none; font-weight: 600; font-size: 14px; }
  .info code { display: block; margin-top: 8px; font-size: 11px; color: #6b7280; word-break: break-all; }
  footer { text-align: center; color: #6b7280; font-size: 12px; padding-bottom: 24px; }
  .grid { grid-template-columns: repeat(auto-fill, minmax(min(320px, 100%), 1fr)); }
  @media (max-width: 480px) {
    header { flex-wrap: wrap; padding: 16px; gap: 12px; }
    header .qr { width: 72px; height: 72px; }
    header h1 { font-size: 24px; }
    header button { display: none; }
    main { padding: 4px 10px 32px; }
    .card { gap: 10px; padding: 10px; }
    .card .qr { width: 104px; height: 104px; }
    .info h3 { font-size: 16px; }
  }
  @media print {
    body { background: #fff; }
    header { background: #fff; color: #000; border-bottom: 2px solid #000; padding: 0 0 10px; }
    header p { color: #333; }
    header button, .info a { display: none; }
    main { padding: 0; max-width: none; }
    .grid { grid-template-columns: 1fr 1fr; }
    .card { border-color: #999; }
    h2 { break-after: avoid; }
    footer { display: none; }
  }
</style>
</head>
<body>
<header>
  ${qrSvg(data.page)}
  <div class="grow">
    <h1>${esc(data.titre)}</h1>
    <p>Scannez un QR code avec l'appareil photo du téléphone. Ce QR-ci ouvre cette page : ${esc(data.page.replace(/^https:\/\//, ''))}</p>
  </div>
  <button onclick="print()">Imprimer</button>
</header>
<main>
${data.sections.map((s) => `
  <section>
    <h2>${esc(s.titre)}</h2>
    ${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}
    <div class="grid">${s.liens.map(card).join('')}
    </div>
  </section>`).join('')}
</main>
<footer>Mis à jour le ${new Date().toLocaleDateString('fr-FR')}</footer>
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, 'index.html'), html);
console.log('index.html généré :', data.sections.reduce((n, s) => n + s.liens.length, 0), 'liens');
