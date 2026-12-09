// Oyunu (game/index.html) uygulama için hazırlar: three.js ve yazı tiplerini
// internetten değil uygulamanın içinden yükleyecek şekilde www/ klasörüne kopyalar.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), www = path.join(root, 'www'), nm = path.join(root, 'node_modules');
fs.rmSync(www, { recursive: true, force: true });
fs.mkdirSync(path.join(www, 'fonts'), { recursive: true });

// three.js r128
fs.copyFileSync(path.join(nm, 'three/build/three.min.js'), path.join(www, 'three.min.js'));

// yazı tipleri (Türkçe karakterler için latin-ext dahil)
const FONTS = {
  'barlow-condensed': ['500', '700', '800', '500-italic'],
  'rubik-dirt': ['400'],
  'courier-prime': ['400', '700'],
  'caveat': ['600', '700'],
  'old-standard-tt': ['700'],
};
let css = '';
for (const [pkg, weights] of Object.entries(FONTS)) {
  const src = path.join(nm, '@fontsource', pkg), dst = path.join(www, 'fonts', pkg);
  fs.mkdirSync(dst, { recursive: true });
  fs.cpSync(path.join(src, 'files'), path.join(dst, 'files'), { recursive: true });
  for (const w of weights) {
    fs.copyFileSync(path.join(src, w + '.css'), path.join(dst, w + '.css'));
    css += `@import url("${pkg}/${w}.css");\n`;
  }
}
fs.writeFileSync(path.join(www, 'fonts', 'fonts.css'), css);

// oyun dosyası
let html = fs.readFileSync(path.join(root, 'game', 'index.html'), 'utf8');
const n0 = html.length;
html = html.replace(/<script src="https:\/\/cdnjs\.cloudflare\.com\/ajax\/libs\/three\.js\/r128\/three\.min\.js"><\/script>/, '<script src="three.min.js"></script>');
html = html.replace(/<link rel="preconnect" href="https:\/\/fonts\.googleapis\.com">/, '');
html = html.replace(/<link href="https:\/\/fonts\.googleapis\.com\/css2[^"]*" rel="stylesheet">/, '<link href="fonts/fonts.css" rel="stylesheet">');
if (/cdnjs\.cloudflare\.com|fonts\.googleapis\.com/.test(html)) throw new Error('Oyunda hâlâ internetten yüklenen bir dosya var.');
html = html.replace('</head>', '<script src="native.js"></script>\n</head>');
fs.writeFileSync(path.join(www, 'index.html'), html);
fs.copyFileSync(path.join(root, 'scripts', 'native.js'), path.join(www, 'native.js'));
console.log('www hazır:', (html.length / 1048576).toFixed(1), 'MB (kaynak', (n0 / 1048576).toFixed(1), 'MB)');
