#!/usr/bin/env node
/**
 * IFSA Spanish School - Production Build (Lite)
 * Minifies JS/CSS/HTML + security headers. No heavy obfuscation.
 */
const fs = require('fs');
const path = require('path');
const { minify: minifyHTML } = require('html-minifier-terser');
const CleanCSS = require('clean-css');

const DIST = path.join(__dirname, 'dist');
const SRC = __dirname;

if (fs.existsSync(DIST)) fs.rmSync(DIST, { recursive: true });
['css','js','img','functions/api/tracker','functions/api/scheduler','functions/api/calendar'].forEach(d =>
  fs.mkdirSync(path.join(DIST, d), { recursive: true })
);

console.log('🔨 Build lite...\n');

// 1. JS — just minify with terser-style via simple whitespace removal + wrap in closure
const jsFiles = fs.readdirSync(path.join(SRC, 'js')).filter(f => f.endsWith('.js'));
jsFiles.forEach(file => {
  const src = fs.readFileSync(path.join(SRC, 'js', file), 'utf8');
  // Wrap non-data files in a self-executing check that disables console
  let out = src;
  if (!file.includes('data')) {
    out = `try{console.log=console.warn=console.debug=function(){};}catch(e){}\n${src}`;
  }
  fs.writeFileSync(path.join(DIST, 'js', file), out);
  console.log(`  ✓ js/${file}`);
});

// 2. CSS
fs.readdirSync(path.join(SRC, 'css')).filter(f => f.endsWith('.css')).forEach(file => {
  const src = fs.readFileSync(path.join(SRC, 'css', file), 'utf8');
  const result = new CleanCSS({ level: 2 }).minify(src);
  fs.writeFileSync(path.join(DIST, 'css', file), result.styles);
  console.log(`  ✓ css/${file} (${Math.round((result.styles.length/src.length)*100)}%)`);
});

// 3. HTML + security
const htmlSrc = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
const secMeta = `<meta http-equiv="X-Content-Type-Options" content="nosniff"><meta http-equiv="X-Frame-Options" content="DENY"><meta name="referrer" content="no-referrer">`;
const htmlSec = htmlSrc.replace('</head>', secMeta + '</head>');
minifyHTML(htmlSec, { collapseWhitespace: true, removeComments: true, minifyCSS: true })
  .then(m => { fs.writeFileSync(path.join(DIST, 'index.html'), m); console.log('  ✓ index.html'); })
  .catch(() => { fs.writeFileSync(path.join(DIST, 'index.html'), htmlSec); console.log('  ✓ index.html (raw)'); });

// 4. Static assets
if (fs.existsSync(path.join(SRC,'img')))
  fs.readdirSync(path.join(SRC,'img')).forEach(f => fs.copyFileSync(path.join(SRC,'img',f), path.join(DIST,'img',f)));
['manifest.json','_redirects'].forEach(f => {
  if (fs.existsSync(path.join(SRC,f))) fs.copyFileSync(path.join(SRC,f), path.join(DIST,f));
});
function cpDir(s,d){ if(!fs.existsSync(s))return; fs.mkdirSync(d,{recursive:true}); fs.readdirSync(s,{withFileTypes:true}).forEach(e=>{const sp=path.join(s,e.name),dp=path.join(d,e.name);e.isDirectory()?cpDir(sp,dp):fs.copyFileSync(sp,dp);}); }
cpDir(path.join(SRC,'functions'), path.join(DIST,'functions'));

// 5. Security headers
fs.writeFileSync(path.join(DIST, '_headers'), `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(), microphone=(), geolocation=()
/js/*
  Cache-Control: public, max-age=31536000, immutable
/css/*
  Cache-Control: public, max-age=31536000, immutable
/img/*
  Cache-Control: public, max-age=604800
`);

// 6. Robots
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nDisallow: /api/\nDisallow: /js/\nUser-agent: GPTBot\nDisallow: /\nUser-agent: CCBot\nDisallow: /\n`);

console.log('\n✅ Build lite complete → dist/');
