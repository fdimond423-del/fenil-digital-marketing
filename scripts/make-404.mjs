import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const rawBase = process.env.GH_BASE || '/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

const html = `<!doctype html>
<html lang="en" data-base="${base}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      http-equiv="Content-Security-Policy"
      content="default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self';"
    />
    <title>Fenil Digital Marketing (FDM)</title>
    <script src="${base}spa-redirect.js"></script>
  </head>
  <body style="background:#070609;color:#f7f4f0;font-family:sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;">
    <noscript>
      <p>Visit <a href="${base}" style="color:#ff9e2c;">Fenil Digital Marketing Home</a>.</p>
    </noscript>
  </body>
</html>
`;

writeFileSync(resolve('dist/404.html'), html, 'utf8');
console.log(`Generated dist/404.html with base "${base}"`);
