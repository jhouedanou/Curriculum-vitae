// Imprime des pages HTML en PDF avec Chromium (Playwright).
// usage : node imprimer.js <source.html> <sortie.pdf> [<source> <sortie> ...]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
(async () => {
  const a = process.argv.slice(2);
  const b = await chromium.launch();
  for (let i = 0; i < a.length; i += 2) {
    const p = await b.newPage();
    if (a[i].endsWith('.html')) {
      await p.goto('file://' + path.resolve(a[i]), { waitUntil: 'load' });   // les images relatives se chargent
    } else {
      // setContent : un fichier .doc (HTML pour Word) serait téléchargé au lieu d'être affiché
      await p.setContent(fs.readFileSync(path.resolve(a[i]), 'utf8'), { waitUntil: 'load' });
    }
    await p.evaluate(() => document.fonts.ready);
    await p.pdf({ path: a[i + 1], format: 'A4', preferCSSPageSize: true, printBackground: true });
    await p.close();
  }
  await b.close();
})();
