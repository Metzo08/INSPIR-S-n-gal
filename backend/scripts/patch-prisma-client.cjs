// Patch temporaire : rend le client Prisma généré compatible CommonJS (ts-node).
// Prisma 7 génère du code ESM (import.meta.url + imports en "./x.js") qui casse
// ts-node en mode CommonJS. Ce script réécrit les imports sans l'extension .js.
// NOTE : réexécuter après chaque `npx prisma generate`.
const fs = require('fs');
const path = require('path');

const genDir = path.join(__dirname, '..', 'src', 'generated', 'prisma');

function patchFile(file) {
  let s = fs.readFileSync(file, 'utf8');
  const orig = s;

  // 1) import.meta.url -> __dirname (CommonJS)
  s = s.replace(
    "globalThis['__dirname'] = path.dirname(fileURLToPath(import.meta.url))",
    "globalThis['__dirname'] = __dirname"
  );

  // 2) imports relatifs "./x.js" -> "./x" (résolus par ts-node en .ts)
  s = s.replace(/from\s+"(\.[^"]*)\.js"/g, 'from "$1"');
  s = s.replace(/from\s+'(\.[^']*)\.js'/g, "from '$1'");

  if (s !== orig) {
    fs.writeFileSync(file, s);
    console.log('✔ patché :', path.relative(process.cwd(), file));
  }
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.ts')) patchFile(full);
  }
}

walk(genDir);
console.log('✔ Patch CommonJS terminé.');
