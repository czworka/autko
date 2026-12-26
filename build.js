// Wkleja bibliotekę QR do src.html i zapisuje index.html.
// Użycie: npm install --no-save qrcode-generator terser && node build.js
const fs = require('fs');
const { execSync } = require('child_process');
const lib = execSync('npx terser node_modules/qrcode-generator/dist/qrcode.js -c -m --ecma 5').toString().trim();
const license = '/* QR Code Generator for JavaScript, (c) 2009 Kazuhiko Arase, MIT */\n';
fs.writeFileSync('index.html', fs.readFileSync('src.html', 'utf8').replace('/*QRLIB*/', () => license + lib));
