#!/usr/bin/env node
/**
 * IFSA Spanish School - Production Build
 * Obfuscates JS, minifies CSS/HTML, adds security headers
 */

const fs = require('fs');
const path = require('path');
const JavaScriptObfuscator = require('javascript-obfuscator');
const { minify: minifyHTML } = require('html-minifier-terser');
const CleanCSS = require('clean-css');

const DIST = path.join(__dirname, 'dist');
const SRC = __dirname;

// Clean dist
if (fs.existsSync(DIST)) fs.rmSync(DIST, { recursive: true });

// Create dist structure
['css', 'js', 'img', 'functions/api/tracker', 'functions/api/scheduler', 'functions/api/calendar'].forEach(d => {
  fs.mkdirSync(path.join(DIST, d), { recursive: true });
});

console.log('🔨 Building IFSA Spanish School for production...\n');

// ── 1. Obfuscate JavaScript ─────────────────────
const jsFiles = fs.readdirSync(path.join(SRC, 'js')).filter(f => f.endsWith('.js'));

jsFiles.forEach(file => {
  const src = fs.readFileSync(path.join(SRC, 'js', file), 'utf8');
  const isData = file.includes('data');

  // Data files: lighter obfuscation (they're mostly content)
  // Logic files: heavier obfuscation
  const opts = isData ? {
    compact: true,
    controlFlowFlattening: false,
    deadCodeInjection: false,
    stringArray: false,
    renameGlobals: false,
    selfDefending: false,
    disableConsoleOutput: true,
  } : {
    compact: true,
    controlFlowFlattening: true,
    controlFlowFlatteningThreshold: 0.4,
    deadCodeInjection: true,
    deadCodeInjectionThreshold: 0.15,
    stringArray: true,
    stringArrayThreshold: 0.5,
    stringArrayEncoding: ['base64'],
    stringArrayRotate: true,
    stringArrayShuffle: true,
    renameGlobals: false,
    selfDefending: false,
    disableConsoleOutput: true,
    identifierNamesGenerator: 'hexadecimal',
    transformObjectKeys: true,
  };

  try {
    const result = JavaScriptObfuscator.obfuscate(src, opts);
    fs.writeFileSync(path.join(DIST, 'js', file), result.getObfuscatedCode());
    const ratio = Math.round((result.getObfuscatedCode().length / src.length) * 100);
    console.log(`  ✓ js/${file} (${ratio}% size ratio)`);
  } catch (e) {
    console.log(`  ✗ js/${file}: ${e.message} — copying raw`);
    fs.writeFileSync(path.join(DIST, 'js', file), src);
  }
});

// ── 2. Minify CSS ───────────────────────────────
const cssFiles = fs.readdirSync(path.join(SRC, 'css')).filter(f => f.endsWith('.css'));
cssFiles.forEach(file => {
  const src = fs.readFileSync(path.join(SRC, 'css', file), 'utf8');
  const result = new CleanCSS({ level: 2 }).minify(src);
  fs.writeFileSync(path.join(DIST, 'css', file), result.styles);
  console.log(`  ✓ css/${file} (${Math.round((result.styles.length / src.length) * 100)}% size)`);
});

// ── 3. Minify HTML + inject security meta ───────
const htmlSrc = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');

// Inject security headers as meta tags
const securityMeta = `
  <meta http-equiv="X-Content-Type-Options" content="nosniff">
  <meta http-equiv="X-Frame-Options" content="DENY">
  <meta name="referrer" content="no-referrer">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://*.appstudiouniversal.com; frame-ancestors 'none';">
`;

const htmlWithSecurity = htmlSrc.replace('</head>', securityMeta + '</head>');

minifyHTML(htmlWithSecurity, {
  collapseWhitespace: true,
  removeComments: true,
  minifyCSS: true,
  minifyJS: true,
}).then(minified => {
  fs.writeFileSync(path.join(DIST, 'index.html'), minified);
  console.log(`  ✓ index.html (${Math.round((minified.length / htmlSrc.length) * 100)}% size)`);
}).catch(e => {
  // Fallback: copy with security headers but no minification
  fs.writeFileSync(path.join(DIST, 'index.html'), htmlWithSecurity);
  console.log(`  ⚠ index.html (unminified, security headers added)`);
});

// ── 4. Copy static assets ───────────────────────
// Images
if (fs.existsSync(path.join(SRC, 'img'))) {
  fs.readdirSync(path.join(SRC, 'img')).forEach(f => {
    fs.copyFileSync(path.join(SRC, 'img', f), path.join(DIST, 'img', f));
  });
  console.log('  ✓ img/ (copied)');
}

// Manifest
['manifest.json', '_redirects'].forEach(f => {
  if (fs.existsSync(path.join(SRC, f))) {
    fs.copyFileSync(path.join(SRC, f), path.join(DIST, f));
  }
});

// Cloudflare Functions (server-side, no obfuscation needed but minify)
function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dest, { recursive: true });
  fs.readdirSync(src, { withFileTypes: true }).forEach(entry => {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  });
}
copyDir(path.join(SRC, 'functions'), path.join(DIST, 'functions'));
console.log('  ✓ functions/ (copied)');

// Resources (audios + docs descargables del Word IFSA)
copyDir(path.join(SRC, 'resources'), path.join(DIST, 'resources'));
console.log('  ✓ resources/ (audios + docs)');

// ── 5. Create _headers for Cloudflare Pages ─────
const headers = `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://*.appstudiouniversal.com; frame-ancestors 'none';

/js/*
  Cache-Control: public, max-age=31536000, immutable

/css/*
  Cache-Control: public, max-age=31536000, immutable

/img/*
  Cache-Control: public, max-age=604800
`;
fs.writeFileSync(path.join(DIST, '_headers'), headers);
console.log('  ✓ _headers (security + cache)');

// ── 6. Create robots.txt (block scrapers) ───────
const robots = `User-agent: *
Disallow: /api/
Disallow: /js/
Disallow: /functions/

User-agent: GPTBot
Disallow: /

User-agent: CCBot
Disallow: /

User-agent: ChatGPT-User
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: anthropic-ai
Disallow: /
`;
fs.writeFileSync(path.join(DIST, 'robots.txt'), robots);
console.log('  ✓ robots.txt (anti-scraping)');

console.log('\n✅ Build complete → dist/');
console.log('Deploy con: npx wrangler pages deploy dist --project-name=ifsa-spanish-school');
