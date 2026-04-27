#!/usr/bin/env node
// Builds a self-contained share HTML from the ui_kits/npay_mobile/ source files.
// Inlines fonts, SVG assets (as data URIs), JSX source files, and CSS.
// React/ReactDOM/Babel are fetched from CDN at first load — the app then works offline
// (once JS is cached by the browser) for sharing locally.

const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname);
const KIT  = path.join(ROOT, 'ui_kits', 'npay_mobile');
const ASSETS = path.join(ROOT, 'assets');
const FONTS  = path.join(ROOT, 'fonts');

// ── helpers ──────────────────────────────────────────────────────────────────
function toDataURI(filePath, mime) {
  const data = fs.readFileSync(filePath);
  return `data:${mime};base64,${data.toString('base64')}`;
}

function readText(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

function svgDataURI(filePath) {
  return toDataURI(filePath, 'image/svg+xml');
}

// ── fonts → base64 @font-face CSS ────────────────────────────────────────────
const fontFace = [
  { file: 'Pretendard-Regular.woff2', weight: 400 },
  { file: 'Pretendard-Medium.woff2',  weight: 500 },
  { file: 'Pretendard-Bold.woff2',    weight: 700 },
].map(({ file, weight }) => {
  const uri = toDataURI(path.join(FONTS, file), 'font/woff2');
  return `@font-face{font-family:'Pretendard';src:url('${uri}') format('woff2');font-weight:${weight};font-display:swap;}`;
}).join('\n');

// ── SVG assets → resource map ─────────────────────────────────────────────────
const svgFiles = {
  statusBarBlack:  path.join(ASSETS, 'IcStatusBar-black.svg'),
  statusBarWhite:  path.join(ASSETS, 'IcStatusBar-white.svg'),
  npayLogo:        path.join(ASSETS, 'IcNewNpayLogo.svg'),
  npayLogoWhite:   path.join(ASSETS, 'IcNewNpayLogo-brand.svg'),
  npayN:           path.join(ASSETS, 'IcNewNpayN.svg'),
  nfLogo:          path.join(ASSETS, 'IcNFLogo.svg'),
  nfLogoWhite:     path.join(ASSETS, 'IcNFLogo-white.svg'),
  naverToolbar:    path.join(ASSETS, 'IcNaverToolbar.svg'),
  bottomNav:       path.join(ASSETS, 'IcBottomNav.svg'),
};

// 5 × 2 tab icons
for (const name of ['Pay', 'Point', 'Stock', 'Finance', 'Estate']) {
  for (const state of ['active', 'inactive']) {
    const key = `tab${name}${state === 'active' ? 'A' : 'I'}`;
    svgFiles[key] = path.join(ASSETS, 'tab', `${name}-${state}.svg`);
  }
}

const resourceMap = {};
for (const [key, filePath] of Object.entries(svgFiles)) {
  if (fs.existsSync(filePath)) {
    resourceMap[key] = svgDataURI(filePath);
  }
}

const resourceScript = `<script>window.__resources=${JSON.stringify(resourceMap)};</script>`;

// ── CSS (colors_and_type.css) ─────────────────────────────────────────────────
const colorsCss = readText(path.join(ROOT, 'colors_and_type.css'));

// ── JSX source files (in order) ───────────────────────────────────────────────
const jsxFiles = ['components.jsx', 'screens.jsx', 'insurance.jsx', 'spendreport.jsx', 'app.jsx'];
const jsxScripts = jsxFiles.map(f => {
  const src = readText(path.join(KIT, f));
  // Escape </script> inside script content
  const escaped = src.replace(/<\/script>/gi, '<\\/script>');
  return `<script type="text/babel">\n${escaped}\n</script>`;
}).join('\n');

// ── assemble HTML ─────────────────────────────────────────────────────────────
const html = `<!doctype html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Naver Pay — Mobile Prototype</title>
<style>
${fontFace}
${colorsCss}
*{box-sizing:border-box;}
body{margin:0;min-height:100vh;background:#F3F5F7;display:flex;align-items:center;justify-content:center;padding:20px;font-family:'Pretendard',-apple-system,'Apple SD Gothic Neo',sans-serif;}
#root{box-shadow:0 20px 60px rgba(0,0,0,0.12);border-radius:28px;overflow:hidden;}
</style>
${resourceScript}
</head>
<body>
<div id="root"></div>
<script src="https://unpkg.com/react@18.3.1/umd/react.development.js" crossorigin="anonymous"></script>
<script src="https://unpkg.com/react-dom@18.3.1/umd/react-dom.development.js" crossorigin="anonymous"></script>
<script src="https://unpkg.com/@babel/standalone@7.29.0/babel.min.js" crossorigin="anonymous"></script>
${jsxScripts}
</body>
</html>`;

const outPath = path.join(ROOT, 'share', 'Naver Pay - Mobile Prototype.html');
fs.writeFileSync(outPath, html, 'utf8');
const kb = Math.round(fs.statSync(outPath).size / 1024);
console.log(`✓ Built ${outPath} (${kb} KB)`);
